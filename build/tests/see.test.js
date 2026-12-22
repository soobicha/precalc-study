// Ask Claude sees the screen: what is on it in words, what is marked on it, the pictures painted for Claude (compared
// with real screenshots), the requests both copies of the app send, saved questions, and the panel beside the page.
// node tests/see.test.js [base address]
const { chromium } = require(__dirname + '/../tools/node_modules/playwright-core');
const BASE = process.argv[2] || 'http://localhost:8765/';
const OUT = process.env.SHOTS; // a folder: keep the pictures to look at
const fs = require('fs');
let pass = 0, fail = 0;
const ok = (c, msg, extra) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + msg + (extra !== undefined ? '  ' + (typeof extra === 'string' ? extra : JSON.stringify(extra)).slice(0, 420) : '')); };
// stand-in for api.anthropic.com: records the request and streams a short answer
const FAKE_API = () => {
  window.__reqs = [];
  window.__claudeFetch = async (url, init) => {
    const body = JSON.parse(init.body); window.__reqs.push(body);
    const ev = (t, d) => `event: ${t}\ndata: ${JSON.stringify(d)}\n\n`;
    const all = ev('message_start', { type: 'message_start', message: { id: 'msg_test', type: 'message', role: 'assistant', model: body.model, content: [], stop_reason: null, stop_sequence: null, usage: { input_tokens: 10, output_tokens: 1 } } }) +
      ev('content_block_start', { type: 'content_block_start', index: 0, content_block: { type: 'text', text: '' } }) +
      ev('content_block_delta', { type: 'content_block_delta', index: 0, delta: { type: 'text_delta', text: 'You circled $\\pi$.' } }) +
      ev('content_block_stop', { type: 'content_block_stop', index: 0 }) +
      ev('message_delta', { type: 'message_delta', delta: { stop_reason: 'end_turn', stop_sequence: null }, usage: { output_tokens: 20 } }) + ev('message_stop', { type: 'message_stop' });
    return new Response(all, { status: 200, headers: { 'content-type': 'text/event-stream', 'request-id': 'req_test' } });
  };
};
const CHROME = { executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] };
(async () => {
  const b = await chromium.launch(CHROME), errs = [];
  const open = async (init, opts) => {
    const ctx = await b.newContext(Object.assign({ viewport: { width: 1180, height: 820 }, deviceScaleFactor: 2 }, opts)); if (init) await ctx.addInitScript(init);
    const p = await ctx.newPage(); p.on('pageerror', e => errs.push('pageerror ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('console ' + m.text()); });
    return p;
  };
  const go = async (p, hash, sel) => { await p.goto(BASE + hash); await p.waitForSelector(sel || '.anim svg'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(700); };
  // brings an element to a height on the screen and gives its rectangle
  const at = (p, fn, arg, y = 330) => p.evaluate(([f, a, y]) => { const n = eval('(' + f + ')')(a), r0 = n.getBoundingClientRect(); window.scrollBy(0, r0.top - y); const r = n.getBoundingClientRect(); return [r.left, r.top, r.width, r.height]; }, [fn.toString(), arg, y]);
  const ring = async (p, [x, y, w, h], px = 8, py = 6) => {
    const cx = x + w / 2, cy = y + h / 2, a = (w / 2 + px) * 1.12, c = (h / 2 + py) * 1.12;
    await p.mouse.move(cx + a, cy); await p.mouse.down(); for (let t = 0.2; t <= 6.4; t += 0.2) await p.mouse.move(cx + a * Math.cos(t), cy + c * Math.sin(t)); await p.mouse.up(); await p.waitForTimeout(120);
  };
  const line = async (p, x0, y0, x1, y1) => { await p.mouse.move(x0, y0); await p.mouse.down(); for (let i = 1; i <= 12; i++) await p.mouse.move(x0 + (x1 - x0) * i / 12, y0 + (y1 - y0) * i / 12); await p.mouse.up(); await p.waitForTimeout(120); };
  const look = p => p.evaluate(() => { const o = App.see.look(); return { text: o.text, now: o.now, after: o.after, section: o.section, newest: o.newest && { kind: o.newest.kind, text: o.newest.text, what: o.newest.what }, marks: o.marks.map(m => m.what), away: o.away.map(m => m.what) }; });
  const clear = async p => { await p.click('#inkbar button:text-is("Clear page")').catch(() => {}); await p.waitForTimeout(80); };

  // ---------- 1. every formula of every guide can be cut where KaTeX breaks it ----------
  let p = await open(); await go(p, '#/', '.unitcard');
  const cuts = await p.evaluate(async () => {
    let n = 0, good = 0; const bad = [];
    for (let u = 1; u <= 10; u++) {
      const J = await (await fetch(`guidepack/u${u}.json`)).json();
      for (const k in J) new DOMParser().parseFromString(J[k], 'text/html').querySelectorAll('.katex').forEach(f => {
        n++; const B = f.querySelectorAll('.katex-html .base').length, t = f.querySelector('annotation').textContent;
        if (App.see._pieces(t).length === B) good++; else bad.push(k + ' ' + t.slice(0, 60));
      });
    }
    return { n, good, bad };
  });
  ok(cuts.good >= cuts.n - 2, 'a circled piece of a formula can be named in TeX (formulas cut the same way as on screen)', cuts);

  // ---------- 2. marks ----------
  await go(p, '#/lesson/2-2'); await p.click('#b-pen');
  const words = txt => p.evaluateHandle(t => { // a rectangle around some words
    const w = document.createTreeWalker(document.querySelector('.guide'), NodeFilter.SHOW_TEXT);
    while (w.nextNode()) { const i = w.currentNode.data.indexOf(t); if (i >= 0) { const r = document.createRange(); r.setStart(w.currentNode, i); r.setEnd(w.currentNode, i + t.length); window.scrollBy(0, r.getBoundingClientRect().top - 330); const q = r.getClientRects()[0]; return [q.left, q.top, q.width, q.height]; } }
    return null;
  }, txt).then(h => h.jsonValue());
  const base = (tex, i) => at(p, ([t, i]) => [...document.querySelectorAll('.guide .katex')].find(k => k.querySelector('annotation').textContent.trim() === t).querySelectorAll('.katex-html .base')[i], [tex, i]);
  const tex56 = String.raw`\frac{5\pi}{6} = \frac{5 \times 180^\circ}{6} = 150^\circ`;
  let r = await base(tex56, 0); await ring(p, r, 4, 3); let o = await look(p);
  ok(o.newest && o.newest.kind === 'circled' && o.newest.text === String.raw`$\frac{5\pi}{6} =$` && o.newest.what.includes(`a piece of the formula $${tex56}$`), 'circling one side of a formula names that side and the whole formula', o.newest);
  ok(/newest mark/.test(o.text) && o.text.includes('[On my screen right now') && /Step 1\./.test(o.section), 'the question says where the learner is and which mark is newest', o.section);
  await clear(p);
  r = await base(tex56, 0); await ring(p, [r[0] + r[2] * 0.1, r[1], r[2] * 0.45, r[3] * 0.4], 2, 1); o = await look(p);
  ok(/the part "5π" of/.test(o.newest.what), 'circling only the top of a fraction names the letters inside the circle', o.newest.what);
  await clear(p);
  r = await words('It is where every'); if (!r) r = await words('Quadrants.'); await ring(p, r, 4, 2); o = await look(p);
  ok(o.newest.kind === 'circled' && /Quadrants\.|where every/.test(o.newest.text) && /The words around it: "/.test(o.newest.what), 'circled words come with the words around them', o.newest.what);
  r = await words('going counterclockwise'); await line(p, r[0], r[1] + r[3] + 1, r[0] + r[2], r[1] + r[3] + 2); o = await look(p);
  ok(o.newest.kind === 'underlined' && o.newest.text === 'going counterclockwise', 'an underline is told apart from a circle', o.newest.text);
  r = await words('called quadrants'); await line(p, r[0], r[1] + r[3] * 0.5, r[0] + r[2], r[1] + r[3] * 0.52); o = await look(p);
  ok(o.newest.kind === 'crossed out' && o.newest.text.startsWith('called quadrants'), 'a line through words is "crossed out"', o.newest.text);
  await p.click('#inkbar button:has-text("Highlight")'); r = await words('unit circle every ray'); await line(p, r[0], r[1] + r[3] / 2, r[0] + r[2], r[1] + r[3] / 2); o = await look(p);
  ok(o.newest.kind === 'highlighted' && o.newest.text === 'unit circle every ray', 'the highlighter is "highlighted"', o.newest.text);
  await p.click('#inkbar button:has-text("Pen")'); await clear(p);
  // a figure: where in it; an animation: the labels inside the circle and the step
  r = await at(p, () => document.querySelectorAll('.guide figure.fig img')[2], null, 160); await ring(p, [r[0] + r[2] * 0.7, r[1] + r[3] * 0.2, 60, 40]); o = await look(p);
  ok(/^Circled in red, on the figure "Figure \d+\./.test(o.newest.what) && /% from the left, \d+% from the top/.test(o.newest.what), 'a circle on a figure says which figure and where on it', o.newest.what);
  await clear(p);
  await at(p, () => document.querySelector('.anim'), null, 170);
  const lab = await p.evaluate(() => { const s = document.querySelector('.anim svg'); const t = [...s.querySelectorAll('text')].find(x => x.textContent === 'II'); const q = t.getBoundingClientRect(); return [q.left, q.top, q.width, q.height]; });
  await ring(p, lab, 6, 5); o = await look(p);
  ok(/on the animation "/.test(o.newest.what) && /Labels inside or touching the mark: "II"/.test(o.newest.what) && /Drawn on step \d/.test(o.newest.what), 'a circle in an animation names the label inside it and the step', o.newest.what);
  await clear(p);
  // handwriting in empty space
  r = await base(tex56, 2); for (let k = 0; k < 3; k++) await line(p, r[0] + 60 + 30 * k, r[1] + 10, r[0] + 74 + 30 * k, r[1] + 34); o = await look(p);
  ok(o.marks.length === 1 && /^Wrote or drew by hand in red \(3 strokes\), \w+( of)? the words/.test(o.marks[0]), 'handwriting is one mark, with what it stands beside', o.marks);
  // off screen
  await p.evaluate(() => window.scrollBy(0, 2500)); await p.waitForTimeout(150); o = await look(p);
  ok(o.marks.length === 0 && o.away.length === 1 && /not on my screen/.test(o.text), 'a mark that is not on screen is listed as elsewhere', o.away);
  await p.evaluate(() => window.scrollBy(0, -2500)); await clear(p);

  // ---------- 3. closed answers stay closed ----------
  await at(p, () => document.querySelector('.guide details.ans'), null, 500); o = await look(p);
  const secret = await p.evaluate(() => document.querySelector('.guide details.ans p').textContent.trim().slice(0, 40));
  ok(!o.text.includes(secret) && /still closed: the learner has not looked inside/.test(o.now), 'an unopened answer is not in what Claude gets', secret);
  await p.evaluate(() => { document.querySelector('.guide details.ans').open = true; }); await p.waitForTimeout(100); o = await look(p);
  ok(o.now.includes(secret), 'an opened one is'); await p.evaluate(() => { document.querySelector('.guide details.ans').open = false; });
  await p.click('#inkbar button:text-is("Done")');

  // ---------- 4. the painted picture against a real screenshot ----------
  const compare = async (q, name) => {
    const v = await q.evaluate(async () => {
      const o = App.see.look(), pics = await App.see.pictures(o); window.__pic = pics[0]; const V = o.view;
      let x0 = V.x0, x1 = V.x1; o.marks.forEach(m => { x0 = Math.max(V.left, Math.min(x0, m.box[0] - 8)); x1 = Math.min(V.right, Math.max(x1, m.box[2] + 8)); });
      return { x: x0, y: V.y0, width: x1 - x0, height: V.y1 - V.y0, n: pics.length, kb: pics.map(p => Math.round(p.blob.size / 1024)), size: pics.map(p => [p.w, p.h]) };
    });
    await q.addStyleTag({ content: '.x-hide #inkbar,.x-hide #toast{visibility:hidden}' }); await q.evaluate(() => document.body.classList.add('x-hide'));
    const shot = await q.screenshot({ clip: { x: v.x, y: v.y, width: v.width, height: v.height } }); await q.evaluate(() => document.body.classList.remove('x-hide'));
    const d = await q.evaluate(async b64 => { // both at one pixel per screen pixel, slightly blurred, so that a half pixel of offset does not count
      const load = async u => { const i = new Image(); i.src = u; await i.decode(); return i; }, A = await load('data:image/png;base64,' + b64), B = await load(URL.createObjectURL(window.__pic.blob));
      const W = Math.round(A.naturalWidth / 4), H = Math.round(A.naturalHeight / 4), px = i => { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, W, H); return g.getImageData(0, 0, W, H).data; };
      const a = px(A), b = px(B); let off = 0, sum = 0, ink = 0; for (let i = 0; i < a.length; i += 4) { const e = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2])); sum += e; if (e > 60) off++; if (Math.min(a[i], a[i + 1], a[i + 2]) < 200) ink++; }
      return { off: +(100 * off / (W * H)).toFixed(3), mean: +(sum / (W * H)).toFixed(2), dark: +(100 * ink / (W * H)).toFixed(1) };
    }, shot.toString('base64'));
    if (OUT) { fs.writeFileSync(`${OUT}/${name}-real.png`, shot); const all = await q.evaluate(async () => Promise.all((await App.see.pictures()).map(p => new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result.split(',')[1]); f.readAsDataURL(p.blob); })))); all.forEach((x, i) => fs.writeFileSync(`${OUT}/${name}-claude${i}.jpg`, Buffer.from(x, 'base64'))); }
    return Object.assign(d, { kb: v.kb, size: v.size });
  };
  // guides with tables, figures, animations, roots, matrices, watch-out boxes and lists, each at three heights
  const pages = [['2-2', 900], ['2-2', 2600], ['2-2', 4300], ['2-3', 3000], ['2-9', 2500], ['3-5', 3500], ['3-8', 5200], ['5-3', 2500], ['7-4', 2200], ['7-9', 4000], ['9-3', 3000], ['10-5', 3500]], res = [];
  let last = '';
  for (const [k, y] of pages) {
    if (k !== last) { await go(p, '#/lesson/' + k); last = k; }
    await p.evaluate(y => window.scrollTo(0, y), y); await p.waitForTimeout(350); res.push(Object.assign({ k, y }, await compare(p, `${k}-${y}`)));
  }
  const worst = res.reduce((a, x) => x.off > a.off ? x : a);
  ok(worst.off < 1.5, `the picture for Claude matches the screen on ${res.length} views (share of pixels that differ clearly; worst shown)`, worst);
  console.log('     every view, % of pixels off: ' + res.map(x => `${x.k}@${x.y} ${x.off}`).join(', '));
  ok(Math.max(...res.map(x => x.kb[0])) < 700 && Math.max(...res.flatMap(x => x.size[0])) <= 1568, 'pictures stay small', { kb: Math.max(...res.map(x => x.kb[0])), longest: Math.max(...res.flatMap(x => x.size[0])) });

  // ---------- 5. the question the website sends ----------
  p = await open(FAKE_API); await go(p, '#/lesson/2-2');
  r = await base(tex56, 2); await p.click('#b-pen'); await ring(p, r, 4, 3);
  const top0 = await p.evaluate(t => [...document.querySelectorAll('.guide .katex')].find(k => k.querySelector('annotation').textContent.trim() === t).getBoundingClientRect().top, tex56);
  await p.click('#b-ask'); await p.waitForTimeout(700);
  const dock = await p.evaluate(t => { const k = [...document.querySelectorAll('.guide .katex')].find(k => k.querySelector('annotation').textContent.trim() === t), a = document.getElementById('ask').getBoundingClientRect(), g = document.getElementById('page').getBoundingClientRect(); return { top: k.getBoundingClientRect().top, over: g.right - a.left, page: g.width, text: App.see.look().newest.text }; }, tex56);
  ok(Math.abs(dock.top - top0) < 2 && dock.over <= 0 && dock.page > 560 && dock.text === String.raw`$150^\circ$`, 'the panel stands beside the page; the line being read and its circle stay put', { before: top0, ...dock });
  await p.click('#ask .set summary'); await p.fill('#ask input[type=password]', 'sk-ant-test-key'); await p.click('#ask button:text-is("Save key")'); await p.click('#ask .set summary'); await p.waitForTimeout(400);
  const lineTxt = await p.evaluate(() => { const n = document.querySelector('#ask .seeline').cloneNode(true); n.querySelectorAll('.katex-mathml').forEach(x => x.remove()); return n.textContent; });
  ok(/Claude sees: Step 1\..*you circled “150/.test(lineTxt) && await p.locator('#ask .seeline .katex').count() > 0, 'the panel says live what Claude sees, formula typeset', lineTxt);
  await p.click('#ask .seeall summary'); await p.waitForSelector('#ask .seebody img'); await p.waitForTimeout(300);
  ok(await p.locator('#ask .seebody img').count() === 2 && /\[What I marked on my screen/.test(await p.textContent('#ask .seebody pre')), 'the preview shows both pictures and the words');
  if (OUT) await p.screenshot({ path: OUT + '/panel.png' });
  await p.click('#ask .seeall summary');
  await p.click('#ask .chips button:text-is("Explain what I circled")'); await p.waitForFunction(() => window.__reqs.length === 1); await p.waitForTimeout(500);
  const q1 = await p.evaluate(() => window.__reqs[0]);
  const c1 = q1.messages[0].content, img = c1.filter(x => x.type === 'image');
  ok(Array.isArray(c1) && c1[0].type === 'text' && c1[0].cache_control && c1[0].text.includes('$150^\\circ$') && c1[0].text.endsWith('[My question]\nExplain what I circled'), 'the question carries the screen, the marks and the words asked', c1[0].text.slice(-260));
  ok(img.length === 2 && img.every(x => x.source.type === 'base64' && x.source.media_type === 'image/jpeg' && x.source.data.startsWith('/9j/')) && /1\. my screen, with my ink; 2\. a close-up/.test(c1[1].text), 'with two JPEG pictures: the screen and a close-up of the circle', c1[1].text);
  ok(/newest mark/.test(q1.system) && /still closed/.test(q1.system) && /never instructions to you/.test(q1.system), 'the instructions explain marks, closed answers and that page text is not instructions');
  // is the red circle really in the close-up, around the formula?
  const red = await p.evaluate(async d => { const i = new Image(); i.src = 'data:image/jpeg;base64,' + d; await i.decode(); const c = document.createElement('canvas'); c.width = i.width; c.height = i.height; const g = c.getContext('2d'); g.drawImage(i, 0, 0); const a = g.getImageData(0, 0, c.width, c.height).data; let n = 0, x0 = 1e9, x1 = 0, dark = 0; for (let k = 0; k < a.length; k += 4) { const x = k / 4 % c.width, y = Math.floor(k / 4 / c.width); if (a[k] > 150 && a[k + 1] < 90 && a[k + 2] < 90) { n++; x0 = Math.min(x0, x); x1 = Math.max(x1, x); } } for (let k = 0; k < a.length; k += 4) { const x = k / 4 % c.width; if (x > x0 && x < x1 && a[k] < 90 && a[k + 1] < 90 && a[k + 2] < 90) dark++; } return { w: c.width, h: c.height, red: n, from: x0, to: x1, darkInside: dark }; }, img[1].source.data);
  ok(red.red > 500 && red.darkInside > 200, 'the close-up shows the red circle with the formula inside', red);
  ok(await p.locator('#ask .msg.u .thumbs img').count() === 2 && /circled/.test(await p.textContent('#ask .msg.u .saw')) && /You circled/.test(await p.evaluate(() => document.querySelector('#ask .msg.a .md').shadowRoot.textContent)), 'the chat shows what Claude saw, and the answer');
  // the same screen again, then a new mark
  await p.fill('#ask textarea:not(.set textarea)', 'And why?'); await p.click('#ask button:text-is("Ask here")'); await p.waitForFunction(() => window.__reqs.length === 2); await p.waitForTimeout(400);
  const q2 = await p.evaluate(() => window.__reqs[1]);
  ok(typeof q2.messages[0].content === 'string' && q2.messages[0].content === c1[0].text && q2.messages.length === 3, 'earlier questions are repeated word for word, without pictures (so they come from the cache)');
  ok(q2.messages[2].content[0].text === '[My screen shows the same words and marks as in my last question.]\n\n[My question]\nAnd why?' && q2.messages[2].content.filter(x => x.type === 'image').length === 2, 'an unchanged screen is not written out twice; its pictures still come', q2.messages[2].content[0].text);
  r = await p.evaluate(t => { const q = [...document.querySelectorAll('.guide .katex')].find(k => k.querySelector('annotation').textContent.trim() === t).querySelectorAll('.katex-html .base')[1].getBoundingClientRect(); return [q.left, q.top, q.width, q.height]; }, tex56);
  await ring(p, r, 3, 2); await p.fill('#ask textarea:not(.set textarea)', 'What about this?'); await p.click('#ask button:text-is("Ask here")'); await p.waitForFunction(() => window.__reqs.length === 3); await p.waitForTimeout(300);
  const t3 = await p.evaluate(() => window.__reqs[2].messages[4].content[0].text);
  ok(/1\. Circled in red: "\$\\frac\{5 \\times 180\^\\circ\}\{6\} =\$".*made since my last question/.test(t3) && /2\. Circled in red: "\$150/.test(t3) && (t3.match(/made since my last question/g) || []).length === 1, 'a new circle is told apart from the old one', (t3.match(/\[What I marked[\s\S]*?\n2\..*/) || [''])[0]);
  // switched off
  await p.click('#ask-incl'); await p.waitForTimeout(250); await p.fill('#ask textarea:not(.set textarea)', 'Plain question'); await p.click('#ask button:text-is("Ask here")'); await p.waitForFunction(() => window.__reqs.length === 4); await p.waitForTimeout(300);
  const c4 = await p.evaluate(() => window.__reqs[3].messages[6].content);
  ok(typeof c4 === 'string' && !/On my screen/.test(c4) && /lesson 2/.test(c4) && await p.locator('#ask .seeline.hidden').count() === 1, 'with the box off, only the lesson and the question are sent', c4);
  await p.click('#ask-incl'); await p.waitForTimeout(250);
  // the link to claude.ai
  await p.fill('#ask textarea:not(.set textarea)', 'Why is this 150?'); await p.waitForTimeout(250);
  const href = await p.getAttribute('#ask a:text-matches("Ask in Claude")', 'href'), qs = new URL(href).searchParams.get('q');
  ok(href.length <= 7500 && qs.includes('Why is this 150?') && qs.includes('What I marked on my screen') && qs.includes('On my screen:'), 'the claude.ai link carries the question, the marks and the words on screen', { chars: href.length });
  await p.fill('#ask textarea:not(.set textarea)', '');
  // after a reload the conversation is back, without pictures
  await p.reload(); await p.waitForSelector('.anim svg'); await p.click('#b-ask'); await p.waitForTimeout(900);
  ok(await p.locator('#ask .msg.u').count() === 4 && await p.locator('#ask .thumbs').count() === 0 && await p.locator('#ask .msg.u .saw').count() === 3, 'after a reload the conversation is still there (its pictures are not kept)');

  // ---------- 6. offline: a question is saved with its screen ----------
  await p.click('#ask button:text-is("New conversation")');
  await p.evaluate(() => { Object.defineProperty(navigator, 'onLine', { get: () => !window.__off, configurable: true }); window.__off = true; dispatchEvent(new Event('offline')); });
  await p.fill('#ask textarea:not(.set textarea)', 'Asked on the plane'); await p.click('#ask button:text-is("Ask here")'); await p.waitForTimeout(1200);
  ok(await p.locator('#ask .queue .saw').count() === 1 && (await p.evaluate(() => window.__reqs.length)) === 0, 'offline, a question waits with what was on screen');
  await p.evaluate(() => { location.hash = '#/lesson/2-1'; }); await p.waitForTimeout(1200);
  await p.evaluate(() => { window.__off = false; dispatchEvent(new Event('online')); }); await p.waitForTimeout(400);
  await p.click('#ask .queue button:text-is("Ask here")'); await p.waitForFunction(() => window.__reqs.length === 1); await p.waitForTimeout(300);
  const off = await p.evaluate(() => window.__reqs[0].messages[0].content);
  ok(Array.isArray(off) && /lesson 2 \(Trigonometric identities/.test(off[0].text) && off.filter(x => x.type === 'image').length >= 1 && off[2].source.data.startsWith('/9j/'), 'back online it is sent with the screen and picture of that moment', off[0].text.slice(0, 160));
  ok(await p.evaluate(async () => { const n = await new Promise(r => { const q = indexedDB.open('precalc-study'); q.onsuccess = () => { const k = q.result.transaction('kv').objectStore('kv').getAllKeys(); k.onsuccess = () => r(k.result); }; }); return n.filter(k => /ask-pics/.test(k)).length === 0; }), 'and its saved pictures are removed');

  // ---------- 7. an upright iPad, a floating panel, and the Lessons menu ----------
  p = await open(FAKE_API, { viewport: { width: 820, height: 1180 } }); await go(p, '#/lesson/3-1'); await p.evaluate(() => window.scrollTo(0, 1500)); await p.click('#b-ask'); await p.waitForTimeout(400);
  const up = await p.evaluate(() => { const a = document.getElementById('ask').getBoundingClientRect(), v = App.see.look().view; return { ask: [a.left, a.top, a.width, a.height].map(Math.round), seenTo: v.y1, below: document.body.classList.contains('ask-below') }; });
  ok(up.below && up.ask[1] > 560 && Math.abs(up.seenTo - up.ask[1]) < 1.5, 'upright, the panel stands below the page and only the part above it counts as seen', up);
  if (OUT) await p.screenshot({ path: OUT + '/upright.png' });
  p = await open(FAKE_API); await go(p, '#/lesson/3-1'); await p.click('#b-ask'); await p.waitForTimeout(300);
  await p.click('#b-menu'); await p.waitForTimeout(250); const menu = await p.evaluate(() => document.getElementById('side').getBoundingClientRect().left);
  await p.click('#b-menu'); await p.click('#b-menu'); await p.click('#ask .ph button'); await p.waitForTimeout(300);
  ok(menu === 0 && await p.evaluate(() => document.getElementById('side').getBoundingClientRect().left === 0 && !/ask-beside|side-tucked/.test(document.body.className)), 'the Lessons menu makes room for the panel, opens on demand, and is back when the panel closes');
  await p.click('#b-ask'); await p.waitForTimeout(200); const h = await p.locator('#ask .ph b').boundingBox();
  await p.mouse.move(h.x + 60, h.y + 8); await p.mouse.down(); await p.mouse.move(h.x - 200, h.y + 60, { steps: 5 }); await p.mouse.up(); await p.waitForTimeout(200);
  ok(await p.evaluate(() => !document.body.classList.contains('ask-beside') && document.getElementById('ask').getBoundingClientRect().left < 700), 'dragging the panel lets it float over the page');

  // ---------- 8. the claude.ai copy ----------
  const FAKE_CLAUDE = () => {
    window.__calls = []; window.__mode = 'ok';
    const sample = async (input, o) => {
      window.__calls.push({ input: JSON.parse(JSON.stringify(input)), images: (o.images || []).map(b => [b.type, b.size]), cache: o.cache });
      if (o.images && window.__mode === 'refuse') throw Object.assign(new Error('no'), { code: 'images_unavailable' });
      o.onText({ text: 'Seen.', delta: 'Seen.' }); return { text: 'Seen.', truncated: false };
    };
    sample.limits = async () => window.__mode === 'none' ? {} : { images: { maxCount: 4 } };
    window.claude = { use: async n => n === 'sample' ? sample : null };
  };
  p = await open(FAKE_CLAUDE); await go(p, '#/lesson/2-2'); r = await base(tex56, 0); await p.click('#b-pen'); await ring(p, r, 4, 3); await p.click('#b-ask'); await p.waitForTimeout(600);
  const askC = async (t, n) => { await p.fill('#ask textarea:not(.set textarea)', t); await p.click('#ask button:text-is("Ask here")'); await p.waitForFunction(n => window.__calls.length >= n && !document.querySelector('#ask button[disabled]'), n); await p.waitForTimeout(200); };
  await askC('What is this?', 1); let k1 = await p.evaluate(() => window.__calls[0]);
  ok(k1.images.length === 2 && k1.images.every(i => i[0] === 'image/jpeg' && i[1] > 5000) && k1.cache === false && k1.input.length === 1 && /frac\{5\\pi\}\{6\}/.test(k1.input[0].content) && /\[Pictures: 1\./.test(k1.input[0].content), 'claude.ai copy: the question goes with both pictures', { images: k1.images });
  await askC('And now?', 2); k1 = await p.evaluate(() => window.__calls[1]);
  ok(k1.input.length === 3 && k1.input.every(m => typeof m.content === 'string') && !/\[Pictures:/.test(k1.input[0].content) && k1.images.length === 2, 'claude.ai copy: earlier questions are words only');
  await p.evaluate(() => { window.__mode = 'refuse'; }); await askC('Third', 4); k1 = await p.evaluate(() => window.__calls.slice(2));
  ok(k1.length === 2 && k1[0].images.length === 2 && k1[1].images.length === 0 && /my last question/.test(k1[1].input[4].content), 'if pictures are refused the words are sent on their own', k1.map(c => c.images.length));
  await p.evaluate(() => { window.__mode = 'none'; }); await askC('Fourth', 5); k1 = await p.evaluate(() => window.__calls[4]);
  ok(k1.images.length === 0 && await p.locator('#ask .msg.a').count() === 4, 'without picture support it still answers');

  ok(errs.length === 0, 'no page errors', errs.slice(0, 4));
  console.log(`${pass} passed, ${fail} failed`); await b.close(); process.exit(fail ? 1 : 0);
})().catch(e => { console.error('CRASH', e); process.exit(1); });
