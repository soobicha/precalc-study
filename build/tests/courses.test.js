// More than two courses: node tests/courses.test.js [address]. Two pretend units, d1 (Calculus 2) and m1 (Calculus 3), are made
// from c7 on the way to the browser; every address, name and list must keep the courses apart.
const { chromium } = require('../tools/node_modules/playwright-core');
const BASE = process.argv[2] || 'http://localhost:8765/'; let pass = 0, fail = 0;
const ok = (c, m, x) => { c ? pass++ : fail++; console.log((c ? 'PASS ' : 'FAIL ') + m + (x !== undefined && !c ? '  ' + JSON.stringify(x).slice(0, 400) : '')); };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const p = await (await b.newContext({ viewport: { width: 1180, height: 820 }, serviceWorkers: 'block' })).newPage(), errs = [];
  p.on('pageerror', e => errs.push(e.message));
  const get = async f => (await fetch(BASE + f)).text(), as = (t, u) => t.replace(/\bc7-(\d+)/g, u + '-$1').replace(/\buc7(?=l)/g, 'u' + u);
  const json = (r, o) => r.fulfill({ contentType: 'application/json', body: typeof o === 'string' ? o : JSON.stringify(o) });
  try {
    const C = JSON.parse(await get('data/course.json')), P = JSON.parse(await get('data/plans.json')), c7 = C.units.find(u => u.n === 'c7');
    C.units = C.units.filter(u => !/^[dm]/.test(u.n));
    for (const [u, course] of [['d1', 'calc2'], ['m1', 'calc3']]) {
      C.units.push({ ...JSON.parse(as(JSON.stringify(c7), u)), n: u, no: 1, course }); P.units[u] = P.units.c7;
      c7.lessons.forEach(l => { P.lessons[as(l.key, u)] = JSON.parse(as(JSON.stringify(P.lessons[l.key]), u)); });
    }
    await p.route('**/data/course.json', r => json(r, C)); await p.route('**/data/plans.json', r => json(r, P));
    for (const u of ['d1', 'm1']) {
      await p.route(`**/guidepack/u${u}.json`, async r => json(r, as(await get('guidepack/uc7.json'), u)));
      await p.route(`**/animpack/u${u}.js`, async r => r.fulfill({ contentType: 'text/javascript', body: as(await get('animpack/uc7.js'), u) }));
    }
    await p.goto(BASE); await p.waitForFunction(() => window.Plan && Plan.data);
    ok(await p.locator('h1').first().textContent() === 'Precalculus, Calculus 1, Calculus 2 and Calculus 3', 'the home page names the courses', await p.locator('h1').first().textContent());
    ok(await p.locator('h2.course').count() === 4, 'four courses on the map');
    for (const [k, name] of [['d1-2', 'Calculus 2'], ['m1-2', 'Calculus 3']]) {
      await p.goto(BASE + `#/lesson/${k}/guide`); await p.waitForFunction(k => App.lesson && App.lesson.key === k && document.querySelector('.guide h2'), k); await p.waitForTimeout(300);
      ok((await p.locator('#title').textContent()).startsWith(name + ', unit 1 · Lesson 2'), k + ' has the name of its course');
      ok(await p.locator('.anim svg').count() > 0 && !await p.locator('.anim-wait').count(), k + ' loads its animations');
      ok(await p.evaluate(k => App.lessonName(k), k) === name + ' lesson 1.2', k + ' is named in full in another course');
      await p.goto(BASE + `#/lesson/${k}/plan`); await p.waitForSelector('.plan .prow'); ok((await p.locator('.plan').innerText()).includes('Lesson 1.1') === ((P.lessons[k].need || []).some(n => n.k.includes(k.replace(/2$/, '1')))), k + ' names lessons of its own course shortly');
      await p.goto(BASE + `#/plan/${k.slice(0, 2)}`); await p.waitForSelector('.plan h1'); ok((await p.locator('.plan h1').textContent()).startsWith(name + ', unit 1: '), k + ' the plan of its unit opens');
    }
    await p.goto(BASE + '#/plan/calc3'); await p.waitForSelector('.psum'); const t = await p.locator('.psum').innerText();
    ok(/when what is left of Precalculus, Calculus 1 and Calculus 2 is done/.test(t), 'the dates of the last course wait for the three before it', t);
    ok(!errs.length, 'no page errors', errs);
  } catch (e) { ok(false, 'stopped: ' + e.message.slice(0, 400)); }
  await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
})();
