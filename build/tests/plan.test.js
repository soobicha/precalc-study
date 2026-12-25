// Lesson plans: node tests/plan.test.js [address]. Every plan opens, every line leads somewhere, ticks, pace and dates work.
const { chromium } = require('../tools/node_modules/playwright-core'); const fs = require('fs'), path = require('path');
const BASE = process.argv[2] || 'http://localhost:8765/'; let pass = 0, fail = 0;
const ok = (c, m, x) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined && !c ? '  ' + JSON.stringify(x).slice(0, 500) : '')); };
(async () => {
  const D = JSON.parse(fs.readFileSync(path.join(__dirname, '../app/data/plans.json'))), C = JSON.parse(fs.readFileSync(path.join(__dirname, '../app/data/course.json')));
  const L = C.units.flatMap(u => u.lessons);
  ok(L.every(l => D.lessons[l.key]) && Object.keys(D.lessons).length === L.length, `a plan for each of the ${L.length} lessons`);
  const bad = L.filter(l => { const f = D.lessons[l.key].sit.flat(), n = k => f.filter(i => i.k === k).length, v = l.items.filter(i => i.kind === 'video').length; return n('video') !== v || n('practice') + n('article') !== l.items.length - v || f.filter(i => i.k === 'check').length !== 1 || D.lessons[l.key].can.length < 3; });
  ok(!bad.length, 'every plan has all videos, practice sets and articles once, and Check yourself', bad.map(l => l.key));
  ok(L.every(l => D.lessons[l.key].sit.every(s => { const t = s.reduce((a, i) => a + i.m, 0); return t >= 25 && t <= 75; })), 'every sitting is 25 to 75 minutes');
  ok(L.every(l => D.lessons[l.key].need.every(n => n.k.every(k => D.lessons[k]))), 'every lesson named under “What you need” exists');
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1180, height: 820 }, serviceWorkers: 'block' })).newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error' && !/youtube|favicon/i.test(m.text())) errs.push(m.text()); });
  const go = async h => { await p.goto(BASE + h); await p.waitForTimeout(60); };
  try {
    await go('#/'); await p.waitForFunction(() => window.Plan && Plan.data);
    ok(await p.locator('a[href="#/plan"]').count() >= 2, 'links to the plans on the home page and in the side bar');
    const probs = [];
    for (const [w, h] of [[744, 1133], [1180, 820]]) {
      await p.setViewportSize({ width: w, height: h });
      for (const l of L) {
        await p.evaluate(k => { location.hash = `#/lesson/${k}/plan`; }, l.key);
        await p.waitForFunction(t => document.querySelector('.plan .prow') && document.querySelector('h1').textContent.endsWith(t), l.title);
        const o = await p.evaluate(() => ({ rows: document.querySelectorAll('.prow').length, wide: document.documentElement.scrollWidth > innerWidth + 1, un: /NaN|null/.test(document.querySelector('.plan').innerText) || (document.querySelector('.plan').innerText.match(/undefined/g) || []).length > (JSON.stringify(Plan._.get(App.lesson.key)).match(/undefined/g) || []).length, dead: [...document.querySelectorAll('.prow')].filter(r => !r.querySelector('a') && !/course pack/.test(r.innerText)).length }));
        if (o.wide || o.un || o.dead || o.rows !== D.lessons[l.key].sit.flat().length + D.lessons[l.key].quiz.length + 1) probs.push([l.key, w, o]);
      }
    }
    ok(!probs.length, `all ${L.length} plan pages open at two sizes: nothing too wide, no gaps, every line has a link`, probs);
    // every guide line lands on its heading
    const lost = [];
    for (const u of C.units) {
      const g = await p.evaluate(async n => { const r = await (await fetch(`guidepack/u${n}.json`)).json(), o = {}; for (const k in r) { const d = document.createElement('div'); d.innerHTML = r[k]; o[k] = [...d.querySelectorAll('h2')].map(h => h.textContent.trim()); } return o; }, u.n);
      for (const l of u.lessons) for (const i of D.lessons[l.key].sit.flat()) if (i.at && i.at !== 'top' && !g[l.key].some(t => t.startsWith(typeof i.at === 'number' ? `Step ${i.at}.` : i.at))) lost.push([l.key, i.at]);
    }
    ok(!lost.length, 'every guide line of every plan has its heading in the guide', lost);
    await p.setViewportSize({ width: 1180, height: 820 }); await go('#/lesson/2-7/plan'); await p.locator('.prow a', { hasText: 'Step 6' }).click();
    await p.waitForFunction(() => document.querySelector('.guide') && !document.querySelector('.anim-wait') && scrollY > 500, null, { timeout: 20000 });
    ok(await p.evaluate(() => { const h = [...document.querySelectorAll('.guide h2')].find(x => /^Step 6\./.test(x.textContent)), y = h.getBoundingClientRect().top; return y > 60 && y < 220; }), 'a line opens the guide at its step');
    await go('#/lesson/2-7/plan'); await p.locator('.prow a', { hasText: 'Video 4' }).click(); await p.waitForTimeout(200);
    ok(await p.evaluate(() => { const c = document.querySelectorAll('.vid')[3].getBoundingClientRect(); return c.top < innerHeight - 40 && c.bottom > 60; }), 'a video line opens the Videos tab at that video');
    // ticks
    await go('#/lesson/2-7/plan'); const id = await p.locator('.prow').nth(1).getAttribute('data-id');
    await p.locator('.prow .tick').nth(1).click(); await p.reload(); await p.waitForSelector('.prow');
    ok(await p.locator(`.prow[data-id="${id}"] .tick.on`).count() === 1, 'a tick stays after closing the app');
    const vt = p.locator('.prow', { hasText: 'Video 1' }).locator('.tick'); await vt.click(); ok(await vt.getAttribute('aria-checked') === 'true', 'a video can be ticked'); await vt.click(); ok(await vt.getAttribute('aria-checked') === 'false', 'and unticked');
    const before = await p.evaluate(() => Plan._.left('2-7')); await p.getByText('Mark the whole lesson as done').click();
    const after = await p.evaluate(() => Plan._.left('2-7')); ok(before > 60 && after === 0, 'marking the whole lesson leaves nothing open', { before, after });
    await p.locator('.prow .tick').first().click(); ok(await p.evaluate(() => { const l = Plan._.left('2-7'); return l > 0 && l < 15; }), 'one line can be taken back afterwards');
    // timetable
    await go('#/plan/2'); await p.waitForSelector('.pweek'); const w5 = await p.locator('.pweek').count(); ok(w5 >= 3, 'the unit page has a timetable', w5);
    for (let i = 0; i < 5; i++) await p.getByLabel('One hour more').click();
    const w10 = await p.locator('.pweek').count(); ok(w10 < w5, 'more hours a week make fewer weeks', { w5, w10 });
    await p.getByText('Short route', { exact: true }).click(); ok(await p.evaluate(() => Plan._.queue([App.course.units[1]]).every(s => s.name !== 'look back')), 'the short route leaves the look backs out');
    await p.getByText('Everything', { exact: true }).click();
    const q = await p.evaluate(() => { const q = Plan._.queue(App.course.units), w = Plan._.weeks(q), n = {}; q.forEach(s => { const k = s.l.key + s.name; n[k] = (n[k] || 0) + 1; }); return { twice: Object.keys(n).filter(k => n[k] > 1), sum: q.reduce((a, s) => a + s.m, 0), left: App.lessons.reduce((a, l) => a + Plan._.left(l.key), 0), big: Math.max(...w.map(x => x.m)), kept: w.reduce((a, x) => a + x.s.length, 0) === q.length, late: q.filter(s => s.name === 'look back').length }; });
    ok(!q.twice.length && Math.abs(q.sum - q.left) < 1 && q.kept, 'the timetable has every open sitting exactly once', q); ok(q.big <= 10 * 60 + 15, 'no week is fuller than the hours allow', q.big); ok(q.late >= 88, 'every open lesson gets its look back', q.late);
    const order = await p.evaluate(() => { const q = Plan._.queue([App.course.units[2]]); const at = (k, n) => q.findIndex(s => s.l.key === k && (n ? s.name === n : s.name !== 'look back')); return [at('3-1', 'look back') > at('3-3'), at('3-9', 'look back') < q.findIndex(s => /test/.test(s.name))]; }); ok(order[0] && order[1], 'look backs come after the next lesson and before the unit test', order);
    await go('#/plan'); ok(await p.locator('.prow[data-unit]').count() === 10 && !/NaN|undefined|Invalid/.test(await p.innerText('.plan')), 'the page for all units shows ten units with dates');
    await p.locator('.prow[data-unit="6"] a').click(); await p.waitForSelector('.pweek'); ok(/Unit 6/.test(await p.innerText('h1')), 'a unit opens from there');
    await p.locator('.prow[data-lesson="6-3"] .tick').click(); ok(await p.locator('.prow[data-lesson="6-3"].done').count() === 1, 'a lesson can be ticked on the unit page'); await p.locator('.prow[data-lesson="6-3"] .tick').click(); ok(await p.locator('.prow[data-lesson="6-3"].done').count() === 0, 'and unticked');
    // the old doors still work
    await go('#/lesson/2-8'); ok(await p.locator('.tabs button.cur').innerText() === 'Guide', 'a lesson still opens on its guide');
    if (process.env.SHOT) for (const [n, h, w, hh] of [['l', '#/lesson/2-8/plan', 820, 1180], ['l2', '#/lesson/7-7/plan', 1180, 820], ['u', '#/plan/2', 820, 1180], ['a', '#/plan', 820, 1180], ['h', '#/', 820, 1180]]) { await p.setViewportSize({ width: w, height: hh }); await go(h); await p.waitForTimeout(300); await p.screenshot({ path: `${process.env.SHOT}/plan-${n}.png`, fullPage: true }); }
    ok(!errs.length, 'no page errors', errs);
  } catch (e) { ok(false, 'stopped: ' + e.message.slice(0, 400)); }
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
