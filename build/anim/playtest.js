// node playtest.js id : click Play, take frames over time; click Back/Next and check step text
const puppeteer = require('puppeteer-core'); const path = require('path');
(async () => {
  const [id] = process.argv.slice(2);
  const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox'] });
  const pg = await b.newPage(); await pg.setViewport({ width: 880, height: 800 });
  const errs = []; pg.on('pageerror', e => errs.push(String(e)));
  await pg.goto('file://' + path.resolve(`out/${id}.test.html`) + '?p=0'); await new Promise(r => setTimeout(r, 300));
  const stepText = () => pg.evaluate(() => [...document.querySelectorAll('text')].map(t => t.textContent).find(s => s.startsWith('Step ')));
  const click = (label) => pg.evaluate((l) => { const t = [...document.querySelectorAll('g > text')].find(t => t.textContent === l); t.parentNode.parentNode.dispatchEvent(new MouseEvent('click', { bubbles: true })); }, label);
  const log = [];
  await click('Play'); 
  for (let i = 0; i < 12; i++) { await new Promise(r => setTimeout(r, 2500)); log.push(await stepText()); }
  log.push('after play: ' + await stepText());
  await click('Start over'); await new Promise(r => setTimeout(r, 200)); log.push('start over: ' + await stepText());
  await click('Next'); await new Promise(r => setTimeout(r, 2000)); log.push('next: ' + await stepText());
  await click('Next'); await new Promise(r => setTimeout(r, 2000)); log.push('next: ' + await stepText());
  await click('Back'); await new Promise(r => setTimeout(r, 300)); log.push('back: ' + await stepText());
  console.log(log.join(' | ')); console.log('errors', errs);
  await b.close();
})();
