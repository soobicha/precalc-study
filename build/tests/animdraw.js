// Draws every calculus animation at every step and halfway between two steps, without a browser (takes seconds).
// Finds what a look at step 0 misses: a drawing that throws, coordinates that are not numbers, raw TeX such as \frac on the screen.
// node tests/animdraw.js [unit ...]   (default: all units in app/animpack)
const fs = require('fs'), path = require('path'), vm = require('vm'), dir = __dirname + '/../app/animpack';
const el = (t, p, ...c) => typeof t === 'function' ? t({ ...p, children: c }) : { t, p: p || {}, c };
const React = { createElement: el, Fragment: 'frag', useState: v => [typeof v === 'function' ? v() : v, () => {}], useEffect() {}, useLayoutEffect() {}, useRef: v => ({ current: v }), useMemo: f => f(), useCallback: f => f };
const want = process.argv.slice(2), units = fs.readdirSync(dir).map(f => (/^u([a-z]?\d+)\.js$/.exec(f) || [])[1]).filter(u => u && (!want.length || want.includes(u)));
let n = 0, bad = 0; const still = [];  // still: steps whose picture is the same as the one before (allowed, but worth a look)
for (const u of units) {
  const win = { React }; win.window = win; const ctx = vm.createContext(Object.assign(win, { console, performance, Math }));
  vm.runInContext(fs.readFileSync(path.join(dir, `u${u}.js`), 'utf8'), ctx);
  for (const [id, comp] of Object.entries(win.ANIM)) {
    const found = new Set(), seen = []; n++; let last = 20;
    for (let s = 0; s <= last; s += .5) {
      let words = '', draw = '', hide = 0;
      const walk = e => { if (e === null || e === undefined || typeof e === 'boolean') return; if (Array.isArray(e)) return e.forEach(walk); if (typeof e !== 'object') { words += e; if (!hide) draw += e; return; }
        const cap = e.t === 'text' && e.p.x === '16' || /button|div|span/.test(e.t) && e.t !== 'tspan'; if (cap) hide++;
        for (const [k, v] of Object.entries(e.p)) if (k !== 'children' && k !== 'key' && (typeof v === 'number' ? !Number.isFinite(v) : typeof v === 'string' ? /NaN|undefined|Infinity|\[object/.test(v) : v === undefined && e.t !== 'text' && /^(c[xy]|[xy][12]?|r|width|height|d|points)$/.test(k))) found.add(`<${e.t}> ${k}=${String(v).slice(0, 40)}`);
        if (!hide) draw += e.t + JSON.stringify(e.p); e.c.forEach(walk); if (cap) hide--; if (e.t === 'text') words += '\n'; };
      try { walk(comp({ s })); } catch (e) { found.add('throws: ' + e.message); break; }
      const m = /Step \d+ of (\d+)/.exec(words); if (m) last = +m[1]; else { found.add('no step counter'); break; }
      if (Number.isInteger(s)) { draw = draw.split('g{"cursor"')[0]; if (s && draw === seen[s - 1]) still.push(`${id} ${s + 1}`); seen[s] = draw; }
      for (const l of words.split('\n')) if (/\\|NaN|\$/.test(l)) found.add('text: ' + l.slice(0, 60));
    }
    if (found.size) { bad++; console.log('FAIL', id, [...found].slice(0, 4).join(' | ')); }
  }
}
{ // the app loads the units one after the other into the same page: no name may be declared twice
  const win = { React }; win.window = win; const ctx = vm.createContext(Object.assign(win, { console, performance, Math }));
  try { for (const u of units) vm.runInContext(fs.readFileSync(path.join(dir, `u${u}.js`), 'utf8'), ctx); } catch (e) { bad++; console.log('FAIL two units on one page:', e.message); }
}
if (still.length) console.log(`same picture as the step before, please look (${still.length}): ${still.join(', ')}`);
console.log(`animdraw: ${n} animations drawn at every step, ${bad} with findings`); process.exit(bad || !n ? 1 : 0);
