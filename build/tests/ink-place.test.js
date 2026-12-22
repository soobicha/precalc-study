// Ink stays where it was drawn: on its words at every page width, in its answer, on its animation step;
// and with Draw on, a tap presses (videos, answers, animation buttons) while a stroke draws.
// node tests/ink-place.test.js [baseURL]      SHOTS=folder saves pictures
const { chromium } = require(__dirname + '/../tools/node_modules/playwright-core');
const BASE = process.argv[2] || 'http://localhost:8765/';
let pass = 0, fail = 0;
const ok = (c, msg, extra) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + msg + (extra !== undefined ? '  ' + JSON.stringify(extra) : '')); };

// red pixels of the ink canvas inside a box (client coordinates)
const redIn = (p, box) => p.evaluate(b => {
  const cv = document.getElementById('ink'), dpr = window.devicePixelRatio || 1;
  const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; c.getContext('2d').drawImage(cv, 0, 0);
  const o = cv.getBoundingClientRect(); // the canvas lies on the page and reaches past the screen
  const x = Math.max(0, Math.round((b.x - o.left) * dpr)), y = Math.max(0, Math.round((b.y - o.top) * dpr)), w = Math.round(b.w * dpr), h = Math.round(b.h * dpr);
  if (w <= 0 || h <= 0 || y >= cv.height) return 0;
  const d = c.getContext('2d').getImageData(x, y, Math.min(w, cv.width - x), Math.min(h, cv.height - y)).data; let n = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i] > 150 && d[i + 1] < 90 && d[i + 2] < 90 && d[i + 3] > 100) n++;
  return n;
}, box);

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1180, height: 820 } });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push('pageerror ' + e.message)); p.on('console', m => { if (m.type() === 'error' && !/ERR_TUNNEL|youtube/.test(m.text())) errs.push('console ' + m.text()); });
  // helpers: a word on the page, a circle around it, and how far the ink is from the word now
  const wordRect = (sel, word) => p.evaluate(([sel, word]) => {
    for (const root of document.querySelectorAll(sel)) { const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
      while ((n = tw.nextNode())) { const i = n.data.indexOf(word); if (i < 0) continue; const r = document.createRange(); r.setStart(n, i); r.setEnd(n, i + word.length); const q = [...r.getClientRects()].filter(z => z.width);
        if (q.length) return q.map(z => ({ x: z.left, y: z.top, w: z.width, h: z.height })); } }
    return null; }, [sel, word]);
  const bring = async (sel, word) => { const r = await wordRect(sel, word); await p.evaluate(y => window.scrollBy(0, y - innerHeight / 2), r[0].y); await p.waitForTimeout(350); return wordRect(sel, word); };
  const ring = async r => { const cx = r.x + r.w / 2, cy = r.y + r.h / 2, a = r.w / 2 + 7, bb = r.h / 2 + 5; await p.mouse.move(cx + a, cy); await p.mouse.down(); for (let i = 1; i <= 36; i++) await p.mouse.move(cx + a * Math.cos(i / 36 * 6.28), cy + bb * Math.sin(i / 36 * 6.28)); await p.mouse.up(); await p.waitForTimeout(300); };
  const inkBox = () => p.evaluate(() => { const cv = document.getElementById('ink'), dpr = devicePixelRatio, o = cv.getBoundingClientRect(), d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1;
    for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) { const i = (y * cv.width + x) * 4; if (d[i] > 150 && d[i + 1] < 90 && d[i + 3] > 100) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    return x1 < 0 ? null : { x: x0 / dpr + o.left, y: y0 / dpr + o.top, w: (x1 - x0) / dpr, h: (y1 - y0) / dpr }; });
  const miss = async (sel, word) => { const r = (await bring(sel, word))[0], k = await inkBox(); return k && { dx: Math.round(k.x + k.w / 2 - r.x - r.w / 2), dy: Math.round(k.y + k.h / 2 - r.y - r.h / 2) }; };
  const close = m => m && Math.abs(m.dx) <= 4 && Math.abs(m.dy) <= 4;
  const pen = async want => { if (await p.evaluate(() => document.body.classList.contains('pen-on')) !== want) await p.click('#b-pen'); await p.waitForTimeout(100); };
  const clearInk = async () => { await pen(true); await p.click('#inkbar button:text-is("Clear page")'); await pen(false); await p.waitForTimeout(300); };
  const lesson = async k => { await p.goto(BASE + '#/lesson/' + k); await p.waitForFunction(k => App.lesson && App.lesson.key === k && document.querySelector('.anim svg') && !document.querySelector('.anim-wait'), k); await p.waitForTimeout(500); };

  // circle a word: Lessons menu open and closed, every iPad width, leaving and coming back
  await p.setViewportSize({ width: 1080, height: 810 }); await lesson('2-5'); // iPad 10.2": the column is 736 px wide with the menu open, 776 closed
  const words = await p.evaluate(() => { // from the first four long paragraphs, the last such word: it moves most when the text re-wraps
    const all = document.querySelector('.guide').textContent, once = w => all.split(w).length === 2; // a word that is on the page only once
    return [...document.querySelectorAll('.guide > p')].filter(x => x.textContent.length > 260).map(x => (x.textContent.match(/[A-Za-z]{5,}/g) || []).filter(once).pop()).filter(Boolean).slice(0, 4); });
  for (const w of words) {
    const r = (await bring('.guide > p', w))[0]; await pen(true); await ring(r); await pen(false);
    const res = { drawn: await miss('.guide > p', w) };
    await p.click('#b-menu'); await p.waitForTimeout(300); res.menuClosed = await miss('.guide > p', w);
    await p.click('#b-menu'); await p.waitForTimeout(300);
    for (const [n, a, b2] of [['portrait 810', 810, 1080], ['mini 744', 744, 1133], ['split 507', 507, 1080]]) { await p.setViewportSize({ width: a, height: b2 }); await p.waitForTimeout(300); res[n] = await miss('.guide > p', w); }
    await p.setViewportSize({ width: 1080, height: 810 });
    await lesson('2-6'); await lesson('2-5'); res.cameBack = await miss('.guide > p', w);
    ok(Object.values(res).every(close), `a circle stays on the word "${w}" at every width, menu open or closed, and after coming back`, res);
    await clearInk();
  }
  // ink moves with the Lessons menu at once, even when the column keeps its width (iPad 11")
  await p.setViewportSize({ width: 1180, height: 820 }); await p.waitForTimeout(200);
  { const w = words[0]; await pen(true); await ring((await bring('.guide > p', w))[0]); await pen(false);
    await p.click('#b-menu'); await p.waitForTimeout(350); const r = (await wordRect('.guide > p', w))[0], k = await inkBox(); // no scrolling in between
    ok(k && Math.abs(k.x + k.w / 2 - r.x - r.w / 2) <= 4, 'opening or closing the Lessons menu moves the ink with the page at once', { ink: k && Math.round(k.x + k.w / 2), word: Math.round(r.x + r.w / 2) });
    await p.reload(); await p.waitForSelector('.anim svg'); ok(await p.evaluate(() => document.body.classList.contains('side-closed')), 'the Lessons menu stays closed after coming back');
    await p.click('#b-menu'); await clearInk(); }

  // an underline under several words that later wrap onto two lines: each part stays under its own words
  await p.setViewportSize({ width: 1180, height: 820 }); await p.waitForTimeout(200);
  { const pick = await p.evaluate(() => { // two neighbouring words on one line now, on two lines at 744 px
      const P = [...document.querySelectorAll('.guide > p')].filter(x => x.textContent.length > 260), out = [];
      const pairs = P.flatMap((x, i) => { const tw = document.createTreeWalker(x, NodeFilter.SHOW_TEXT); let n; const L = []; while ((n = tw.nextNode())) { if (n.parentElement.closest('.katex')) continue; const re = /([A-Za-z]{4,}) ([A-Za-z]{4,})/g; let m; while ((m = re.exec(n.data))) L.push(m[0]); } return L; });
      return [...new Set(pairs)]; });
    const lines = async w => { const r = await wordRect('.guide > p', w); return r ? new Set(r.map(z => Math.round(z.y))).size : 0; };
    const one = []; for (const w of pick) if (await lines(w) === 1) one.push(w);
    await p.setViewportSize({ width: 744, height: 1133 }); await p.waitForTimeout(300); let two = null; for (const w of one) if (await lines(w) === 2) { two = w; break; }
    await p.setViewportSize({ width: 1180, height: 820 }); await p.waitForTimeout(300);
    const r = (await bring('.guide > p', two))[0]; await pen(true);
    await p.mouse.move(r.x, r.y + r.h + 2); await p.mouse.down(); await p.mouse.move(r.x + r.w, r.y + r.h + 2, { steps: 25 }); await p.mouse.up(); await pen(false); await p.waitForTimeout(300);
    await p.setViewportSize({ width: 744, height: 1133 }); await p.waitForTimeout(300); const q = await bring('.guide > p', two), red = [];
    for (const z of q) red.push(await redIn(p, { x: z.x, y: z.y + z.h - 2, w: z.w, h: 9 }));
    const all = await redIn(p, { x: 0, y: 0, w: 744, h: 1133 });
    ok(q.length === 2 && red.every(n => n > 20) && red[0] + red[1] > 0.85 * all, `an underline splits with its words "${two}" when they wrap onto two lines`, { red, all });
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/split.png' });
    await p.setViewportSize({ width: 1180, height: 820 }); await p.waitForTimeout(200); await clearInk(); }

  // ink inside an Answer: hidden (with a note) while it is closed, back in place when it opens
  { await lesson('2-3'); const D = '.guide details.ans', aw = await p.evaluate(() => { const d = document.querySelector('.guide details.ans'); d.open = true; return (d.querySelector('p').textContent.match(/[A-Za-z]{5,}/g) || []).pop(); });
    await p.waitForTimeout(200); await pen(true); await ring((await bring(D + ' > p', aw))[0]); await pen(false); const m0 = await miss(D + ' > p', aw);
    const note = () => p.evaluate(() => { const d = document.querySelector('.guide details.ans'); return [d.open, d.classList.contains('has-ink')]; });
    await lesson('2-4'); await lesson('2-3'); await p.evaluate(() => document.querySelector('.guide details.ans').scrollIntoView({ block: 'center' })); await p.waitForTimeout(400);
    const hidden = await inkBox(), n1 = await note();
    ok(hidden === null && n1[0] === false && n1[1] === true, 'ink drawn inside an Answer is hidden while the answer is closed, and the answer says so', { ink: hidden, open_note: n1 });
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/answer-closed.png' });
    await p.click(D + ' summary'); await p.waitForTimeout(400); const m1 = await miss(D + ' > p', aw), n2 = await note();
    ok(close(m0) && close(m1) && n2[1] === false, 'opening the answer shows the ink on the same word', { before: m0, after: m1 });
    await clearInk(); }

  // a note written in empty space keeps its shape and moves as one piece
  { await lesson('2-3'); await p.evaluate(() => { const h = document.querySelectorAll('.guide h2')[2]; h.scrollIntoView({ block: 'center' }); }); await p.waitForTimeout(300);
    const h = await p.evaluate(() => { const r = document.querySelectorAll('.guide h2')[2].getBoundingClientRect(); return { x: r.right - 190, y: r.top + 4 }; });
    await pen(true); for (let i = 0; i < 4; i++) { const x = h.x + i * 26; await p.mouse.move(x, h.y); await p.mouse.down(); await p.mouse.move(x + 6, h.y + 20, { steps: 6 }); await p.mouse.move(x + 14, h.y + 2, { steps: 6 }); await p.mouse.up(); } await pen(false); await p.waitForTimeout(300);
    const a = await inkBox(), n = await p.evaluate(() => new Set(App.ink._state().strokes.map(s => s.m)).size);
    await p.setViewportSize({ width: 744, height: 1133 }); await p.waitForTimeout(300); await p.evaluate(() => document.querySelectorAll('.guide h2')[2].scrollIntoView({ block: 'center' })); await p.waitForTimeout(400);
    const c = await inkBox(), h2 = await p.evaluate(() => { const r = document.querySelectorAll('.guide h2')[2].getBoundingClientRect(); return { top: r.top, right: r.right }; });
    ok(n === 1 && Math.abs(a.w - c.w) < 2 && Math.abs(a.h - c.h) < 2 && Math.abs(c.y - h2.top - (a.y - h.y + 4)) < 3 && c.x + c.w < h2.right + 2, 'four letters written beside a heading move as one note and keep their size', { marks: n, before: [Math.round(a.w), Math.round(a.h)], after: [Math.round(c.w), Math.round(c.h)] });
    await p.setViewportSize({ width: 1180, height: 820 }); await p.waitForTimeout(200); await clearInk(); }

  // ink on an animation belongs to a step: it reopens on that step, and is only a faint trace on the others
  { await lesson('2-3'); const step = () => p.evaluate(() => [...document.querySelectorAll('.anim')][0].querySelector('svg').textContent.match(/Step (\d+) of/)[1]);
    await p.evaluate(() => document.querySelector('.anim').scrollIntoView({ block: 'center' })); const next = p.locator('.anim').first().locator('g[cursor=pointer]').nth(2), back = p.locator('.anim').first().locator('g[cursor=pointer]').nth(1);
    await pen(false); for (let i = 0; i < 2; i++) { await next.click(); await p.waitForTimeout(1900); } const s0 = await step();
    const q = await p.evaluate(() => { const r = document.querySelector('.anim svg').getBoundingClientRect(); return { x: r.left + r.width * 0.3, y: r.top + r.height * 0.5, w: 40, h: 30 }; });
    await pen(true); await ring(q); const full = await redIn(p, { x: q.x - 20, y: q.y - 20, w: 90, h: 80 });
    await next.click(); await p.waitForTimeout(1900); const s1 = await step(), faint = await redIn(p, { x: q.x - 20, y: q.y - 20, w: 90, h: 80 }), dots = await p.evaluate(() => App.ink._state().strokes.length);
    ok(s0 === '2' && s1 === '3' && dots === 1, 'with Draw on, a tap on an animation button presses it and leaves no dot', { s0, s1, strokes: dots });
    await pen(false); await lesson('2-4'); await lesson('2-3'); await p.evaluate(() => document.querySelector('.anim').scrollIntoView({ block: 'center' })); await p.waitForTimeout(400);
    const s2 = await step(), again = await p.evaluate(() => { const r = document.querySelector('.anim svg').getBoundingClientRect(); return { x: r.left + r.width * 0.3 - 20, y: r.top + r.height * 0.5 - 20, w: 90, h: 80 }; }), red = await redIn(p, again);
    ok(s2 === '2' && full > 100 && red > 0.8 * full && faint < 0.3 * full, 'an animation with ink reopens on the step it was drawn on; other steps show the ink faintly', { step: s2, full, reopened: red, otherStep: faint });
    await clearInk(); }

  // with Draw on, taps press and strokes draw: answers, links, and videos
  await lesson('2-3');
  const penEv = (type, x, y, id = 7) => p.evaluate(([type, x, y, id]) => { const t = document.elementFromPoint(x, y); t.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: id, pointerType: 'pen', isPrimary: true, clientX: x, clientY: y, button: type === 'pointermove' ? -1 : 0, buttons: type === 'pointerup' ? 0 : 1 })); }, [type, x, y, id]);
  const count = () => p.evaluate(() => App.ink._state().strokes.length);
  { await pen(true); const at = await p.evaluate(() => { const d = document.querySelector('.guide details.ans'); d.scrollIntoView({ block: 'center' }); const r = d.querySelector('summary').getBoundingClientRect(); return { x: r.left + 30, y: r.top + r.height / 2 }; }); await p.waitForTimeout(200);
    await penEv('pointerdown', at.x, at.y); await penEv('pointermove', at.x + 2, at.y + 2); await penEv('pointerup', at.x + 2, at.y + 2); await p.waitForTimeout(250);
    ok(await p.evaluate(() => document.querySelector('.guide details.ans').open) && await count() === 0, 'with Draw on, a Pencil tap opens an Answer and leaves no dot');
    await p.mouse.click(at.x, at.y); await p.waitForTimeout(250);
    ok(!(await p.evaluate(() => document.querySelector('.guide details.ans').open)) && await count() === 0, 'a mouse click presses it exactly once'); }
  await p.goto(BASE + '#/lesson/2-2/videos'); await p.waitForTimeout(500); await pen(true);
  { const play = p.locator('.vid button.btn.primary').first(); await play.click(); await p.waitForTimeout(300);
    ok(await p.locator('.vid .frame:not(.hidden) iframe').count() === 1 && await count() === 0, 'with Draw on, the "Play here" button of a video works');
    const hits = () => p.evaluate(() => { const r = document.querySelector('.vid iframe').getBoundingClientRect(); return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2).tagName; });
    const before = await hits(), btn = p.locator('.vid .inkvid button').first(); await btn.click(); await p.waitForTimeout(100); const drawing = await hits();
    ok(before === 'IFRAME' && drawing === 'DIV', 'a YouTube player takes presses while Draw is on, and "Draw on this video" lets the pen write over it', { before, drawing });
    const f = await p.evaluate(() => { const n = document.querySelector('.vid .frame'); n.scrollIntoView({ block: 'center' }); const r = n.getBoundingClientRect(); return { x: r.left + 100, y: r.top + 80, w: 60, h: 40 }; }); await p.waitForTimeout(300); await ring(f);
    ok(await count() === 1 && await redIn(p, { x: f.x - 20, y: f.y - 20, w: 100, h: 80 }) > 80, 'ink can be drawn over the YouTube player then');
    await play.click(); await p.waitForTimeout(400); ok(await inkBox() === null, 'hiding the player hides the ink drawn on it, instead of dropping it onto the next video');
    await clearInk(); }

  // ink from the version before this one (a block and points in it, no mark) moves onto its words
  { await p.setViewportSize({ width: 1180, height: 820 }); await lesson('2-5'); const w = words[1];
    const r = (await bring('.guide > p', w))[0], old = await p.evaluate(([w, r]) => { const b = [...document.querySelectorAll('.guide > p')].find(x => x.textContent.includes(w) && (() => { const q = x.getBoundingClientRect(); return r.y >= q.top - 2 && r.y <= q.bottom; })()), q = b.getBoundingClientRect(), p = [];
      for (let i = 0; i <= 36; i++) p.push(r.x + r.w / 2 + (r.w / 2 + 7) * Math.cos(i / 36 * 6.28) - q.left, r.y + r.h / 2 + (r.h / 2 + 5) * Math.sin(i / 36 * 6.28) - q.top);
      return [{ c: '#c62828', w: 3, t: 'pen', a: 'P:' + b.textContent.replace(/\s+/g, ' ').trim().slice(0, 60), aw: q.width, ay: 0, p }]; }, [w, r]);
    await p.goto(BASE + '#/lesson/2-6'); await p.waitForTimeout(500); await p.evaluate(v => KV.set('ink:2-5/guide', v), old);
    await p.setViewportSize({ width: 744, height: 1133 }); await lesson('2-5'); await p.waitForTimeout(500); // opened at another width than it was drawn at
    const m = await miss('.guide > p', w), kv = await p.evaluate(() => KV.get('ink:2-5/guide', []));
    ok(close(m) && kv[0].m && kv[0].m.on === 1, 'ink from the previous version finds its word again, even when first opened at another width', { m, mark: kv[0].m && kv[0].m.q });
    await p.setViewportSize({ width: 1180, height: 820 }); await clearInk(); }

  // the guide was edited since: a sentence was added at the start of the paragraph
  { await lesson('2-5'); const w = words[0]; await pen(true); await ring((await bring('.guide > p', w))[0]); await pen(false); await p.waitForTimeout(300);
    await p.evaluate(w => { const b = [...document.querySelectorAll('.guide > p')].find(x => x.textContent.includes(w)); b.prepend('A new first sentence was added to this paragraph later on. '); document.dispatchEvent(new CustomEvent('pagechange')); }, w); await p.waitForTimeout(400);
    const m = await miss('.guide > p', w); ok(close(m), 'a circle finds its word after the paragraph was edited', m); await clearInk(); }

  ok(errs.length === 0, 'no page errors', errs.slice(0, 5));
  console.log(`ink place tests: ${pass} passed, ${fail} failed`);
  await b.close(); process.exit(fail ? 1 : 0);
})();
