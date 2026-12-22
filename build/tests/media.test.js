// Unit packs: make a pack (media/mkres.js + media/mkpack.py) from made-up videos for every unit 2
// video, import it, then use it with the network off: play, resume, speed, captions, transcript,
// search, quizzes, the service worker's byte ranges, removing, and a damaged pack.
// node tests/media.test.js   (needs ffmpeg and Chrome; CHROME=... for another Chrome)
const { chromium } = require(__dirname + '/../tools/node_modules/playwright-core');
const fs = require('fs'), path = require('path'), cp = require('child_process');
const B = path.join(__dirname, '..'), W = '/tmp/media-test', PORT = 8768, BASE = `http://localhost:${PORT}/`;
const SRC = process.env.SRC || path.join(B, 'app');
let pass = 0, fail = 0;
const ok = (c, msg, extra) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + msg + (extra !== undefined ? '  ' + JSON.stringify(extra).slice(0, 300) : '')); };
const sh = (cmd, args) => cp.execFileSync(cmd, args, { stdio: ['ignore', 'pipe', 'inherit'] }).toString();

// ---------- a made-up unit 2 download folder ----------
fs.rmSync(W, { recursive: true, force: true }); fs.mkdirSync(W + '/dl', { recursive: true });
const course = JSON.parse(fs.readFileSync(path.join(SRC, 'data/course.json')));
const clip = W + '/clip.mp4';
sh('ffmpeg', ['-v', 'error', '-f', 'lavfi', '-i', 'testsrc=size=640x360:rate=25:duration=12', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=12',
  '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', '-movflags', '+faststart', clip]);
const vids = [];
course.units[1].lessons.forEach((l, li) => {
  const d = `${W}/dl/Lesson ${String(li + 1).padStart(2, '0')} - ${l.title}`; fs.mkdirSync(d, { recursive: true });
  l.items.filter(i => i.kind === 'video').forEach(v => {
    const n = String(vids.length + 1).padStart(2, '0'), base = `${d}/${n} - ${v.title.replace(/[:/]/g, '-')}`;
    fs.copyFileSync(clip, base + '.mp4');
    const word = vids.length === 4 ? 'zebra crossing' : 'unit circle';
    fs.writeFileSync(base + '.en.srt', `1\r\n00:00:00,500 --> 00:00:03,000\r\nHello, this is video ${n}.\r\n\r\n2\r\n00:00:03,000 --> 00:00:06,000\r\nWe look at the ${word}.\r\n\r\n3\r\n00:00:08,000 --> 00:00:11,000\r\nA new paragraph after a pause.\r\n`);
    fs.writeFileSync(base + ' - Transcript.txt', `${v.title}\nYouTube: https://www.youtube.com/watch?v=${v.yt}\n====\n[0:00] Hello\n`);
    vids.push({ ...v, lesson: l.key });
  });
});
sh('node', [path.join(B, 'media/mkres.js'), path.join(__dirname, 'fixtures/res'), W + '/res']);
console.log(sh('python3', ['-I', path.join(B, 'media/mkpack.py'), '--unit', '2', '--src', W + '/dl', '--res', W + '/res', '--course', path.join(SRC, 'data/course.json'), '--out', W + '/pack.zip']).trim());
// a copy with one byte changed inside the first video
const bad = Buffer.from(fs.readFileSync(W + '/pack.zip')); bad[5000] ^= 0xff; fs.writeFileSync(W + '/bad.zip', bad);

(async () => {
  cp.execSync(`cp -rL ${SRC} ${W}/site`);
  const srv = cp.spawn('python3', ['-m', 'http.server', String(PORT)], { cwd: W + '/site', stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const ctx = await b.newContext({ viewport: { width: 1180, height: 820 } });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push('pageerror ' + e.message));
  let switching = false;
  p.on('console', m => { if (m.type() === 'error' && !/favicon|youtube/i.test(m.text()) && !(switching && /files\.json\?fresh=/.test(m.location().url))) { errs.push('console ' + m.text() + ' ' + m.location().url + ' (after check ' + (pass + fail) + ')'); } });
  const until = async (fn, ms = 20000, arg) => { const t0 = Date.now(); let v; while (Date.now() - t0 < ms) { v = await p.evaluate(fn, arg).catch(() => null); if (v) return v; await p.waitForTimeout(200); } return v; };
  try {
    await p.goto(BASE); await p.waitForTimeout(1200);
    ok(await until(() => App.offline.total && App.offline.done === App.offline.total, 120000), 'the app saves itself for offline first');
    ok(await p.locator('#packcard').count() === 1, 'home shows the unit pack card');
    // import the damaged copy first: nothing may count as saved
    await p.setInputFiles('#packcard input[type=file]', W + '/bad.zip');
    const e1 = await until(() => !Media.job.running && Media.job.error);
    ok(/damaged/.test(e1 || '') && !(await p.evaluate(() => Media.has(2))), 'a damaged pack is refused, and the unit does not count as saved', e1);
    ok(await p.locator('#packcard .err').count() === 1, 'the refusal is shown on the card');
    // the real one
    await p.setInputFiles('#packcard input[type=file]', W + '/pack.zip');
    ok(await until(() => Media.has(2) && !Media.job.running, 60000), 'the pack imports');
    const n = await p.evaluate(async () => (await (await caches.open('precalc-media')).keys()).length);
    ok(n === vids.length * 3 + 4 + 1, 'every file of the pack is in the media cache', { n, want: vids.length * 3 + 5 });
    ok(await p.locator('.unitcard.haspack').count() === 1 && await p.locator('#side a.unitlink').count() === 1, 'home and sidebar link the unit 2 pack');

    // offline from here on
    await p.reload(); await p.waitForTimeout(800);
    ok(await p.evaluate(() => !!navigator.serviceWorker.controller), 'service worker controls the page');
    await ctx.setOffline(true);
    const v0 = vids[0];
    await p.goto(BASE + '#/lesson/2-1/videos'); await p.waitForTimeout(800);
    ok(await p.locator('.vid .poster').count() === 2, 'lesson 2-1 shows its 2 videos as saved', await p.locator('.vid .poster').count());
    ok(await until(() => /^url\("blob:/.test(document.querySelector('.vid .poster').style.backgroundImage)), 'the poster picture loads from the pack');
    await p.locator('.vid .poster').first().click();
    const played = await until(() => { const v = document.querySelector('.vid video'); return v && v.readyState >= 2 && v.currentTime > 0.6 && v.currentTime; }, 15000);
    ok(played, 'the video plays with the network off', played);
    ok(await p.evaluate(() => document.querySelector('.vid video').textTracks.length === 1), 'it has an English captions track');
    await p.locator('.vtools button', { hasText: '1.5×' }).click();
    ok(await p.evaluate(() => document.querySelector('.vid video').playbackRate) === 1.5, 'speed 1.5× applies');
    await p.locator('.vtools button', { hasText: 'CC captions' }).click();
    ok(await p.evaluate(() => document.querySelector('.vid video').textTracks[0].mode) === 'showing', 'CC turns captions on');
    await p.locator('.vtools button', { hasText: 'Transcript' }).click();
    const rows = await until(() => document.querySelectorAll('.tx p').length);
    ok(rows === 2, 'the transcript splits into paragraphs at the pause', rows);
    await p.locator('.tx p').nth(1).locator('.ts').click(); await p.waitForTimeout(700);
    const t = await p.evaluate(() => document.querySelector('.vid video').currentTime);
    ok(t >= 7.9 && t < 10, 'tapping a time in the transcript jumps there', t);
    ok(await until(() => document.querySelector('.tx p.cur') && document.querySelector('.tx p.cur').dataset.k === '1'), 'the current paragraph is highlighted');
    await p.evaluate(() => document.querySelector('.vid video').pause()); await p.waitForTimeout(300);
    const pos = await p.evaluate(yt => JSON.parse(localStorage.getItem('vpos:' + yt)), v0.yt);
    // Ask Claude on a video: where it stands, what was said, and the frame itself in the picture (the test clip is colourful)
    const sv = await p.evaluate(async () => {
      const v = document.querySelector('.vid video'); v.scrollIntoView({ block: 'center' }); await new Promise(r => setTimeout(r, 200));
      const o = App.see.look(), ps = await App.see.pictures(o), i = await createImageBitmap(ps[0].blob), r = v.getBoundingClientRect(), k = i.width / (o.view.x1 - o.view.x0), c = document.createElement('canvas'); c.width = c.height = 40;
      const g = c.getContext('2d'); g.drawImage(i, (r.left - o.view.x0) * k, (r.top - o.view.y0) * k, r.width * k, r.height * k, 0, 0, 40, 40); const a = g.getImageData(0, 0, 40, 40).data, seen = new Set(); for (let q = 0; q < a.length; q += 4) seen.add([a[q] >> 6, a[q + 1] >> 6, a[q + 2] >> 6].join());
      return { text: o.now, colours: seen.size };
    });
    ok(/The video is paused at 0:0\d+ of 0:12\. Said in the last 40 seconds: ".*unit circle/.test(sv.text) && sv.colours > 8, 'Ask Claude gets the time, the last words said and the video frame', sv);
    ok(pos >= 7, 'the place you stopped is saved', pos);
    // double-tap the left or right side to go back 10 s (finger taps through CDP touch, then a mouse double-click)
    await p.evaluate(() => { document.querySelector('.vid video').scrollIntoView({ block: 'center' }); }); await p.waitForTimeout(300);
    const box = await p.locator('.vid video').boundingBox();
    const at = fx => ({ x: box.x + box.width * fx, y: box.y + box.height / 2 });
    const setT = s => p.evaluate(s => { const v = document.querySelector('.vid video'); v.pause(); v.currentTime = s; }, s).then(() => p.waitForTimeout(250));
    const vt = () => p.evaluate(() => document.querySelector('.vid video').currentTime);
    // a second CDP session for touch; it must also say "offline", or Chrome treats the page as online again after a reload
    const net = offline => cdp.send('Network.emulateNetworkConditions', { offline, latency: 0, downloadThroughput: -1, uploadThroughput: -1 });
    const cdp = await ctx.newCDPSession(p); await cdp.send('Network.enable'); await net(true); await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true });
    const tap = async pt => { await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [pt] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
    await p.evaluate(() => { window._pt = []; document.querySelector('.vid video').addEventListener('pointerup', e => window._pt.push(e.pointerType)); });
    await setT(11.5); await tap(at(0.2)); await p.waitForTimeout(120); await tap(at(0.2)); await p.waitForTimeout(150);
    let t2 = await vt(); const fxShown = await p.locator('.vid .skipfx.left').count();
    ok(t2 > 1.3 && t2 < 1.7 && fxShown === 1, 'a finger double-tap on the left side goes back 10 s and shows "⟲ 10 s"', { t: t2, fxShown, types: await p.evaluate(() => window._pt) });
    await setT(11.5); await tap(at(0.8)); await p.waitForTimeout(120); await tap(at(0.8)); await p.waitForTimeout(150);
    t2 = await vt(); ok(t2 > 1.3 && t2 < 1.7 && await p.locator('.vid .skipfx.right').count() === 1, 'a finger double-tap on the right side also goes back 10 s (Chrome\'s own +10 s double-tap is blocked)', t2);
    await setT(4); await tap(at(0.2)); await p.waitForTimeout(120); await tap(at(0.2)); await p.waitForTimeout(150);
    t2 = await vt(); ok(t2 < 0.1, 'it stops at the start instead of going below 0', t2);
    await setT(11.5); await tap(at(0.2)); await p.waitForTimeout(600); await tap(at(0.2)); await p.waitForTimeout(150);
    t2 = await vt(); ok(Math.abs(t2 - 11.5) < 0.05, 'two slow taps do not skip', t2);
    const fxNone = () => p.waitForTimeout(900).then(() => p.locator('.vid .skipfx').count());
    await fxNone(); await setT(11.5); await tap(at(0.5)); await p.waitForTimeout(120); await tap(at(0.5)); await p.waitForTimeout(150);
    t2 = await vt(); ok(t2 >= 11.4 && await p.locator('.vid .skipfx').count() === 0, 'a double-tap in the middle (the play button) does not skip back', t2);
    await fxNone(); await setT(11.5); const bar = { x: box.x + box.width * 0.2, y: box.y + box.height - 20 };
    await tap(bar); await p.waitForTimeout(120); await tap(bar); await p.waitForTimeout(150);
    ok(await p.locator('.vid .skipfx').count() === 0, 'a double-tap on the control bar is left to the controls');
    await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: false });
    await fxNone(); await setT(11.5); await p.mouse.dblclick(at(0.8).x, at(0.8).y); await p.waitForTimeout(300);
    t2 = await vt(); ok(t2 >= 11.4 && await p.locator('.vid .skipfx').count() === 0, 'a mouse double-click keeps its usual meaning (no skip)', t2);
    if (await p.evaluate(() => !!document.fullscreenElement)) { await p.evaluate(() => document.exitFullscreen()); await p.waitForTimeout(300); }
    await p.evaluate(() => document.querySelector('.vid video').pause());
    await p.evaluate(() => { const v = document.querySelector('.vid video'); v.currentTime = v.duration - 0.3; return v.play(); }).catch(() => {});
    ok(await until(yt => localStorage.getItem('vdone:' + yt) === 'true', 8000, v0.yt), 'watching to the end marks the video watched');

    // with Draw on: a tap presses the video, a stroke draws on it
    await p.evaluate(yt => { localStorage.removeItem('vpos:' + yt); }, v0.yt);
    await p.goto(BASE + '#/lesson/2-2/videos'); await p.waitForTimeout(300); await p.goto(BASE + '#/lesson/2-1/videos'); await p.waitForTimeout(600);
    await p.click('#b-pen'); await p.waitForTimeout(150);
    const strokes = () => p.evaluate(() => App.ink._state().strokes.length), state = () => p.evaluate(() => { const v = document.querySelector('.vid video'); return v && { paused: v.paused, t: v.currentTime }; });
    const pen = (type, x, y) => p.evaluate(([type, x, y]) => document.elementFromPoint(x, y).dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, pointerId: 9, pointerType: 'pen', isPrimary: true, clientX: x, clientY: y, buttons: type === 'pointerup' ? 0 : 1 })), [type, x, y]);
    const penTap = async (x, y) => { await pen('pointerdown', x, y); await pen('pointermove', x + 1, y + 1); await pen('pointerup', x + 1, y + 1); };
    const penLine = async (x, y, dx, dy) => { await pen('pointerdown', x, y); for (let i = 1; i <= 10; i++) await pen('pointermove', x + dx * i / 10, y + dy * i / 10); await pen('pointerup', x + dx, y + dy); };
    const mid = async sel => { await p.locator(sel).first().evaluate(n => n.scrollIntoView({ block: 'center' })); await p.waitForTimeout(250); const q = await p.locator(sel).first().boundingBox(); return { x: q.x + q.width / 2, y: q.y + q.height / 2, w: q.width, h: q.height, left: q.x, top: q.y }; };
    let c = await mid('.vid .poster'); await penTap(c.x, c.y);
    ok(await until(() => { const v = document.querySelector('.vid video'); return v && !v.paused && v.currentTime > 0.3; }, 10000) && await strokes() === 0, 'with Draw on, a Pencil tap on a saved video starts it and leaves no dot', await state());
    c = await mid('.vid video'); await penTap(c.x, c.y); await p.waitForTimeout(250); const st1 = await state();
    await penTap(c.x, c.y); await p.waitForTimeout(250); const st2 = await state();
    ok(st1.paused && !st2.paused && await strokes() === 0, 'a tap pauses it, another tap plays it', { st1, st2 });
    await p.mouse.click(c.x, c.y); await p.waitForTimeout(250); const st3 = await state(); ok(st3.paused && await strokes() === 0, 'a mouse click with Draw on presses it once, not twice', st3);
    await p.evaluate(() => { document.querySelector('.vid video').currentTime = 11.5; }); await p.waitForTimeout(250);
    await penLine(c.left + c.w * 0.15, c.y - 40, 80, 10); await penLine(c.left + c.w * 0.15, c.y, 80, -10); await p.waitForTimeout(250); const st4 = await state();
    ok(await strokes() === 2 && st4.paused && Math.abs(st4.t - 11.5) < 0.1, 'moving the Pencil over the paused video draws; two quick strokes do not skip back 10 s', { ...st4, strokes: await strokes() });
    await penTap(c.left + c.w * 0.15 + 40, c.y - 30); await p.waitForTimeout(200); ok(await strokes() === 3 && (await state()).paused, 'a dot right after writing on the video is ink, not a press');
    await p.waitForTimeout(1300); await penLine(c.x, c.top + c.h - 18, 60, 0); await p.waitForTimeout(200); ok(await strokes() === 3, 'the time bar at the bottom of the video is left to the video');
    await setT(11.5); await penTap(c.left + c.w * 0.2, c.y + 40); await p.waitForTimeout(100); await penTap(c.left + c.w * 0.2, c.y + 40); await p.waitForTimeout(200); const st5 = await state();
    ok(st5.t > 1.2 && st5.t < 2 && st5.paused && await strokes() === 3, 'two quick Pencil taps on a side go back 10 s with Draw on too', st5);
    await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: true }); await p.evaluate(yt => { localStorage.removeItem('vpos:' + yt); }, vids[1].yt);
    c = await mid('.vid .poster'); await tap({ x: c.x, y: c.y });
    ok(await until(() => { const v = document.querySelectorAll('.vid')[1].querySelector('video'); return v && !v.paused; }, 10000) && await strokes() === 3, 'with Draw on, a finger tap on a video starts it');
    await p.evaluate(() => document.querySelectorAll('.vid video').forEach(v => v.pause()));
    await p.click('#inkbar button:has-text("Pencil only")'); await p.waitForTimeout(100);
    await p.goto(BASE + '#/lesson/2-2/videos'); await p.waitForTimeout(600); c = await mid('.vid .poster');
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: c.x - 60, y: c.y }] }); for (let i = 1; i <= 8; i++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: c.x - 60 + i * 12, y: c.y + i }] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); await p.waitForTimeout(200);
    const drawn = await strokes(), y0 = await p.evaluate(() => scrollY); await tap({ x: c.x, y: c.y });
    ok(drawn === 1 && await until(() => { const v = document.querySelector('.vid video'); return v && !v.paused; }, 10000) && await strokes() === 1, 'with "Finger draws", a finger stroke draws on the video and a finger tap still starts it', { drawn, y0 });
    await p.click('#inkbar button:has-text("Finger draws")'); await cdp.send('Emulation.setTouchEmulationEnabled', { enabled: false });
    await p.evaluate(() => document.querySelectorAll('.vid video').forEach(v => v.pause())); await p.click('#inkbar button:text-is("Done")');

    // the service worker answers byte ranges from the pack
    const r = await p.evaluate(async yt => { const x = await fetch(`media/u2/v/${yt}.mp4`, { headers: { Range: 'bytes=100-199' } }); return [x.status, (await x.arrayBuffer()).byteLength, x.headers.get('content-range')]; }, v0.yt);
    ok(r[0] === 206 && r[1] === 100 && /^bytes 100-199\//.test(r[2]), 'service worker: a byte range of a saved video', r);

    // practice tab: offline article and quiz
    await p.goto(BASE + '#/lesson/2-3/practice'); await p.waitForTimeout(500);
    ok(await p.locator('.item a', { hasText: 'Read offline' }).count() === 1, 'the Khan Academy article item gets "Read offline"');
    ok(await p.locator('.item', { hasText: 'Test quiz' }).count() === 1, 'the lesson lists the quiz attached to it');
    ok(await p.locator('.tabs button', { hasText: 'Practice & articles' }).textContent().then(s => /\((\d+)\)/.exec(s)[1] === String(course.units[1].lessons[2].items.filter(i => i.kind !== 'video').length + 2)), 'the tab count includes the pack items');
    await p.goto(BASE + '#/res/2/tquiz'); await p.waitForTimeout(600);
    ok(await p.locator('.guide .q').count() === 3 && await p.locator('.guide .katex').count() > 3, 'the quiz page shows 3 questions with typeset math');
    ok(await p.locator('figure.tri svg polygon').count() === 1, 'the triangle figure is drawn');
    const q1 = p.locator('.q').nth(0), q2 = p.locator('.q').nth(1), q3 = p.locator('.q').nth(2);
    await q1.locator('.ch').nth(0).click(); await q1.locator('.check').click();
    ok(/Not this one/.test(await q1.locator('.fb').textContent()), 'a wrong single choice says so');
    await q1.locator('.ch').nth(1).click(); await q1.locator('.check').click();
    ok(/Right/.test(await q1.locator('.fb').textContent()) && await q1.evaluate(n => n.classList.contains('right')), 'the right choice is marked right');
    await q2.locator('.ch').nth(0).click(); await q2.locator('.check').click();
    ok(/Almost: 1 of the 2/.test(await q2.locator('.fb').textContent()), '"select all" with one of two picked says there are more', await q2.locator('.fb').textContent());
    await q2.locator('.ch').nth(1).click(); await q2.locator('.check').click();
    ok(/found all 2/.test(await q2.locator('.fb').textContent()), 'both picked: right');
    await q3.locator('.mark button[data-m="0"]').click();
    ok(/1 missed/.test(await p.locator('.scorebar').textContent()) && /2 right/.test(await p.locator('.scorebar').textContent()), 'the score bar counts right and missed', await p.locator('.scorebar').textContent());
    await p.reload(); await p.waitForTimeout(800);
    ok(/2 right/.test(await p.locator('.scorebar').textContent()) && await p.locator('.q.wrong').count() === 1, 'scores survive a reload (offline)');
    // what Ask Claude gets on a quiz: formulas in TeX, the picks made, and no answer that is still closed
    const see = () => p.evaluate(async () => { const o = App.see.look(), ps = await App.see.pictures(o); return { text: o.text, place: o.place, kb: ps.map(x => Math.round(x.blob.size / 1024)) }; });
    let sq = await see();
    ok(sq.text.includes('Which number is $\\frac{\\pi}{2}$ rounded') && /\[The learner has this question right\]/.test(sq.text) && !/half of it is about/.test(sq.text) && /still closed/.test(sq.text) && sq.place.key === 'res/2/tquiz' && sq.kb.length === 1, 'Ask Claude reads the quiz: formulas as TeX, the score, closed answers left out', { place: sq.place.key, kb: sq.kb });
    await p.locator('.q').nth(0).locator('.ch').nth(2).click(); sq = await see();
    ok(/\[x\] \(chosen, not checked yet\) C\. \$6\.28\$/.test(sq.text), 'and the choice picked but not checked yet');
    // the moving grid, and tapping a point
    await p.goto(BASE + '#/res/2/tplane'); await p.waitForTimeout(600);
    const pl = () => p.evaluate(() => { const b = document.querySelector('.plane'), d = b.querySelector('.pl-move line.re'); return { step: b.dataset.step, cap: b.querySelector('.pl-cap.on').textContent.slice(0, 13), re: ['x1', 'y1', 'x2', 'y2'].map(a => Math.round(d.getAttribute(a))) }; });
    const g0 = await pl(); await p.click('.pl-ctl button[aria-label="One step on"]'); await until(() => document.querySelector('.plane').dataset.step === '1', 8000); await p.waitForTimeout(300); const g1 = await pl();
    ok(g0.step === '0' && g0.re[1] === g0.re[3] && g1.step === '1' && g1.re[0] === g1.re[2] && /^Multiplied by/.test(g1.cap), 'the grid of the complex plane turns a quarter turn when multiplied by i', { g0, g1 });
    ok(/whose grid moves, now at step 1\. Caption: Multiplied by \$i\$: turned \$90\^\\circ\$/.test((await see()).text), 'Ask Claude gets its step and caption');
    await p.locator('.plot').scrollIntoViewIfNeeded(); await p.waitForTimeout(150);
    const pb = await p.locator('.plot svg').boundingBox(), plotAt = (a, b2) => p.mouse.click(pb.x + pb.width * (0.5 + a / 21), pb.y + pb.height * (0.5 - b2 / 21));
    await plotAt(3, -4); await p.click('.check-plot'); const w1 = await p.textContent('.plot .fb');
    await plotAt(-4, 3); sq = await see(); await p.click('.check-plot');
    ok(/wrong axes|✗/.test(w1) && /✓ Right/.test(await p.textContent('.plot .fb')) && /1 right/.test(await p.textContent('.scorebar')), 'tapping the right point scores it', w1);
    ok(/The learner's point: -4 on the real axis, 3 on the imaginary axis/.test(sq.text) && !/\(-4, 3\)/.test(sq.text), 'Ask Claude gets the point tapped, not the answer');
    // graphs: the sliding level line, picture choices, tapping more than one point
    await p.goto(BASE + '#/res/2/tgraph'); await p.waitForTimeout(600);
    const lines = await p.evaluate(() => [...document.querySelectorAll('.hline')].map(h => { const r = h.querySelector('input'); return [-8, 0, 2, 4, -1].map(v => { r.value = v; r.dispatchEvent(new Event('input')); return h.querySelector('.hl-n').textContent.replace(/^The line y = /, '') + ' ' + h.querySelectorAll('.pl-dot').length; }); }));
    ok(JSON.stringify(lines) === JSON.stringify([
      ['−8 meets the graph once: x = −2. 1', '0 meets the graph once: x = 0. 1', '2 meets the graph once: x ≈ 1.26. 1', '4 meets the graph once: x ≈ 1.59. 1', '−1 meets the graph once: x = −1. 1'],
      ['−1 does not meet the graph here. 0', '0 meets the graph once: x = 0. 1', '2 meets the graph twice: x ≈ −1.41, 1.41. 2', '4 meets the graph twice: x = −2, 2. 2', '−1 does not meet the graph here. 0']]), 'the level line counts where it meets x³ and x², also at the flat spot and the turning point', lines);
    ok(/slide\. The graph of y = x³ for x from -6 to 6\. The line y = −1 meets the graph once: x = −1\./.test((await see()).text), 'Ask Claude gets the graph and where the line is');
    const gq = p.locator('.q').nth(0), g2 = p.locator('.q').nth(1);
    ok((await gq.locator('.ch').allTextContents()).map(t => t.trim()[0]).join('') === 'AB' && await gq.locator('.ch svg.gr').count() === 2, 'picture choices get letters');
    await gq.locator('.ch').nth(1).click(); await gq.locator('.check').click(); ok(/Right/.test(await gq.locator('.fb').textContent()), 'the right graph is marked right');
    await gq.scrollIntoViewIfNeeded(); ok(/B[\s\S]{0,40}A rising line through \(0, 1\)/.test((await see()).text), 'Ask Claude gets the graphs in the choices in words');
    await g2.locator('svg').scrollIntoViewIfNeeded(); await p.waitForTimeout(150);
    const tapXY = async (x, y) => { const g = g2.locator('.plot svg'), r = await g.boundingBox(); await g.click({ position: { x: r.width * (x + 6.5) / 13, y: r.height * (6.5 - y) / 13 } }); }, said = () => g2.locator('.plot .fb').textContent();
    await tapXY(0, 2); await g2.locator('.check-plot').click(); const s1 = await said(); await tapXY(4, 0); await g2.locator('.check-plot').click(); const s2 = await said();
    await tapXY(4, 0); const s3 = await said(); await tapXY(0, 2); await tapXY(1, 1); await tapXY(3, 3); await g2.locator('.check-plot').click(); const s4 = await said();
    await tapXY(2, 0); await g2.locator('.check-plot').click(); const s5 = await said(); await tapXY(0, 4); sq = await see(); await g2.locator('.check-plot').click(); const s6 = await said();
    ok(/^Place 1 more first/.test(s1) && /wrong order/.test(s2) && /^Your point: \(0, 2\)\. 1 more/.test(s3) && /Not there yet\. Set one of the two numbers to zero\./.test(s4) && /1 of 2 points is right/.test(s5) && s6 === '✓ Right.', 'two points: one missing, swapped, taken away, wrong, half right, right', [s1, s2, s3, s4, s5, s6]);
    ok(/A falling line\. The learner's points: \(2,0\) and \(0,4\)/.test(sq.text) && !/still to find/.test(sq.text), 'Ask Claude gets both points');
    ok(/2 right/.test(await p.locator('.scorebar').textContent()), 'both graph questions are scored');
    await p.goto(BASE + '#/res/2/tart'); await p.waitForTimeout(500);
    ok(await p.locator('.guide table .katex').count() >= 2, 'the review article renders its table with math');

    // unit page: search the transcripts, jump to the place
    await p.goto(BASE + '#/unit/2'); await p.waitForTimeout(500);
    await p.fill('input.search', 'zebra'); await p.waitForTimeout(1200);
    const hits = await p.locator('a.hit').count();
    ok(hits === 1, 'transcript search finds the one video that says it', hits);
    await p.locator('a.hit').first().click();
    const jumped = await until(() => { const v = document.querySelector('.vid video'); return v && v.readyState >= 1 && v.currentTime >= 2.9 && v.currentTime < 5 && location.hash; }, 10000);
    ok(jumped && jumped.endsWith(vids[4].lesson + '/videos/' + vids[4].yt + '/3'), 'the hit opens that video at that time (3 s, where the caption starts)', jumped);

    // still everything offline? guide pages keep working with the pack present
    await p.goto(BASE + '#/lesson/2-2'); await p.waitForTimeout(1500);
    ok(await p.locator('.guide h2').count() > 3, 'the guide still opens offline');

    // removing
    // two switches hold the network off. The page hears "online" at the first and looks for an update while the second still blocks it,
    // so that one request may fail here: a race of this test, not of the app
    switching = true; await Promise.all([net(false), ctx.setOffline(false)]); await p.waitForTimeout(300); switching = false;
    await p.goto(BASE); await p.waitForTimeout(800);
    const rm = p.locator('#packcard .packrow button', { hasText: 'Remove' });
    await rm.click(); ok(/Tap again/.test(await p.locator('#packcard .packrow button').textContent()), 'remove asks for a second tap');
    await p.locator('#packcard .packrow button').click();
    ok(await until(async () => !Media.has(2) && (await (await caches.open('precalc-media')).keys()).length === 0), 'remove deletes every file of the pack');
    ok(!errs.length, 'no page errors', errs);
  } catch (e) { ok(false, 'test crashed: ' + e.stack); }
  await b.close(); srv.kill();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})();
