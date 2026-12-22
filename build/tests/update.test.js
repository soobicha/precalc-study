// Offline copy: saving everything, working with no network, and picking up a new version.
// Serves a scratch copy of app/ so a file can be changed between visits. node tests/update.test.js
const { chromium } = require(__dirname + '/../tools/node_modules/playwright-core');
const fs = require('fs'), path = require('path'), cp = require('child_process'), crypto = require('crypto');
const SRC = process.env.SRC || require('path').join(__dirname, '..', 'app'), DIR = '/tmp/upd-site', PORT = 8766, BASE = `http://localhost:${PORT}/`;
let pass = 0, fail = 0;
const ok = (c, msg, extra) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + msg + (extra !== undefined ? '  ' + JSON.stringify(extra) : '')); };
(async () => {
  fs.rmSync(DIR, { recursive: true, force: true }); cp.execSync(`cp -rL ${SRC} ${DIR}`);
  const srv = cp.spawn('python3', ['-m', 'http.server', String(PORT)], { cwd: DIR, stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1180, height: 820 } });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push('pageerror ' + e.message));
  const waitSaved = async (ms) => { const t0 = Date.now(); while (Date.now() - t0 < ms) { const s = await p.evaluate(() => [App.offline.done, App.offline.total, App.offline.running, App.offline.error]); if (s[1] && s[0] === s[1] && !s[2]) return s; await p.waitForTimeout(500); } return await p.evaluate(() => [App.offline.done, App.offline.total, App.offline.running, App.offline.error]); };
  try {
    await p.goto(BASE); await p.waitForTimeout(500);
    let s = await waitSaved(120000);
    const total = JSON.parse(fs.readFileSync(DIR + '/files.json')).files.length;
    ok(s[0] === total, 'first visit saves every file for offline', s);
    ok(await p.evaluate(() => !!navigator.serviceWorker.controller) || (await p.reload(), await p.waitForTimeout(800), await p.evaluate(() => !!navigator.serviceWorker.controller)), 'service worker controls the page');

    // publish an "update": change guide 2-1 and its entry in files.json
    const gp = DIR + '/guidepack/u2.json', g = JSON.parse(fs.readFileSync(gp));
    g['2-1'] = '<p id="upd-marker">UPDATED GUIDE TEXT</p>' + g['2-1'];
    fs.writeFileSync(gp, JSON.stringify(g));
    const fj = JSON.parse(fs.readFileSync(DIR + '/files.json'));
    const h = crypto.createHash('sha1').update(fs.readFileSync(gp)).digest('hex').slice(0, 12);
    fj.files = fj.files.map(([pth, hh]) => [pth, pth === 'guidepack/u2.json' ? h : hh]); fj.version = 'test-update';
    fs.writeFileSync(DIR + '/files.json', JSON.stringify(fj));

    // next launch (online): the app notices and downloads the changed file
    await p.reload(); await p.waitForTimeout(500);
    s = await waitSaved(60000);
    ok(s[0] === total && !s[3], 'second launch re-checks the saved copy', s);
    // the launch after that shows the new guide, also with the network off
    await p.goto(BASE + '#/lesson/2-1'); await p.reload(); await p.waitForTimeout(1500);
    ok(await p.locator('#upd-marker').count() === 1, 'updated guide is shown after the update');
    await ctx.setOffline(true);
    await p.reload(); await p.waitForTimeout(1500);
    ok(await p.locator('#upd-marker').count() === 1, 'updated guide is shown offline too');
    ok(await p.evaluate(() => document.querySelectorAll('.anim svg').length) > 0, 'animations work offline');
    await p.evaluate(() => document.querySelectorAll('.guide img').forEach(i => { i.loading = 'eager'; })); await p.waitForTimeout(2000);
    const imgs = await p.evaluate(() => [...document.querySelectorAll('.guide img')].map(i => i.complete && i.naturalWidth > 0));
    ok(imgs.length > 0 && imgs.every(Boolean), 'figures load offline', imgs);
    ok((await p.textContent('#netchip')).includes('Offline'), 'status chip says Offline', await p.textContent('#netchip'));
    await ctx.setOffline(false);

    // the address still hands out an old file after an update (seen on GitHub Pages: up to 10 minutes)
    const sums = f => crypto.createHash('sha1').update(fs.readFileSync(DIR + '/' + f)).digest('hex').slice(0, 12);
    const release = (version, edit) => { const j = JSON.parse(fs.readFileSync(DIR + '/files.json')); j.version = version; j.files = j.files.map(([f, hh]) => [f, edit[f] || hh]); fs.writeFileSync(DIR + '/files.json', JSON.stringify(j)); };
    const saved = f => p.evaluate(async f => (await (await (await caches.open('precalc-files')).match(f)).text()), f);
    const ask0 = fs.readFileSync(DIR + '/js/ask.js', 'utf8'), ink0 = fs.readFileSync(DIR + '/js/ink.js', 'utf8'), ask1 = ask0 + '\n// v3', ink1 = ink0 + '\n// v3';
    fs.writeFileSync(DIR + '/js/ask.js', ask1); fs.writeFileSync(DIR + '/js/ink.js', ink1); release('v3', { 'js/ask.js': sums('js/ask.js'), 'js/ink.js': sums('js/ink.js') });
    fs.writeFileSync(DIR + '/js/ink.js', ink0); // still the old one
    await p.reload(); await p.waitForTimeout(500);
    for (let k = 0; k < 60 && !await p.evaluate(() => App.offline.error); k++) await p.waitForTimeout(250);
    s = await p.evaluate(() => [App.offline.done, App.offline.total, App.offline.error, document.querySelector('#netchip').textContent, document.querySelector('#offcard') ? document.querySelector('#offcard').textContent : null]);
    ok(s[0] === total - 1 && /not arrived yet/.test(s[2] || '') && /update paused/.test(s[3]), 'an old file from the address is noticed, and the app says it will try again', s);
    ok(await saved('js/ask.js') === ask0 && await saved('js/ink.js') === ink0, 'until all of it is here, the saved copy stays the old version, with no mix');
    await ctx.setOffline(true); await p.reload(); await p.waitForTimeout(1000);
    ok(await p.locator('#upd-marker').count() === 1, 'the old version still opens offline meanwhile');
    await Promise.all([ctx.setOffline(false), p.waitForTimeout(100)]);
    fs.writeFileSync(DIR + '/js/ink.js', ink1);
    await p.evaluate(() => App.saveAll()); s = await waitSaved(30000);
    ok(s[0] === total && !s[3] && await saved('js/ask.js') === ask1 && await saved('js/ink.js') === ink1, 'when the last file arrives, the whole new version is switched on', s);
    ok(await p.evaluate(async () => !(await caches.keys()).includes('precalc-next')), 'the waiting copy is cleared away');

    // a copy that an earlier version of the app saved wrongly (old file, new entry) is repaired
    await p.evaluate(async t => { await (await caches.open('precalc-files')).put('js/ink.js', new Response(t, { headers: { 'content-type': 'text/javascript' } })); localStorage.removeItem(Object.keys(localStorage).find(k => k.endsWith('saved-checked'))); }, ink0);
    const was = await saved('js/ink.js') === ink0;
    await p.reload(); await p.waitForTimeout(500); s = await waitSaved(30000);
    ok(was && s[0] === total && await saved('js/ink.js') === ink1, 'a wrongly saved file is found and fetched again', s);
  } catch (e) { fail++; console.log('FAIL exception', e.message); }
  ok(errs.length === 0, 'no page errors', errs.slice(0, 5));
  console.log(`update tests: ${pass} passed, ${fail} failed`);
  await b.close(); srv.kill(); process.exit(fail ? 1 : 0);
})();
