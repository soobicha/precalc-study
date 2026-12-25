// calc/anim/<unit>.js -> app/animpack/u<unit>.js (one file per unit: the shared code once, then every animation)
// anim/more/<n>.js: later animations of precalculus in the same format, added to app/animpack/u<n>.js behind the older ones
// A unit file calls  A('uc1l1_name', height, ['caption', ...], L => p => [ ...drawing ])
const fs = require('fs'), path = require('path'), esbuild = require(__dirname + '/../tools/node_modules/esbuild'), cal = require('./cal.js');
const min = s => esbuild.transformSync(s, { loader: 'tsx', jsx: 'transform', minify: true, charset: 'utf8' }).code.trim().replace(/;$/, '');
const dir = __dirname + '/../calc/anim', caps = JSON.parse(fs.readFileSync(__dirname + '/../animcaps.json', 'utf8')); let n = 0;
const more = __dirname + '/more', files = d => fs.existsSync(d) ? fs.readdirSync(d).filter(f => /^[a-z]?\d+\.js$/.test(f)).map(f => path.join(d, f)) : [];
for (const file of [...files(dir), ...files(more)]) {
  const u = path.basename(file, '.js'), f = u + '.js', out = [min(cal.PRELUDE), 'window.ANIM=window.ANIM||{}', '(function(){const h=React.createElement'];
  const A = (id, body, c, make) => { if (!id.startsWith(`u${u}l`)) throw new Error(id + ' is in the wrong file'); caps[id] = c.map(cal.plain); n++;
    out.push(`ANIM[${JSON.stringify(id)}]=CAL(${JSON.stringify(c.map(cal.wrap))},${body},${min('__m=' + make).replace(/^__m=/, '')})`); };
  // H('name', function): a helper that the animations of this unit share
  const H = (name, fn) => out.push(`const ${name}=${min('__m=' + fn).replace(/^__m=/, '')}`);
  if (u[0] === 'm') new Function('A', 'H', fs.readFileSync(__dirname + '/cal3.js', 'utf8'))(A, H);  // Calculus 3: surfaces, level curves, vector fields
  new Function('A', 'H', fs.readFileSync(file, 'utf8'))(A, H);
  fs.mkdirSync(__dirname + '/../app/animpack', { recursive: true }); fs[/^\d/.test(u) ? 'appendFileSync' : 'writeFileSync'](`${__dirname}/../app/animpack/u${u}.js`, (/^\d/.test(u) ? ';\n' : '') + out.join(';\n') + '})();\n');
}
fs.writeFileSync(__dirname + '/../animcaps.json', JSON.stringify(caps)); console.log('calculus animations', n);
