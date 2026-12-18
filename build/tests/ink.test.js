// Ink: strokes stay pinned to what they were drawn on, survive reloads, don't press links,
// and ink saved by the first version is converted. node tests/ink.test.js [baseURL]
const { chromium } = require(__dirname + '/../tools/node_modules/playwright-core');
const BASE = process.argv[2] || 'http://localhost:8765/';
let pass = 0, fail = 0;
const ok = (c, msg, extra) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + msg + (extra !== undefined ? '  ' + JSON.stringify(extra) : '')); };

// red pixels of the ink canvas inside a box (client coordinates)
const redIn = (p, box) => p.evaluate(b => {
  const cv = document.getElementById('ink'), dpr = window.devicePixelRatio || 1;
  const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; c.getContext('2d').drawImage(cv, 0, 0);
  const x = Math.max(0, Math.round(b.x * dpr)), y = Math.max(0, Math.round(b.y * dpr)), w = Math.round(b.w * dpr), h = Math.round(b.h * dpr);
  if (w <= 0 || h <= 0 || y >= cv.height) return 0;
  const d = c.getContext('2d').getImageData(x, y, Math.min(w, cv.width - x), Math.min(h, cv.height - y)).data; let n = 0;
  for (let i = 0; i < d.length; i += 4) if (d[i] > 150 && d[i + 1] < 90 && d[i + 2] < 90 && d[i + 3] > 100) n++;
  return n;
}, box);
const figRect = (p, i) => p.evaluate(i => { const r = document.querySelectorAll('.guide figure')[i].getBoundingClientRect(); return { x: r.left, y: r.top, w: r.width, h: r.height }; }, i);

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1180, height: 820 } });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push('pageerror ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('console ' + m.text()); });
  await p.goto(BASE + '#/lesson/2-3'); await p.waitForSelector('.anim svg'); await p.waitForTimeout(800);
  ok(await p.evaluate(() => KV.backend()) === 'indexeddb', 'ink and chats are stored in IndexedDB');
  // the canvas matches the window exactly (not 100vh)
  const cvs = await p.evaluate(() => { const c = document.getElementById('ink'); return [c.style.width, c.style.height, innerWidth + 'px', innerHeight + 'px']; });
  ok(cvs[0] === cvs[2] && cvs[1] === cvs[3], 'ink canvas is sized to the visible window', cvs);

  // draw a red line across the middle of the 2nd figure
  await p.evaluate(() => document.querySelectorAll('.guide figure')[1].scrollIntoView({ block: 'center' })); await p.waitForTimeout(400);
  await p.click('#b-pen'); await p.waitForTimeout(200);
  let f = await figRect(p, 1);
  const y = f.y + f.h * 0.5;
  await p.mouse.move(f.x + f.w * 0.2, y); await p.mouse.down(); await p.mouse.move(f.x + f.w * 0.8, y, { steps: 25 }); await p.mouse.up();
  await p.waitForTimeout(400);
  const band = f => ({ x: f.x + f.w * 0.3, y: f.y + f.h * 0.5 - 6, w: f.w * 0.4, h: 12 });
  ok(await redIn(p, band(f)) > 50, 'stroke drawn across the figure', await redIn(p, band(f)));
  const saved = await p.evaluate(() => KV.get('ink:2-3/guide', []));
  ok(saved.length === 1 && /^fig:/.test(saved[0].a), 'stroke saved and pinned to the figure', saved.map(s => s.a));

  // an "Answer" toggle opening above the figure pushes it down: the stroke must follow
  await p.click('#inkbar button:text-is("Done")');
  await p.evaluate(() => { const d = document.querySelectorAll('.guide details.ans'); for (const x of d) { if (x.getBoundingClientRect().top < document.querySelectorAll('.guide figure')[1].getBoundingClientRect().top) x.open = true; } });
  await p.evaluate(() => document.querySelectorAll('.guide figure')[1].scrollIntoView({ block: 'center' })); await p.waitForTimeout(500);
  f = await figRect(p, 1);
  ok(await redIn(p, band(f)) > 50, 'stroke follows the figure after content above it changes', await redIn(p, band(f)));

  // turn the iPad (portrait): the figure gets narrower; the stroke scales with it
  await p.setViewportSize({ width: 744, height: 1133 }); await p.waitForTimeout(300); // iPad mini portrait: narrower column
  await p.evaluate(() => document.querySelectorAll('.guide figure')[1].scrollIntoView({ block: 'center' })); await p.waitForTimeout(500);
  f = await figRect(p, 1);
  const portraitRed = await redIn(p, band(f));
  ok(portraitRed > 40, 'stroke stays on the figure after rotating to portrait', { red: portraitRed, figW: Math.round(f.w) });
  ok(await redIn(p, { x: 0, y: f.y - 200, w: 744, h: 150 }) === 0, 'no stray ink above the figure after rotating');

  // reload: stroke comes back in the same place
  await p.setViewportSize({ width: 1180, height: 820 });
  await p.reload(); await p.waitForSelector('.anim svg'); await p.waitForTimeout(600);
  await p.evaluate(() => document.querySelectorAll('.guide figure')[1].scrollIntoView({ block: 'center' })); await p.waitForTimeout(500);
  f = await figRect(p, 1);
  ok(await redIn(p, band(f)) > 50, 'stroke restored after reload', await redIn(p, band(f)));

  // a stroke that starts on an "Answer" toggle must not open it
  await p.click('#b-pen'); await p.waitForTimeout(200);
  const sum = await p.evaluate(() => { const d = [...document.querySelectorAll('.guide details.ans')].find(x => !x.open); d.scrollIntoView({ block: 'center' }); const r = d.querySelector('summary').getBoundingClientRect(); d.id = 'tgt'; return { x: r.left + 20, y: r.top + r.height / 2 }; });
  await p.waitForTimeout(200);
  await p.mouse.move(sum.x, sum.y); await p.mouse.down(); await p.mouse.move(sum.x + 60, sum.y + 5, { steps: 5 }); await p.mouse.up();
  await p.waitForTimeout(200);
  ok(await p.evaluate(() => !document.getElementById('tgt').open), 'drawing over an Answer toggle does not open it');
  // ...and after Done, tapping it works again
  await p.click('#inkbar button:text-is("Done")');
  await p.click('#tgt summary'); await p.waitForTimeout(100);
  ok(await p.evaluate(() => document.getElementById('tgt').open), 'with the pen off, the toggle opens normally');

  // eraser + undo
  await p.evaluate(() => document.querySelectorAll('.guide figure')[1].scrollIntoView({ block: 'center' })); await p.waitForTimeout(400);
  await p.click('#b-pen'); await p.click('#inkbar button:text-is("⌫ Eraser")');
  f = await figRect(p, 1);
  await p.mouse.move(f.x + f.w * 0.5, f.y + f.h * 0.5 - 30); await p.mouse.down(); await p.mouse.move(f.x + f.w * 0.5, f.y + f.h * 0.5 + 30, { steps: 10 }); await p.mouse.up();
  await p.waitForTimeout(300);
  ok(await redIn(p, band(f)) === 0, 'eraser removes the stroke');
  await p.click('#inkbar button:text-is("↶ Undo")'); await p.waitForTimeout(300);
  ok(await redIn(p, band(f)) > 50, 'undo brings it back');
  await p.click('#inkbar button:text-is("Done")');

  // ink saved by the first version (page coordinates in localStorage) is converted
  await p.evaluate(() => { localStorage.setItem('ink:2-4/guide', JSON.stringify([{ c: '#c62828', w: 3, t: 'pen', p: [100, 700, 400, 700] }])); });
  await p.goto(BASE + '#/lesson/2-4'); await p.reload(); await p.waitForSelector('.anim svg'); await p.waitForTimeout(2200);
  const conv = await p.evaluate(async () => ({ ls: localStorage.getItem('ink:2-4/guide'), kv: await KV.get('ink:2-4/guide', []) }));
  ok(conv.ls === null && conv.kv.length === 1 && conv.kv[0].a, 'old ink moved from localStorage and pinned to a block', conv.kv.map(s => s.a));

  // drawing over a video: iframes ignore the pointer while the pen is on
  await p.goto(BASE + '#/lesson/2-2/videos'); await p.waitForTimeout(400);
  await p.click('#b-pen');
  ok(await p.evaluate(() => { const fr = document.createElement('iframe'); fr.className = 't'; document.querySelector('.vid').append(fr); return getComputedStyle(fr).pointerEvents; }) === 'none', 'videos let the pen draw over them while drawing');

  ok(errs.length === 0, 'no page errors', errs.slice(0, 5));
  console.log(`ink tests: ${pass} passed, ${fail} failed`);
  await b.close(); process.exit(fail ? 1 : 0);
})();
