// Builds the offline unit resources (review articles, practice quizzes) from their sources.
// Usage: node media/mkres.js <source dir with *.md> <output dir>
// Writes <output dir>/<id>.html (the page body) and <output dir>/resources.json (titles, lessons).
//
// Source format: front matter (key: value lines between ---), then Markdown with
//   $...$ and $$...$$     math, typeset with KaTeX
//   ::fig tri {json}      a triangle drawn to scale (see triSVG below)
//   ::graph {json}        an x-y graph drawn from its equations (see graphSVG below)
//                         {"bar":[["2",0.35],…],"max":0.4,"by":0.1,"xl":"X"}  a bar graph of probabilities
//                         {"venn":["tea","coffee"],"n":[8,5,12,"25"]}  two circles: left only, both, right only, outside
//                         {"spin":[["win",1],["lose",3]]}  a spinner, each part as wide as its number says
//   ::hline {json}        a graph with a level line to slide up and down: the horizontal line test (js/plane.js moves it)
//   ::plane {json}        the grid of the complex plane turning and stretching (js/plane.js draws it)
//   ::move {json}         the x-y plane moved by 2 x 2 matrices: {"rng":5,"steps":[[[1,3],[-2,0]]],"arrows":1,"v":[-1,2],"caps":[…]};
//                         a step can also be "wave" or "shift" (not linear); with "line":1 the steps are numbers that move the number line
//   ![alt](graphie:<hash>) the same kind of graph inside a table cell
//   ::graphie <hash> alt  a Khan Academy graph: assets/<hash>.svg with its labels, assets/<hash>-data.json
//   ::img <file> alt      a picture from assets/, stored inside the page
//   ::more Title … ::endmore   a part that opens on tap
//   :::q Title            a question, closed by a line ":::", with optional parts
//     ::choices single|multi   then "- [x] right option" / "- [ ] wrong option" lines
//                              an option can be a picture: "- [x] ::graph {json}" or "- [x] ::graphie <hash> alt"
//     ::plot {json}            tap the point on the complex plane: {"rng":10,"pt":[-4,7]}, or tap one or more
//                              points on an x-y graph: {"pts":[[5,-8],[5,4]],"tip":"said after a wrong try","graph":{json of ::graph}}
//     ::hint  ::answer  ::solution
const fs = require('fs'), path = require('path');
const T = path.join(__dirname, '..', 'tools', 'node_modules') + '/';
const { marked } = require(T + 'marked');
const katex = require(T + 'katex');

const [src, out] = process.argv.slice(2);
if (!src || !out) { console.error('usage: node media/mkres.js <src> <out>'); process.exit(2); }
fs.mkdirSync(out, { recursive: true });
const errs = [];
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Khan Academy's colour names in formulas, in shades that read well on white
const COL = { blueD: '0b7a9e', blueE: '0b6a8e', greenD: '1a7f3c', greenE: '1a6f3c', goldD: 'b35c00', goldE: '9a5000', purpleC: '6b3fb5', purpleD: '6b3fb5',
  purpleE: '5a32a0', purple: '6b3fb5', tealD: '00766c', tealE: '00695c', redD: 'c02a2a', redE: 'a82020', maroonD: 'a03060', maroonE: '8a2850', gray: '666666' }; // no #: KaTeX would read it as a macro argument
const macros = Object.fromEntries(Object.entries(COL).map(([k, v]) => ['\\' + k, `{\\textcolor{${v}}{#1}}`]));
// spellings that Khan Academy's own typesetter takes and KaTeX does not
const spell = m => m.replace(/(^|[^\\])#/g, '$1\\#').replace(/\\begin\{array\}\{([A-Zlcr|]+)\}/g, (_, c) => `\\begin{array}{${c.toLowerCase()}}`)
  .replace(/\\bold\s*(\\[a-zA-Z]+\s*(?:\{[^{}]*\}|\w))/g, '\\bold{$1}').replace(/\\(begin|end)\{align\*?\}/g, '\\$1{aligned}');
const tex = (m, displayMode, throwOnError) => katex.renderToString(spell(m), { displayMode, throwOnError, strict: false, macros: { ...macros } });

// ---------- math: pull it out before Markdown runs, put it back after ----------
function md(text, inline) {
  const math = [];
  let t = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => { math.push([m, true]); return `MATHTOKEN${math.length - 1}X`; });
  t = t.replace(/\$([^$\n]+?)\$/g, (_, m) => { math.push([m, false]); return `MATHTOKEN${math.length - 1}X`; });
  let html = inline ? marked.parseInline(t) : marked.parse(t);
  html = html.replace(/MATHTOKEN(\d+)X([.,;:?!)]*)/g, (_, i, end) => {
    const [m, disp] = math[+i]; let h;
    try { h = tex(m, disp, true); }
    catch (e) { errs.push(e.message.slice(0, 140)); h = tex(m, disp, false); }
    // a full stop or comma stays on the line of its formula, unless the formula is long enough to need breaking itself
    return end && !disp && (m.length <= 24 || h.split('class="base"').length === 2) ? `<span class="nb">${h}${end}</span>` : h + end;
  });
  // a table without column titles
  html = html.replace(/<thead>\s*<tr>(\s*<th[^>]*><\/th>)+\s*<\/tr>\s*<\/thead>/g, '');
  // a display formula alone in a paragraph: keep it as a block that scrolls sideways on a narrow screen
  return html.replace(/<p>(<span class="katex-display">[\s\S]*?<\/span>)<\/p>/g, '<div class="math">$1</div>');
}

// ---------- triangle figures ----------
// spec: names [3], ang [3] degrees or null, side [3] (side[i] is opposite vertex i) or null,
// obtuse: index of an angle to take as obtuse when two sides and a non-included angle are given,
// la [3] angle labels, ls [3] side labels. Missing values are solved first, so the drawing is to scale.
const rad = d => d * Math.PI / 180, deg = r => r * 180 / Math.PI;
function solve(sp) {
  const A = sp.ang.slice(), S = sp.side.slice();
  const k = v => v != null;
  for (let it = 0; it < 8; it++) {
    const na = A.filter(k).length;
    if (na === 2) { const i = A.findIndex(v => !k(v)); A[i] = 180 - A.reduce((s, v) => s + (v || 0), 0); }
    if (S.every(k)) for (let i = 0; i < 3; i++) if (!k(A[i])) { // three sides: law of cosines (never ambiguous)
      const [a, b, c] = [S[i], S[(i + 1) % 3], S[(i + 2) % 3]];
      A[i] = deg(Math.acos((b * b + c * c - a * a) / (2 * b * c)));
    }
    for (let i = 0; i < 3; i++) { // two sides and the angle between them
      const j = (i + 1) % 3, l = (i + 2) % 3;
      if (k(A[i]) && !k(S[i]) && k(S[j]) && k(S[l])) S[i] = Math.sqrt(S[j] ** 2 + S[l] ** 2 - 2 * S[j] * S[l] * Math.cos(rad(A[i])));
    }
    for (let i = 0; i < 3; i++) if (k(A[i]) && k(S[i])) { // a known angle-side pair: law of sines
      const r = S[i] / Math.sin(rad(A[i]));
      for (let j = 0; j < 3; j++) {
        if (j === i) continue;
        if (k(S[j]) && !k(A[j]) && !S.every(k)) { const a = deg(Math.asin(Math.min(1, S[j] / r))); A[j] = sp.obtuse === j ? 180 - a : a; }
        else if (k(A[j]) && !k(S[j])) S[j] = r * Math.sin(rad(A[j]));
      }
    }
  }
  if (!A.every(k) || !S.every(k)) throw new Error('triangle not solvable: ' + JSON.stringify(sp));
  const sum = A[0] + A[1] + A[2];
  if (Math.abs(sum - 180) > 0.01) throw new Error('angles add to ' + sum + ': ' + JSON.stringify(sp));
  return { A, S };
}
function triSVG(sp) {
  const { A, S } = solve(sp);
  // vertex 0 at the origin, vertex 1 along the x-axis, vertex 2 above (y up for now)
  let P = [[0, 0], [S[2], 0], [S[1] * Math.cos(rad(A[0])), S[1] * Math.sin(rad(A[0]))]];
  const W = 520, H = 270, M = 52;
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
  const w = Math.max(...xs) - Math.min(...xs), h = Math.max(...ys) - Math.min(...ys);
  const sc = Math.min((W - 2 * M) / w, (H - 2 * M) / h);
  const ox = (W - w * sc) / 2 - Math.min(...xs) * sc, oy = (H - h * sc) / 2;
  P = P.map(([x, y]) => [ox + x * sc, H - oy - (y - Math.min(...ys)) * sc]);
  const G = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
  const unit = (v) => { const n = Math.hypot(v[0], v[1]) || 1; return [v[0] / n, v[1] / n]; };
  const f = n => n.toFixed(1);
  const parts = [`<polygon points="${P.map(p => f(p[0]) + ',' + f(p[1])).join(' ')}" class="tri-fill"/>`];
  const lab = s => s && s.includes('?') ? 'tri-q' : 'tri-k';
  for (let i = 0; i < 3; i++) {
    const p = P[i], u1 = unit([P[(i + 1) % 3][0] - p[0], P[(i + 1) % 3][1] - p[1]]), u2 = unit([P[(i + 2) % 3][0] - p[0], P[(i + 2) % 3][1] - p[1]]);
    const out = unit([p[0] - G[0], p[1] - G[1]]);
    if (sp.names[i]) parts.push(`<text x="${f(p[0] + out[0] * 20)}" y="${f(p[1] + out[1] * 20 + 5)}" text-anchor="middle" class="tri-v">${esc(sp.names[i])}</text>`);
    const la = (sp.la || [])[i];
    if (la) {
      const r = 22, a1 = Math.atan2(u1[1], u1[0]), a2 = Math.atan2(u2[1], u2[0]);
      let d = a2 - a1; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI;
      const q = [p[0] + r * Math.cos(a1), p[1] + r * Math.sin(a1)], e = [p[0] + r * Math.cos(a1 + d), p[1] + r * Math.sin(a1 + d)];
      parts.push(`<path d="M${f(q[0])},${f(q[1])} A${r},${r} 0 0 ${d > 0 ? 1 : 0} ${f(e[0])},${f(e[1])}" class="tri-arc"/>`);
      const bis = unit([u1[0] + u2[0], u1[1] + u2[1]]);
      const rr = A[i] < 35 ? 58 : A[i] < 60 ? 46 : 40; // narrow corners: put the label further in
      parts.push(`<text x="${f(p[0] + bis[0] * rr)}" y="${f(p[1] + bis[1] * rr + 5)}" text-anchor="middle" class="${lab(la)}">${esc(la)}</text>`);
    }
    const ls = (sp.ls || [])[i];
    if (ls) { // side i joins the two other vertices
      const a = P[(i + 1) % 3], b = P[(i + 2) % 3], mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
      let nrm = unit([-(b[1] - a[1]), b[0] - a[0]]);
      if ((mid[0] - p[0]) * nrm[0] + (mid[1] - p[1]) * nrm[1] < 0) nrm = [-nrm[0], -nrm[1]];
      const off = 15 + Math.abs(nrm[0]) * 4.5 * ls.length; // sideways labels need room for their width
      parts.push(`<text x="${f(mid[0] + nrm[0] * off)}" y="${f(mid[1] + nrm[1] * 16 + 5)}" text-anchor="middle" class="${lab(ls)}">${esc(ls)}</text>`);
    }
  }
  return `<figure class="fig tri"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc('Triangle ' + sp.names.filter(Boolean).join(', ') + (sp.la || []).filter(Boolean).map(s => ', angle ' + s).join('') + (sp.ls || []).filter(Boolean).map(s => ', side ' + s).join(''))}">${parts.join('')}</svg></figure>`;
}

// ---------- Khan Academy graphs: lines from the svg, labels from the data file ----------
let gn = 0;
function graphie(hash, alt, small) {
  const read = f => fs.readFileSync(path.join(src, 'assets', hash + f), 'utf8');
  const n = ++gn, w = +read('.svg').match(/width="([\d.]+)"/)[1], h = +read('.svg').match(/height="([\d.]+)"/)[1];
  const svg = read('.svg').replace(/^[\s\S]*?<svg/, '<svg').replace(/clip-(\d+)/g, `g${n}-clip-$1`)
    .replace(/<svg[^>]*>/, `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">`);
  const data = JSON.parse(read('-data.json').trim().replace(/^\w+\(/, '').replace(/\);?$/, ''));
  const [[x0, x1], [y0, y1]] = data.range, pc = v => (100 * v).toFixed(2) + '%';
  const labels = data.labels.map(l => {
    const [x, y] = l.coordinates, t = l.content.replace(/\\llap\{-\}/g, '-').replace(/\\small\s*(\{[^{}]*(?:\{[^{}]*\}[^{}]*)*\}|\\text\{[^{}]*\})/g, '$1').replace(/\\large/g, '').replace(/\\Large\s*(?=\\begin\{align)/, '\\large ');
    let html; try { html = l.typesetAsMath === false ? esc(l.content) : tex(t, false, true); } catch (e) { errs.push(hash + ': ' + e.message.slice(0, 120)); html = esc(t); }
    return `<span class="gl ${l.alignment || 'center'}${/small/.test(l.content) ? ' small' : ''}" style="left:${pc((x - x0) / (x1 - x0))};top:${pc((y1 - y) / (y1 - y0))}">${html}</span>`;
  }).join('');
  if (small) return `<span class="fig graphie" role="img" aria-label="${esc(alt)}" style="display:block;margin:4px auto;width:${Math.min(w, 230)}px"><span class="gbox" style="display:block;max-width:100%">${svg}${labels}</span></span>`;
  return `<figure class="fig graphie" role="img" aria-label="${esc(alt)}"><div class="gbox" style="max-width:${Math.max(420, Math.round(w * 1.25))}px">${svg}${labels}</div></figure>`;
}
// graphs in table cells: small, and spans, because a paragraph can't hold a figure
const inCells = html => html.replace(/<img src="graphie:([0-9a-f]{40})" alt="([^"]*)"[^>]*>/g, (_, hash, alt) => graphie(hash, alt.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&'), true));
function image(file, alt) {
  const b = fs.readFileSync(path.join(src, 'assets', file)), type = file.endsWith('.svg') ? 'svg+xml' : (file.match(/\.(png|webp|gif)$/) || [, 'jpeg'])[1];
  const size = type === 'gif' ? ` style="max-width:${Math.min(480, Math.round(b.readUInt16LE(6) * 1.35))}px"` : ''; // a small moving picture is not blown up
  return `<figure class="fig pic" data-ink="pic${++gn}"><img${size} alt="${esc(alt)}" src="data:image/${type};base64,${b.toString('base64')}"></figure>`;
}

// ---------- x-y graphs drawn from their equations ----------
// spec: x [from, to], y [from, to]; step = grid line spacing (1), lab = spacing of the numbers; w, h = size in pixels
//   curves: {f:"x*x", on:[from, to], c} a function of x (breaks at the v lines), {ell:[cx, cy, rx, ry]},
//           {hyp:[cx, cy, across, up, "x" or "y"]} opening along x or y, {line:[x1, y1, x2, y2]}
//   v, h: dashed lines x = ..., y = ...;  pts: [x, y, "label", "o" for an open circle];  txt: [x, y, "words", c]
//   arr: [x1, y1, x2, y2, "label", c] an arrow (a vector), its label beside the middle;  poly: [[x, y], ...] a grey area behind the curves
//   field: "x + y" a slope field, a short line at every grid point, fs = spacing (1);  bars: [[x, height, "words under it"], ...] a bar chart, bw = width of a bar (0.7)
//   box: [cx, cy, across, up] a dashed box;  c: b blue, r red, g green, p purple;  alt: the description
let grn = 0;
const pic = (sp, W, H, inner, cls) => ({ svg: `<svg class="gr${cls}" viewBox="0 0 ${W} ${H}" style="max-width:${sp.max_w || W}px" role="img" aria-label="${esc(sp.alt)}">${inner.join('')}</svg>` });
const TINT = ['#bcd3ec', '#f3c9c4', '#ffffff', '#cfe6d0', '#efe3c2', '#e0d3ee'];
function barSVG(sp, cls) {
  const n = sp.bar.length, W = sp.w || 90 + n * 48, H = sp.h2 || 210, by = sp.by || 0.1, top = sp.max || 0.5, L = 46, R = 10, T = 16, B = 40, f = v => (+v.toFixed(1)).toString();
  const Y = v => T + (H - T - B) * (1 - v / top), cw = (W - L - R) / n, bw = cw * 0.66, o = [`<rect width="${W}" height="${H}" fill="#fff"/><g class="pl-base">`];
  for (let k = 0; k * by <= top + 1e-9; k++) { const v = +(k * by).toFixed(4); o.push(`<line x1="${L}" x2="${W - R}" y1="${f(Y(v))}" y2="${f(Y(v))}"${k ? '' : ' class="ax"'}/><text x="${L - 6}" y="${f(Y(v) + 4)}" text-anchor="end">${v}</text>`); }
  sp.bar.forEach(([t, v], i) => { const x = L + cw * (i + 0.5); o.push(`<text x="${f(x)}" y="${H - B + 16}" text-anchor="middle">${esc(t)}</text>`);
    o.push(`<rect x="${f(x - bw / 2)}" y="${f(Y(v))}" width="${f(bw)}" height="${f(Y(0) - Y(v))}" fill="#bcd3ec" stroke="#1f5fbf" stroke-width="1.4"/>`); });
  o.push(`<text class="nm" x="${f((L + W - R) / 2)}" y="${H - 6}" text-anchor="middle">${esc(sp.xl || 'X')}</text></g>`);
  return pic(sp, W, H, o, cls);
}
function vennSVG(sp, cls) {
  const [a, b] = sp.venn, [l, m, r, out] = sp.n, t = (x, y, s, c = 'k') => s === undefined || s === '' ? '' : `<text class="gr-t ${c}" x="${x}" y="${y}" text-anchor="middle">${esc(s)}</text>`;
  return pic(sp, 380, 220, ['<rect x="1" y="1" width="378" height="218" fill="#fff" stroke="#55554f" stroke-width="1.4"/>',
    '<circle cx="150" cy="120" r="80" fill="#bcd3ec" fill-opacity=".55" stroke="#1f5fbf" stroke-width="2"/><circle cx="230" cy="120" r="80" fill="#f3c9c4" fill-opacity=".55" stroke="#c62828" stroke-width="2"/>',
    t(110, 26, a, 'b'), t(270, 26, b, 'r'), t(110, 125, l), t(190, 125, m), t(270, 125, r), t(348, 206, out)], cls);
}
function spinSVG(sp, cls) {
  const tot = sp.spin.reduce((s, p) => s + p[1], 0), R = 98, o = [], P = (r, a) => (110 + r * Math.sin(a)).toFixed(1) + ',' + (110 - r * Math.cos(a)).toFixed(1), names = [...new Set(sp.spin.map(p => p[0]))]; let at = 0;
  for (const [t, w] of sp.spin) { const a = at / tot * 2 * Math.PI, b = (at + w) / tot * 2 * Math.PI, c = (a + b) / 2; at += w;
    o.push(`<path d="M110,110 L${P(R, a)} A${R},${R} 0 ${b - a > Math.PI ? 1 : 0} 1 ${P(R, b)} Z" fill="${TINT[names.indexOf(t) % TINT.length]}" stroke="#1d1d1b" stroke-width="1.6"/>`);
    const [x, y] = P(62, c).split(','); o.push(`<text class="gr-t k" x="${x}" y="${(+y + 5).toFixed(1)}" text-anchor="middle">${esc(t)}</text>`); }
  return pic(sp, 220, 220, o, cls);
}
function graphSVG(sp, cls = '') {
  if ((sp.bar || sp.venn || sp.spin) && !sp.alt) throw new Error('picture without alt: ' + JSON.stringify(sp).slice(0, 80));
  if (sp.bar) return barSVG(sp, cls);
  if (sp.venn) return vennSVG(sp, cls);
  if (sp.spin) return spinSVG(sp, cls);
  const [x0, x1] = sp.x || [-10, 10], [y0, y1] = sp.y || [-10, 10], W = sp.w || 380, H = sp.h2 || Math.round(W * (y1 - y0) / (x1 - x0));
  const X = v => (v - x0) / (x1 - x0) * W, Y = v => (y1 - v) / (y1 - y0) * H, f = n => (+n.toFixed(1)).toString();
  const step = sp.step || 1, lab = sp.lab || ((x1 - x0) > 12 ? 2 : 1), minus = v => String(v).replace('-', '−'), id = 'gr' + (++grn);
  if (!sp.alt) throw new Error('graph without alt: ' + JSON.stringify(sp).slice(0, 80));
  const o = [`<rect x="0" y="0" width="${W}" height="${H}" fill="#fff"/>`, '<g class="pl-base">'];
  for (let k = Math.ceil(x0 / step) * step; k <= x1; k += step) o.push(`<line x1="${f(X(k))}" x2="${f(X(k))}" y1="0" y2="${H}"/>`);
  for (let k = Math.ceil(y0 / step) * step; k <= y1; k += step) o.push(`<line x1="0" x2="${W}" y1="${f(Y(k))}" y2="${f(Y(k))}"/>`);
  const ax = Math.min(H - 1, Math.max(1, Y(0))), ay = Math.min(W - 1, Math.max(1, X(0)));
  o.push(`<line class="ax" x1="0" x2="${W}" y1="${f(ax)}" y2="${f(ax)}"/><line class="ax" x1="${f(ay)}" x2="${f(ay)}" y1="0" y2="${H}"/>`);
  for (let k = Math.ceil(x0 / lab) * lab; k <= x1; k += lab) if (k && X(k) > 8 && X(k) < W - 16) o.push(`<text x="${f(X(k))}" y="${f(ax + 15 > H ? ax - 5 : ax + 15)}" text-anchor="middle">${minus(k)}</text>`);
  const laby = sp.laby || lab;
  for (let k = Math.ceil(y0 / laby) * laby; k <= y1; k += laby) if (k && Y(k) > 16 && Y(k) < H - 6) o.push(`<text x="${f(ay < 26 ? ay + 5 : ay - 5)}" y="${f(Y(k) + 4)}" text-anchor="${ay < 26 ? 'start' : 'end'}">${minus(k)}</text>`);
  o.push(`<text class="nm" x="${W - 5}" y="${f(ax - 6)}" text-anchor="end">x</text><text class="nm" x="${f(ay + 6)}" y="12">y</text></g>`);
  for (const v of sp.v || []) o.push(`<line class="gr-as" x1="${f(X(v))}" x2="${f(X(v))}" y1="0" y2="${H}"/>`);
  for (const v of sp.h || []) o.push(`<line class="gr-as" x1="0" x2="${W}" y1="${f(Y(v))}" y2="${f(Y(v))}"/>`);
  if (sp.field) { // a slope field: a short line with the slope of the rule at every point; upright where it divides by 0
    const m = new Function('x', 'y', 'with (Math) { return ' + sp.field + '; }'), q = sp.fs || 1, px = W / (x1 - x0), py = H / (y1 - y0), len = 0.36 * q * Math.min(px, py);
    for (let i = Math.ceil(x0 / q + 0.4); i * q < x1 - 0.4 * q; i++) for (let j = Math.ceil(y0 / q + 0.4); j * q < y1 - 0.4 * q; j++) {
      const k = m(i * q, j * q); if (Number.isNaN(k)) continue;
      const t = Number.isFinite(k) ? Math.atan2(k * py, px) : Math.PI / 2, dx = len * Math.cos(t), dy = len * Math.sin(t), a = X(i * q), b = Y(j * q);
      o.push(`<line class="gr-fl" x1="${f(a - dx)}" y1="${f(b + dy)}" x2="${f(a + dx)}" y2="${f(b - dy)}" stroke="#1f5fbf" stroke-width="1.8" stroke-linecap="round"/>`);
    }
  }
  if (sp.box) { const [cx, cy, a, b] = sp.box; o.push(`<rect class="gr-as" fill="none" x="${f(X(cx - a))}" y="${f(Y(cy + b))}" width="${f(X(a) - X(-a))}" height="${f(Y(-b) - Y(b))}"/>`); }
  if (sp.fill) { // the region between two curves: [top, bottom, from, to]
    const [t, u] = sp.fill.map((q, i) => i < 2 && new Function('x', 'with (Math) { return ' + q + '; }')), [, , a, b] = sp.fill, P = Array.from({ length: 81 }, (_, i) => a + (b - a) * i / 80);
    o.push(`<polygon points="${[...P.map(x => [x, t(x)]), ...P.reverse().map(x => [x, u(x)])].map(p => f(X(p[0])) + ',' + f(Y(p[1]))).join(' ')}" fill="#cfe0f3" stroke="none"/>`);
  }
  if (sp.poly) o.push(`<polygon points="${sp.poly.map(p => f(X(p[0])) + ',' + f(Y(p[1]))).join(' ')}" fill="#e6e6e0" stroke="none"/>`);
  const INK = { b: '#1f5fbf', r: '#c62828', g: '#2e7d32', p: '#7b1fa2', k: '#1d1d1b' };
  for (const [x, v, w] of sp.bars || []) {
    const bw = sp.bw || 0.7;
    o.push(`<rect x="${f(X(x - bw / 2))}" y="${f(Y(Math.max(0, v)))}" width="${f(X(bw) - X(0))}" height="${f(Math.abs(Y(0) - Y(v)))}" fill="#bcd3ec" stroke="${INK.b}" stroke-width="1.4"/>`);
    if (w) o.push(`<text class="gr-t k" x="${f(X(x))}" y="${f(Y(0) + 16)}" text-anchor="middle">${esc(w)}</text>`);
  }
  const runs = [];
  for (const c of sp.curves || []) {
    const cl = `gr-c ${c.c || 'b'}${c.dash ? ' dash' : ''}`, P = [];
    if (c.line) P.push([[c.line[0], c.line[1]], [c.line[2], c.line[3]]]);
    else if (c.ell) { const [cx, cy, a, b] = c.ell; P.push(Array.from({ length: 121 }, (_, i) => [cx + a * Math.cos(i * Math.PI / 60), cy + b * Math.sin(i * Math.PI / 60)])); }
    else if (c.hyp) {
      const [cx, cy, a, b, d] = c.hyp;
      for (const s of [1, -1]) P.push(Array.from({ length: 161 }, (_, i) => { const t = (i - 80) / 20, ch = s * Math.cosh(t), sh = Math.sinh(t); return d === 'x' ? [cx + a * ch, cy + b * sh] : [cx + a * sh, cy + b * ch]; }));
    } else {
      const fn = new Function('x', 'with (Math) { return ' + c.f + '; }'), [a, b] = c.on || [x0, x1];
      const cuts = [a, ...(sp.v || []).filter(v => v > a && v < b).sort((p, q) => p - q), b];
      for (let k = 0; k + 1 < cuts.length; k++) {
        const e = (b - a) / 4000, l = cuts[k] + (k ? e : 0), r = cuts[k + 1] - (k + 2 < cuts.length ? e : 0), n = Math.max(60, Math.round(300 * (r - l) / (x1 - x0))), run = [];
        for (let i = 0; i <= n; i++) { // closer together near the ends, where a branch can be steep
          const t = l + (r - l) * (1 - Math.cos(Math.PI * i / n)) / 2, y = fn(t);
          if (Number.isFinite(y)) run.push([t, y]);
        }
        P.push(run);
      }
    }
    const pad = (y1 - y0) * 0.6, padx = (x1 - x0) * 0.6;
    for (const run of P) { // keep only what is in or near the picture
      let cur = [];
      const flush = () => { if (cur.length > 1) { o.push(`<polyline class="${cl}" points="${cur.map(p => f(X(p[0])) + ',' + f(Y(p[1]))).join(' ')}"/>`); runs.push(cur); } cur = []; };
      run.forEach((p, i) => {
        const out = q => !q || q[1] < y0 - pad || q[1] > y1 + pad || q[0] < x0 - padx || q[0] > x1 + padx;
        if (!out(p)) { if (!cur.length && i && out(run[i - 1])) cur.push(clampTo(run[i - 1], p)); cur.push(p); }
        else if (cur.length) { cur.push(clampTo(p, run[i - 1])); flush(); }
      });
      flush();
      function clampTo(q, inside) { // the point where the branch leaves the enlarged picture
        const lim = q[1] > y1 + pad ? y1 + pad : q[1] < y0 - pad ? y0 - pad : q[1], t = q[1] === inside[1] ? 1 : (lim - inside[1]) / (q[1] - inside[1]);
        return [inside[0] + (q[0] - inside[0]) * t, lim];
      }
    }
  }
  for (const [xa, ya, xb, yb, l, c = 'b', dash] of sp.arr || []) {
    const [px, py, qx, qy] = [X(xa), Y(ya), X(xb), Y(yb)], n = Math.hypot(qx - px, qy - py), ux = (qx - px) / n, uy = (qy - py) / n, k = 11;
    o.push(`<line x1="${f(px)}" y1="${f(py)}" x2="${f(qx - ux * k * 0.7)}" y2="${f(qy - uy * k * 0.7)}" stroke="${INK[c]}" stroke-width="2.6"${dash ? ' stroke-dasharray="6 5"' : ''}/>`,
      `<polygon points="${[[qx, qy], [qx - ux * k - uy * 5, qy - uy * k + ux * 5], [qx - ux * k + uy * 5, qy - uy * k - ux * 5]].map(p => p.map(f).join(',')).join(' ')}" fill="${INK[c]}"/>`);
    if (l) o.push(`<text class="gr-t ${c}" x="${f((px + qx) / 2 - uy * -15)}" y="${f((py + qy) / 2 - ux * 15 + 5)}" text-anchor="middle">${esc(l)}</text>`);
  }
  for (const [x, y, l, open] of sp.pts || []) {
    o.push(`<circle class="gr-p${open === 'o' ? ' open' : ''}" cx="${f(X(x))}" cy="${f(Y(y))}" r="4.5"/>`);
    if (l) { const left = X(x) > W * 0.72; o.push(`<text class="gr-t k" x="${f(X(x) + (left ? -9 : 9))}" y="${f(Y(y) - 8)}" text-anchor="${left ? 'end' : 'start'}">${esc(l)}</text>`); }
  }
  for (const [x, y, t, c, anchor] of sp.txt || []) o.push(`<text class="gr-t ${c || 'k'}" x="${f(X(x))}" y="${f(Y(y))}" text-anchor="${anchor || 'middle'}">${esc(t)}</text>`);
  return { svg: `<svg class="gr${cls}" viewBox="0 0 ${W} ${H}" style="max-width:${sp.max || W}px" role="img" aria-label="${esc(sp.alt)}">${o.join('')}</svg>`, view: { x: [x0, x1], y: [y0, y1], W, H }, runs };
}
const graph = sp => `<figure class="fig gr">${graphSVG(sp).svg}</figure>`;
// The app moves the line and reads off where it meets the curve; the curve goes along as a list of points.
let hn = 0;
function hline(sp) {
  const g = graphSVG(sp.graph), pts = g.runs.map(r => r.map(p => p.map(v => +v.toFixed(3))));
  return `<div class="hline" data-ink="hline${++hn}" data-hline="${esc(JSON.stringify({ ...g.view, at: sp.at, lo: sp.lo, hi: sp.hi, step: sp.step || 0.5, runs: pts }))}">${g.svg}</div>`;
}
// The app draws the moving grid; the words for each step are typeset here.
let pn = 0;
function plane(sp, what = 'plane') {
  const { caps, ...spec } = sp;
  if (caps.length !== spec.steps.length + 1) throw new Error(what + ': one caption for the start and one per step');
  return `<div class="plane" data-ink="plane${++pn}" data-${what}="${esc(JSON.stringify(spec))}"><div class="pl-caps">${caps.map((c, i) =>
    `<div class="pl-cap" data-k="${i}">${md(c, true)}</div>`).join('')}</div></div>`;
}

// ---------- a question ----------
let qn = 0;
function question(title, lines) {
  const parts = { body: [] }; let cur = 'body', choiceKind = null, plot = null;
  for (const ln of lines) {
    const pl = ln.match(/^::plot (\{.*\})\s*$/);
    if (pl) { plot = JSON.parse(pl[1]); continue; }
    const m = ln.match(/^::(choices|hint|answer|solution)\b\s*(\w*)/);
    if (m) { cur = m[1]; parts[cur] = []; if (cur === 'choices') choiceKind = m[2] || 'single'; continue; }
    parts[cur].push(ln);
  }
  const id = 'q' + (++qn);
  let h = `<section class="q" data-q="${id}"><h3>${md(title, true)}</h3>` + blocks(parts.body);
  if (parts.choices) {
    const ch = parts.choices.filter(l => /^- \[[ x]\] /.test(l));
    const nok = ch.filter(l => l.startsWith('- [x]')).length;
    if (!nok) throw new Error('no right choice in ' + title);
    let nth = 0; // picture options get a letter, so the words around them can name them
    const hasLetter = hash => /"content":"\\\\(?:large|small|text|\{)*\{?\s*[A-F]\}*"/.test(fs.readFileSync(path.join(src, 'assets', hash + '-data.json'), 'utf8')); // some of Khan Academy's pictures carry it already
    const letter = () => `<b class="lt">${'ABCDEF'[nth++]}</b>`;
    const choice = t => /^::graph /.test(t) ? letter() + graphSVG(JSON.parse(t.slice(8))).svg : /^::graphie /.test(t) ? (hasLetter(t.slice(10, 50)) ? '' : letter()) + graphie(t.slice(10, 50), t.slice(51)).replace(/^<figure/, '<span').replace(/figure>$/, 'span>') : md(t, true);
    h += `<div class="choices${ch.some(l => /^::/.test(l.slice(6))) ? ' pics' : ''}" data-multi="${choiceKind === 'multi' ? 1 : 0}" data-noink>` + ch.map(l =>
      `<button type="button" class="ch${/^::/.test(l.slice(6)) ? ' pic' : ''}" data-ok="${l.startsWith('- [x]') ? 1 : 0}">${choice(l.slice(6))}</button>`).join('') +
      `<div class="chrow"><button type="button" class="btn small check">Check</button><span class="fb" aria-live="polite"></span></div></div>`;
  }
  if (plot && plot.graph) { const g = graphSVG(plot.graph); h += `<div class="plot xy" data-noink data-plot="${esc(JSON.stringify({ pts: plot.pts, tip: plot.tip, ...g.view }))}">${g.svg}</div>`; }
  else if (plot) h += `<div class="plot" data-noink data-plot="${esc(JSON.stringify(plot))}"></div>`;
  if (parts.hint) h += `<details class="hint"><summary>Hint</summary>${blocks(parts.hint)}</details>`;
  if (parts.answer || parts.solution) {
    h += `<details class="ans"><summary>${parts.solution ? 'Answer and worked solution' : 'Answer'}</summary>`;
    if (parts.answer) h += `<div class="answer"><b>Answer:</b> ${md(parts.answer.join('\n').trim(), true)}</div>`;
    if (parts.solution) h += blocks(parts.solution);
    h += '</details>';
  }
  if (!parts.choices && !plot) h += `<div class="mark" data-noink><span>How did it go?</span><button type="button" class="btn small" data-m="1">✓ Got it</button><button type="button" class="btn small" data-m="0">✗ Missed it</button></div>`;
  return h + '</section>';
}
// Markdown with ::fig, ::graph, ::hline, ::plane, ::graphie, ::img and ::more lines
function blocks(lines) {
  let h = '', buf = [], more = 0;
  const flush = () => { if (buf.join('').trim()) h += inCells(md(buf.join('\n'))); buf = []; };
  for (const ln of lines) {
    const m = ln.match(/^::(fig tri|graphie|graph|hline|plane|move|img|more|endmore)\b ?(.*?)\s*$/);
    if (!m) { buf.push(ln); continue; }
    flush();
    const [, what, arg] = m, [first, ...rest] = arg.split(' ');
    if (what === 'fig tri') h += triSVG(JSON.parse(arg));
    else if (what === 'graph') h += graph(JSON.parse(arg));
    else if (what === 'hline') h += hline(JSON.parse(arg));
    else if (what === 'plane' || what === 'move') h += plane(JSON.parse(arg), what);
    else if (what === 'graphie') h += graphie(first, rest.join(' '));
    else if (what === 'img') h += image(first, rest.join(' '));
    else if (what === 'more') { h += `<details class="hint"><summary>${md(arg, true)}</summary>`; more++; }
    else { h += '</details>'; more--; }
  }
  flush();
  if (more) throw new Error('::more without ::endmore');
  return h;
}

const meta = [];
for (const f of fs.readdirSync(src).filter(f => f.endsWith('.md')).sort()) {
  const text = fs.readFileSync(path.join(src, f), 'utf8');
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) throw new Error(f + ': no front matter');
  const m = {}; fm[1].split('\n').forEach(l => { const i = l.indexOf(':'); if (i > 0) m[l.slice(0, i).trim()] = l.slice(i + 1).trim(); });
  const lines = text.slice(fm[0].length).split('\n');
  let html = '', buf = []; qn = gn = pn = hn = 0;
  for (let i = 0; i < lines.length; i++) {
    const q = lines[i].match(/^:::q (.*)$/);
    if (!q) { buf.push(lines[i]); continue; }
    html += blocks(buf); buf = [];
    const body = []; i++;
    while (i < lines.length && lines[i] !== ':::') body.push(lines[i++]);
    if (i >= lines.length) throw new Error(f + ': unclosed question ' + q[1]);
    html += question(q[1], body);
  }
  html += blocks(buf);
  fs.writeFileSync(path.join(out, m.id + '.html'), html);
  meta.push({ id: m.id, kind: m.kind, title: m.title, subtitle: m.subtitle || '', kaTitle: m.ka_title || null, attach: m.attach,
    covers: (m.covers || '').split(/\s+/).filter(Boolean), source: m.source || null, origin: m.origin || '', questions: qn });
}
fs.writeFileSync(path.join(out, 'resources.json'), JSON.stringify(meta, null, 1));
console.log('resources', meta.length, 'questions', meta.reduce((s, m) => s + m.questions, 0), 'katex errors', errs.length);
errs.forEach(e => console.log('  ', e));
if (errs.length) process.exit(1);
