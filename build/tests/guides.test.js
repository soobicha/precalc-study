// Every guide of the units given: figures load, formulas are drawn, no leftover markdown, answers open,
// questions are numbered 1, 2, 3 ..., nothing is wider than the page on an iPad or a phone.
// node tests/guides.test.js [baseURL] [unit ...]      SHOT=dir also saves one long picture per guide
const { chromium } = require(__dirname + '/../tools/node_modules/playwright-core');
const BASE = process.argv[2] || 'http://localhost:8765/', UNITS = process.argv.slice(3);
let pass = 0, fail = 0;
const ok = (c, msg, extra) => { if (c) pass++; else { fail++; console.log('FAIL ' + msg + (extra !== undefined ? '  ' + JSON.stringify(extra) : '')); } };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1180, height: 820 } });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await p.goto(BASE); await p.waitForFunction(() => window.App && App.lessons && App.lessons.length);
  const keys = (await p.evaluate(() => App.lessons.map(l => l.key))).filter(k => !UNITS.length || UNITS.includes(k.split('-')[0]));
  for (const k of keys) {
    await p.goto(BASE + '#/lesson/' + k + '/guide'); await p.waitForFunction(k => App.lesson && App.lesson.key === k && document.querySelector('.guide h2'), k);
    await p.evaluate(() => document.querySelectorAll('.guide img').forEach(i => i.loading = 'eager'));
    await p.waitForFunction(() => [...document.querySelectorAll('.guide img')].every(i => i.complete && i.currentSrc), null, { timeout: 15000 }).catch(() => {});
    const r = await p.evaluate(() => {
      const g = document.querySelector('.guide'), c = g.cloneNode(true); c.querySelectorAll('.katex, .anim, code').forEach(n => n.remove());
      const t = c.textContent, h2 = [...g.querySelectorAll('h2')], chk = h2.find(h => /^Check yourself/.test(h.textContent));
      const qs = []; for (let n = chk; n; n = n.nextElementSibling) if (n.tagName === 'OL' && !qs.b) qs.push(+(n.getAttribute('start') || 1)); else { const b = n.tagName === 'P' && n.firstElementChild, m = b && b.tagName === 'STRONG' && n.firstChild === b && b.textContent.match(/^(\d+)\./); if (m) { qs.b = 1; qs.push(+m[1]); } } // units 1 to 5 write the number in bold
      const fig = [...g.querySelectorAll('img')].map(i => +((i.alt.match(/^Figure (\d+)\./) || [])[1]));
      return { broken: [...g.querySelectorAll('img')].filter(i => !i.naturalWidth).map(i => i.alt.slice(0, 30)), left: (t.match(/\*\*|&#\d+|\\\[|\\text|<\/?(details|summary)|image: Figure|\$\$/g) || []), kerr: g.querySelectorAll('.katex-error').length,
        qs, fig, steps: h2.map(h => +((h.textContent.match(/^Step (\d+)\./) || [])[1])).filter(Boolean), ans: g.querySelectorAll('details').length, gone: g.querySelectorAll('.anim-wait').length };
    });
    const seq = a => a.every((x, i) => x === i + 1);
    ok(!r.broken.length, k + ' figures load', r.broken); ok(!r.left.length, k + ' no leftover markup', r.left); ok(!r.kerr, k + ' formulas', r.kerr);
    ok(seq(r.qs) && r.qs.length > 5, k + ' questions numbered in order', r.qs); ok(seq(r.fig), k + ' figures in order', r.fig); ok(seq(r.steps), k + ' steps in order', r.steps);
    ok(!r.gone, k + ' animations open', r.gone); ok(r.ans >= r.qs.length, k + ' every question has an answer', [r.ans, r.qs.length]);
    await p.evaluate(() => document.querySelectorAll('.guide details').forEach(d => d.open = true));
    for (const [w, h] of [[1180, 820], [820, 1180], [390, 844]]) {
      await p.setViewportSize({ width: w, height: h }); await p.waitForTimeout(60);
      const o = await p.evaluate(() => [document.documentElement.scrollWidth - innerWidth, [...document.querySelectorAll('.guide > *')].filter(e => e.getBoundingClientRect().right > innerWidth + 2 && getComputedStyle(e).overflowX === 'visible').map(e => e.tagName + ':' + e.textContent.slice(0, 40)).slice(0, 3)]);
      ok(o[0] <= 0 && !o[1].length, k + ' fits at ' + w, o);
    }
    await p.setViewportSize({ width: 1180, height: 820 });
    if (process.env.SHOT) await (await p.$('.guide')).screenshot({ path: `${process.env.SHOT}/${k}.png` });
  }
  ok(!errs.length, 'no script errors', errs.slice(0, 5));
  console.log(`${keys.length} guides, ${pass} passed, ${fail} failed`); await b.close(); process.exit(fail ? 1 : 0);
})();
