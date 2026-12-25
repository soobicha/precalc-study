// Course packs: all units of a course in one zip (media/mkcourse.py). Imports a made-up Calculus 3 with small files,
// also with zip64 records, stops halfway and goes on, runs out of room, meets damaged and unknown packs, removes.
// node tests/coursepack.test.js   (needs Chrome; CHROME=... for another Chrome)
const { chromium } = require(__dirname + '/../tools/node_modules/playwright-core');
const fs = require('fs'), path = require('path'), cp = require('child_process');
const B = path.join(__dirname, '..'), W = '/tmp/coursepack-test', PORT = 8771, BASE = `http://localhost:${PORT}/`, SRC = process.env.SRC || path.join(B, 'app');
let pass = 0, fail = 0;
const ok = (c, msg, extra) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + msg + (extra !== undefined ? '  ' + JSON.stringify(extra).slice(0, 300) : '')); };
const py = (code, ...args) => { const r = cp.spawnSync('python3', ['-c', code, ...args], { encoding: 'utf8' }); return { code: r.status, out: (r.stdout + r.stderr).trim() }; };
fs.rmSync(W, { recursive: true, force: true }); fs.mkdirSync(W);

// unit packs as mkpack.py makes them, but with a few hundred bytes for each file
const MAKE = `
import json,sys,hashlib,zipfile
W,J,edit=sys.argv[1:4]
for u in json.load(open(J))['units']:
    if u['course']!='calc3': continue
    U=u['n']; pre=f'media/u{U}/'; vid=[(i['yt'],l['key'],i['title']) for l in u['lessons'] for i in l['items'] if i['kind']=='video']; files=[]
    for y,k,t in vid:
        for e in ('mp4','vtt','jpg'): files.append((f'{pre}v/{y}.{e}',(f'{U} {y} {e} '*40).encode()))
    files.append((f'{pre}res/r1.html',(f'<p>{U} {edit if U=="m2" else ""}</p>').encode()))
    L=[dict(path=p,size=len(b),sha256=hashlib.sha256(b).hexdigest()) for p,b in files]
    ix=dict(unit=U,title=u['title'],made='2026-12-25',version=hashlib.sha256(json.dumps(L).encode()).hexdigest()[:12],videos={y:dict(lesson=k,title=t,dur=60,bytes=1) for y,k,t in vid},resources=[dict(id='r1',kind='article',title='A page',attach=u['lessons'][0]['key'],covers=[u['lessons'][0]['key']])],files=L,bytes=sum(f['size'] for f in L))
    with zipfile.ZipFile(f'{W}/{U}{edit}.zip','w') as z:
        for p,b in files: z.writestr(p,b)
        z.writestr(pre+'index.json',json.dumps(ix))`;
const J = path.join(SRC, 'data/course.json'), units = JSON.parse(fs.readFileSync(J)).units.filter(u => u.course === 'calc3').map(u => u.n);
const nVid = JSON.parse(fs.readFileSync(J)).units.filter(u => u.course === 'calc3').flatMap(u => u.lessons).flatMap(l => l.items).filter(i => i.kind === 'video').length;
for (const e of ['', 'new']) { const r = py(MAKE, W, J, e); if (r.code) throw new Error(r.out); }
const course = (out, zips, limit) => py(`import sys,runpy,zipfile
if ${limit || 0}: zipfile.ZIP64_LIMIT=${limit || 0}
sys.argv=sys.argv[1:]; runpy.run_path(sys.argv[0],run_name='__main__')`, B + '/media/mkcourse.py', '--course', 'calc3', '--json', J, '--out', W + '/' + out, ...zips.map(z => W + '/' + z));
const all = units.map(u => u + '.zip');
let r = course('course.zip', all); ok(r.code === 0 && /5 units, 177 videos/.test(r.out), 'mkcourse.py joins the units of the course', r.out);
r = course('no.zip', all.slice(1)); ok(r.code !== 0 && /missing: \['m1'\]/.test(r.out) && !fs.existsSync(W + '/no.zip'), 'it refuses when a unit is missing', r.out);
const cut = Buffer.from(fs.readFileSync(W + '/m3.zip')); cut[300] ^= 0xff; fs.writeFileSync(W + '/m3bad.zip', cut);
r = course('no.zip', ['m1.zip', 'm2.zip', 'm3bad.zip', 'm4.zip', 'm5.zip']); ok(r.code !== 0 && !fs.existsSync(W + '/no.zip'), 'and when a file is damaged', r.out.split('\n').pop());
// zip64: every entry after the first 1,000 bytes gets its place in the 64-bit field; then the end record is filled with 0xff, as in a zip over 4 GB
course('z64.zip', all, 1000); const z = fs.readFileSync(W + '/z64.zip'), eo = z.lastIndexOf(Buffer.from([0x50, 0x4b, 5, 6]));
ok(z.readUInt32LE(eo - 20) === 0x07064b50, 'the test zip has zip64 records'); z.writeUInt16LE(0xffff, eo + 8); z.writeUInt16LE(0xffff, eo + 10); z.writeUInt32LE(0xffffffff, eo + 12); z.writeUInt32LE(0xffffffff, eo + 16); fs.writeFileSync(W + '/z64.zip', z);
course('newer.zip', units.map(u => u + 'new.zip'));
const good = fs.readFileSync(W + '/course.zip'), at = good.indexOf('m3 ', good.indexOf('media/um3/v/')); const bad = Buffer.from(good); bad[at + 60] ^= 0xff; fs.writeFileSync(W + '/bad.zip', bad); // one byte inside unit 3
fs.writeFileSync(W + '/half.zip', good.subarray(0, good.length >> 1));
py(`import json,sys,zipfile
z=zipfile.ZipFile(sys.argv[1]+'/unknown.zip','w'); z.writestr('media/uz1/index.json',json.dumps(dict(unit='z1',title='x',videos={},resources=[],files=[],bytes=0)))
z.close()`, W);

(async () => {
  const srv = cp.spawn('python3', ['-m', 'http.server', String(PORT)], { cwd: fs.realpathSync(SRC), stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 820, height: 1180 }, serviceWorkers: 'block' });
  const p = await ctx.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message));
  // the wake lock is counted, because a headless browser may not have one
  await p.addInitScript(() => { window._wake = { asked: 0, held: 0 }; Object.defineProperty(navigator, 'wakeLock', { value: { request: async () => { _wake.asked++; _wake.held++; const t = new EventTarget(); t.release = async () => { _wake.held--; t.dispatchEvent(new Event('release')); }; return t; } } }); });
  const until = async (fn, ms = 20000, arg) => { const t0 = Date.now(); let v; while (Date.now() - t0 < ms) { v = await p.evaluate(fn, arg).catch(() => null); if (v) return v; await p.waitForTimeout(50); } return v; };
  const imp = async f => { await p.setInputFiles('#packcard input[type=file]', W + '/' + f); await p.waitForTimeout(50); await until(() => !Media.job.running); return p.evaluate(() => ({ units: Object.keys(Media.units).sort().join(), error: Media.job.error, wrote: Media.job.wrote, total: Media.job.totalBytes, open: JSON.parse(localStorage.getItem('packopen')) })); };
  const files = () => p.evaluate(async () => (await (await caches.open('precalc-media')).keys()).length), card = () => p.locator('#packcard').innerText();
  try {
    await p.goto(BASE); await p.waitForSelector('#packcard');
    ok(/One pack holds a whole course/.test(await card()) && /calculus-1-pack\.zip/.test(await p.locator('#packcard .help').textContent()), 'the home card explains course packs');
    let s = await imp('course.zip');
    ok(s.units === 'm1,m2,m3,m4,m5' && !s.error && s.wrote === s.total && s.open === null, 'one zip, picked once, saves all five units', s);
    ok(await files() === nVid * 3 + 5 + 5, 'every file is saved', await files());
    ok(/Calculus 3: all 5 units/.test(await card()) && new RegExp(nVid + ' videos, 5 quizzes').test(await card()) && await p.locator('.unitcard.haspack').count() === 5, 'the card and the course map show the whole course', (await card()).slice(0, 160));
    ok(/Calculus 3 saved on this device: 177 videos and 5 quizzes/.test(await p.textContent('#toast')), 'the message at the end names the course', await p.textContent('#toast'));
    ok(await p.evaluate(() => _wake.asked > 0 && _wake.held === 0), 'the screen is kept on during the import and let go afterwards', await p.evaluate(() => _wake));
    const [ch] = await Promise.all([p.waitForEvent('filechooser'), p.click('#packcard .btn.primary')]); ok(ch && await p.evaluate(() => _wake.held) === 1, 'the tap on the button asks for it, as Safari wants');
    await ch.setFiles(W + '/course.zip'); await p.waitForTimeout(50); await until(() => !Media.job.running); s = await p.evaluate(() => ({ wrote: Media.job.wrote, held: _wake.held }));
    ok(s.wrote === 0 && s.held === 0, 'the same pack again writes nothing', s);
    s = await imp('newer.zip'); ok(!s.error && s.wrote > 0 && s.wrote < 100 && s.units === 'm1,m2,m3,m4,m5', 'a newer pack writes only the file that changed', s);
    // unit list and removing
    await p.click('#packcard .packunits summary'); ok(await p.locator('#packcard .packunits .packrow').count() === 5, 'the units can be unfolded');
    await p.locator('#packcard .packunits .packrow button').nth(3).click(); await p.locator('#packcard .packunits .packrow button').nth(3).click(); await until(() => !Media.has('m4'));
    ok(/Calculus 3: 4 of 5 units/.test(await card()) && await p.locator('#packcard .packunits').getAttribute('open') !== null, 'one unit can be removed, the list stays open', (await card()).slice(0, 90));
    const n4 = await files(); s = await imp('newer.zip'); ok(s.units === 'm1,m2,m3,m4,m5' && await files() > n4 && s.wrote < s.total / 2, 'importing the course again brings only that unit back', s);
    await p.locator('#packcard .packrow.course button').click(); ok(/Tap again to remove/.test(await card()), 'removing the course asks for a second tap');
    await p.locator('#packcard .packrow.course button').click(); await until(() => !Media.has('m1')); await p.waitForTimeout(200); ok(await files() === 0 && /No pack on this device/.test(await card()), 'then the whole course is gone');
    // zip64
    s = await imp('z64.zip'); ok(s.units === 'm1,m2,m3,m4,m5' && !s.error, 'a zip with zip64 records (over 2 or 4 GB) is read', s);
    await p.evaluate(() => Media.remove(['m1', 'm2', 'm3', 'm4', 'm5']));
    // interrupted: stop during unit 2, start the app again, pick the same file
    await p.evaluate(() => document.addEventListener('mediachange', () => { if (Media.has('m1') && !window._once) { window._once = 1; window._said = document.getElementById('packnow').textContent; [...document.querySelectorAll('#packcard button')].find(b => /^Stop/.test(b.textContent)).click(); } }));
    s = await imp('course.zip'); ok(s.units === 'm1' && !s.error && s.open.units.length === 5, 'Stop ends it after the current file; finished units stay', s);
    ok(/Importing Calculus 3: unit \d of 5, \d+ of \d+ files/.test(await p.evaluate(() => _said)), 'the bar says which unit', await p.evaluate(() => _said));
    await p.reload(); await p.waitForSelector('#packcard'); const t = await p.locator('#packopen').innerText();
    ok(/Calculus 3 is not finished: 1 of 5 units are saved\. Import the same file again \(course\.zip\)/.test(t), 'after a restart the card says how to go on', t);
    s = await imp('course.zip'); ok(s.units === 'm1,m2,m3,m4,m5' && s.wrote < s.total && await p.locator('#packopen').count() === 0, 'the same file goes on where it stopped', s);
    // a reload in the middle, without a word to the app
    await p.evaluate(() => Media.remove(['m1', 'm2', 'm3', 'm4', 'm5'])); await p.waitForTimeout(100);
    await p.evaluate(() => document.addEventListener('mediachange', () => { if (Media.has('m2')) location.reload(); }, { once: false }));
    await p.setInputFiles('#packcard input[type=file]', W + '/course.zip'); await p.waitForTimeout(2500); await p.waitForSelector('#packopen');
    const k = await p.evaluate(() => Object.keys(Media.units).length); ok(k >= 2 && k < 5, 'closed in the middle: only finished units count', k);
    s = await imp('course.zip'); ok(s.units === 'm1,m2,m3,m4,m5' && s.wrote < s.total && await files() === nVid * 3 + 10, 'and the import can still be finished', s);
    // damaged in unit 3
    await p.evaluate(() => Media.remove(['m1', 'm2', 'm3', 'm4', 'm5'])); s = await imp('bad.zip');
    ok(s.units === 'm1,m2' && /damaged in this copy/.test(s.error) && /2 of 5 units/.test(await card()), 'a damaged file stops it there; the units before it stay', s);
    await p.click('#packopen button'); await until(() => !document.getElementById('packopen')); ok(await files() === (await p.evaluate(() => ['m1', 'm2'].reduce((a, u) => a + Media.units[u].files.length + 1, 0))), '“Don’t finish it” clears what was half saved', await files());
    s = await imp('half.zip'); ok(/not a \.zip pack, or it was not copied completely/.test(s.error) && s.units === 'm1,m2', 'half a file is refused', s.error);
    s = await imp('unknown.zip'); ok(/does not know yet\. Open the app once with internet/.test(s.error) && s.units === 'm1,m2', 'units of a newer app version: it says to update', s.error);
    // no room: nothing may be lost
    await p.evaluate(() => { navigator.storage.estimate = async () => ({ usage: 0, quota: 100000 }); }); s = await imp('course.zip');
    ok(/not enough room/.test(s.error) && s.units === 'm1,m2', 'too little room is said before anything is written', s.error);
    await p.evaluate(() => { const n = Media.job.totalBytes; navigator.storage.estimate = async () => ({ usage: 0, quota: n * 0.9 }); }); s = await imp('course.zip');
    ok(s.units === 'm1,m2,m3,m4,m5' && !s.error, 'only what is still missing needs room', s);
    ok(!errs.length, 'no page errors', errs);
  } catch (e) { ok(false, 'test crashed: ' + e.stack); }
  await b.close(); srv.kill(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
