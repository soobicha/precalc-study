// Calculus 1, unit 7: step animations (c7-1 to c7-7). at: [left, top (below the caption), width, height]
H('FIELD', (L, G, m, xs, ys, len, skip) => { const r = [], ux = Math.abs(G.X(1) - G.X(0)), uy = Math.abs(G.Y(1) - G.Y(0)); xs.forEach((a, i) => ys.forEach((b, j) => { if (skip && skip(a, b, i, j)) return; const q = m(a, b), t = isFinite(q) ? Math.atan2(q * uy, ux) : Math.PI / 2, dx = len * Math.cos(t), dy = len * Math.sin(t), X = G.X(a), Y = G.Y(b); r.push(L.ln([X - dx, Y + dy], [X + dx, Y - dy], L.T2, 2)); })); return r; });
A('uc7l1_follow', 335, [
  'The rule: slope = half the height. Start at height 1.',
  'Height 1, so the slope is 0.5. Walk one step in this direction. New height: 1.5.',
  'Height 1.5, so the slope is 0.75. New height: 2.25. It gets steeper.',
  'Height 2.25, so the slope is 1.13. New height: 3.38.',
  'With very small steps the corners disappear. This curve is the solution.',
], L => { const G = L.graph({ x: [-0.4, 4], y: [0, 5], at: [40, 8, 380, 260], sx: 1, sy: 1 }), V = [1, 1.5, 2.25, 3.375];
  return p => { const r = [G.axes()]; for (let i = 0; i < 3; i++) { const m = L.seg(p, i + 1); if (m > 0.01) r.push(G.seg([i, V[i]], [i + m, V[i] + m * V[i] / 2], L.ORANGE, 3.4)); } const k = Math.min(3, p), i = Math.min(2, Math.floor(k)), m = k - i, x = k, y = V[i] * (1 + m / 2), e = L.seg(p, 4);
    if (e > 0.01) r.push(G.f(t => Math.exp(t / 2), L.BLUE, { a: 0, b: 3.2 * e, w: 4 })); r.push(...[0, 1, 2, 3].filter(j => j <= k + 0.01).map(j => G.pt(j, V[j], L.RED, null, { r: 6 }))); r.push(G.pt(x, y, L.RED, null, { r: 7 }));
    r.push(L.t(440, L.Y0 + 80, 'height: ' + L.num(y, 2), { size: 20, b: 1, c: L.RED }), L.t(440, L.Y0 + 114, 'slope: ' + L.num(y / 2, 2), { size: 20, b: 1, c: L.ORANGE })); return r; }; });
A('uc7l1_balance', 335, [
  'Every hour: 3% are added, 500 are taken out. Three cultures start.',
  '25,000 cells: 750 are added, 500 are taken out. The number grows, faster and faster.',
  '16,667 cells: 500 are added, 500 are taken out. Nothing changes.',
  '10,000 cells: 300 are added, 500 are taken out. The number falls to 0.',
], L => { const G = L.graph({ x: [0, 34], y: [0, 40], at: [52, 8, 400, 250], sx: 10, sy: 10, xl: 'hours', yl: 'thousand' }), E = 50 / 3, S = [25, E, 10], C = [L.GREEN, L.TX, L.RED], N = ['25,000', '16,667', '10,000'], T = [31, 31, 30.5];
  return p => [G.axes(), G.seg([0, E], [32, E], L.T2, 1.4, 1), ...S.map((s, i) => { const m = L.seg(p, i + 1), f = t => E + (s - E) * Math.exp(0.03 * t), b = Math.max(0.05, T[i] * m); return m > 0.01 ? h('g', { key: i }, G.f(f, C[i], { a: 0, b: b, w: 4 }), G.pt(b, Math.max(0, f(b)), C[i], null, { r: 6 })) : null; }), ...S.map((s, i) => G.pt(0, s, C[i], null, { r: 6 })), ...N.map((n, i) => L.t(476, L.Y0 + 60 + 62 * i, n, { size: 18, b: 1, c: C[i] })), ...['+750 − 500', '+500 − 500', '+300 − 500'].map((n, i) => L.show(p, i + 1, L.t(476, L.Y0 + 82 + 62 * i, n, { size: 15, c: C[i] })))]; });
// ---------- 7.2 verifying ----------
A('uc7l2_compare', 350, [
  'The rule: slope = 2y / x. The curve: y = x². Blue: slope of the curve. Orange: what the rule asks for.',
  'At x = 1: the curve has the slope 2. The rule says 2 · 1 / 1 = 2. They agree.',
  'At x = 2: curve 4, rule 2 · 4 / 2 = 4. They agree at every point. A solution.',
  'Now the line y = x + 1 at x = 1: slope 1. The rule says 2 · 2 / 1 = 4. No.',
  'At x = 2: slope 1, rule 3. Not a solution.',
], L => { const G = L.graph({ x: [0, 3], y: [0, 5.4], at: [40, 8, 350, 256], sx: 1, sy: 1 });
  return p => { const two = p > 2.5, f = two ? t => t + 1 : t => t * t, x = !two ? (p <= 1 ? L.lerp(0.5, 1, p) : L.lerp(1, 2, Math.min(1, p - 1))) : (p <= 3 ? 1 : L.lerp(1, 2, p - 3)), y = f(x), s = two ? 1 : 2 * x, r = 2 * y / x, ln = (q, d, c, w) => { const ux = 350 / 3, uy = 256 / 5.4, k = d / Math.hypot(ux, q * uy); return G.seg([x - k, y - k * q], [x + k, y + k * q], c, w); };
    return [G.axes(), G.f(f, L.T2, { a: 0, b: two ? 2.9 : 2.28, w: 3 }), ln(r, 62, L.ORANGE, 7), ln(s, 62, L.BLUE, 2.6), G.pt(x, y, L.RED, null, { r: 6 }), L.t(420, L.Y0 + 40, two ? 'y = x + 1' : 'y = x²', { size: 20, b: 1 }), L.t(420, L.Y0 + 84, 'slope of the curve: ' + L.num(s, 1), { size: 17, b: 1, c: L.BLUE }), L.t(420, L.Y0 + 114, 'the rule asks for: ' + L.num(r, 1), { size: 17, b: 1, c: L.ORANGE }), L.t(420, L.Y0 + 156, Math.abs(r - s) < 0.01 ? 'the same' : 'different', { size: 20, b: 1, c: Math.abs(r - s) < 0.01 ? L.GREEN : L.RED })]; }; });
A('uc7l2_family', 360, [
  'The rule: slope = height − 2. Here is a solution with C = 1.5.',
  'C = 0.5: another curve. At height 3 it has the slope 1, like every solution.',
  'C = 0: the horizontal line. Height 2, slope 0.',
  'C = −1: below 2 the slope is negative. Still a solution.',
], L => { const G = L.graph({ x: [-3, 2.4], y: [-2.6, 6], at: [40, 6, 400, 276], sx: 1, sy: 2 }), V = [1.5, 0.5, 0, -1], gh = [1.5, 0.5, 0, -1];
  return p => { const i = Math.min(2, Math.floor(p)), c = L.lerp(V[i], V[i + 1], Math.min(1, p - i)), f = k => t => k * Math.exp(t) + 2, e = k => Math.abs(k) < 0.02 ? 2.3 : Math.min(2.3, Math.log(4 / Math.abs(k))), x3 = c > 0.12 ? Math.log(1 / c) : null; return [G.axes(), G.seg([-3, 3], [2.3, 3], L.GREEN, 1.3, 1), ...gh.filter((_, j) => j < p - 0.02).map(k => G.f(f(k), L.T2, { a: -3, b: e(k), w: 1.8 })), G.f(f(c), L.BLUE, { a: -3, b: e(c), w: 4 }), x3 !== null && x3 < 2.2 ? G.line(x3, 3, 1, L.ORANGE, 2) : null, x3 !== null && x3 < 2.2 ? G.pt(x3, 3, L.RED, null, { r: 6 }) : null, L.t(470, L.Y0 + 80, 'C = ' + L.num(c, 2), { size: 24, b: 1, c: L.BLUE }), x3 !== null && x3 < 2.2 ? L.t(470, L.Y0 + 116, 'at height 3: slope 1', { size: 16, c: L.ORANGE }) : null]; }; });
// ---------- 7.3 slope fields ----------
A('uc7l3_build', 390, [
  'The rule: slope = x + 2y. No line is drawn yet.',
  'Middle row, y = 0: the slopes are −1, 0, 1.',
  'Row above, y = 1: the slopes are 1, 2, 3. Steeper.',
  'Row below, y = −1: the slopes are −3, −2, −1. All fall.',
  'More points in between. Now you see how the solutions run.',
], L => { const G = L.graph({ x: [-1.8, 1.8], y: [-1.8, 1.8], at: [40, 6, 330, 300], sx: 1, sy: 1 }), O = [0, 1, -1], col = s => s > 0 ? L.GREEN : s < 0 ? L.RED : L.TX;
  const one = (x, y, d, c, w, m) => { const s = x + 2 * y, ux = 330 / 3.6, uy = 300 / 3.6, k = m * d / Math.hypot(ux, s * uy); return G.seg([x - k, y - k * s], [x + k, y + k * s], c, w); };
  return p => { const r = [G.axes()], e = L.seg(p, 4); if (e > 0.02) { const S = []; for (let i = -3; i <= 3; i++) for (let j = -3; j <= 3; j++) if (i % 2 || j % 2) S.push(one(i / 2, j / 2, 15, L.BLUE, 2.4, e)); r.push(h('g', { key: 'm', opacity: e }, ...S)); }
    O.forEach((y, j) => [-1, 0, 1].forEach((x, i) => { const m = Math.max(0, Math.min(1, L.seg(p, j + 1) * 3 - i)); if (m > 0.02) { const s = x + 2 * y; r.push(one(x, y, 22, col(s), 4, m)); if (e < 0.5) r.push(G.t(x + 0.24, y + (s <= 0 ? 0.2 : -0.28), ('' + s).replace('-', '−'), { size: 17, b: 1, c: col(s) })); } r.push(G.pt(x, y, L.TX, null, { r: 3 })); }));
    const k = Math.min(2, Math.max(0, Math.ceil(p - 0.02) - 1)); r.push(L.t(410, L.Y0 + 70, 'slope = x + 2y', { size: 20, b: 1 })); if (p > 0.05 && p < 3.5) r.push(L.t(410, L.Y0 + 110, 'row y = ' + ['0', '1', '−1'][k], { size: 18, c: L.T2 })); return r; }; });
A('uc7l3_exclude', 390, [
  'Which equation belongs to this field? Four choices.',
  'All rows are parallel, so the slope depends only on y. B and D are out.',
  'At y = 2 the lines are horizontal. That fits A and C.',
  'At the origin the line rises. A gives −2, C gives +2. A is out, C is left.',
], L => { const G = L.graph({ x: [-2.4, 2.4], y: [-1.4, 4.4], at: [40, 6, 270, 310], sx: 1, sy: 1 }), X = [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2], Y = [-1, -0.5, 0, 0.5, 1, 1.5, 2, 2.5, 3, 3.5, 4], N = ['A   y − 2', 'B   x − 2', 'C   2 − y', 'D   x · y'], K = [3, 1, 9, 1];
  return p => { const r = [G.axes(), ...FIELD(L, G, (a, b) => 2 - b, X, Y, 11)], m1 = L.seg(p, 1), m2 = L.seg(p, 2), m3 = L.seg(p, 3), tl = [G.X(-2.3), G.X(2.3)]; if (m1 > 0.02 && m2 < 0.98) r.push(L.poly([[tl[0], G.Y(0.72)], [L.lerp(tl[0], tl[1], m1), G.Y(0.72)], [L.lerp(tl[0], tl[1], m1), G.Y(0.28)], [tl[0], G.Y(0.28)]], L.ORANGE, 0.35 * (1 - m2))); if (m2 > 0.02) r.push(G.seg([-2.3, 2], [L.lerp(-2.3, 2.3, m2), 2], L.ORANGE, 4)); if (m3 > 0.02) r.push(h('circle', { key: 'c', cx: G.X(0), cy: G.Y(0), r: 18, fill: 'none', stroke: L.RED, strokeWidth: 3, opacity: m3 }));
    N.forEach((n, i) => { const out = Math.max(0, Math.min(1, p - K[i] + 1)), y = L.Y0 + 60 + 46 * i; r.push(L.t(360, y, n, { size: 22, b: 1, c: i === 2 && p > 2.9 ? L.GREEN : out > 0.9 ? L.T2 : L.TX })); if (out > 0.02) r.push(L.ln([352, y - 7], [352 + 120 * out, y - 7], L.RED, 3)); }); return r; }; });
// ---------- 7.4 solution curves ----------
A('uc7l4_follow', 385, [
  'The rule: slope = y(5 − y) / 5. All rows are parallel.',
  'Start at height 1: up, first faster, then slower. The curve approaches 5.',
  'Start at height 7: down, slower and slower. Again toward 5.',
  'Start at height 5: slope 0. The curve stays there.',
], L => { const G = L.graph({ x: [0, 6.4], y: [-1, 8], at: [40, 6, 400, 300], sx: 1, sy: 1 }), X = [], Y = [], S = [1, 7, 5], C = [L.BLUE, L.RED, L.GREEN], f = y0 => x => 5 / (1 + (5 / y0 - 1) * Math.exp(-x)); for (let i = 0; i < 12; i++) X.push(0.35 + 0.5 * i); for (let j = -1; j < 15; j++) Y.push(0.25 + 0.5 * j);
  return p => { const r = [G.axes(), h('g', { key: 'f', opacity: 0.55 }, ...FIELD(L, G, (a, b) => b * (5 - b) / 5, X, Y, 10))]; S.forEach((s, i) => { const m = L.seg(p, i + 1), b = 6 * m; r.push(G.pt(0, s, C[i], null, { r: 6 })); if (m > 0.01) { r.push(G.f(f(s), C[i], { a: 0, b: b, w: 4 }), G.pt(b, f(s)(b), C[i], null, { r: 7 })); } if (m > 0.01 && (m < 1 || i === Math.ceil(p) - 1)) { const y = f(s)(b); r.push(L.t(466, L.Y0 + 90, 'height: ' + L.num(y, 2), { size: 20, b: 1, c: C[i] }), L.t(466, L.Y0 + 124, 'slope: ' + L.num(Math.abs(y * (5 - y) / 5) < 0.005 ? 0 : y * (5 - y) / 5, 2), { size: 20, b: 1, c: L.ORANGE })); } }); return r; }; });
A('uc7l4_range', 385, [
  'Start at (0, 1). The height 1 is reached: filled point.',
  'The curve rises. The height 5 is never reached: open point. Range from 1 to 5.',
  'New start at (0, 7). The height 7 is reached: filled point.',
  'The curve falls. The height 5 is never reached. Range from 5 to 7.',
], L => { const G = L.graph({ x: [-0.8, 6.4], y: [-0.4, 8], at: [30, 6, 400, 300], sx: 1, sy: 1 }), f = y0 => x => 5 / (1 + (5 / y0 - 1) * Math.exp(-x));
  return p => { const two = p > 1.5, s = two ? 7 : 1, c = two ? L.RED : L.BLUE, m = two ? L.seg(p, 3) : L.seg(p, 1), b = 6 * m, y = f(s)(b), done = m > 0.98, r = [G.axes(), G.seg([0, 5], [6.1, 5], L.GREEN, 1.6, 1)]; if (m > 0.01) r.push(G.f(f(s), c, { a: 0, b: b, w: 4 }), G.pt(b, y, c, null, { r: 6 }), G.seg([0, y], [b, y], c, 1.2, 1), G.seg([0, s], [0, y], c, 9)); r.push(G.pt(0, s, c, null, { r: 8 })); if (done) r.push(G.pt(0, 5, c, null, { r: 8, hole: 1 })); r.push(L.t(456, L.Y0 + 90, 'start ' + s, { size: 20, b: 1, c })); if (done) r.push(L.t(456, L.Y0 + 126, 'range ' + (two ? '(5, 7]' : '[1, 5)'), { size: 24, b: 1, c })); return r; }; });
// ---------- 7.5 separation ----------
A('uc7l5_sort', 300, [
  'The equation. Blue: everything with y. Orange: everything with x.',
  'Divide both sides by y. The y goes to the left, below the line.',
  'Multiply both sides by dx. The dx goes to the right.',
  'Now every side has only one letter. Integrate both sides.',
  'Left: the logarithm. Right: x³. And the C at once.',
], L => p => { const y0 = L.Y0, a = L.seg(p, 1), b = L.seg(p, 2), c = L.seg(p, 3), d = L.seg(p, 4), B = L.BLUE, O = L.ORANGE, P = (u, v, m) => L.lerp(u, v, m), T = (x, y, s, col, o) => h('g', { opacity: o === undefined ? 1 : o }, L.t(x, y, s, { size: 34, b: 1, c: col, a: 'middle' })), arc = (m, k) => -k * Math.sin(Math.PI * m), up = 1 - d;
  return [d < 0.98 ? h('g', { key: 'e', opacity: up }, T(200, 76 + y0, 'dy', B), T(P(P(200, 226, a), P(405, 440, c), b), P(134, 106, b) + y0 + arc(b, 60), 'dx', O), T(P(P(405, 172, a), 200, b), P(106, 134, a) + y0 + arc(a, 70), 'y', B), T(P(345, 366, c), 106 + y0, '3x²', O), T(270, 106 + y0, '=', L.TX), L.ln([150, y0 + 94], [250, y0 + 94], L.TX, 2.6), T(384, 106 + y0, '·', L.TX, 1 - a), T(128, 114 + y0, '∫', L.TX, c), T(306, 114 + y0, '∫', L.TX, c)) : null,
    d > 0.02 ? h('g', { key: 'r', opacity: d }, T(190, 106 + y0, 'ln |y|', B), T(270, 106 + y0, '=', L.TX), T(330, 106 + y0, 'x³', O), T(405, 106 + y0, '+ C', L.RED)) : null]; });
A('uc7l5_const', 350, [
  'The rule: slope = 1 / (2 · height). At height 2 the slope must be ¼. Here y = √x.',
  'C inside the root: the curve moves to the left. At height 2 the slope is still ¼.',
  'The other way: the same. Every sideways move is a solution.',
  'C outside: the curve moves up. At height 2 the slope is now ½. Not a solution.',
], L => { const G = L.graph({ x: [-3.6, 8], y: [0, 4.4], at: [30, 6, 430, 250], sx: 2, sy: 1 }), V = [[0, 0], [3, 0], [-2, 0], [0, 1]];
  return p => { const i = Math.min(2, Math.floor(p)), m = Math.min(1, p - i), c = L.lerp(V[i][0], V[i + 1][0], m), k = L.lerp(V[i][1], V[i + 1][1], m), f = x => Math.sqrt(Math.max(0, x + c)) + k, x0 = (2 - k) * (2 - k) - c, s = 1 / (2 * (2 - k)), ok = k < 0.01; return [G.axes(), G.seg([-3.4, 2], [7.8, 2], L.T2, 1.3, 1), G.f(x => Math.sqrt(x), L.T2, { a: 0, b: 7.7, w: 1.6 }), G.f(f, L.BLUE, { a: -c, b: 7.7, w: 4 }), G.seg([x0 - 1.6, 2 - 1.6 * s], [x0 + 1.6, 2 + 1.6 * s], ok ? L.ORANGE : L.RED, 4), G.pt(x0, 2, L.TX, null, { r: 6 }), L.t(482, L.Y0 + 70, ok ? 'y = √(x + C)' : 'y = √x + C', { size: 19, b: 1, c: L.BLUE }), L.t(482, L.Y0 + 104, 'C = ' + L.num(ok ? c : k, 1), { size: 19 }), L.t(482, L.Y0 + 142, 'slope at height 2:', { size: 16 }), L.t(482, L.Y0 + 170, L.num(s, 2), { size: 22, b: 1, c: ok ? L.ORANGE : L.RED })]; }; });
// ---------- 7.6 particular solutions ----------
A('uc7l6_slide', 350, [
  'All curves y = 3x³ − 2x² + C fit the rule. Here C = −4. The point (1, 2) is not on it.',
  'C = −1: closer. At x = 1 the curve has the height 0.',
  'C = 1: now the curve goes through the point. This is the solution.',
  'C = 4: too high again. So only C = 1 fits.',
], L => { const G = L.graph({ x: [-1.2, 2.6], y: [-6, 8], at: [40, 6, 360, 262], sx: 1, sy: 2 }), V = [-4, -1, 1, 4];
  return p => { const i = Math.min(2, Math.floor(p)), c = L.lerp(V[i], V[i + 1], Math.min(1, p - i)), f = k => x => 3 * x * x * x - 2 * x * x + k, end = k => { let x = 0.7; while (f(k)(x) < 7.8 && x < 2.2) x += 0.01; return x; }, st = k => { let x = -0.5; while (f(k)(x) > -5.8 && x > -1.15) x -= 0.01; return x; }, ok = Math.abs(c - 1) < 0.03; return [G.axes(), p > 2.05 ? G.f(f(1), L.GREEN, { a: st(1), b: end(1), w: 2 }) : null, G.f(f(c), ok ? L.GREEN : L.BLUE, { a: st(c), b: end(c), w: 4 }), G.seg([1, 2], [1, 1 + c], L.ORANGE, 3, 1), G.pt(1, 1 + c, L.ORANGE, null, { r: 5 }), G.pt(1, 2, L.RED, null, { r: 7 }), L.t(430, L.Y0 + 80, 'C = ' + L.num(c, 1), { size: 26, b: 1, c: ok ? L.GREEN : L.BLUE }), L.t(430, L.Y0 + 118, 'height at x = 1: ' + L.num(1 + c, 1), { size: 17, c: L.ORANGE }), L.t(430, L.Y0 + 146, 'should be: 2', { size: 17, c: L.RED })]; }; });
A('uc7l6_branch', 385, [
  'The family y² = 2C − 2x². With C = 3 the oval is too small.',
  'C = 9: now the oval goes through the point (1, −4).',
  'The point lies below. So the lower half is the solution, with the minus sign.',
], L => { const G = L.graph({ x: [-4.2, 4.2], y: [-5, 5], at: [40, 6, 330, 300], sx: 1, sy: 1 });
  return p => { const c = L.lerp(3, 9, L.seg(p, 1)), m = L.seg(p, 2), r = Math.sqrt(c), f = s => x => s * Math.sqrt(Math.max(0, 2 * c - 2 * x * x)); return [G.axes(), m < 0.98 ? h('g', { key: 'u', opacity: 1 - m }, G.f(f(1), L.BLUE, { a: -r, b: r, w: 4, n: 300 })) : null, G.f(f(-1), m > 0.98 ? L.GREEN : L.BLUE, { a: -r, b: r, w: 4, n: 300 }), G.pt(1, -4, L.RED, '(1, −4)', { r: 7 }), L.t(410, L.Y0 + 90, 'C = ' + L.num(c, 1), { size: 26, b: 1, c: L.BLUE }), m > 0.5 ? L.t(410, L.Y0 + 130, 'y = −√(18 − 2x²)', { size: 19, b: 1, c: L.GREEN }) : null]; }; });
// ---------- 7.7 exponential models ----------
A('uc7l7_slope', 350, [
  'The rule: slope = 0.5 · height. Start at height 1: slope 0.5.',
  'Height 2: slope 1. Both have doubled.',
  'Height 4: slope 2. Doubled again. The ratio is always 0.5.',
], L => { const G = L.graph({ x: [0, 3.4], y: [0, 5], at: [40, 6, 330, 256], sx: 1, sy: 1, xl: 't' }), f = t => Math.exp(t / 2), T = 2 * Math.log(2);
  return p => { const t = p * T, y = f(t), s = y / 2, U = 52, y0 = L.Y0 + 262; return [G.axes(), G.f(f, L.BLUE, { a: 0, b: 3.2, w: 3.4 }), G.seg([t, 0], [t, y], L.GREEN, 4), G.line(t, y, s, L.ORANGE, 2.6), G.pt(t, y, L.RED, null, { r: 7 }), h('rect', { key: 'a', x: 420, y: y0 - U * y, width: 54, height: U * y, fill: L.GREEN, fillOpacity: 0.45 }), h('rect', { key: 'b', x: 500, y: y0 - U * s, width: 54, height: U * s, fill: L.ORANGE, fillOpacity: 0.55 }), L.ln([405, y0], [570, y0], L.TX, 2), L.t(447, y0 + 22, 'height', { a: 'middle', size: 15, c: L.GREEN }), L.t(527, y0 + 22, 'slope', { a: 'middle', size: 15, c: L.ORANGE }), L.t(447, y0 - U * y - 8, L.num(y, 1), { a: 'middle', size: 17, b: 1, c: L.GREEN }), L.t(527, y0 - U * s - 8, L.num(s, 1), { a: 'middle', size: 17, b: 1, c: L.ORANGE })]; }; });
A('uc7l7_half', 350, [
  'At the start there are 40 milligrams.',
  'After 5 hours half is left: 20.',
  'After 10 hours half of 20: 10. Not 0.',
  'After 15 hours: 5. Each time the same factor, not the same difference.',
], L => { const G = L.graph({ x: [0, 18], y: [0, 46], at: [44, 6, 380, 256], sx: 5, sy: 10, xl: 'hours', yl: 'mg' }), f = t => 40 * Math.pow(0.5, t / 5);
  return p => { const t = 5 * p, y = f(t); return [G.axes(), ...[0, 1, 2, 3].filter(i => i <= p + 0.01).map(i => G.seg([5 * i, 0], [5 * i, f(5 * i)], L.BLUE, 16)), t > 0.05 ? G.f(f, L.RED, { a: 0, b: t, w: 3 }) : null, G.pt(t, y, L.RED, null, { r: 7 }), L.t(456, L.Y0 + 80, L.num(t, 0) + ' hours', { size: 20 }), L.t(456, L.Y0 + 116, L.num(y, 1) + ' mg', { size: 26, b: 1, c: L.RED })]; }; });
A('uc7l1_cool', 354, [
  'A cup with 81 degrees in a room with 21. The difference is 60.',
  'It cools quickly at first. The difference is now 30, so it cools half as fast.',
  'Difference 15: a quarter of the first speed.',
  'The difference is nearly gone, and the curve is nearly flat.',
], L => { const k = 0.1, f = t => 21 + 60 * Math.exp(-k * t), G = L.graph({ x: [0, 46], y: [0, 92], at: [48, L.Y0 + 6, 390, 256], sx: 10, sy: 21, xl: 't', yl: 'T' }), W = [0, Math.log(2) / k, 2 * Math.log(2) / k, 40];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), t = q >= 3 ? W[3] : L.lerp(W[n], W[n + 1], q - n), d = f(t) - 21; return [G.axes(), G.seg([0, 21], [44, 21], L.GREEN, 2, 1), G.f(f, L.T2, { a: 0, b: 44, w: 1.6 }), t > 0.05 ? G.f(f, L.RED, { a: 0, b: t, w: 3.6 }) : null, G.seg([t, 21], [t, f(t)], L.ORANGE, 4), G.pt(t, f(t), L.RED, null, { r: 6 }), L.t(456, L.Y0 + 60, 'T = ' + L.num(f(t), 0), { size: 20, b: 1, c: L.RED }), L.t(456, L.Y0 + 96, 'difference ' + L.num(d, 0), { size: 19, b: 1, c: L.ORANGE }), L.t(456, L.Y0 + 132, 'rate ' + L.num(-k * d, 1), { size: 19, b: 1 }), L.t(456, L.Y0 + 200, 'room: 21', { size: 17, c: L.GREEN })]; }; });
A('uc7l1_descent', 354, [
  'The loss is $(w-3)^2$. We start at $w=7$. The slope there is 8.',
  'The rate is minus the slope: $-8$. So $w$ gets smaller, quickly.',
  'Closer to 3 the slope is smaller. $w$ moves more slowly.',
  'At 3 the slope is 0. The training stops.',
], L => { const f = w => (w - 3) * (w - 3), G = L.graph({ x: [0, 8.2], y: [-1.6, 19], at: [44, L.Y0 + 6, 390, 256], sx: 1, sy: 4, xl: 'w', yl: 'L' }), W = [7, 5.4, 4, 3];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), w = q >= 3 ? 3 : L.lerp(W[n], W[n + 1], q - n), r = -2 * (w - 3); return [G.axes(), G.f(f, L.BLUE, { a: 0, b: 7.2, w: 3 }), Math.abs(r) > 0.15 ? G.seg([w, f(w)], [w + r * 0.22, f(w)], L.ORANGE, 4) : null, G.pt(w, f(w), L.RED, null, { r: 7 }), G.seg([w, 0], [w, f(w)], L.T2, 1.4, 1), L.t(456, L.Y0 + 60, 'w = ' + L.num(w, 2), { size: 20, b: 1, c: L.RED }), L.t(456, L.Y0 + 96, 'slope ' + L.num(-r, 1), { size: 19, b: 1, c: L.BLUE }), L.t(456, L.Y0 + 132, 'rate ' + L.num(Math.abs(r) < 0.05 ? 0 : r, 1), { size: 19, b: 1, c: L.ORANGE })]; }; });
A('uc7l2_tilt', 354, [
  'The rule is $y\'=x-3y$. The candidate is $y=ax+b$ with $a=1$, $b=1$. Left side: 1. Right side: $-2x-3$.',
  'We change $a$ to $\\frac{1}{3}$. Now the right side has no $x$ any more. It is flat, but too low.',
  'We change $b$ to $-\\frac{1}{9}$. The right side rises to $\\frac{1}{3}$. Both sides agree for every $x$.',
], L => { const G = L.graph({ x: [-2.2, 2.6], y: [-5.6, 3], at: [44, L.Y0 + 6, 380, 256], sx: 1, sy: 1, xl: 'x', yl: '' }), W = [[1, 1], [1 / 3, 1], [1 / 3, -1 / 9]];
  return p => { const q = Math.max(p, 0), n = Math.min(1, Math.floor(q)), k = q >= 2 ? 1 : q - n, a = L.lerp(W[n][0], W[n + 1][0], k), b = L.lerp(W[n][1], W[n + 1][1], k), r = x => x - 3 * (a * x + b), ok = q >= 1.99; return [G.axes(), G.f(x => a, L.BLUE, { a: -2.1, b: 2.4, w: 7 }), G.f(r, L.ORANGE, { a: Math.max(-2.1, a > 0.4 ? -2.1 : -2.1), b: a > 0.4 ? Math.min(2.4, (5.4 - 3 * b) / (3 * a - 1)) : 2.4, w: 3.4 }), L.t(446, L.Y0 + 50, 'a = ' + L.num(a, 2), { size: 19, b: 1 }), L.t(446, L.Y0 + 80, 'b = ' + L.num(b, 2), { size: 19, b: 1 }), L.t(446, L.Y0 + 124, 'left side: ' + L.num(a, 2), { size: 18, b: 1, c: L.BLUE }), L.t(446, L.Y0 + 154, 'right side', { size: 18, b: 1, c: L.ORANGE }), L.t(446, L.Y0 + 200, ok ? 'the same: yes' : 'different: no', { size: 19, b: 1, c: ok ? L.GREEN : L.RED })]; }; });
A('uc7l3_iso', 390, [
  'The rule is $x+2y$. On this line all short lines have the slope $-2$.',
  'The line has moved up. Here the slope is $-1$.',
  'Slope 0: all short lines on this line are horizontal.',
  'Slope 1: they rise at 45 degrees.',
  'Slope 2. The short lines cross the slanted line. It is not a solution.',
], L => { const G = L.graph({ x: [-2.4, 2.4], y: [-2.4, 2.4], at: [40, 6, 310, 310], sx: 1, sy: 1 }), X = [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2], u = 310 / 4.8;
  return p => { const c = -2 + Math.min(4, Math.max(0, p)), k = 0.19 / Math.hypot(1, c), col = Math.abs(c) < 0.06 ? L.TX : c > 0 ? L.GREEN : L.RED; return [G.axes(), ...FIELD(L, G, (a, b) => a + 2 * b, X, X, 11), G.seg([-2.3, (c + 2.3) / 2], [2.3, (c - 2.3) / 2], L.ORANGE, 2.4), ...X.map(x => { const y = (c - x) / 2; return Math.abs(y) > 2.3 ? null : G.seg([x - k * 1.25, y - k * c * 1.25], [x + k * 1.25, y + k * c * 1.25], col, 5); }), L.t(390, L.Y0 + 90, 'c = ' + L.num(c, 1), { size: 24, b: 1, c: col }), L.t(390, L.Y0 + 126, 'x + 2y = c', { size: 18, c: L.ORANGE })]; }; });
A('uc7l3_walk', 390, [
  'The rule is $\\frac{x}{2}-y$. We start at $(-2,1)$. The slope there is $-2$.',
  'One step of 0.5 to the right: 1 down. Now we are at $(-1.5,0)$. The new slope is $-0.75$.',
  'At $x=-1$ the slope is only $-0.13$. Nearly horizontal.',
  'The path turns. At $x=0$ the slope is $0.34$: it rises.',
  'Further to the right it comes close to a straight line.',
], L => { const G = L.graph({ x: [-2.4, 2.6], y: [-1.6, 1.9], at: [40, 6, 400, 300], sx: 1, sy: 1 }), X = [-2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2], Y = [-1.5, -1, -0.5, 0, 0.5, 1, 1.5], F = (a, b) => a / 2 - b, T = [[-2, 1]], W = [0, 1, 2, 4, 8]; for (let i = 0; i < 8; i++) { const [a, b] = T[i]; T.push([a + 0.5, b + 0.5 * F(a, b)]); }
  return p => { const q = Math.max(0, p), n = Math.min(3, Math.floor(q)), k = q >= 4 ? 8 : L.lerp(W[n], W[n + 1], q - n), i = Math.min(7, Math.floor(k)), r = k - i, P = [L.lerp(T[i][0], T[i + 1][0], r), L.lerp(T[i][1], T[i + 1][1], r)], out = [G.axes(), ...FIELD(L, G, F, X, Y, 11), G.seg([-0.6, -0.8], [2.5, 0.75], L.GREEN, 1.6, 1)]; for (let j = 0; j < i; j++) out.push(G.seg(T[j], T[j + 1], L.BLUE, 3.6)); if (r > 0.01) out.push(G.seg(T[i], P, L.BLUE, 3.6)); for (let j = 0; j <= i; j++) out.push(G.pt(T[j][0], T[j][1], L.BLUE, null, { r: 3.4 })); const s = F(P[0], P[1]); out.push(G.pt(P[0], P[1], L.RED, null, { r: 7 }), L.t(468, L.Y0 + 60, 'x = ' + L.num(P[0], 1), { size: 18, b: 1 }), L.t(468, L.Y0 + 88, 'y = ' + L.num(P[1], 2), { size: 18, b: 1 }), L.t(468, L.Y0 + 124, 'slope ' + L.num(s, 2), { size: 18, b: 1, c: L.ORANGE })); return out; }; });
A('uc7l4_both', 385, [
  'The curve goes through $(0,1)$. The slope there is $0.8$.',
  'To the right it rises toward 5. Range for $x\\ge0$: $[1,5)$.',
  'To the left it goes down toward 0. Range for $x\\le0$: $(0,1]$.',
], L => { const G = L.graph({ x: [-5, 5.4], y: [-0.6, 6], at: [30, 6, 430, 300], sx: 1, sy: 1 }), f = x => 5 / (1 + 4 * Math.exp(-x)), X = [], Y = []; for (let i = -9; i <= 9; i++) X.push(i / 2); for (let j = 0; j < 12; j++) Y.push(j / 2);
  return p => { const a = L.seg(p, 1), b = L.seg(p, 2), r = [G.axes(), h('g', { key: 'f', opacity: 0.5 }, ...FIELD(L, G, (u, v) => v * (5 - v) / 5, X, Y, 9)), G.seg([-4.8, 5], [5, 5], L.GREEN, 1.6, 1)]; if (a > 0.01) r.push(G.f(f, L.BLUE, { a: 0, b: 4.9 * a, w: 4 }), G.seg([0, 1], [0, f(4.9 * a)], L.BLUE, 7), G.pt(4.9 * a, f(4.9 * a), L.BLUE, null, { r: 6 })); if (b > 0.01) r.push(G.f(f, L.ORANGE, { a: -4.8 * b, b: 0, w: 4 }), G.seg([0, f(-4.8 * b)], [0, 1], L.ORANGE, 7), G.pt(-4.8 * b, f(-4.8 * b), L.ORANGE, null, { r: 6 })); r.push(G.pt(0, 1, L.RED, null, { r: 6 })); const x = b > 0.01 ? -4.8 * b : 4.9 * a; r.push(L.t(480, L.Y0 + 80, 'x = ' + L.num(x, 1), { size: 19, b: 1 }), L.t(480, L.Y0 + 110, 'y = ' + L.num(f(x), 2), { size: 19, b: 1, c: b > 0.01 ? L.ORANGE : L.BLUE })); return r; }; });
A('uc7l4_allee', 385, [
  'The rule is $\\frac{y(y-2)(5-y)}{10}$. Two starts: 1.8 and 2.2.',
  'At first both hardly move. The slopes are small near 2.',
  'Now they go apart. Below 2 the curve falls, above 2 it rises.',
  'The end: 0 and 5. The start decided it.',
], L => { const G = L.graph({ x: [0, 10], y: [-0.6, 6], at: [34, 6, 410, 300], sx: 1, sy: 1 }), F = y => y * (y - 2) * (5 - y) / 10, X = [], Y = [], n = 480, run = y0 => { const T = [y0]; let y = y0; for (let i = 0; i < n; i++) { const d = 9.6 / n, k = F(y), m = F(y + d * k / 2); y += d * m; T.push(y); } return x => T[Math.max(0, Math.min(n, Math.round(x / 9.6 * n)))]; }, a = run(1.8), b = run(2.2), W = [0, 1.6, 5, 9.6]; for (let i = 0; i < 16; i++) X.push(0.35 + 0.6 * i); for (let j = 0; j < 12; j++) Y.push(j / 2);
  return p => { const q = Math.max(0, p), k = Math.min(2, Math.floor(q)), x = q >= 3 ? 9.6 : L.lerp(W[k], W[k + 1], q - k); return [G.axes(), h('g', { key: 'f', opacity: 0.5 }, ...FIELD(L, G, (u, v) => F(v), X, Y, 9)), G.seg([0, 2], [9.7, 2], L.GREEN, 1.8, 1), x > 0.05 ? G.f(a, L.RED, { a: 0, b: x, w: 4, n: 160 }) : null, x > 0.05 ? G.f(b, L.BLUE, { a: 0, b: x, w: 4, n: 160 }) : null, G.pt(x, a(x), L.RED, null, { r: 6 }), G.pt(x, b(x), L.BLUE, null, { r: 6 }), L.t(464, L.Y0 + 70, 'x = ' + L.num(x, 1), { size: 18 }), L.t(464, L.Y0 + 104, 'upper: ' + L.num(b(x), 2), { size: 19, b: 1, c: L.BLUE }), L.t(464, L.Y0 + 134, 'lower: ' + L.num(a(x), 2), { size: 19, b: 1, c: L.RED })]; }; });
A('uc7l5_areas', 330, [
  'The rule is $\\frac{x}{y}$, sorted: $y\\,dy=x\\,dx$. Start: $x=0$, $y=1$. No area yet.',
  '$x$ goes to 1. The area on the right is 0.5. On the left $y$ must go on until its area is 0.5 too.',
  '$x$ goes to 2. Both areas are 2.',
  '$x$ goes to 3. Both areas are 4.5, and $y$ is $3.16$, the root of 10.',
], L => { const a = L.graph({ x: [0, 3.7], y: [0, 3.7], at: [40, L.Y0 + 30, 220, 205], sx: 1, sy: 1, xl: 'y', yl: 'h' }), b = L.graph({ x: [0, 3.7], y: [0, 3.7], at: [330, L.Y0 + 30, 220, 205], sx: 1, sy: 1, xl: 'x', yl: 'h' });
  return p => { const x = Math.min(3, Math.max(0, p)), y = Math.sqrt(x * x + 1), s = x * x / 2; return [a.axes(), b.axes(), x > 0.02 ? a.area(t => t, 1, y, L.BLUE, 0.35) : null, x > 0.02 ? b.area(t => t, 0, x, L.ORANGE, 0.35) : null, a.f(t => t, L.BLUE, { a: 0, b: 3.5, w: 3 }), b.f(t => t, L.ORANGE, { a: 0, b: 3.5, w: 3 }), a.seg([1, 0], [1, 1], L.T2, 2), a.pt(y, 0, L.RED, null, { r: 6 }), b.pt(x, 0, L.RED, null, { r: 6 }), L.t(70, L.Y0 + 18, 'y = ' + L.num(y, 2) + '   area ' + L.num(s, 2), { size: 17, b: 1, c: L.BLUE }), L.t(360, L.Y0 + 18, 'x = ' + L.num(x, 2) + '   area ' + L.num(s, 2), { size: 17, b: 1, c: L.ORANGE })]; }; });
A('uc7l5_blow', 354, [
  'Start at $(0,\\frac{1}{4})$. The slope $2xy^2$ is 0 there.',
  'At $x=1$ the height is $\\frac{1}{3}$ and the slope is only $0.22$.',
  'At $x=1.7$ the slope is already 2.8.',
  'At $x=1.9$ the slope is 25. The line $x=2$ is never reached.',
], L => { const f = x => 1 / (4 - x * x), G = L.graph({ x: [0, 2.6], y: [0, 2.8], at: [48, L.Y0 + 6, 380, 256], sx: 1, sy: 1 }), W = [0, 1, 1.7, 1.9];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), x = q >= 3 ? 1.9 : L.lerp(W[n], W[n + 1], q - n), y = f(x), s = 2 * x * y * y; return [G.axes(), G.seg([2, 0], [2, 2.7], L.RED, 2, 1), G.f(f, L.T2, { a: 0, b: 1.9, w: 1.4, n: 200 }), x > 0.01 ? G.f(f, L.BLUE, { a: 0, b: x, w: 4, n: 200 }) : null, G.pt(x, y, L.RED, null, { r: 7 }), L.t(456, L.Y0 + 70, 'x = ' + L.num(x, 2), { size: 20, b: 1 }), L.t(456, L.Y0 + 104, 'y = ' + L.num(y, 2), { size: 20, b: 1, c: L.BLUE }), L.t(456, L.Y0 + 138, 'slope ' + L.num(s, 2), { size: 20, b: 1, c: L.ORANGE })]; }; });
A('uc7l6_when', 354, [
  'Start: $y=3$ at $t=0$. When will the height be 12?',
  'At $t=1.73$ the height is 6: doubled once.',
  'At $t=3.47$ the height is 12: doubled twice. This is the answer.',
], L => { const f = t => 3 * Math.exp(0.4 * t), G = L.graph({ x: [0, 4.6], y: [0, 16], at: [48, L.Y0 + 6, 380, 256], sx: 1, sy: 3, xl: 't' }), W = [0, Math.log(2) / 0.4, Math.log(4) / 0.4];
  return p => { const q = Math.max(p, 0), n = Math.min(1, Math.floor(q)), t = q >= 2 ? W[2] : L.lerp(W[n], W[n + 1], q - n), y = f(t); return [G.axes(), G.seg([0, 12], [4.4, 12], L.GREEN, 2, 1), G.f(f, L.T2, { a: 0, b: 4.1, w: 1.4 }), t > 0.02 ? G.f(f, L.BLUE, { a: 0, b: t, w: 4 }) : null, G.seg([t, 0], [t, y], L.ORANGE, 2, 1), G.pt(t, 0, L.ORANGE, null, { r: 5 }), G.pt(t, y, L.RED, null, { r: 7 }), L.t(456, L.Y0 + 70, 't = ' + L.num(t, 2), { size: 21, b: 1, c: L.ORANGE }), L.t(456, L.Y0 + 106, 'y = ' + L.num(y, 1), { size: 21, b: 1, c: L.BLUE }), L.t(456, L.Y0 + 150, 'asked: 12', { size: 18, c: L.GREEN })]; }; });
A('uc7l6_dose', 354, [
  'All curves $M=C\\,e^{-0.3t}$ fit the rule. With $C=60$ there are only 33 mg at $t=2$.',
  '$C=85$: at $t=2$ there are 46.6 mg. Still too few.',
  '$C=109.3$: the curve goes through the measured point $(2,60)$.',
], L => { const G = L.graph({ x: [0, 8.4], y: [0, 130], at: [48, L.Y0 + 6, 380, 256], sx: 1, sy: 30, xl: 't', yl: 'M' }), W = [60, 85, 60 * Math.exp(0.6)];
  return p => { const q = Math.max(p, 0), n = Math.min(1, Math.floor(q)), c = q >= 2 ? W[2] : L.lerp(W[n], W[n + 1], q - n), f = t => c * Math.exp(-0.3 * t), ok = Math.abs(f(2) - 60) < 0.2; return [G.axes(), G.f(f, ok ? L.GREEN : L.BLUE, { a: 0, b: 8, w: 4 }), G.seg([2, f(2)], [2, 60], L.ORANGE, 3, 1), G.pt(0, c, L.BLUE, null, { r: 6 }), G.pt(2, 60, L.RED, null, { r: 7 }), L.t(456, L.Y0 + 70, 'C = ' + L.num(c, 1), { size: 21, b: 1, c: ok ? L.GREEN : L.BLUE }), L.t(456, L.Y0 + 106, 'at t = 2: ' + L.num(f(2), 1), { size: 18, b: 1, c: L.ORANGE }), L.t(456, L.Y0 + 136, 'measured: 60', { size: 18, c: L.RED })]; }; });
A('uc7l7_log', 354, [
  'The ordinary axis: from 40 to 80 is twice as far as from 20 to 40. The points bend upward.',
  'The axis changes. The large numbers move closer together.',
  'Now every doubling has the same distance. The points lie on a straight line.',
], L => { const N = [20, 31, 48, 74, 115], G = L.graph({ x: [0, 13], y: [0, 1.05], at: [56, L.Y0 + 6, 390, 256], sx: 3, sy: 5, xl: 'day', yl: '' }), lin = v => v / 160, lg = v => 0.1 + 0.9 * Math.log(v / 20) / Math.log(8);
  return p => { const m = L.seg(p, 1) * 0.5 + L.seg(p, 2) * 0.5, H = v => L.lerp(lin(v), lg(v), m), r = [G.axes()]; [20, 40, 80, 160].forEach(v => { r.push(G.seg([0, H(v)], [12.6, H(v)], L.AX || L.T2, 1, 1), L.t(50, G.Y(H(v)) + 5, '' + v, { a: 'end', size: 15, c: L.T2 })); }); r.push(G.f(t => H(20 * Math.pow(1.55, t / 3)), m > 0.99 ? L.GREEN : L.BLUE, { a: 0, b: 12.5, w: 3 })); N.forEach((v, i) => r.push(G.pt(3 * i, H(v), L.RED, null, { r: 6 }), L.t(G.X(3 * i) - 8, G.Y(H(v)) - 11, '' + v, { a: 'end', size: 15, b: 1, c: L.RED }))); r.push(L.t(466, L.Y0 + 90, m > 0.99 ? 'a line' : 'a curve', { size: 21, b: 1, c: m > 0.99 ? L.GREEN : L.BLUE })); return r; }; });
A('uc7l7_logistic', 354, [
  'Two rules, the same start: 10 cases, $k=0.3$.',
  'Day 5: 45 and 43. You can\'t tell them apart.',
  'Day 10: 201 and 169. The first difference.',
  'Day 15: 900 and 476. The simple rule shoots up, the other one bends.',
  'Day 25: the simple curve has left the picture. The other one comes close to 1000.',
], L => { const f = t => 10 * Math.exp(0.3 * t), g = t => 1000 / (1 + 99 * Math.exp(-0.3 * t)), G = L.graph({ x: [0, 27], y: [0, 1300], at: [56, L.Y0 + 6, 380, 256], sx: 5, sy: 250, xl: 'day', yl: '' }), W = [0, 5, 10, 15, 25];
  return p => { const q = Math.max(p, 0), n = Math.min(3, Math.floor(q)), t = q >= 4 ? 25 : L.lerp(W[n], W[n + 1], q - n), e = Math.min(t, 16.1); return [G.axes(), G.seg([0, 1000], [26, 1000], L.T2, 1.6, 1), t > 0.05 ? G.f(f, L.RED, { a: 0, b: e, w: 3.4 }) : null, t > 0.05 ? G.f(g, L.BLUE, { a: 0, b: t, w: 3.6 }) : null, t <= 16.1 ? G.pt(t, f(t), L.RED, null, { r: 6 }) : null, G.pt(t, g(t), L.BLUE, null, { r: 6 }), L.t(456, L.Y0 + 60, 'day ' + L.num(t, 0), { size: 19, b: 1 }), L.t(456, L.Y0 + 96, 'simple: ' + L.num(f(t), 0), { size: 18, b: 1, c: L.RED }), L.t(456, L.Y0 + 126, 'brake: ' + L.num(g(t), 0), { size: 18, b: 1, c: L.BLUE })]; }; });
