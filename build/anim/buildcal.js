// calc/anim/<unit>.js -> app/animpack/u<unit>.js (one file per unit: the shared code once, then every animation)
// A unit file calls  A('uc1l1_name', height, ['caption', ...], L => p => [ ...drawing ])
const fs = require('fs'), path = require('path'), esbuild = require(__dirname + '/../tools/node_modules/esbuild'), cal = require('./cal.js');
const min = s => esbuild.transformSync(s, { loader: 'tsx', jsx: 'transform', minify: true, charset: 'utf8' }).code.trim().replace(/;$/, '');
const dir = __dirname + '/../calc/anim', caps = JSON.parse(fs.readFileSync(__dirname + '/../animcaps.json', 'utf8')); let n = 0;
for (const f of fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => /^c\d+\.js$/.test(f)) : []) {
  const u = f.slice(0, -3), out = [min(cal.PRELUDE), 'window.ANIM=window.ANIM||{}'];
  const A = (id, body, c, make) => { if (!id.startsWith(`u${u}l`)) throw new Error(id + ' is in the wrong file'); caps[id] = c.map(cal.plain); n++;
    out.push(`ANIM[${JSON.stringify(id)}]=CAL(${JSON.stringify(c.map(cal.wrap))},${body},${min('__m=' + make).replace(/^__m=/, '')})`); };
  new Function('A', fs.readFileSync(path.join(dir, f), 'utf8'))(A);
  fs.mkdirSync(__dirname + '/../app/animpack', { recursive: true }); fs.writeFileSync(`${__dirname}/../app/animpack/u${u}.js`, out.join(';\n') + ';\n');
}
fs.writeFileSync(__dirname + '/../animcaps.json', JSON.stringify(caps)); console.log('calculus animations', n);
