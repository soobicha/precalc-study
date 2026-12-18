// node shots.js id p1 p2 ...  -> out/shots/id_p.png
const puppeteer = require('puppeteer-core'); const path = require('path'); const fs = require('fs');
(async () => {
  const [id, ...ps] = process.argv.slice(2);
  fs.mkdirSync('out/shots', { recursive: true });
  const b = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', args: ['--no-sandbox', '--allow-file-access-from-files'] });
  const pg = await b.newPage(); await pg.setViewport({ width: 880, height: 700, deviceScaleFactor: 1 });
  const errs = []; pg.on('pageerror', e => errs.push(String(e))); pg.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  for (const p of ps) {
    await pg.goto('file://' + path.resolve(`out/${id}.test.html`) + '?p=' + p); await new Promise(r => setTimeout(r, 300));
    const el = await pg.$('svg'); await el.screenshot({ path: `out/shots/${id}_${p}.png` });
  }
  console.log('errors:', errs.length ? errs.slice(0, 5) : 'none');
  await b.close();
})();
