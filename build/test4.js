const { chromium } = require(__dirname + '/tools/node_modules/playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 820, height: 1180 } }); // iPad portrait
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push('pageerror ' + e.message));
  await p.goto('http://localhost:8765/'); 
  await p.waitForFunction(() => App.offline.total && App.offline.done === App.offline.total && !App.offline.running, null, { timeout: 120000 });
  console.log('saved', await p.evaluate(() => App.offline.done + '/' + App.offline.total));
  await ctx.setOffline(true);
  await p.reload(); await p.waitForTimeout(1000);
  await p.evaluate(() => { location.hash = '#/lesson/7-13'; }); await p.waitForTimeout(1200);
  await p.evaluate(async () => { for (const a of document.querySelectorAll('.anim')) { a.scrollIntoView(); await new Promise(r => setTimeout(r, 300)); } window.scrollTo(0, 0); });
  await p.waitForTimeout(800);
  const r = await p.evaluate(() => ({ chip: document.getElementById('netchip').textContent, guide: !!document.querySelector('.guide'), anims: [...document.querySelectorAll('.anim')].map(a => !!a.querySelector('svg')), imgs: [...document.querySelectorAll('.guide img')].map(i => { i.loading = 'eager'; return i.src.split('/').pop(); }) }));
  await p.waitForTimeout(800);
  r.imgok = await p.evaluate(() => [...document.querySelectorAll('.guide img')].map(i => i.naturalWidth > 0));
  console.log(JSON.stringify(r));
  await p.screenshot({ path: '/tmp/shots/offline-portrait.png' });
  await p.click('#b-ask'); await p.fill('#ask textarea', 'what is a determinant?'); await p.click('#ask a:text-is("Ask in Claude ↗")'); await p.waitForTimeout(300);
  console.log('queue', await p.evaluate(() => localStorage['ask-queue']));
  await p.screenshot({ path: '/tmp/shots/offline-ask.png' });
  await p.click('#b-ask');
  await p.click('#b-calc'); await p.fill('#calc input.expr', 'nCr(52,5)'); await p.press('#calc input.expr', 'Enter');
  console.log('calc offline', await p.textContent('#calc .res'));
  await p.screenshot({ path: '/tmp/shots/offline-calc.png' });
  console.log(errs.join('\n') || 'no errors');
  await b.close();
})();
