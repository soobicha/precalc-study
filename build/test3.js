const { chromium } = require(__dirname + '/tools/node_modules/playwright-core');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1180, height: 820 } });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push('pageerror ' + e.message));
  p.on('console', m => { if (m.type() === 'error') errs.push('console ' + m.text()); });
  await p.goto('http://localhost:8765/#/lesson/2-2'); await p.waitForTimeout(1500);
  // animation: press Play/Next
  await p.evaluate(() => document.querySelectorAll('.anim')[1].scrollIntoView({ block: 'center' })); await p.waitForTimeout(800);
  const before = await p.evaluate(() => document.querySelectorAll('.anim')[1].innerText.slice(0, 80));
  const btns = 'svg';
  await p.locator('.anim').nth(1).locator('svg text', { hasText: /^Next$/ }).click();
  await p.waitForTimeout(1500);
  const after = await p.evaluate(() => document.querySelectorAll('.anim')[1].innerText.slice(0, 80));
  console.log('anim buttons', btns, '\nbefore:', before, '\nafter:', after);
  await p.screenshot({ path: '/tmp/shots/anim-next.png' });
  // calculator
  await p.click('#b-calc'); await p.waitForTimeout(300);
  for (const k of ['sin', 'π', '÷', '6', ')', '=']) await p.click(`#calc .keys button:text-is("${k}")`);
  console.log('calc result', await p.textContent('#calc .res'), '| hist', await p.textContent('#calc .hist'));
  await p.fill('#calc input.expr', '2^10 + 5!'); await p.press('#calc input.expr', 'Enter');
  console.log('calc2', await p.textContent('#calc .res'));
  await p.screenshot({ path: '/tmp/shots/calc.png' });
  await p.click('#calc .modes button:text-is("Graph")'); await p.waitForTimeout(200);
  const inp = p.locator('#calc .fnrow input'); await inp.nth(1).fill('tan(x)'); await inp.nth(2).fill('1/(x-1)');
  await p.click('#calc button:text-is("Trig window")'); await p.waitForTimeout(200);
  const g = await p.locator('#graph-wrap').boundingBox(); await p.mouse.click(g.x + g.width * 0.6, g.y + 100); await p.waitForTimeout(200);
  console.log('trace', await p.textContent('#trace'));
  await p.screenshot({ path: '/tmp/shots/graph.png' });
  await p.click('#c-close');
  // ink with mouse
  await p.click('#b-pen'); await p.waitForTimeout(300);
  await p.mouse.move(420, 300); await p.mouse.down();
  for (let i = 0; i < 40; i++) await p.mouse.move(420 + i * 8, 300 + Math.sin(i / 4) * 40);
  await p.mouse.up();
  await p.mouse.move(420, 420); await p.mouse.down(); await p.mouse.move(800, 430, { steps: 20 }); await p.mouse.up();
  await p.waitForTimeout(400);
  const ink1 = await p.evaluate(async () => { const v = await KV.get('ink:2-2/guide', []); return ['ink:2-2/guide=' + v.length, await KV.backend()]; });
  console.log('ink saved', ink1);
  await p.screenshot({ path: '/tmp/shots/ink.png' });
  await p.mouse.wheel(0, 300); await p.waitForTimeout(400);
  await p.screenshot({ path: '/tmp/shots/ink-scrolled.png' });
  await p.click('#inkbar button:text-is("Done")');
  // ask panel
  await p.click('#b-ask'); await p.waitForTimeout(300);
  await p.fill('#ask textarea', 'Why is cos(pi - theta) negative?');
  console.log('ask ctx', await p.textContent('#ask .ctx'));
  const [pop] = await Promise.all([ctx.waitForEvent('page', { timeout: 3000 }).catch(() => null), p.click('#ask a:text-is("Ask in Claude ↗")')]);
  console.log('opened', pop ? pop.url().slice(0, 260) : 'none');
  if (pop) await pop.close();
  await p.screenshot({ path: '/tmp/shots/ask.png' });
  // videos tab
  await p.click('#b-ask');
  await p.evaluate(() => { location.hash = '#/lesson/2-2/videos'; }); await p.waitForTimeout(500);
  await p.click('.vid button.primary'); await p.waitForTimeout(500);
  console.log('iframe', await p.evaluate(() => document.querySelector('.vid iframe')?.src));
  await p.screenshot({ path: '/tmp/shots/videos.png' });
  console.log(errs.join('\n') || 'no errors');
  await b.close();
})();
