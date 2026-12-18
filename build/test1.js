const { chromium } = require(__dirname + '/tools/node_modules/playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1180, height: 820 }, deviceScaleFactor: 1, hasTouch: true, userAgent: 'Mozilla/5.0 (iPad; CPU OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1' });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push('pageerror ' + e.message)); p.on('console', m => { if (m.type() === 'error') errs.push('console ' + m.text()); });
  p.on('requestfailed', r => errs.push('reqfail ' + r.url()));
  await p.goto('http://localhost:8765/'); await p.waitForTimeout(1500);
  await p.screenshot({ path: '/tmp/shots/home.png' });
  await p.goto('http://localhost:8765/#/lesson/2-2'); await p.waitForTimeout(1500);
  await p.screenshot({ path: '/tmp/shots/l22-top.png' });
  // scroll to first animation
  await p.evaluate(() => document.querySelector('.anim').scrollIntoView({ block: 'center' })); await p.waitForTimeout(1200);
  await p.screenshot({ path: '/tmp/shots/l22-anim.png' });
  const info = await p.evaluate(() => ({ anims: document.querySelectorAll('.anim').length, mounted: [...document.querySelectorAll('.anim')].filter(a => a.querySelector('svg')).length, imgs: document.querySelectorAll('.guide img').length, details: document.querySelectorAll('.guide details').length, katex: document.querySelectorAll('.katex-display').length }));
  console.log(JSON.stringify(info));
  console.log(errs.slice(0, 15).join('\n') || 'no errors');
  await b.close();
})();
