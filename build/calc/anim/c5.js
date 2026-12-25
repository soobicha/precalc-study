// Calculus 1, unit 5: analyzing functions. One A(id, height, captions, scene) per animation.
// a sign chart: pts = labels of the boundary points, rows = [name, '-+', marks], at = [left, top, width]; shown(r, i) says which cells are visible; last = '/\\' arrows or 'un' shapes
H('SIGNS', (L, at, pts, rows, shown, last) => { const h = React.createElement, n = pts.length + 1, nm = 92, w = (at[2] - nm) / n, X = i => at[0] + nm + w * i, y0 = L.Y0 + at[1], rh = 36, all = rows.length + (last ? 1 : 0);
  const cell = (r, i) => { const y = y0 + 22 + r * rh; if (r < rows.length) { const c = rows[r][1][i] === '+' ? L.GREEN : L.RED; return h('g', { key: r + '-' + i }, h('rect', { x: X(i) + 2, y: y + 2, width: w - 4, height: rh - 4, rx: 4, fill: c, fillOpacity: 0.14 }), L.t(X(i) + w / 2, y + rh / 2 + 7, rows[r][1][i] === '+' ? '+' : '−', { a: 'middle', size: 22, c, b: 1 })); }
    const x = X(i) + w / 2, m = y + rh / 2, k = last[i]; if (k === 'u' || k === 'n') { const s = k === 'u' ? 1 : -1; return h('path', { key: r + '-' + i, d: `M ${x - 22} ${m - 10 * s} Q ${x} ${m + 28 * s} ${x + 22} ${m - 10 * s}`, fill: 'none', stroke: L.BLUE, strokeWidth: 3.4, strokeLinecap: 'round' }); }
    const s = k === '/' ? 1 : -1; return h('g', { key: r + '-' + i }, L.arr([x - 22, m + 11 * s], [x + 22, m - 11 * s], L.BLUE, 3.4)); };
  const out = [L.arr([X(0), y0 + 12], [at[0] + at[2], y0 + 12], L.TX, 1.8), ...pts.map((t, i) => h('g', { key: 'p' + i }, L.ln([X(i + 1), y0 + 6], [X(i + 1), y0 + 18], L.TX, 2), L.t(X(i + 1), y0 - 2, t, { a: 'middle', size: 17 }), L.ln([X(i + 1), y0 + 22], [X(i + 1), y0 + 22 + all * rh], L.T2, 1, { d: 1 }))), ...rows.map((r, i) => L.t(X(0) - 10, y0 + 22 + i * rh + rh / 2 + 6, r[0], { a: 'end', size: 18, k: 'n' + i })), last ? L.t(X(0) - 10, y0 + 22 + rows.length * rh + rh / 2 + 6, '$f$', { a: 'end', size: 18, k: 'nl' }) : null];
  for (let r = 0; r < all; r++) for (let i = 0; i < n; i++) if (shown(r, i)) out.push(cell(r, i));
  rows.forEach((r, j) => (r[2] || '').split('').forEach((c, i) => { if (c !== '.' && shown(j, i) && shown(j, i + 1)) out.push(h('g', { key: 'm' + j + i }, h('circle', { cx: X(i + 1), cy: y0 + 22 + j * rh + rh / 2, r: 11, fill: 'var(--cds-surface,#fff)', stroke: L.T2 }), L.t(X(i + 1), y0 + 22 + j * rh + rh / 2 + 6, c === '0' ? '0' : '×', { a: 'middle', size: 16, c: c === '0' ? L.TX : L.ORANGE, b: 1 }))); }));
  return out; });
// ---------- 5.1 mean value theorem ----------
A('uc5l1_slide', 340, [
  '$f(x) = x^2 − 4x + 5$. The orange line joins the end points. Its slope is 2.',
  'A tangent line slides along the curve. At $x = 2$ its slope is 0: too small.',
  'At $x = 3$ its slope is 2. Now both lines are parallel. This is $c$.',
  'Farther right the tangent line is too steep.',
], L => { const G = L.graph({ x: [0, 5.5], y: [-1, 11], at: [46, L.Y0 + 6, 340, 244], sx: 1, sy: 2 }), f = x => x * x - 4 * x + 5, W = [1, 2, 3, 4.4];
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), m = 2 * x - 4, ok = Math.abs(m - 2) < 0.06, c = ok ? L.GREEN : L.RED; return [G.axes(), G.f(f, L.BLUE, { a: 0.3, b: 5.2, w: 3 }), G.seg([1, 2], [5, 10], L.ORANGE, 3), G.pt(1, 2, L.ORANGE), G.pt(5, 10, L.ORANGE), G.seg([Math.max(0, x - 1.3), f(x) + m * (Math.max(0, x - 1.3) - x)], [x + 1.1, f(x) + m * 1.1], c, 3), G.pt(x, f(x), c), L.t(430, L.Y0 + 60, 'average slope: 2', { size: 21, c: L.ORANGE, b: 1 }), L.t(430, L.Y0 + 108, '$x$ = ' + L.num(x, 2), { size: 21 }), L.t(430, L.Y0 + 146, 'slope here: ' + L.num(m, 2), { size: 21, c, b: 1 }), ok ? L.t(430, L.Y0 + 190, 'parallel: $c = 3$', { size: 21, c: L.GREEN, b: 1 }) : null]; }; });
A('uc5l1_car', 350, [
  'A car. After 1.5 hours it is 150 km away. The orange line is the average: 100 km per hour.',
  'It starts slowly. After about 0.32 hours the speed is exactly 100.',
  'In the middle it is faster than 100.',
  'Then it slows down and passes 100 a second time. Slower all the way is not possible.',
], L => { const G = L.graph({ x: [0, 1.7], y: [0, 168], at: [50, L.Y0 + 6, 320, 240], sx: 0.5, sy: 50, xl: 't', yl: 'D' }), f = t => 150 * (3 * Math.pow(t / 1.5, 2) - 2 * Math.pow(t / 1.5, 3)), d = t => 100 * 6 * (t / 1.5) * (1 - t / 1.5), W = [0.01, 0.317, 0.75, 1.183];
  return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), v = d(t), cx = 510, cy = L.Y0 + 130, an = Math.PI * (1 - v / 160), ok = Math.abs(v - 100) < 2, c = ok ? L.GREEN : L.RED; return [G.axes(), G.seg([0, 0], [1.5, 150], L.ORANGE, 2.6), G.f(f, L.BLUE, { a: 0, b: 1.5, w: 2 }), G.f(f, L.BLUE, { a: 0, b: t, w: 4 }), G.line(t, f(t), v, c, 2), G.pt(t, f(t), c), h('path', { key: 'g', d: `M ${cx - 86} ${cy} A 86 86 0 0 1 ${cx + 86} ${cy}`, fill: 'none', stroke: L.T2, strokeWidth: 3 }), ...[0, 40, 80, 120, 160].map(n => { const b = Math.PI * (1 - n / 160); return h('g', { key: 'n' + n }, L.t(cx + 106 * Math.cos(b), cy - 104 * Math.sin(b) + 5, String(n), { a: 'middle', size: 15, c: L.T2 })); }), L.ln([cx, cy], [cx + 70 * Math.cos(an), cy - 70 * Math.sin(an)], c, 4), L.dot([cx, cy], L.TX, 5), L.t(cx, cy + 36, 'speed: ' + L.num(v, 0) + ' km/h', { a: 'middle', size: 20, c, b: 1 }), L.t(cx, cy + 66, 'time: ' + L.num(t, 2) + ' h', { a: 'middle', size: 19 })]; }; });
// ---------- 5.2 extreme values ----------
A('uc5l2_open', 340, [
  '$f(x) = x$ on the open interval from 1 to 4. The ends are not included.',
  'Is 3.9 the highest value? No, 3.99 is higher.',
  'Is 3.99 the highest? No, 3.999 is higher. This never ends: there is no maximum.',
  'Now the end points belong to the interval. The point at 4 is the maximum, the one at 1 the minimum.',
], L => { const G = L.graph({ x: [0, 4.8], y: [0, 4.8], at: [46, L.Y0 + 6, 300, 236], sx: 1, sy: 1 }), W = [2.6, 3.9, 3.99, 3.999];
  return p => { const i = Math.min(2, Math.floor(p)), x = p >= 2.98 ? 4 : L.lerp(W[i], W[i + 1], Math.min(1, p - i)), closed = p >= 2.98; return [G.axes(), G.seg([1, 1], [4, 4], L.BLUE, 3.4), G.pt(1, 1, closed ? L.GREEN : L.BLUE, null, { hole: !closed, r: 6 }), G.pt(4, 4, closed ? L.RED : L.BLUE, null, { hole: !closed, r: 6 }), closed ? null : G.pt(x, x, L.RED, null, { r: 4 }), closed ? null : G.seg([0, x], [x, x], L.RED, 1.4, '5 4'), L.t(400, L.Y0 + 70, closed ? 'closed interval [1, 4]' : 'open interval (1, 4)', { size: 21, b: 1 }), closed ? [L.t(400, L.Y0 + 118, 'maximum: 4', { size: 21, c: L.RED, b: 1, key: 'a' }), L.t(400, L.Y0 + 152, 'minimum: 1', { size: 21, c: L.GREEN, b: 1, key: 'b' })] : [L.t(400, L.Y0 + 118, 'height now: ' + L.num(x, i === 0 ? 2 : 3), { size: 21, c: L.RED, b: 1 }), p >= 1.9 ? L.t(400, L.Y0 + 152, 'always one higher: no maximum', { size: 19 }) : null]]; }; });
A('uc5l2_rule', 340, [
  'Left side of the hill: the slope is positive. A small step to the right goes higher. This is not the top.',
  'Right side: the slope is negative. A small step to the left goes higher. Not the top either.',
  'Slope 0: a step to the left and a step to the right both go down. Only here can the top be.',
], L => { const G = L.graph({ x: [0, 6], y: [0, 4.6], at: [30, L.Y0 + 6, 380, 236], sx: 0, sy: 0, nox: 1, noy: 1 }), f = x => 4 * Math.exp(-Math.pow((x - 3) / 1.7, 2)), d = x => -2 * (x - 3) / (1.7 * 1.7) * f(x), W = [1.9, 4.2, 3];
  return p => { const i = Math.min(1, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), m = d(x), z = Math.abs(m) < 0.06, s = Math.sign(m), c = z ? L.GREEN : L.RED, st = (q, col) => G.arr([x, f(x)], [x + q, f(x + q)], col, 3); return [G.axes(), G.f(f, L.BLUE, { a: 0.1, b: 5.9, w: 3 }), G.line(x, f(x), m, L.T2, 1.6), z ? [st(-0.8, L.ORANGE), st(0.8, L.ORANGE)] : st(0.75 * s, L.RED), G.pt(x, f(x), c, null, { r: 6 }), L.t(436, L.Y0 + 80, z ? 'slope: 0' : m > 0 ? 'slope: positive' : 'slope: negative', { size: 21, c, b: 1 }), L.t(436, L.Y0 + 120, z ? 'both steps go down' : m > 0 ? 'higher: to the right' : 'higher: to the left', { size: 20 }), L.t(436, L.Y0 + 156, z ? 'possible top' : 'not the top', { size: 20, b: 1 })]; }; });
// ---------- 5.3 increasing and decreasing ----------
A('uc5l3_walk', 350, [
  'The curve is $x^3 − 6x^2 + 9x + 1$. The point climbs: the slope is positive.',
  'At $x = 1$ the slope is 0.',
  'Between 1 and 3 the slope is negative: the point goes down.',
  'At $x = 3$ the slope is 0 again.',
  'After 3 it is positive again: up.',
], L => { const G = L.graph({ x: [-0.3, 4.4], y: [-0.8, 6.2], at: [34, L.Y0 + 6, 360, 250], sx: 1, sy: 1 }), f = x => x * x * x - 6 * x * x + 9 * x + 1, d = x => 3 * (x - 1) * (x - 3), W = [0.1, 1, 2, 3, 3.95];
  return p => { const i = Math.min(3, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), m = d(x), z = Math.abs(m) < 0.08, c = z ? L.TX : m > 0 ? L.GREEN : L.RED; return [G.axes(), G.f(f, L.T2, { a: -0.08, b: 4.15, w: 1.6 }), G.f(f, L.GREEN, { a: -0.08, b: Math.min(1, x), w: 4 }), x > 1 ? G.f(f, L.RED, { a: 1, b: Math.min(3, x), w: 4 }) : null, x > 3 ? G.f(f, L.GREEN, { a: 3, b: x, w: 4 }) : null, G.seg([x - 0.6 / Math.hypot(1, m / 2), f(x) - 0.6 * m / Math.hypot(1, m / 2)], [x + 0.6 / Math.hypot(1, m / 2), f(x) + 0.6 * m / Math.hypot(1, m / 2)], c, 3), G.pt(x, f(x), c, null, { r: 7 }), L.t(436, L.Y0 + 70, '$x$ = ' + L.num(x, 2), { size: 21 }), L.t(436, L.Y0 + 112, '$f′$ = ' + L.num(m, 1), { size: 24, c, b: 1 }), L.t(436, L.Y0 + 156, z ? 'level' : m > 0 ? 'increasing' : 'decreasing', { size: 24, c, b: 1 })]; }; });
A('uc5l3_chart', 330, [
  '$f′ = 3(x − 1)(x − 3)$. The zeros 1 and 3 cut the line into three pieces.',
  'The factor $x − 1$ is negative before 1 and positive after it.',
  'The factor $x − 3$ is negative before 3 and positive after it.',
  'Multiply in each column: minus times minus is plus, plus times minus is minus. The 3 changes nothing.',
  'Plus means up, minus means down.',
], L => p => SIGNS(L, [30, 40, 590], ['1', '3'], [['$x − 1$', '-++', '0.'], ['$x − 3$', '--+', '.0'], ['$f′$', '+-+', '00']], (r, i) => p > r + 0.15 + i * 0.28, '/\\/'));
// ---------- 5.4 first derivative test ----------
A('uc5l4_test', 350, [
  'Two critical points: at 1 and at 4 the slope is 0. What are they?',
  'At 1: before it the slope is positive, after it negative. Up, then down: a relative maximum.',
  'At 4: before it the slope is negative.',
  'After it the slope is negative, too. No change of sign: no extremum.',
], L => { const G = L.graph({ x: [0, 6], y: [0, 5.2], at: [30, L.Y0 + 6, 380, 246], sx: 1, sy: 0, noy: 1 }), d = x => -0.3 * (x - 1) * (x - 4) * (x - 4), F = x => -0.3 * (Math.pow(x, 4) / 4 - 3 * x * x * x + 12 * x * x - 16 * x), f = x => 4.7 + F(x) - F(1);
  const seg = (x, c) => { const m = d(x), k = 0.62 / Math.hypot(1, m); return G.arr([x - k, f(x) - k * m], [x + k, f(x) + k * m], c, 4); };
  return p => [G.axes(), G.f(f, L.BLUE, { a: 0.02, b: 5.7, w: 2.6 }), G.pt(1, f(1), p >= 0.95 ? L.RED : L.TX, null, { r: 6 }), G.pt(4, f(4), L.TX, null, { r: 6 }), L.show(p, 1, seg(0.42, L.GREEN), seg(1.95, L.RED), L.t(436, L.Y0 + 60, 'at 1:  +  then  −', { size: 21 }), L.t(436, L.Y0 + 90, 'relative maximum', { size: 20, b: 1, c: L.RED })), L.show(p, 2, seg(3.1, L.RED), L.t(436, L.Y0 + 146, 'at 4:  −  then  ' + (p > 2.5 ? '−' : '?'), { size: 21 })), L.show(p, 3, seg(4.95, L.RED), L.t(436, L.Y0 + 176, 'no extremum', { size: 20, b: 1 }))]; });
A('uc5l4_powers', 320, [
  '$f′ = x^2(x − 1)(x + 2)^3$. Zeros: $−2$, 0 and 1. Begin far on the right: all factors are positive.',
  'At 1 the power is 1, odd: the sign changes.',
  'At 0 the power is 2, even: the sign stays.',
  'At $−2$ the power is 3, odd: the sign changes.',
  'Up, down, down, up: one maximum at $−2$, one minimum at 1.',
], L => p => [...SIGNS(L, [30, 74, 590], ['−2', '0', '1'], [['$f′$', '+--+', '000']], (r, i) => r === 0 ? p >= 3 - i - 0.4 : p > 3.2 + i * 0.2, '/\\\\/'), ...[['power 3', 0], ['power 2', 1], ['power 1', 2]].map((q, i) => { const w = (590 - 92) / 4, on = p >= 3 - i - 0.6; return on ? L.t(30 + 92 + w * (i + 1), L.Y0 + 46, q[0], { a: 'middle', size: 16, c: i === 1 ? L.T2 : L.ORANGE, b: i !== 1, k: 'q' + i }) : null; })]);
// ---------- 5.5 absolute extrema ----------
A('uc5l5_table', 360, [
  '$f(x) = x^3 − 3x^2 − 9x + 5$ on the closed interval from $−2$ to 6.',
  'First the two end points: heights 3 and 59.',
  'Then the critical points $−1$ and 3: heights 10 and $−22$.',
  'Compare. The largest is 59, the smallest is $−22$.',
], L => { const G = L.graph({ x: [-2.6, 6.8], y: [-30, 66], at: [44, L.Y0 + 6, 330, 272], sx: 1, sy: 20 }), f = x => x * x * x - 3 * x * x - 9 * x + 5, R = [[-2, 'end', 0.5], [6, 'end', 0.85], [-1, 'critical', 1.4], [3, 'critical', 1.8]];
  return p => { return [G.axes(), G.f(f, L.BLUE, { a: -2, b: L.lerp(-2, 6, Math.min(1, 0.15 + p * 1.9)), w: 3 }), L.t(436, L.Y0 + 40, '$x$', { size: 19, c: L.T2 }), L.t(500, L.Y0 + 40, '$f(x)$', { size: 19, c: L.T2 }), L.ln([420, L.Y0 + 50], [640, L.Y0 + 50], L.T2, 1), ...R.map((r, i) => { const on = p >= r[2], y = L.Y0 + 80 + i * 36, c = p >= 2.9 ? (r[0] === 6 ? L.RED : r[0] === 3 ? L.GREEN : L.TX) : L.TX; return on ? h('g', { key: i }, G.pt(r[0], f(r[0]), c, null, { r: 6 }), L.t(436, y, L.num(r[0], 0), { size: 20, c }), L.t(500, y, L.num(f(r[0]), 0), { size: 20, c, b: 1 }), L.t(560, y, r[1], { size: 17, c: L.T2 })) : null; }), L.show(p, 3, L.t(436, L.Y0 + 242, 'maximum 59 at 6', { size: 19, c: L.RED, b: 1 }), L.t(436, L.Y0 + 268, 'minimum −22 at 3', { size: 19, c: L.GREEN, b: 1 }))]; }; });
A('uc5l5_walk', 360, [
  '$f(x) = 3x^4 − 4x^3 − 12x^2 + 10$. We come from the far left, from very high up.',
  'Down to 5 at $x = −1$.',
  'Up to 10 at $x = 0$. That is only a hilltop: we were higher before.',
  'Down to $−22$ at $x = 2$. This is the lowest height so far.',
  'Then up without end. The minimum is $−22$, and there is no maximum.',
], L => { const G = L.graph({ x: [-2.4, 3.4], y: [-30, 50], at: [44, L.Y0 + 6, 340, 272], sx: 1, sy: 10 }), f = x => 3 * Math.pow(x, 4) - 4 * x * x * x - 12 * x * x + 10, W = [-1.98, -1, 0, 2, 2.93];
  return p => { const i = Math.min(3, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)); let lo = 1e9; for (let u = -1.98; u <= x + 1e-9; u += 0.01) lo = Math.min(lo, f(u)); lo = Math.min(lo, f(x)); return [G.axes(), G.f(f, L.T2, { w: 1.4 }), G.f(f, L.BLUE, { a: -2.05, b: x, w: 3.6 }), G.hl(lo, L.GREEN), G.pt(x, f(x), L.RED, null, { r: 7 }), L.t(436, L.Y0 + 90, 'height now: ' + L.num(f(x), 0), { size: 21, c: L.RED, b: 1 }), L.t(436, L.Y0 + 130, 'lowest so far: ' + L.num(lo, 0), { size: 21, c: L.GREEN, b: 1 })]; }; });
// ---------- 5.6 concavity ----------
A('uc5l6_slopes', 350, [
  'A cap. At the start the slope is 3.',
  'At the top it was 0. Now it is negative and still falling: concave down.',
  'At this point it stops falling. Here the bend changes: an inflection point.',
  'Now a cup. The slope grows from $−3$ to 0.',
  'And on to 3. Slope increasing: concave up.',
], L => { const G = L.graph({ x: [0, 6.4], y: [0, 5.6], at: [30, L.Y0 + 6, 390, 246], sx: 0, sy: 0, nox: 1, noy: 1 }), f = x => x <= 3 ? 2.4 + 2.25 - 1 * (x - 1.5) * (x - 1.5) : 2.4 - 2.25 + (x - 4.5) * (x - 4.5), d = x => x <= 3 ? -2 * (x - 1.5) : 2 * (x - 4.5), W = [0, 2.5, 3, 4.5, 6];
  return p => { const i = Math.min(3, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), m = d(x), k = 0.75 / Math.hypot(1, m), inf = Math.abs(x - 3) < 0.03; return [G.axes(), G.f(f, L.RED, { a: 0, b: 3, w: 3 }), G.f(f, L.GREEN, { a: 3, b: 6, w: 3 }), G.seg([x - k, f(x) - k * m], [x + k, f(x) + k * m], L.TX, 3.4), G.pt(x, f(x), inf ? L.ORANGE : L.TX, null, { r: 6 }), L.t(446, L.Y0 + 80, 'slope: ' + L.num(m, 1), { size: 25, b: 1 }), L.t(446, L.Y0 + 126, inf ? 'inflection point' : x < 3 ? 'slope falls: cap' : 'slope rises: cup', { size: 20, b: 1, c: inf ? L.ORANGE : x < 3 ? L.RED : L.GREEN })]; }; });
A('uc5l6_sort', 330, [
  'Ask two questions: up or down? Cup or cap? This piece goes up and gets steeper: the right half of a cup.',
  'Up, but flatter and flatter: the left half of a cap.',
  'Down, but flatter and flatter: the left half of a cup.',
  'Down, steeper and steeper: the right half of a cap.',
], L => { const T = [['up', 'cup', '$f′ > 0$', '$f″ > 0$', t => t * t, 1], ['up', 'cap', '$f′ > 0$', '$f″ < 0$', t => 1 - (1 - t) * (1 - t), 0], ['down', 'cup', '$f′ < 0$', '$f″ > 0$', t => (1 - t) * (1 - t), 1], ['down', 'cap', '$f′ < 0$', '$f″ < 0$', t => 1 - t * t, 0]];
  return p => T.map((q, i) => { if (i > 0 && p <= i - 1 + 0.02) return null; const k = i ? L.seg(p, i) : 1, x = 24 + i * 152, y = L.Y0 + 20, S = 118, c = q[5] ? L.GREEN : L.RED; let d = ''; for (let j = 0; j <= 30; j++) { const t = j / 30; if (t > k + 1e-9) break; d += (j ? 'L' : 'M') + (x + 14 + t * (S - 28)).toFixed(1) + ' ' + (y + S - 14 - q[4](t) * (S - 28)).toFixed(1) + ' '; } return h('g', { key: i }, h('rect', { x, y, width: S, height: S, rx: 6, fill: 'none', stroke: L.T2, strokeWidth: 1.2 }), h('path', { d, fill: 'none', stroke: c, strokeWidth: 4.5, strokeLinecap: 'round' }), k > 0.95 ? [L.t(x + S / 2, y + S + 28, q[0], { a: 'middle', size: 19, b: 1, k: 'a' }), L.t(x + S / 2, y + S + 54, q[1], { a: 'middle', size: 19, b: 1, c, k: 'b' }), L.t(x + S / 2, y + S + 84, q[2], { a: 'middle', size: 18, k: 'c' }), L.t(x + S / 2, y + S + 108, q[3], { a: 'middle', size: 18, k: 'd' })] : null); }); });
// ---------- 5.7 concavity by calculation ----------
A('uc5l7_chart', 360, [
  '$f″ = −12(x − 2)(x + 1)$. The zeros are $−1$ and 2.',
  'The number $−12$ is negative everywhere. It gets a row, too.',
  'The factor $x + 1$ changes at $−1$, the factor $x − 2$ changes at 2.',
  'Multiply the three signs in each column.',
  'Plus: a cup. Minus: a cap. At $−1$ and 2 the bend changes: two inflection points.',
], L => p => SIGNS(L, [30, 34, 590], ['−1', '2'], [['$−12$', '---', '..'], ['$x + 1$', '-++', '0.'], ['$x − 2$', '--+', '.0'], ['$f″$', '-+-', '00']], (r, i) => p > [0, 1, 1.4, 2, 3][r] + 0.12 + i * [0.26, 0.12, 0.12, 0.26, 0.26][r], 'nun'));
A('uc5l7_touch', 340, [
  'Left: $f″ = (x − 3)^2$. Right: $f″ = x − 3$. Both are 0 at $x = 3$.',
  'Before 3: left positive, right negative.',
  'After 3: left positive again. Right it is now positive.',
  'Left the graph only touches the axis: no inflection point. Right it crosses: inflection point.',
], L => { const o = { x: [0, 6], y: [-3.4, 4.4], sx: 1, sy: 2 }, A1 = L.graph({ ...o, at: [36, L.Y0 + 2, 230, 246] }), B1 = L.graph({ ...o, at: [360, L.Y0 + 2, 230, 246] }), f = x => (x - 3) * (x - 3), g = x => x - 3, W = [0.95, 1.7, 4.5, 5.05];
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), c = v => v > 0.02 ? L.GREEN : v < -0.02 ? L.RED : L.TX, s = v => v > 0.02 ? 'plus' : v < -0.02 ? 'minus' : 'zero', part = (G, fn, lo, hi) => { const m = Math.min(3, x); return [G.axes(), G.f(fn, c(fn(1)), { a: lo, b: Math.max(lo + 0.01, m), w: 4 }), x > 3 ? G.f(fn, c(fn(5)), { a: 3, b: Math.min(hi, x), w: 4 }) : null, G.f(fn, L.T2, { a: lo, b: hi, w: 1.2 }), G.pt(3, 0, L.TX, null, { r: 4 }), G.pt(x, fn(x), c(fn(x)), null, { r: 7 }), G.t(3.3, -1.9, s(fn(x)), { size: 21, b: 1, c: c(fn(x)) })]; };
    return [...part(A1, f, 0.92, 5.08), ...part(B1, g, 0.1, 5.9), L.show(p, 3, A1.t(0.5, -3.1, 'touches: no', { size: 19, b: 1 }), B1.t(2.9, -3.1, 'crosses: yes', { size: 19, b: 1, c: L.ORANGE }))]; }; });
// ---------- 5.8 second derivative test ----------
A('uc5l8_why', 340, [
  'A cup: the second derivative is positive. That means the slope is growing.',
  'Before the level point the slope is negative: the curve comes down.',
  'At the point it is 0.',
  'After it the slope is positive: the curve goes up. Down, level, up: a minimum.',
], L => { const G = L.graph({ x: [0, 6], y: [0, 5.4], at: [30, L.Y0 + 6, 340, 236], sx: 0, sy: 0, nox: 1, noy: 1 }), f = x => 0.7 + 0.5 * (x - 3) * (x - 3), W = [0.4, 2, 3, 5];
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), m = x - 3, z = Math.abs(m) < 0.05, k = 0.9 / Math.hypot(1, m), c = z ? L.TX : m > 0 ? L.GREEN : L.RED, sx = 410 + 220 * (m + 3) / 6, sy = L.Y0 + 170; return [G.axes(), G.f(f, L.BLUE, { a: 0.05, b: 5.95, w: 3 }), G.seg([x - k, f(x) - k * m], [x + k, f(x) + k * m], c, 3.4), G.pt(x, f(x), c, null, { r: 6 }), L.t(520, L.Y0 + 70, 'slope: ' + L.num(m, 1), { size: 25, b: 1, c, a: 'middle' }), L.t(520, L.Y0 + 104, z ? 'level' : m < 0 ? 'down' : 'up', { size: 21, b: 1, c, a: 'middle' }), L.ln([410, sy], [630, sy], L.T2, 2), ...[-3, -2, -1, 0, 1, 2, 3].map(n => { const u = 410 + 220 * (n + 3) / 6; return h('g', { key: n }, L.ln([u, sy - 5], [u, sy + 5], L.T2, 1.6), L.t(u, sy + 24, String(n).replace('-', '−'), { a: 'middle', size: 14, c: L.T2 })); }), L.dot([sx, sy], c, 8), L.t(520, sy + 54, 'the slope only moves to the right', { a: 'middle', size: 17 })]; }; });
A('uc5l8_zero', 340, [
  'We only know: at this point the first and the second derivative are 0.',
  'It can be a minimum, as with $x^4$.',
  'It can be a maximum, as with $−x^4$.',
  'It can be neither, as with $x^3$. The two zeros do not decide.',
], L => { const G = L.graph({ x: [-1.7, 1.7], y: [-2.6, 2.6], at: [40, L.Y0 + 6, 340, 246], sx: 1, sy: 1 }), one = (p, k, fn, c, t, y) => p > k - 1 + 0.03 ? h('g', { key: k }, G.f(fn, c, { a: -1.38, b: L.lerp(-1.38, 1.38, L.seg(p, k)), w: 3.4 }), p > k - 0.1 ? L.t(430, L.Y0 + y, t, { size: 21, b: 1, c }) : null) : null;
  return p => [G.axes(), G.seg([-0.5, 0], [0.5, 0], L.ORANGE, 5), one(p, 1, x => Math.pow(x, 4), L.GREEN, '$x^4$: minimum', 80), one(p, 2, x => -Math.pow(x, 4), L.RED, '$−x^4$: maximum', 124), one(p, 3, x => x * x * x, L.BLUE, '$x^3$: neither', 168), G.pt(0, 0, L.ORANGE, null, { r: 7 })]; });
// ---------- 5.9 sketching ----------
A('uc5l9_build', 370, [
  '$f(x) = x^4 − 4x^3 + 10$. First the special points: $(0, 10)$, $(2, −6)$ and $(3, −17)$.',
  'Then short lines with the right slope: level at 0 and 3, steep at 2.',
  'Left of 0: down, flatter and flatter (cup).',
  'From 0 to 2: down, steeper and steeper (cap).',
  'From 2 to 3: down, flatter (cup).',
  'Right of 3: up, steeper (cup). The sketch is finished.',
], L => { const G = L.graph({ x: [-2, 5], y: [-24, 46], at: [44, L.Y0 + 6, 360, 280], sx: 1, sy: 10 }), f = x => Math.pow(x, 4) - 4 * x * x * x + 10, pc = [[-1.7, 0, L.GREEN, '$f′ −$,  $f″ +$'], [0, 2, L.RED, '$f′ −$,  $f″ −$'], [2, 3, L.GREEN, '$f′ −$,  $f″ +$'], [3, 4.33, L.GREEN, '$f′ +$,  $f″ +$']];
  return p => [G.axes(), L.show(p, 1, G.seg([-0.5, 10], [0.5, 10], L.ORANGE, 4), G.seg([1.72, -1.5], [2.28, -10.5], L.ORANGE, 4), G.seg([2.5, -17], [3.5, -17], L.ORANGE, 4)), ...pc.map((q, i) => p > i + 1.02 ? h('g', { key: i }, G.f(f, q[2], { a: q[0], b: L.lerp(q[0], q[1], L.seg(p, i + 2)), w: 4 }), L.t(446, L.Y0 + 70 + i * 44, q[3], { size: 20, c: q[2], b: 1 })) : null), G.pt(0, 10, L.TX, null, { r: 6 }), G.pt(2, -6, L.TX, null, { r: 6 }), G.pt(3, -17, L.TX, null, { r: 6 })]; });
A('uc5l9_from', 350, [
  'Left the graph of $f′$. Right the curve $f$ will grow. It starts at $x = −2.4$.',
  '$f′$ is positive: $f$ goes up until $−1$, where $f′$ is 0. A maximum.',
  '$f′$ is negative: $f$ goes down. At 1 $f′$ is lowest: here $f$ is steepest.',
  'Down until 3. There $f′$ is 0 again: a minimum.',
  '$f′$ is positive: up again.',
], L => { const A1 = L.graph({ x: [-2.9, 4.9], y: [-5, 8], at: [30, L.Y0 + 6, 250, 262], sx: 1, sy: 2, yl: 'f′' }), B1 = L.graph({ x: [-2.9, 4.9], y: [-9.4, 4.6], at: [360, L.Y0 + 6, 250, 262], sx: 1, sy: 2 }), d = x => x * x - 2 * x - 3, F = x => x * x * x / 3 - x * x - 3 * x + 1, W = [-2.4, -1, 1, 3, 4.4], col = v => Math.abs(v) < 0.06 ? L.TX : v > 0 ? L.GREEN : L.RED;
  return p => { const i = Math.min(3, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), m = d(x), c = col(m), k = 0.9 / Math.hypot(1, m / 1.7), pieces = (G, fn) => [[-2.4, -1, L.GREEN], [-1, 3, L.RED], [3, 4.4, L.GREEN]].map((q, j) => x > q[0] ? h('g', { key: j }, G.f(fn, q[2], { a: q[0], b: Math.min(x, q[1]), w: 4 })) : null); return [A1.axes({}), A1.f(d, L.T2, { a: -2.42, b: 4.42, w: 1.2 }), ...pieces(A1, d), A1.seg([x, 0], [x, m], c, 3), A1.pt(x, m, c, null, { r: 6 }), B1.axes(), h('g', { key: 'b' }, ...pieces(B1, F)), B1.seg([x - k, F(x) - k * m], [x + k, F(x) + k * m], c, 3), B1.pt(x, F(x), c, null, { r: 6 }), L.t(318, L.Y0 + 44, 'slope', { size: 17, a: 'middle' }), L.t(318, L.Y0 + 72, L.num(m, 1), { size: 22, c, b: 1, a: 'middle' })]; }; });
// ---------- 5.10 connecting f, f', f'' ----------
A('uc5l10_scan', 440, [
  'Three graphs with the same $x$: $f$, below it $f′$, below it $f″$.',
  'At $x = −2$ $f$ has its maximum. $f′$ is exactly 0.',
  'At $x = 0$ $f$ bends the other way. $f′$ is at its lowest point, $f″$ is 0.',
  'At $x = 2$ $f$ has its minimum. $f′$ is 0 again, and $f″$ is positive.',
], L => { const mk = (t, y, yl) => L.graph({ x: [-3.8, 3.8], y, at: [40, L.Y0 + t, 330, 96], sx: 2, sy: 20, yl, noy: 1 }), G1 = mk(0, [-3.2, 3.2], 'f'), G2 = mk(120, [-2.6, 4], 'f′'), G3 = mk(240, [-3.2, 3.2], 'f″'), f = x => x * x * x / 6 - 2 * x, d = x => x * x / 2 - 2, W = [-3, -2, 0, 2], sg = (v, a, b, z) => Math.abs(v) < 0.05 ? z : v > 0 ? a : b, cl = v => Math.abs(v) < 0.05 ? L.ORANGE : v > 0 ? L.GREEN : L.RED;
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), m = d(x), y1 = L.Y0; return [G1.axes(), G2.axes(), G3.axes(), G1.f(f, L.BLUE, { a: -3.75, b: 3.75, w: 2.6 }), G2.f(d, L.BLUE, { a: -3.45, b: 3.45, w: 2.6 }), G3.f(u => u, L.BLUE, { a: -3.1, b: 3.1, w: 2.6 }), L.ln([G1.X(x), y1 + 8], [G1.X(x), y1 + 338], L.T2, 1.4, { d: 1 }), G1.pt(x, f(x), cl(m), null, { r: 6 }), G2.pt(x, m, cl(m), null, { r: 6 }), G3.pt(x, x, cl(x), null, { r: 6 }), L.t(420, y1 + 44, sg(m, 'up', 'down', x < 0 ? 'maximum' : 'minimum'), { size: 21, b: 1, c: cl(m) }), L.t(420, y1 + 70, sg(x, 'cup', 'cap', 'inflection point'), { size: 18, c: cl(x) }), L.t(420, y1 + 172, '$f′$ = ' + L.num(m, 1), { size: 21, b: 1, c: cl(m) }), L.t(420, y1 + 294, '$f″$ = ' + L.num(x, 1), { size: 21, b: 1, c: cl(x) })]; }; });
A('uc5l10_match', 400, [
  'Two graphs. Is the lower one the derivative of the upper one?',
  'The upper graph has a hilltop at $−1$. The lower one is 0 there.',
  'The upper graph has a valley at 3. The lower one is 0 there, too.',
  'Sign test between them: the upper graph goes down, the lower one is negative. It fits.',
], L => { const G1 = L.graph({ x: [-3.2, 5.2], y: [-3, 4.4], at: [40, L.Y0 + 4, 370, 128], sx: 1, sy: 0, noy: 1 }), G2 = L.graph({ x: [-3.2, 5.2], y: [-2.6, 4], at: [40, L.Y0 + 164, 370, 128], sx: 1, sy: 0, noy: 1 }), d = x => 0.5 * (x + 1) * (x - 3), f = x => 0.5 * (x * x * x / 3 - x * x - 3 * x) + 1.4;
  return p => [G1.axes(), G2.axes(), L.show(p, 3, G2.area(d, -1, 3, L.RED, 0.25)), G1.f(f, L.BLUE, { a: -3, b: 4.95, w: 3 }), G2.f(d, L.PURPLE, { a: -2.95, b: 4.95, w: 3 }), L.show(p, 1, L.ln(G1.P(-1, f(-1)), G2.P(-1, 0), L.ORANGE, 2, { d: 1 }), G1.pt(-1, f(-1), L.ORANGE), G2.pt(-1, 0, L.ORANGE), L.t(452, L.Y0 + 60, 'hilltop at −1: zero', { size: 18, b: 1, c: L.ORANGE })), L.show(p, 2, L.ln(G1.P(3, f(3)), G2.P(3, 0), L.GREEN, 2, { d: 1 }), G1.pt(3, f(3), L.GREEN), G2.pt(3, 0, L.GREEN), L.t(452, L.Y0 + 92, 'valley at 3: zero', { size: 18, b: 1, c: L.GREEN })), L.show(p, 3, G1.arr([0, f(0)], [1.9, f(1.9)], L.RED, 4), L.t(452, L.Y0 + 230, 'down and negative', { size: 18, b: 1, c: L.RED }), L.t(452, L.Y0 + 258, 'yes, it fits', { size: 20, b: 1 }))]; });
// ---------- 5.11 optimization ----------
A('uc5l11_box', 390, [
  'A sheet of 24 by 45 cm. Cut $x = 1$: a flat box with 946 cubic cm.',
  'Cut $x = 5$: height 5, bottom 14 by 35. The volume is 2450.',
  'Cut more and the bottom gets too narrow: at $x = 8$ only 1856.',
  'At $x = 12$ nothing is left of the bottom: volume 0.',
], L => { const G = L.graph({ x: [0, 13], y: [0, 2800], at: [372, L.Y0 + 6, 250, 280], sx: 2, sy: 500, yl: 'V' }), V = x => x * (24 - 2 * x) * (45 - 2 * x), W = [1, 5, 8, 12], s = 4.1;
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), a = 45 - 2 * x, b = 24 - 2 * x, x0 = 22, y0 = L.Y0 + 14, bx = 60, by = L.Y0 + 268, w = a * s * 1.0, dx = b * s * 0.62, dy = b * s * 0.34, H = x * s; return [h('rect', { key: 's', x: x0, y: y0, width: 45 * s, height: 24 * s, fill: L.ORANGE, fillOpacity: 0.12, stroke: L.TX, strokeWidth: 1.6 }), ...[[0, 0], [45 - x, 0], [0, 24 - x], [45 - x, 24 - x]].map((q, k) => h('rect', { key: 'c' + k, x: x0 + q[0] * s, y: y0 + q[1] * s, width: x * s, height: x * s, fill: L.RED, fillOpacity: 0.25, stroke: L.RED, strokeWidth: 1.4 })), L.t(x0 + 45 * s + 10, y0 + 40, '$x$ = ' + L.num(x, 1), { size: 21, c: L.RED, b: 1 }), L.t(x0 + 45 * s + 10, y0 + 68, L.num(b, 1) + ' × ' + L.num(a, 1), { size: 17, c: L.BLUE }),
    b > 0.05 ? L.poly([[bx, by], [bx + w, by], [bx + w + dx, by - dy], [bx + dx, by - dy]], L.BLUE, 0.3, L.BLUE) : L.ln([bx, by], [bx + w, by], L.BLUE, 2), L.poly([[bx + dx, by - dy], [bx + w + dx, by - dy], [bx + w + dx, by - dy - H], [bx + dx, by - dy - H]], L.BLUE, 0.08, L.BLUE), L.poly([[bx, by], [bx + dx, by - dy], [bx + dx, by - dy - H], [bx, by - H]], L.BLUE, 0.14, L.BLUE), L.poly([[bx + w, by], [bx + w + dx, by - dy], [bx + w + dx, by - dy - H], [bx + w, by - H]], L.BLUE, 0.14, L.BLUE), L.poly([[bx, by], [bx + w, by], [bx + w, by - H], [bx, by - H]], L.BLUE, 0.1, L.BLUE),
    G.axes(), G.f(V, L.T2, { a: 0, b: 12, w: 1.3 }), G.f(V, L.BLUE, { a: 0, b: x, w: 3.4 }), G.pt(x, V(x), L.RED, null, { r: 7 }), L.t(500, L.Y0 + 20, '$V$ = ' + L.num(V(x), 0), { size: 21, b: 1, c: L.RED })]; }; });
A('uc5l11_wire', 380, [
  'The wire has 60 cm. $x = 0$: everything becomes a square. Area 225.',
  'Cut at $x = 26.4$: a small circle and a small square. Total area 126, the smallest.',
  'Then the area grows again.',
  'At $x = 60$ everything is a circle: area 286, the largest. The maximum is at the end.',
], L => { const G = L.graph({ x: [0, 64], y: [0, 310], at: [380, L.Y0 + 6, 240, 270], sx: 20, sy: 50, yl: 'A' }), A1 = x => x * x / (4 * Math.PI) + (60 - x) * (60 - x) / 16, W = [0, 26.39, 45, 60], s = 5;
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), r = x / (2 * Math.PI) * s * 1.0, q = (60 - x) / 4 * s, y = L.Y0 + 30; return [L.ln([24, y], [24 + x * 5, y], L.RED, 5), L.ln([24 + x * 5, y], [324, y], L.BLUE, 5), L.ln([24 + x * 5, y - 12], [24 + x * 5, y + 12], L.TX, 2.4), L.t(24 + Math.max(22, Math.min(278, x * 5)), y + 32, L.num(x, 1), { a: 'middle', size: 17 }), r > 1 ? h('circle', { key: 'c', cx: 92, cy: L.Y0 + 170, r, fill: L.RED, fillOpacity: 0.2, stroke: L.RED, strokeWidth: 3 }) : null, q > 1 ? h('rect', { key: 'q', x: 262 - q / 2, y: L.Y0 + 170 - q / 2, width: q, height: q, fill: L.BLUE, fillOpacity: 0.2, stroke: L.BLUE, strokeWidth: 3 }) : null, G.axes(), G.f(A1, L.T2, { a: 0, b: 60, w: 1.3 }), G.f(A1, L.PURPLE, { a: 0, b: Math.max(0.1, x), w: 3.4 }), G.pt(x, A1(x), L.PURPLE, null, { r: 7 }), L.t(60, L.Y0 + 268, 'total area: ' + L.num(A1(x), 0) + ' square cm', { size: 20, b: 1, c: L.PURPLE })]; }; });
// ---------- 5.12 implicit curves ----------
A('uc5l12_walk', 390, [
  'Start at (1, 2). The top $1-x$ is 0: slope 0, a horizontal tangent.',
  'At (−3, 0) the bottom $4y$ is 0: a vertical tangent.',
  'At (1, −2) the top is 0 again: horizontal.',
  'At (5, 0) the bottom is 0: vertical. Four points, one frame.',
], L => { const G = L.graph({ x: [-4.4, 6.4], y: [-3.2, 3.2], at: [20, L.Y0 + 4, 440, 262], sx: 1, sy: 1 });
  return p => { const th = Math.PI / 2 * (1 + p), X = 1 + 4 * Math.cos(th), Y = 2 * Math.sin(th), dx = -4 * Math.sin(th), dy = 2 * Math.cos(th), n = Math.hypot(dx, dy), k = 1.9 / n, top = 1 - X, bot = 4 * Y, near = Math.abs(p - Math.round(p)) < 0.02, hor = near && Math.round(p) % 2 === 0, ver = near && Math.round(p) % 2 === 1, z = v => Math.abs(v) < 0.005 ? 0 : v;
    const E = []; for (let i = 0; i <= 90; i++) { const u = i / 90 * 2 * Math.PI; E.push(G.P(1 + 4 * Math.cos(u), 2 * Math.sin(u))); }
    return [G.axes(), L.poly(E, L.BLUE, 0.06, L.BLUE), ...[[1, 2, 0], [-3, 0, 1], [1, -2, 2], [5, 0, 3]].filter(q => p >= q[2] - 0.01).map(q => q[2] % 2 ? G.seg([q[0], -2.4], [q[0], 2.4], L.GREEN, 1.6) : G.seg([-3.4, q[1]], [5.4, q[1]], L.RED, 1.6)), G.seg([X - k * dx, Y - k * dy], [X + k * dx, Y + k * dy], hor ? L.RED : ver ? L.GREEN : L.ORANGE, 4), G.pt(X, Y, L.TX, null, { r: 7 }), L.t(486, L.Y0 + 50, 'top: $1-x$ = ' + L.num(z(top), 1), { size: 18, c: L.RED, b: hor ? 1 : 0 }), L.t(486, L.Y0 + 82, 'bottom: $4y$ = ' + L.num(z(bot), 1), { size: 18, c: L.GREEN, b: ver ? 1 : 0 }), L.t(486, L.Y0 + 128, ver ? 'no slope' : 'slope ' + L.num(z(top / bot), 2), { size: 20, b: 1 }), hor ? L.t(486, L.Y0 + 160, 'horizontal', { size: 20, b: 1, c: L.RED }) : ver ? L.t(486, L.Y0 + 160, 'vertical', { size: 20, b: 1, c: L.GREEN }) : null]; }; });
A('uc5l12_lines', 420, [
  'The tilted ellipse $x^2+xy+y^2=12$. Where are its highest and lowest points?',
  'Top = 0 gives the line $y=-2x$. It cuts the curve at (−2, 4) and (2, −4): horizontal tangents.',
  'Bottom = 0 gives the line $x=-2y$. It cuts the curve at (−4, 2) and (4, −2): vertical tangents.',
  'Together: the frame of the curve goes from −4 to 4 in both directions.',
], L => { const G = L.graph({ x: [-6, 6], y: [-5, 5], at: [30, L.Y0 + 2, 390, 312], sx: 2, sy: 2 }), a = Math.sqrt(24), b = Math.sqrt(8), E = []; for (let i = 0; i <= 90; i++) { const u = i / 90 * 2 * Math.PI, c = a * Math.cos(u), s = b * Math.sin(u); E.push(G.P((c + s) / Math.SQRT2, (s - c) / Math.SQRT2)); }
  return p => { const q = L.seg(p, 1), r = L.seg(p, 2), s = L.seg(p, 3), H = 2.5; return [G.axes(), L.poly(E, L.BLUE, 0.06, L.BLUE), q > 0 ? G.seg([-H, 2 * H], [-H + 2 * H * q, 2 * H - 4 * H * q], L.RED, 2.6, 1) : null, r > 0 ? G.seg([-5.6, 2.8], [-5.6 + 11.2 * r, 2.8 - 5.6 * r], L.GREEN, 2.6, 1) : null, q > 0.99 ? [G.seg([-3.4, 4], [-0.6, 4], L.RED, 3), G.seg([0.6, -4], [3.4, -4], L.RED, 3), G.pt(-2, 4, L.RED, null, { r: 7 }), G.pt(2, -4, L.RED, null, { r: 7 })] : null, r > 0.99 ? [G.seg([-4, 0.6], [-4, 3.4], L.GREEN, 3), G.seg([4, -3.4], [4, -0.6], L.GREEN, 3), G.pt(-4, 2, L.GREEN, null, { r: 7 }), G.pt(4, -2, L.GREEN, null, { r: 7 })] : null, s > 0 ? L.poly([G.P(-4, -4), G.P(4, -4), G.P(4, 4), G.P(-4, 4)], L.ORANGE, 0.1 * s, L.ORANGE) : null,
    q > 0 ? L.t(446, L.Y0 + 50, '$y=-2x$', { size: 20, c: L.RED, b: 1 }) : null, q > 0.99 ? L.t(446, L.Y0 + 78, '(−2, 4) and (2, −4)', { size: 17, c: L.RED }) : null, r > 0 ? L.t(446, L.Y0 + 130, '$x=-2y$', { size: 20, c: L.GREEN, b: 1 }) : null, r > 0.99 ? L.t(446, L.Y0 + 158, '(−4, 2) and (4, −2)', { size: 17, c: L.GREEN }) : null]; }; });
// ---------- 5.13 with a calculator ----------
A('uc5l13_scan', 400, [
  "The graph of $f'(x)=e^x-4x^2$. The machine finds the zeros −0.408, 0.715 and 4.307.",
  "Left of −0.408 the graph is below the axis: $f$ falls.",
  'From −0.408 to 0.715 it is above the axis: $f$ rises.',
  'From 0.715 to 4.307 it is below: $f$ falls, also where the graph itself goes up.',
  'Right of 4.307: $f$ rises again.',
], L => { const G = L.graph({ x: [-2, 5.2], y: [-14, 12], at: [46, 2, 470, 226], sx: 1, sy: 5 }), g = x => Math.exp(x) - 4 * x * x, W = [-1.7, -0.408, 0.715, 4.307, 4.52], yb = L.Y0 + 250;
  return p => { const i = Math.min(3, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), s = [];
    for (let k = 0; k < 4; k++) { const a = W[k], b = Math.min(x, W[k + 1]); if (b > a + 0.001) { const c = k % 2 ? L.GREEN : L.RED; s.push(L.poly([[G.X(a), yb], [G.X(b), yb], [G.X(b), yb + 28], [G.X(a), yb + 28]], c, 0.22, c)); if (p > k + 0.6 && k < 3) s.push(L.t((G.X(a) + G.X(W[k + 1])) / 2, yb + 20, k % 2 ? 'rises' : '$f$ falls', { a: 'middle', size: 17, c, b: 1 })); } }
    if (p > 3.95) s.push(L.t(G.X(4.52) + 10, yb + 20, 'rises', { size: 17, c: L.GREEN, b: 1 }));
    return [G.axes(), G.f(g, L.BLUE, { a: -1.72, b: 4.57, w: 3 }), G.pt(-0.408, 0, L.TX, null, { r: 5 }), G.pt(0.715, 0, L.TX, null, { r: 5 }), G.pt(4.307, 0, L.TX, null, { r: 5 }), p > 0 ? [L.ln([G.X(x), G.Y(g(x))], [G.X(x), yb], L.T2, 1.4, { d: 1 }), G.pt(x, g(x), g(x) >= 0 ? L.GREEN : L.RED, null, { r: 7 })] : null, ...s, p > 0 ? L.t(532, L.Y0 + 40, "$f'$ = " + L.num(Math.abs(g(x)) < 0.06 ? 0 : g(x), 1), { size: 19, b: 1, c: g(x) >= -0.03 ? L.GREEN : L.RED }) : null]; }; });
A('uc5l13_count', 380, [
  "The graph of f″(x) = cos(x²) + x/3 − 1 between 0.5 and 4.",
  'First crossing at 0.889, from + to −.',
  'Two more: 2.230 and 2.790.',
  'And two more: 3.301 and 3.795. Five changes of sign, five inflection points.',
], L => { const G = L.graph({ x: [0, 4.3], y: [-1.9, 1.5], at: [30, 4, 450, 262], sx: 1, sy: 1 }), g = x => Math.cos(x * x) + x / 3 - 1, W = [0.5, 1.5, 3, 4], Z = [0.8889, 2.2298, 2.79, 3.3008, 3.79546];
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), k = Z.filter(z => z <= x).length; return [G.axes(), G.f(g, L.T2, { a: 0.5, b: 4, w: 1.4, n: 300 }), x > 0.51 ? G.f(g, L.BLUE, { a: 0.5, b: x, w: 3.6, n: 300 }) : null, ...Z.slice(0, k).map(z => G.pt(z, 0, L.RED, null, { r: 7 })), G.pt(x, g(x), g(x) >= 0 ? L.GREEN : L.ORANGE, null, { r: 7 }), L.t(500, L.Y0 + 60, 'crossings: ' + k, { size: 22, b: 1, c: L.RED }), L.t(500, L.Y0 + 94, g(x) >= 0 ? 'concave up' : 'concave down', { size: 18, c: g(x) >= 0 ? L.GREEN : L.ORANGE })]; }; });
A('uc5l1_push', 354, [
  'The curve $y = 4x − x^2$ from 0 to 3. The orange secant line has slope 1.',
  'Push it up without turning it. It still cuts the curve twice.',
  'Here it touches the curve in only one place, at $x = 1.5$. It is a tangent line, and its slope is still 1.',
  'Higher up it no longer meets the curve.',
], L => { const G = L.graph({ x: [0, 3.6], y: [0, 5.4], at: [50, L.Y0 + 6, 360, 256], sx: 1, sy: 1, xl: 'x', yl: 'y' }), W = [0, 1.25, 2.25, 2.8];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), d = q >= 3 ? 2.8 : L.lerp(W[n], W[n + 1], q - n), r = 9 - 4 * d, on = Math.abs(d - 2.25) < .015, o = [G.axes(), G.f(x => 4 * x - x * x, L.BLUE, { a: 0, b: 3.3, w: 3 }), G.seg([0, 0], [3, 3], L.GRAY, 2, 1), G.seg([0, d], [Math.min(3.3, 5.3 - d), d + Math.min(3.3, 5.3 - d)], on ? L.RED : L.ORANGE, 3)]; if (on) o.push(G.pt(1.5, 3.75, L.RED), L.t(440, L.Y0 + 130, '$c$ = 1.5', { size: 23, b: 1, c: L.RED })); else if (r > 0) { const s = Math.sqrt(r); for (const x of [(3 - s) / 2, (3 + s) / 2]) o.push(G.pt(x, 4 * x - x * x, L.ORANGE)); } o.push(L.t(440, L.Y0 + 60, 'slope of the line: 1', { size: 20, c: L.ORANGE }), L.t(440, L.Y0 + 94, 'pushed up by ' + L.num(d, 2), { size: 20 })); return o; }; });
A('uc5l1_mid', 354, [
  'The parabola $y = x^2/4$ from 0 to 2. The place $c$ is 1.',
  'The interval grows to 4. The secant line gets steeper, and $c$ moves to 2.',
  'Up to 6: $c = 3$.',
  'Up to 8: $c = 4$. Always the middle.',
], L => { const G = L.graph({ x: [0, 9], y: [0, 17], at: [50, L.Y0 + 6, 350, 256], sx: 1, sy: 4, xl: 'x', yl: 'y' }), f = x => x * x / 4;
  return p => { const b = 2 + 2 * Math.max(0, Math.min(3, p)), c = b / 2, m = c / 2, u = Math.max(c - 2.2, 0.01), v = c + 2.2; return [G.axes(), G.f(f, L.BLUE, { a: 0, b: 8.15, w: 3 }), G.seg([0, 0], [b, f(b)], L.ORANGE, 3), G.pt(0, 0, L.ORANGE), G.pt(b, f(b), L.ORANGE), G.seg([Math.max(u, c / 2), f(c) + m * (Math.max(u, c / 2) - c)], [v, f(c) + m * (v - c)], L.RED, 3), G.pt(c, f(c), L.RED), L.t(430, L.Y0 + 60, 'end: $b$ = ' + L.num(b, 1), { size: 21, c: L.ORANGE }), L.t(430, L.Y0 + 98, 'both slopes: ' + L.num(m, 2), { size: 21 }), L.t(430, L.Y0 + 146, '$c$ = ' + L.num(c, 1), { size: 24, b: 1, c: L.RED })]; }; });
A('uc5l2_scan', 354, [
  'At $x = −0.5$ the tangent line falls: slope −2.06. Not critical.',
  'At $x = 0$ it is level: slope 0. A critical point.',
  'At $x = 1$ it rises.',
  'At $x = 2$ it is level again. A second critical point.',
  'After that it falls, but only a little. No more level places.',
], L => { const G = L.graph({ x: [-1, 5], y: [0, 0.85], at: [30, L.Y0 + 6, 380, 256], sx: 1, sy: 0.2, xl: 'x', yl: 'y' }), f = x => x * x * Math.exp(-x), d = x => x * (2 - x) * Math.exp(-x), W = [-0.5, 0, 1, 2, 3.6];
  return p => { const q = Math.max(p, 0), n = Math.min(3, Math.floor(q)), a = q >= 4 ? 3.6 : L.lerp(W[n], W[n + 1], q - n), m = d(a), w = 0.75 / Math.sqrt(1 + 16 * m * m) + .12, z = Math.abs(m) < 0.02, c = z ? L.GREEN : L.RED; return [G.axes(), G.f(f, L.BLUE, { a: -0.66, b: 4.9, w: 3 }), G.seg([a - w, f(a) - m * w], [a + w, f(a) + m * w], c, 4), G.pt(a, f(a), c), p >= 1 ? G.pt(0, 0, L.GREEN) : null, p >= 3 ? G.pt(2, f(2), L.GREEN) : null, L.t(440, L.Y0 + 60, '$x$ = ' + L.num(a, 2), { size: 21 }), L.t(440, L.Y0 + 98, 'slope: ' + L.num(m, 2), { size: 21, c, b: 1 }), z ? L.t(440, L.Y0 + 140, 'critical point', { size: 21, c: L.GREEN, b: 1 }) : null]; }; });
A('uc5l2_stop', 354, [
  'A loss curve. The ball lies exactly on the hilltop at 0. The slope is 0, so it does not move.',
  'It starts at −0.3 and rolls into the left valley. It stops at −2: a relative minimum.',
  'It starts at 0.3 and rolls to the right. It stops at 3: the absolute minimum.',
], L => { const G = L.graph({ x: [-4, 5], y: [0, 4], at: [40, L.Y0 + 6, 440, 256], sx: 1, sy: 1, xl: 'w', yl: 'L' }), f = x => .1 * (x ** 4 / 4 - x ** 3 / 3 - 3 * x * x) + 2;
  return p => { const k = L.seg(p, 1), j = L.seg(p, 2), a = L.lerp(-0.3, -2, k), b = L.lerp(0.3, 3, j), o = [G.axes(), G.f(f, L.BLUE, { a: -3.35, b: 4.75, w: 3 })]; if (p < 0.02) o.push(G.pt(0, f(0), L.ORANGE), L.t(500, L.Y0 + 70, 'slope 0', { size: 20, c: L.ORANGE })); else { o.push(G.pt(a, f(a), L.RED), L.t(500, L.Y0 + 70, 'left: $w$ = ' + L.num(a, 1), { size: 19, c: L.RED })); } if (j > 0) o.push(G.pt(b, f(b), L.GREEN), L.t(500, L.Y0 + 104, 'right: $w$ = ' + L.num(b, 1), { size: 19, c: L.GREEN })); return o; }; });
A('uc5l3_flip', 354, [
  'Power 1: before 2 negative, after 2 positive. The sign changes.',
  'Power 2: positive on both sides. The curve only touches the axis.',
  'Power 3: the sign changes again.',
  'Power 4: no change. Even powers touch, odd powers cross.',
], L => { const G = L.graph({ x: [0, 4], y: [-3, 3], at: [40, L.Y0 + 6, 330, 256], sx: 1, sy: 1, xl: 'x', yl: 'y' });
  return p => { const q = Math.max(0, Math.min(3, p)), n = Math.round(q) + 1, f = x => Math.pow(x - 2, n), e = n % 2 === 0, w = Math.pow(2.9, 1 / n), l = Math.max(0.05, 2 - w), r = Math.min(3.95, 2 + w); return [G.axes(), G.f(f, e ? L.GREEN : L.RED, { a: l, b: 2, w: 3.4 }), G.f(f, L.GREEN, { a: 2, b: r, w: 3.4 }), G.pt(2, 0, L.TX), L.t(430, L.Y0 + 70, n === 1 ? '$x − 2$' : '$(x − 2)^' + n + '$', { size: 26, b: 1 }), L.t(430, L.Y0 + 118, 'left of 2: ' + (e ? '+' : '−'), { size: 22, c: e ? L.GREEN : L.RED, b: 1 }), L.t(430, L.Y0 + 154, 'right of 2: +', { size: 22, c: L.GREEN, b: 1 }), L.t(430, L.Y0 + 202, e ? 'no change of sign' : 'the sign changes', { size: 20, c: e ? L.ORANGE : L.BLUE, b: 1 })]; }; });
A('uc5l3_epi', 354, [
  'Day 3: the number of ill people grows fastest, by about 1150 a day.',
  'Day 6: the rate has dropped to 723 a day. But the number still grows.',
  'Day 10: rate 0. The highest number, 6767 people.',
  'Day 15: the rate is negative. Only now the number falls.',
], L => { const G = L.graph({ x: [0, 24], y: [0, 8], at: [54, L.Y0 + 6, 350, 256], sx: 5, sy: 2, xl: 'day', yl: 'thousand ill' }), f = x => .5 * x * x * Math.exp(-x / 5), d = x => 100 * x * Math.exp(-x / 5) * (10 - x), W = [3, 6, 10, 15];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), a = q >= 3 ? 15 : L.lerp(W[n], W[n + 1], q - n), m = d(a), c = Math.abs(m) < 8 ? L.TX : m > 0 ? L.GREEN : L.RED; return [G.axes(), G.f(f, L.BLUE, { a: 0, b: 23, w: 3 }), G.seg([a - 2.4, f(a) - m / 1000 * 2.4], [a + 2.4, f(a) + m / 1000 * 2.4], c, 3), G.pt(a, f(a), c), L.t(440, L.Y0 + 60, 'day ' + L.num(a, 1), { size: 21 }), L.t(440, L.Y0 + 98, 'ill: ' + L.num(1000 * f(a), 0), { size: 20, c: L.BLUE }), L.t(440, L.Y0 + 136, 'rate: ' + L.num(m, 0) + ' a day', { size: 20, c, b: 1 }), L.t(440, L.Y0 + 184, Math.abs(m) < 8 ? 'the peak' : m > 0 ? 'still growing' : 'falling', { size: 22, c, b: 1 })]; }; });
A('uc5l4_window', 354, [
  'Is there a relative maximum at $c$? The window reaches 5 to the right. In it there are higher points.',
  'Make the window narrower: 3 to each side. Now $f(c)$ is the highest.',
  'Also with 1. One window that works is enough: a relative maximum.',
], L => { const G = L.graph({ x: [0, 9.6], y: [0, 6], at: [40, L.Y0 + 6, 430, 256], sx: 1, sy: 1, xl: 'x', yl: 'y' }), f = x => 2 + 1.2 * Math.sin(x) + 0.25 * x, c = 1.7808, W = [5, 3, 1];
  return p => { const q = Math.max(p, 0), n = Math.min(1, Math.floor(q)), k = q >= 2 ? 1 : L.lerp(W[n], W[n + 1], q - n), a = Math.max(0, c - k), b = c + k, bad = f(b) > f(c), col = bad ? L.RED : L.GREEN; return [h('rect', { key: 'w', x: G.X(a), y: G.Y(5.8), width: G.X(b) - G.X(a), height: G.Y(0) - G.Y(5.8), fill: col, opacity: .13 }), G.axes(), G.f(f, L.BLUE, { a: 0, b: 9.2, w: 3 }), G.f(f, col, { a, b, w: 4.4 }), G.seg([a, f(c)], [Math.max(b, c + .1), f(c)], L.TX, 1.6, 1), G.pt(c, f(c), L.TX), L.t(G.X(c), G.Y(f(c)) - 12, '$c$', { a: 'middle', size: 21, b: 1 }), L.t(490, L.Y0 + 60, 'window: ' + L.num(k, 1), { size: 20 }), L.t(490, L.Y0 + 98, bad ? 'higher points' : '$f(c)$ is', { size: 20, c: col, b: 1 }), L.t(490, L.Y0 + 124, bad ? 'inside' : 'the highest', { size: 20, c: col, b: 1 })]; }; });
A('uc5l4_thresh', 354, [
  'Threshold 1: 121 false alarms and 10 missed cases. Together 131.',
  'Threshold 3: 45 and 30. Together 75.',
  'Threshold 4.6: 20 and 46. Together 66. This is the minimum.',
  'Threshold 7: only 6 false alarms, but 70 missed. Together 76.',
], L => { const W = [1, 3, 4.605, 7], F = c => 200 * Math.exp(-c / 2), M = c => 10 * c, b0 = L.Y0 + 262, k = 1.7, bar = (x, v, c, s) => [h('rect', { key: s, x, y: b0 - v * k, width: 70, height: v * k, fill: c, opacity: .85 }), L.t(x + 35, b0 - v * k - 8, L.num(v, 0), { a: 'middle', size: 19, b: 1, c }), L.t(x + 35, b0 + 20, s, { a: 'middle', size: 16 })];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), c = q >= 3 ? 7 : L.lerp(W[n], W[n + 1], q - n); return [L.ln([50, b0], [420, b0], L.AX, 1.6), ...bar(70, F(c), L.ORANGE, 'false alarms'), ...bar(195, M(c), L.BLUE, 'missed'), ...bar(320, F(c) + M(c), L.RED, 'together'), L.t(455, L.Y0 + 70, 'threshold', { size: 19 }), L.t(455, L.Y0 + 102, '$c$ = ' + L.num(c, 1), { size: 24, b: 1 }), L.t(455, L.Y0 + 146, 'slope: ' + L.num(-F(c) / 2 + 10, 1), { size: 19, c: Math.abs(-F(c) / 2 + 10) < .06 ? L.GREEN : L.T2, b: 1 })]; }; });
A('uc5l5_level', 360, [
  'A level line comes down from above. It does not touch the curve yet.',
  'The first touch: height 10. This is the absolute maximum value on this interval.',
  'Now a line comes up from below.',
  'The first touch: height −22, the absolute minimum value.',
], L => { const G = L.graph({ x: [-2.8, 5], y: [-32, 24], at: [44, L.Y0 + 6, 350, 272], sx: 1, sy: 10, xl: 'x', yl: 'y' }), f = x => x * x * x - 3 * x * x - 9 * x + 5;
  return p => { const a = L.lerp(21, 10, L.seg(p, 1)), b = L.lerp(-31, -22, L.seg(p, 3)), o = [G.axes(), G.f(f, L.BLUE, { a: -2, b: 4, w: 3 }), G.pt(-2, 3, L.T2), G.pt(4, -15, L.T2), G.seg([-2.6, a], [4.6, a], L.RED, 3), L.t(425, L.Y0 + 70, 'from above: ' + L.num(a, 0), { size: 20, c: L.RED, b: 1 })]; if (p >= .98) o.push(G.pt(-1, 10, L.RED)); if (p > 1.02) o.push(G.seg([-2.6, b], [4.6, b], L.GREEN, 3), L.t(425, L.Y0 + 110, 'from below: ' + L.num(b, 0), { size: 20, c: L.GREEN, b: 1 })); if (p >= 2.98) o.push(G.pt(3, -22, L.GREEN)); return o; }; });
A('uc5l5_range', 354, [
  'The search range is 0 to 2. The best place is the end, 2. That is a warning.',
  'Range to 4: again the best place is the end.',
  'Range to 6: now the best place is 5, inside.',
  'Range to 9: it stays at 5.',
], L => { const G = L.graph({ x: [0, 10.4], y: [0, 31], at: [50, L.Y0 + 6, 350, 256], sx: 1, sy: 5, xl: 'λ', yl: 'error' }), f = x => (x - 5) * (x - 5) + 3, W = [2, 4, 6, 9];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), b = q >= 3 ? 9 : L.lerp(W[n], W[n + 1], q - n), m = Math.min(b, 5), e = b < 5; return [h('rect', { key: 'r', x: G.X(0), y: G.Y(30), width: G.X(b) - G.X(0), height: G.Y(0) - G.Y(30), fill: L.BLUE, opacity: .1 }), G.axes(), G.f(f, L.T2, { a: 0, b: 10.1, w: 1.5 }), G.f(f, L.BLUE, { a: 0, b, w: 3.4 }), G.pt(m, f(m), e ? L.RED : L.GREEN, null, { r: 7 }), L.t(430, L.Y0 + 60, 'range: 0 to ' + L.num(b, 1), { size: 20 }), L.t(430, L.Y0 + 100, 'best: ' + L.num(m, 1), { size: 22, b: 1, c: e ? L.RED : L.GREEN }), L.t(430, L.Y0 + 138, 'error: ' + L.num(f(m), 1), { size: 20 }), L.t(430, L.Y0 + 184, e ? 'at the end!' : 'inside', { size: 20, b: 1, c: e ? L.RED : L.GREEN })]; }; });
A('uc5l6_chord', 354, [
  'A string between two points of the cap. Its middle lies below the curve.',
  'At the inflection point the middle lies exactly on the curve.',
  'In the cup its middle lies above the curve.',
], L => { const G = L.graph({ x: [0, 6.6], y: [0, 6.6], at: [30, L.Y0 + 6, 400, 256], sx: 0, sy: 0, nox: 1, noy: 1, xl: 'x', yl: 'y' }), f = x => Math.pow(x - 3, 3) / 6 - 1.6 * (x - 3) + 3, W = [1.5, 3, 4.5];
  return p => { const q = Math.max(p, 0), n = Math.min(1, Math.floor(q)), m = q >= 2 ? 4.5 : L.lerp(W[n], W[n + 1], q - n), a = m - 1.1, b = m + 1.1, v = (f(a) + f(b)) / 2, g = v - f(m), c = Math.abs(g) < .02 ? L.ORANGE : g > 0 ? L.GREEN : L.RED; return [G.axes(), G.f(f, L.RED, { a: .3, b: 3, w: 3 }), G.f(f, L.GREEN, { a: 3, b: 5.75, w: 3 }), G.seg([a, f(a)], [b, f(b)], L.TX, 3), G.pt(a, f(a), L.TX), G.pt(b, f(b), L.TX), G.seg([m, f(m)], [m, v], c, 4), G.pt(m, v, c), L.t(450, L.Y0 + 80, 'middle of the string', { size: 19 }), L.t(450, L.Y0 + 112, Math.abs(g) < .02 ? 'on the curve' : g > 0 ? 'above: cup' : 'below: cap', { size: 23, b: 1, c })]; }; });
A('uc5l6_epi', 354, [
  'Day 25: a cup. 76 cases so far, 12 new ones a day, and more every day.',
  'Day 40: the inflection point. 42 new cases a day, the highest number.',
  'Day 55: a cap. 924 cases, only 12 new ones a day.',
], L => { const G = L.graph({ x: [0, 85], y: [0, 1150], at: [58, L.Y0 + 6, 360, 256], sx: 20, sy: 250, xl: 'day', yl: 'all cases' }), f = x => 1000 / (1 + Math.exp(-(x - 40) / 6)), d = x => f(x) * (1 - f(x) / 1000) / 6, W = [25, 40, 55];
  return p => { const q = Math.max(p, 0), n = Math.min(1, Math.floor(q)), a = q >= 2 ? 55 : L.lerp(W[n], W[n + 1], q - n), m = d(a), z = Math.abs(a - 40) < .3, c = z ? L.ORANGE : a < 40 ? L.GREEN : L.RED; return [G.axes(), G.f(f, L.GREEN, { a: 0, b: 40, w: 3 }), G.f(f, L.RED, { a: 40, b: 80, w: 3 }), G.seg([a - 9, f(a) - 9 * m], [a + 9, f(a) + 9 * m], L.TX, 3), G.pt(a, f(a), c), L.t(440, L.Y0 + 60, 'day ' + L.num(a, 0), { size: 22 }), L.t(440, L.Y0 + 98, 'cases: ' + L.num(f(a), 0), { size: 20 }), L.t(440, L.Y0 + 134, 'new: ' + L.num(m, 0) + ' a day', { size: 20, b: 1, c }), L.t(440, L.Y0 + 180, z ? 'inflection point' : a < 40 ? 'cup' : 'cap', { size: 22, b: 1, c })]; }; });
A('uc5l7_convex', 340, [
  'Left: a single cup. Right: a curve with a cap in the middle. On each a ball starts far left and another far right.',
  'Both roll downhill.',
  'Left they meet in the only valley. Right they lie in two different valleys, and one is deeper.',
], L => { const o = { x: [0, 6.2], y: [0, 4.6], sx: 0, sy: 0, nox: 1, noy: 1 }, a = L.graph({ ...o, at: [20, L.Y0 + 6, 260, 230] }), b = L.graph({ ...o, at: [340, L.Y0 + 6, 260, 230] }), f = x => .5 * (x - 3) * (x - 3) + .7, g = x => { const u = x - 3; return .16 * (u * u - 2.9) * (u * u - 2.9) + .25 * u + 1.2; };
  return p => { const k = Math.min(1, Math.max(p, 0) / 2), e = k * k * (3 - 2 * k), ball = (G, q, x, c) => G.pt(x, q(x), c, null, { r: 8 }); return [a.axes(), b.axes(), a.f(f, L.GREEN, { a: .4, b: 5.6, w: 3 }), b.f(g, L.BLUE, { a: .45, b: 5.5, w: 3 }), ball(a, f, L.lerp(.6, 2.92, e), L.RED), ball(a, f, L.lerp(5.4, 3.08, e), L.ORANGE), ball(b, g, L.lerp(.6, 1.23, e), L.RED), ball(b, g, L.lerp(5.4, 4.64, e), L.ORANGE), p >= 1.9 ? L.t(100, L.Y0 + 262, 'same valley', { size: 19, b: 1, c: L.GREEN }) : null, p >= 1.9 ? L.t(400, L.Y0 + 262, 'two valleys', { size: 19, b: 1, c: L.RED }) : null]; }; });
A('uc5l7_dose', 354, [
  'At 1 mg: one more milligram brings about 4 percentage points. A cup: it is getting more.',
  'At 4 mg: 9.4 percentage points per mg, the largest value. The inflection point.',
  'At 9 mg: only 5.2. A cap: each further milligram brings less.',
], L => { const G = L.graph({ x: [0, 17], y: [0, 100], at: [50, L.Y0 + 6, 370, 256], sx: 2, sy: 25, xl: 'mg', yl: 'effect (%)' }), f = d => 100 * d * d / (d * d + 48), s = d => 9600 * d / Math.pow(d * d + 48, 2), W = [1, 4, 9];
  return p => { const q = Math.max(p, 0), n = Math.min(1, Math.floor(q)), d = q >= 2 ? 9 : L.lerp(W[n], W[n + 1], q - n), m = s(d), z = Math.abs(d - 4) < .05, c = z ? L.ORANGE : d < 4 ? L.GREEN : L.RED, k = d < 2.5 ? 1 : 2.4; return [G.axes(), G.f(f, L.GREEN, { a: 0, b: 4, w: 3 }), G.f(f, L.RED, { a: 4, b: 16, w: 3 }), G.seg([d - k, f(d) - k * m], [d + k, f(d) + k * m], L.TX, 3), G.pt(d, f(d), c), L.t(446, L.Y0 + 70, 'dose: ' + L.num(d, 1) + ' mg', { size: 20 }), L.t(446, L.Y0 + 106, 'effect: ' + L.num(f(d), 0) + ' %', { size: 20 }), L.t(446, L.Y0 + 146, '+' + L.num(m, 1) + ' per mg', { size: 23, b: 1, c })]; }; });
A('uc5l8_bend', 340, [
  'Second derivative 4: a narrow cup. The level point is a minimum.',
  'Second derivative 1: a wide cup. Still a minimum.',
  'Second derivative 0: here the curve is a level line. The test gives no answer.',
  'Second derivative −2: a cap. The level point is a maximum.',
], L => { const G = L.graph({ x: [0, 6], y: [0, 5.4], at: [30, L.Y0 + 6, 380, 240], sx: 0, sy: 0, nox: 1, noy: 1 }), W = [4, 1, 0, -2];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), k = q >= 3 ? -2 : L.lerp(W[n], W[n + 1], q - n), z = Math.abs(k) < .03, c = z ? L.TX : k > 0 ? L.GREEN : L.RED, r = Math.min(2.7, Math.sqrt(2 * 2.35 / Math.max(Math.abs(k), .01))), f = x => 2.7 + k / 2 * (x - 3) * (x - 3); return [G.axes(), G.f(f, c, { a: 3 - r, b: 3 + r, w: 3.4 }), G.pt(3, 2.7, L.ORANGE, null, { r: 7 }), L.t(440, L.Y0 + 90, 'f″ = ' + L.num(k, 1), { size: 25, b: 1, c }), L.t(440, L.Y0 + 130, z ? 'no answer' : k > 0 ? 'minimum' : 'maximum', { size: 21, b: 1, c })]; }; });
A('uc5l8_newton', 354, [
  'Both balls start at w = 0. The slope there is −12, the bend is 4.',
  'Red: learning rate 0.1, new w = 1.2. Green: slope divided by bend, new w = 3.',
  'Red: 1.92. Green is already at the minimum.',
  'Red: 2.35. Closer, but not there yet.',
], L => { const G = L.graph({ x: [-.6, 6.2], y: [0, 22], at: [50, L.Y0 + 6, 360, 256], sx: 1, sy: 5, xl: 'w', yl: 'loss' }), f = w => 2 * (w - 3) * (w - 3) + 1, R = [0, 1.2, 1.92, 2.352], N = [0, 3, 3, 3];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), a = q >= 3 ? 1 : q - n, r = L.lerp(R[n], R[n + 1], a), g = L.lerp(N[n], N[n + 1], a), o = [G.axes(), G.f(f, L.BLUE, { a: -.15, b: 6.1, w: 3 })]; for (let i = 0; i <= n; i++) o.push(G.pt(R[i], f(R[i]), L.RED, null, { r: 3.5 })); o.push(G.pt(g, f(g), L.GREEN, null, { r: 8 }), G.pt(r, f(r), L.RED, null, { r: 6 }), L.t(440, L.Y0 + 80, 'small steps: ' + L.num(r, 2), { size: 20, b: 1, c: L.RED }), L.t(440, L.Y0 + 120, 'with f″: ' + L.num(g, 2), { size: 20, b: 1, c: L.GREEN })); return o; }; });
A('uc5l9_conc', 354, [
  'A tablet at time 0. The concentration rises, at first quickly.',
  'After 2 hours: the peak, 4.4 mg per liter. Level.',
  'After 4 hours: the inflection point. Here it falls fastest.',
  'After that a cup: it still falls, but more and more slowly.',
], L => { const G = L.graph({ x: [0, 13], y: [0, 5.2], at: [50, L.Y0 + 6, 370, 256], sx: 2, sy: 1, xl: 'hours', yl: 'mg/L' }), f = t => 6 * t * Math.exp(-t / 2), d = t => 6 * Math.exp(-t / 2) * (1 - t / 2), W = [0.3, 2, 4, 12];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), t = q >= 3 ? 12 : L.lerp(W[n], W[n + 1], q - n), m = d(t), k = 1 / Math.hypot(1, m / 1.4), z = Math.abs(t - 4) < .05, c = z ? L.ORANGE : t < 4 ? L.RED : L.GREEN; return [G.axes(), G.f(f, L.RED, { a: 0, b: Math.min(t, 4), w: 3.4 }), t > 4 ? G.f(f, L.GREEN, { a: 4, b: t, w: 3.4 }) : null, G.seg([t - k, f(t) - k * m], [t + k, f(t) + k * m], L.TX, 3), G.pt(t, f(t), c), L.t(448, L.Y0 + 70, 'time: ' + L.num(t, 1) + ' h', { size: 20 }), L.t(448, L.Y0 + 106, L.num(f(t), 1) + ' mg/L', { size: 22, b: 1 }), L.t(448, L.Y0 + 144, 'slope: ' + L.num(m, 1), { size: 20, c })]; }; });
A('uc5l9_zoom', 354, [
  'x from −20 to 20: it looks like a parabola with its lowest point near 0.',
  'x from −8 to 9: still nothing special.',
  'x from −4 to 6: the lowest point is not at 0. It lies farther right.',
  'x from −2 to 5: now you see the level place at 0 and the minimum at 3.',
], L => { const f = x => x * x * x * (x - 4) + 10, A1 = [-20, -8, -4, -2], B1 = [20, 9, 6, 5], T = [2e5, 6200, 530, 46], U = [1e4, 300, 40, 24], g = (u, v, a) => Math.exp(L.lerp(Math.log(u), Math.log(v), a));
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), a = q >= 3 ? 1 : q - n, x0 = L.lerp(A1[n], A1[n + 1], a), x1 = L.lerp(B1[n], B1[n + 1], a), top = g(T[n], T[n + 1], a), G = L.graph({ x: [x0, x1], y: [-g(U[n], U[n + 1], a), top], at: [30, L.Y0 + 6, 400, 262], sx: 0, sy: 0 }); let lo = x0, hi = x1; while (f(lo) > top * .97) lo += (x1 - x0) / 400; while (f(hi) > top * .97) hi -= (x1 - x0) / 400; return [G.axes(), G.f(f, L.BLUE, { a: lo, b: hi, w: 3.2, n: 300 }), G.pt(0, 10, L.ORANGE), G.pt(3, -17, L.GREEN), L.t(452, L.Y0 + 70, 'x: ' + L.num(x0, 0) + ' to ' + L.num(x1, 0), { size: 20 }), L.t(452, L.Y0 + 104, 'y: up to ' + L.num(Math.round(top), 0), { size: 20 }), L.t(452, L.Y0 + 150, 'level place', { size: 18, c: L.ORANGE, b: 1 }), L.t(452, L.Y0 + 178, 'minimum', { size: 18, c: L.GREEN, b: 1 })]; }; });
A('uc5l10_pos', 340, [
  '$f′$ is positive and increasing: $f$ goes up, steeper and steeper.',
  '$f′$ is positive and decreasing: $f$ still goes up, but flatter and flatter.',
  '$f′$ is negative and increasing: $f$ goes down, although $f′$ goes up.',
  '$f′$ is negative and decreasing: $f$ goes down, steeper and steeper.',
], L => { const A1 = L.graph({ x: [0, 3.4], y: [-2.8, 2.8], at: [40, L.Y0 + 26, 230, 210], sx: 0, sy: 1, nox: 1, yl: 'f′' }), B1 = L.graph({ x: [0, 3.4], y: [-2.8, 2.8], at: [370, L.Y0 + 26, 230, 210], sx: 0, sy: 0, nox: 1, noy: 1, yl: 'f' }), C = [[.5, .5, -2.1], [2, -.5, -2.1], [-2, .5, 2.1], [-.5, -.5, 2.1]];
  return p => { const q = Math.max(p, 0), n = Math.min(3, Math.ceil(q - 1e-6)), t = q <= 0 ? 1 : Math.max(.02, q - n + 1), [m, k, s] = C[n], d = x => m + k * x, f = x => s + m * x + k * x * x / 2, X = 3 * Math.min(1, t), c = m > 0 ? L.GREEN : L.RED; return [A1.axes(), B1.axes(), A1.f(d, c, { a: 0, b: X, w: 4 }), A1.pt(X, d(X), c), B1.f(f, c, { a: 0, b: X, w: 4 }), B1.pt(X, f(X), c), L.t(155, L.Y0 + 12, m > 0 ? 'above the axis' : 'below the axis', { size: 18, b: 1, c, a: 'middle' }), L.t(485, L.Y0 + 12, m > 0 ? 'f goes up' : 'f goes down', { size: 18, b: 1, c, a: 'middle' })]; }; });
A('uc5l10_shift', 340, [
  'The graph of $f″$ is a cup with its valley at c. At c its height is $−2$: $f$ is a cap there.',
  'Moved up: at c the height is $−1$. Still a cap, still a maximum.',
  'Moved up again: at c the height is 1. Now $f$ is a cup there: a minimum.',
], L => { const A1 = L.graph({ x: [0, 4], y: [-3, 4.4], at: [40, L.Y0 + 26, 230, 220], sx: 0, sy: 1, nox: 1, yl: 'f″' }), B1 = L.graph({ x: [0, 4], y: [-3, 3], at: [370, L.Y0 + 26, 230, 220], sx: 0, sy: 0, nox: 1, noy: 1, yl: 'f' }), W = [-2, -1, 1];
  return p => { const q = Math.max(p, 0), n = Math.min(1, Math.floor(q)), k = q >= 2 ? 1 : L.lerp(W[n], W[n + 1], q - n), g = x => k + .5 * (x - 2) * (x - 2), f = x => { const u = x - 2; return k * u * u / 2 + u * u * u * u / 24; }, c = Math.abs(k) < .05 ? L.TX : k > 0 ? L.GREEN : L.RED; return [A1.axes(), B1.axes(), A1.f(g, L.BLUE, { a: .1, b: 3.9, w: 3.4 }), A1.seg([2, 0], [2, k], c, 3), A1.pt(2, k, c), A1.t(2.1, -2.75, 'c', { size: 18 }), B1.f(f, L.BLUE, { a: .4, b: 3.6, w: 3.4 }), B1.pt(2, 0, c), L.t(155, L.Y0 + 12, 'height at c: ' + L.num(k, 1), { size: 18, b: 1, c, a: 'middle' }), L.t(485, L.Y0 + 12, Math.abs(k) < .05 ? '' : k > 0 ? 'minimum' : 'maximum', { size: 18, b: 1, c, a: 'middle' })]; }; });
A('uc5l10_draw', 420, [
  'Above $f$ with its tangent line, below a point. Its height is the slope: 1.5 at the start.',
  'At the hilltop, $x = 1$, the slope is 0. The point is on the axis.',
  'At $x = 3$ the curve falls fastest. The point is at its lowest: $−1.2$.',
  'In the valley, $x = 5$, the slope is 0 again.',
  'After that it is positive. The trace is the graph of $f′$.',
], L => { const A1 = L.graph({ x: [0, 6.6], y: [-.6, 4], at: [40, L.Y0 + 6, 360, 150], sx: 1, sy: 1, yl: 'f' }), B1 = L.graph({ x: [0, 6.6], y: [-1.6, 2], at: [40, L.Y0 + 186, 360, 140], sx: 1, sy: 1, yl: 'f′' }), f = x => (x * x * x - 9 * x * x + 15 * x + 25) / 10, d = x => .3 * (x - 1) * (x - 5), W = [0, 1, 3, 5, 6];
  return p => { const q = Math.max(p, 0), n = Math.min(3, Math.floor(q)), x = q >= 4 ? 6 : L.lerp(W[n], W[n + 1], q - n), m = d(x), z = Math.abs(m) < .03, c = z ? L.TX : m > 0 ? L.GREEN : L.RED, k = .8 / Math.hypot(1, m); return [A1.axes(), B1.axes(), A1.f(f, L.BLUE, { a: 0, b: 6.2, w: 3 }), A1.seg([x - k, f(x) - k * m], [x + k, f(x) + k * m], c, 3.4), A1.pt(x, f(x), c), x > .01 ? B1.f(d, L.PURPLE, { a: 0, b: x, w: 3 }) : null, B1.seg([x, 0], [x, m], c, 3), B1.pt(x, m, c), L.t(430, L.Y0 + 70, 'slope: ' + L.num(m, 1), { size: 21, b: 1, c }), L.t(430, L.Y0 + 250, 'height: ' + L.num(m, 1), { size: 21, b: 1, c })]; }; });
A('uc5l11_near', 354, [
  'The point starts at (0, 0). Its distance to (3, 0) is 3, the square is 9.',
  'At x = 1 the square of the distance is 5.',
  'At x = 2.5 it is 2.75: the smallest value.',
  'At x = 4 it is 5 again.',
], L => { const G = L.graph({ x: [0, 5], y: [-.3, 3.2], at: [30, L.Y0 + 40, 300, 200], sx: 1, sy: 1 }), K = L.graph({ x: [0, 5], y: [0, 10], at: [390, L.Y0 + 6, 220, 250], sx: 1, sy: 2, yl: 'square' }), D = x => (x - 3) * (x - 3) + x, W = [0, 1, 2.5, 4];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), x = q >= 3 ? 4 : L.lerp(W[n], W[n + 1], q - n), z = Math.abs(x - 2.5) < .04, c = z ? L.GREEN : L.RED; return [G.axes(), K.axes(), G.f(Math.sqrt, L.BLUE, { a: 0, b: 4.8, w: 3, n: 300 }), G.seg([3, 0], [x, Math.sqrt(x)], c, 3.4), G.pt(3, 0, L.TX), G.pt(x, Math.sqrt(x), c), K.f(D, L.T2, { a: 0, b: 4.7, w: 1.4 }), x > .02 ? K.f(D, L.PURPLE, { a: 0, b: x, w: 3 }) : null, K.pt(x, D(x), c), L.t(60, L.Y0 + 24, 'square of the distance: ' + L.num(D(x), 2), { size: 20, b: 1, c })]; }; });
A('uc5l11_normal', 420, [
  'Start at p = 3. The normal line hits the parabola again at q = −3.67.',
  'p = 2: the second point has moved closer to the middle, to −3.',
  'p = 1.41: q = −2.83. Closer it never gets.',
  'p = 0.8: the second point has moved away again, to −3.3.',
], L => { const G = L.graph({ x: [-4.4, 4], y: [-.3, 7.4], at: [30, L.Y0 + 6, 370, 340], sx: 1, sy: 1 }), f = x => x * x / 2, W = [3, 2, Math.SQRT2, .8];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), a = q >= 3 ? .8 : L.lerp(W[n], W[n + 1], q - n), b = -a - 2 / a, z = Math.abs(a - Math.SQRT2) < .03, c = z ? L.GREEN : L.RED, k = .8 / Math.hypot(1, a); return [G.axes(), G.f(f, L.BLUE, { a: -3.8, b: 3.75, w: 3 }), G.seg([a - k, f(a) - k * a], [a + k, f(a) + k * a], L.T2, 2.4), G.seg([a, f(a)], [b, f(b)], c, 3), G.pt(a, f(a), L.TX), G.pt(b, f(b), c, null, { r: 7 }), L.t(440, L.Y0 + 100, 'p = ' + L.num(a, 2), { size: 22 }), L.t(440, L.Y0 + 140, 'q = ' + L.num(b, 2), { size: 24, b: 1, c })]; }; });
A('uc5l12_pick', 354, [
  'The curve $x^2+y^4-8x=65$.',
  'The top $4-x$ is 0 on the whole line x = 4.',
  'The curve picks two points of this line: (4, 3) and (4, −3).',
  'Both tangents are horizontal. The question wants the one above the axis: $y=3$.',
], L => { const G = L.graph({ x: [-7, 15], y: [-4, 4], at: [30, L.Y0 + 6, 440, 256], sx: 4, sy: 1 }), E = [];
  for (let i = 0; i <= 240; i++) { const u = i / 240 * 2 * Math.PI, s = Math.sin(u); E.push(G.P(4 + 9 * Math.cos(u), 3 * Math.sign(s) * Math.sqrt(Math.abs(s)))); }
  return p => { const u = Math.min(1, Math.max(0, p)), v = Math.min(1, Math.max(0, p - 1)), w = Math.min(1, Math.max(0, p - 2)); return [G.axes(), L.poly(E, L.BLUE, .05, L.BLUE), u > 0 ? G.seg([4, -3.9], [4, -3.9 + 7.8 * u], L.T2, 2, 1) : null, v > .1 ? [G.pt(4, 3, L.RED, null, { r: 4 + 3 * v }), G.pt(4, -3, L.RED, null, { r: 4 + 3 * v })] : null, w > 0 ? [G.seg([4 - 7 * w, 3], [4 + 7 * w, 3], L.RED, 3.4), G.seg([4 - 7 * w, -3], [4 + 7 * w, -3], L.GRAY, 2)] : null, u > .9 ? L.t(490, L.Y0 + 60, 'x = 4', { size: 20, c: L.T2, b: 1 }) : null, v > .9 ? L.t(490, L.Y0 + 95, 'y = 3 or −3', { size: 20, c: L.RED, b: 1 }) : null, w > .9 ? L.t(490, L.Y0 + 130, 'answer: y = 3', { size: 20, c: L.GREEN, b: 1 }) : null]; }; });
A('uc5l12_loop', 420, [
  'The point comes down from the upper right.',
  'The origin: top 0 and bottom 0. The formula says nothing.',
  '(−2, −2): the top is 0, the bottom is −4. Horizontal.',
  '(−3, 0): the bottom is 0, the top is 9. Vertical.',
  '(−2, 2): the top is 0 again. Horizontal.',
  'The origin once more, now in the other direction.',
], L => { const G = L.graph({ x: [-3.7, 1.7], y: [-3.2, 3.2], at: [20, L.Y0 + 4, 310, 340], sx: 1, sy: 1 }), T = [2.05, Math.sqrt(3), 1, 0, -1, -Math.sqrt(3)], g = x => x * Math.sqrt(Math.max(0, x + 3)), X = t => t * t - 3, Y = t => t * t * t - 3 * t, z = v => Math.abs(v) < .005 ? 0 : v;
  return p => { const q = Math.max(p, 0), n = Math.min(4, Math.floor(q)), t = q >= 5 ? T[5] : L.lerp(T[n], T[n + 1], q - n), x = X(t), y = Y(t), top = 3 * x * (x + 2), bot = 2 * y, dx = 2 * t, dy = 3 * t * t - 3, k = .75 / Math.hypot(dx, dy), a = Math.abs(top) < .02, b = Math.abs(bot) < .02, c = a && b ? L.ORANGE : a ? L.RED : b ? L.GREEN : L.T2; return [G.axes(), G.f(g, L.BLUE, { a: -3, b: 1.3, w: 3, n: 400 }), G.f(x => -g(x), L.BLUE, { a: -3, b: 1.3, w: 3, n: 400 }), G.seg([x - k * dx, y - k * dy], [x + k * dx, y + k * dy], c, 4), G.pt(x, y, L.TX, null, { r: 7 }), L.t(370, L.Y0 + 90, 'top: $3x(x+2)$ = ' + L.num(z(top), 1), { size: 20, c: L.RED, b: a ? 1 : 0 }), L.t(370, L.Y0 + 126, 'bottom: $2y$ = ' + L.num(z(bot), 1), { size: 20, c: L.GREEN, b: b ? 1 : 0 }), L.t(370, L.Y0 + 172, a && b ? 'no answer from the formula' : a ? 'horizontal' : b ? 'vertical' : '', { size: 21, b: 1, c })]; }; });
A('uc5l13_bisect', 354, [
  '$g(x)=e^x-4x^2$ is positive at 0 and negative at 1. The zero is between them.',
  'Middle 0.5: positive. Keep the right half.',
  'Middle 0.75: negative. Keep the left half.',
  'Middle 0.625: positive. Keep the right half.',
  'Middle 0.6875: positive. Again the right half. The interval is only 0.0625 long.',
], L => { const G = L.graph({ x: [-.05, 1.1], y: [-1.5, 1.3], at: [46, L.Y0 + 6, 390, 250], sx: .5, sy: .5 }), g = x => Math.exp(x) - 4 * x * x, I = [[0, 1], [.5, 1], [.5, .75], [.625, .75], [.6875, .75]];
  return p => { const q = Math.max(p, 0), n = Math.min(3, Math.floor(q)), u = Math.min(1, q - n), a = L.lerp(I[n][0], I[n + 1][0], u), b = L.lerp(I[n][1], I[n + 1][1], u), y0 = G.Y(1.25), y1 = G.Y(-1.45); return [h('rect', { x: G.X(a), y: y0, width: G.X(b) - G.X(a), height: y1 - y0, fill: L.ORANGE, 'fill-opacity': .16 }), G.axes(), G.f(g, L.BLUE, { a: 0, b: 1.03, w: 3 }), G.seg([a, -1.45], [a, 1.25], L.GREEN, 2), G.seg([b, -1.45], [b, 1.25], L.RED, 2), G.pt(a, g(a), L.GREEN), G.pt(b, g(b), L.RED), L.t(460, L.Y0 + 60, 'left end: ' + L.num(a, 4), { size: 19, c: L.GREEN, b: 1 }), L.t(460, L.Y0 + 92, 'right end: ' + L.num(b, 4), { size: 19, c: L.RED, b: 1 }), L.t(460, L.Y0 + 130, 'length: ' + L.num(b - a, 4), { size: 19, c: L.TX })]; }; });
A('uc5l13_rise', 400, [
  "The graph of $f'(x)$ = x cos x. Follow it from left to right.",
  "Up to 0.860 it rises: $f$ is concave up.",
  "From 0.860 to 3.426 it falls: $f$ is concave down.",
  "From 3.426 it rises again: concave up. That it is below the axis at first doesn't matter.",
], L => { const G = L.graph({ x: [0, 6.3], y: [-3.8, 6.2], at: [46, L.Y0 + 4, 430, 226], sx: 1, sy: 2 }), f = x => x * Math.cos(x), W = [0, .8603, 3.4256, 6], yb = L.Y0 + 252;
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), x = q >= 3 ? 6 : L.lerp(W[n], W[n + 1], q - n), o = []; for (let k = 0; k < 3; k++) { const a = W[k], b = Math.min(x, W[k + 1]); if (b > a + .001) { const c = k === 1 ? L.RED : L.GREEN; o.push(G.f(f, c, { a, b, w: 4.6 }), h('rect', { x: G.X(a), y: yb, width: G.X(b) - G.X(a), height: 30, fill: c, 'fill-opacity': .2 })); if (q > k + .7) o.push(L.t((G.X(a) + G.X(W[k + 1])) / 2, yb + 21, k === 1 ? 'cap' : 'cup', { a: 'middle', size: 17, b: 1, c })); } } return [G.axes(), G.f(f, L.BLUE, { a: 0, b: 6, w: 1.6 }), ...o, G.pt(x, f(x), L.TX, null, { r: 7 }), L.t(500, L.Y0 + 60, "$f'$ " + (q === 0 ? '' : q > 1 && q <= 2 ? 'falls' : 'rises'), { size: 20, b: 1, c: q > 1 && q <= 2 ? L.RED : L.GREEN })]; }; });
