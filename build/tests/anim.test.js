// Animations: idle ones cost nothing (no frame loop), and Play/Next/Back still work.
const { chromium } = require(__dirname + '/../tools/node_modules/playwright-core');
const BASE = process.argv[2] || 'http://localhost:8765/';
let pass = 0, fail = 0;
const ok = (c, msg, extra) => { if (c) pass++; else fail++; console.log((c ? 'PASS ' : 'FAIL ') + msg + (extra !== undefined ? '  ' + JSON.stringify(extra) : '')); };
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const ctx = await b.newContext({ viewport: { width: 1180, height: 820 } });
  await ctx.addInitScript(() => { window.__raf = 0; const r = window.requestAnimationFrame.bind(window); window.requestAnimationFrame = f => { window.__raf++; return r(f); }; });
  const p = await ctx.newPage(); const errs = [];
  p.on('pageerror', e => errs.push('pageerror ' + e.message));
  const frames = async ms => { const a = await p.evaluate(() => window.__raf); await p.waitForTimeout(ms); return (await p.evaluate(() => window.__raf)) - a; };
  for (const [L, want] of [['2-2', 6], ['10-15', 4], ['7-9', 3], ['1-1', 4], ['1-5', 5]]) {
  await p.goto(BASE + '#/lesson/' + L); await p.reload(); await p.waitForSelector('.anim svg'); await p.waitForTimeout(1500);
  const n = await p.locator('.anim svg').count();
  ok(n === want, `all ${want} animations of lesson ${L} are open at once`, n);
  const idle = await frames(1000);
  ok(idle <= 2, `${L}: idle page asks for no animation frames`, idle);
  const a = p.locator('.anim').nth(0);
  await a.scrollIntoViewIfNeeded();
  const cap = async () => (await a.locator('svg text').first().textContent()).slice(0, 50);
  const step = async () => (await a.locator('svg text', { hasText: /^Step / }).textContent());
  const c0 = await cap(), s0 = await step();
  await a.locator('svg text', { hasText: /^Next$/ }).click();
  const moving = await frames(600);
  ok(moving > 20, `${L}: Next animates`, moving);
  await p.waitForTimeout(1500);
  ok((await step()) !== s0 && (await cap()) !== c0, 'Next moves to step 1 with a new caption', [s0, await step()]);
  ok(await frames(1000) <= 2, 'stops asking for frames once the step is reached');
  await a.locator('svg text', { hasText: /^Back$/ }).click(); await p.waitForTimeout(1600);
  ok((await step()) === s0, 'Back returns to the start', await step());
  await a.locator('svg text', { hasText: /^Play$/ }).click(); await p.waitForTimeout(2500);
  ok(/Pause/.test(await a.innerText()) && (await step()) !== s0, `${L}: Play runs on its own`, await step());
  await a.locator('svg text', { hasText: /^Pause$/ }).click(); await p.waitForTimeout(1700);
  ok(await frames(1000) <= 2, 'Pause stops the frame loop');
  }
  ok(errs.length === 0, 'no page errors', errs);
  console.log(`animation tests: ${pass} passed, ${fail} failed`);
  await b.close(); process.exit(fail ? 1 : 0);
})();
