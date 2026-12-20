// Builds the offline unit resources (review articles, practice quizzes) from their sources.
// Usage: node media/mkres.js <source dir with *.md> <output dir>
// Writes <output dir>/<id>.html (the page body) and <output dir>/resources.json (titles, lessons).
//
// Source format: front matter (key: value lines between ---), then Markdown with
//   $...$ and $$...$$     math, typeset with KaTeX
//   ::fig tri {json}      a triangle drawn to scale (see triSVG below)
//   :::q Title            a question, closed by a line ":::", with optional parts
//     ::choices single|multi   then "- [x] right option" / "- [ ] wrong option" lines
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

// ---------- math: pull it out before Markdown runs, put it back after ----------
function md(text, inline) {
  const math = [];
  let t = text.replace(/\$\$([\s\S]+?)\$\$/g, (_, m) => { math.push([m, true]); return `MATHTOKEN${math.length - 1}X`; });
  t = t.replace(/\$([^$\n]+?)\$/g, (_, m) => { math.push([m, false]); return `MATHTOKEN${math.length - 1}X`; });
  let html = inline ? marked.parseInline(t) : marked.parse(t);
  html = html.replace(/MATHTOKEN(\d+)X/g, (_, i) => {
    const [m, disp] = math[+i];
    try { return katex.renderToString(m, { displayMode: disp, throwOnError: true, strict: false }); }
    catch (e) { errs.push(e.message.slice(0, 140)); return katex.renderToString(m, { displayMode: disp, throwOnError: false, strict: false }); }
  });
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

// ---------- a question ----------
let qn = 0;
function question(title, lines) {
  const parts = { body: [] }; let cur = 'body', choiceKind = null;
  for (const ln of lines) {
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
    h += `<div class="choices" data-multi="${choiceKind === 'multi' ? 1 : 0}" data-noink>` + ch.map(l =>
      `<button type="button" class="ch" data-ok="${l.startsWith('- [x]') ? 1 : 0}">${md(l.slice(6), true)}</button>`).join('') +
      `<div class="chrow"><button type="button" class="btn small check">Check</button><span class="fb" aria-live="polite"></span></div></div>`;
  }
  if (parts.hint) h += `<details class="hint"><summary>Hint</summary>${blocks(parts.hint)}</details>`;
  if (parts.answer || parts.solution) {
    h += `<details class="ans"><summary>${parts.solution ? 'Answer and worked solution' : 'Answer'}</summary>`;
    if (parts.answer) h += `<div class="answer"><b>Answer:</b> ${md(parts.answer.join('\n').trim(), true)}</div>`;
    if (parts.solution) h += blocks(parts.solution);
    h += '</details>';
  }
  if (!parts.choices) h += `<div class="mark" data-noink><span>How did it go?</span><button type="button" class="btn small" data-m="1">✓ Got it</button><button type="button" class="btn small" data-m="0">✗ Missed it</button></div>`;
  return h + '</section>';
}
// Markdown with ::fig lines
function blocks(lines) {
  let h = '', buf = [];
  const flush = () => { if (buf.join('').trim()) h += md(buf.join('\n')); buf = []; };
  for (const ln of lines) {
    const m = ln.match(/^::fig tri (\{.*\})\s*$/);
    if (m) { flush(); h += triSVG(JSON.parse(m[1])); } else buf.push(ln);
  }
  flush(); return h;
}

const meta = [];
for (const f of fs.readdirSync(src).filter(f => f.endsWith('.md')).sort()) {
  const text = fs.readFileSync(path.join(src, f), 'utf8');
  const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!fm) throw new Error(f + ': no front matter');
  const m = {}; fm[1].split('\n').forEach(l => { const i = l.indexOf(':'); if (i > 0) m[l.slice(0, i).trim()] = l.slice(i + 1).trim(); });
  const lines = text.slice(fm[0].length).split('\n');
  let html = '', buf = []; qn = 0;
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
