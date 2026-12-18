const { chromium } = require(__dirname + '/tools/node_modules/playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1180, height: 820 } });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push('pageerror ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push('console ' + m.text()); });
  p.on('response', r => { if (r.status() >= 400) errs.push('http ' + r.status() + ' ' + r.url()); });
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(800);
  const keys = await p.evaluate(() => App.lessons.map(l => l.key));
  const rep = [];
  for (const k of keys) {
    await p.evaluate(k => { location.hash = '#/lesson/' + k; }, k);
    await p.waitForFunction(() => document.querySelector('.guide'), null, { timeout: 10000 });
    // force-mount every animation and every image
    await p.evaluate(async () => {
      for (const a of document.querySelectorAll('.anim')) { a.scrollIntoView(); await new Promise(r => setTimeout(r, 60)); }
      for (const i of document.querySelectorAll('.guide img')) i.loading = 'eager';
    });
    await p.waitForTimeout(500);
    const r = await p.evaluate(() => {
      const an = [...document.querySelectorAll('.anim')];
      return { n: an.length, svg: an.filter(a => a.querySelector('svg')).length, bad: an.filter(a => !a.querySelector('svg')).map(a => a.dataset.id + ':' + a.textContent.slice(0, 60)),
        imgs: document.querySelectorAll('.guide img').length, broken: [...document.querySelectorAll('.guide img')].filter(i => i.complete && i.naturalWidth === 0).length };
    });
    rep.push([k, r]);
  }
  let tot = 0, ok = 0, imgs = 0, broken = 0;
  rep.forEach(([k, r]) => { tot += r.n; ok += r.svg; imgs += r.imgs; broken += r.broken; if (r.bad.length || r.broken) console.log(k, JSON.stringify(r)); });
  console.log('lessons', rep.length, 'anims', ok, '/', tot, 'imgs', imgs, 'broken', broken);
  console.log(errs.slice(0, 20).join('\n') || 'no errors', errs.length);
  await b.close();
})();
