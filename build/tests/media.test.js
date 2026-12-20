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
  p.on('console', m => { if (m.type() === 'error' && !/favicon|youtube/i.test(m.text())) errs.push('console ' + m.text()); });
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
    ok(n === vids.length * 3 + 2 + 1, 'every file of the pack is in the media cache', { n, want: vids.length * 3 + 3 });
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
    await net(false); await ctx.setOffline(false);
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
