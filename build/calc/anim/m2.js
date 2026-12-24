// Calculus 3, unit 2: derivatives of multivariable functions.
H('HILL', (x, y) => 5 - x * x - y * y / 2); H('TAU', '2*Math.PI');
// a contour map and a graph G for it: CMAP(L, at, x, y, f, levels, q)
H('CMAP', (L, at, x, y, f, lv, q) => { const G = L.graph({ x, y, at, ...(q || {}) }); return { G, d: h('g', { key: 'map' }, G.axes(), LEVELS(L, G, f, x, y, lv, q)) }; });
// ---------- 2.1 partial derivatives ----------
A('um2l1_slopes', 360, [
  'The hill $z = 5 − x^2 − y^2/2$ and the point over (1, 1). Its height is 3.5.',
  'Hold $y = 1$ and move only $x$. You walk on the red curve.',
  'The slope of the red curve at the point is $∂f/∂x = −2$.',
  'Now hold $x = 1$ and move only $y$. You walk on the green curve.',
  'Its slope is $∂f/∂y = −1$. Same point, different slope.',
], L => { const S = SPACE(L, { x: [-2, 2], y: [-2, 2], z: [0, 5], at: [10, 0, 420, 300], turn: -50 }); return p => { const s1 = Math.min(1, Math.max(0, p)), s3 = Math.min(1, Math.max(0, p - 2)), w1 = p <= 2 ? s1 : 1 - s3, t = 0.75, wig = p < 2 ? 1 + 0.9 * Math.sin(Math.max(0, Math.min(1, p - 0)) * TAU) * (p < 1 ? 1 : 0) : 1, wy = p > 2 && p < 3 ? 1 + 0.9 * Math.sin((p - 2) * TAU) : 1;
  return [S.draw([S.floor(), S.surf(HILL, { n: 18, op: 0.55 }), w1 > 0.02 ? [S.face([[-2, 1, 0], [2, 1, 0], [2, 1, 5], [-2, 1, 5]], L.T2, 0.16 * w1), S.cur(x => [x, 1, HILL(x, 1)], -2, 2, L.RED, 4 * w1, { lift: 3 })] : null, s3 > 0.02 ? [S.face([[1, -2, 0], [1, 2, 0], [1, 2, 5], [1, -2, 5]], L.T2, 0.16 * s3), S.cur(y => [1, y, HILL(1, y)], -2, 2, L.GREEN, 4 * s3, { lift: 3 })] : null, p > 1.5 && p < 2.6 ? S.seg([1 - t, 1, 3.5 + 2 * t], [1 + t, 1, 3.5 - 2 * t], L.TX, 3, { lift: 4 }) : null, p > 3.4 ? S.seg([1, 1 - t, 3.5 + t], [1, 1 + t, 3.5 - t], L.TX, 3, { lift: 4 }) : null, S.pt([wig, wy, HILL(wig, wy)], L.ORANGE, null, { lift: 5, r: 7 })]), L.show(p, 2, L.t(460, L.Y0 + 100, '$∂f/∂x$ = −2$x$ = −2', { size: 21, c: L.RED, b: 1 })), L.show(p, 4, L.t(460, L.Y0 + 150, '$∂f/∂y$ = −$y$ = −1', { size: 21, c: L.GREEN, b: 1 }))]; }; });
// ---------- 2.2 gradient ----------
A('um2l2_turn', 370, [
  'The gradient at this point is (1.5, 2). Its length is 2.5. The blue arrow is your direction.',
  'You walk along the gradient: slope 2.5. No direction is steeper.',
  'You walk along the contour line: a right angle to the gradient, slope 0.',
  'You walk against the gradient: slope −2.5, the steepest way down.',
  'Along the contour line on the other side: slope 0 again.',
], L => { const G = L.graph({ x: [-2.6, 2.6], y: [-2.4, 2.4], at: [20, 10, 325, 300], nox: 1, noy: 1 }), B2 = L.graph({ x: [0, 6.5], y: [-3, 3], at: [420, 30, 240, 240], nox: 1, sy: 1, xl: 'angle', yl: 'slope' }), a0 = Math.atan2(2, 1.5), W = [-0.6, 0, Math.PI / 2, Math.PI, 1.5 * Math.PI]; return p => { const i = Math.min(3, Math.floor(p)), d = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), a = a0 + d, v = 2.5 * Math.cos(d), c = v > 0.03 ? L.GREEN : v < -0.03 ? L.ORANGE : L.TX, U = [Math.cos(a), Math.sin(a)];
  return [...[-3, -2, -1, 0, 1, 2, 3].map(k => { const e = [0.6 * k * 0.62, 0.8 * k * 0.62]; return h('g', { key: k }, G.seg([e[0] - 0.8 * 2.2, e[1] + 0.6 * 2.2], [e[0] + 0.8 * 2.2, e[1] - 0.6 * 2.2], k ? L.T2 : L.TX, k ? 1.1 : 2)); }), h('circle', { key: 'c', cx: G.X(0), cy: G.Y(0), r: G.X(1.2) - G.X(0), fill: 'none', stroke: L.T2, strokeDasharray: '4 5' }), G.arr([0, 0], [1.35, 1.8], L.RED, 4), G.t(1.42, 1.85, '$∇f$', { size: 20, c: L.RED }), G.arr([0, 0], [1.2 * U[0], 1.2 * U[1]], L.BLUE, 4), G.pt(0, 0, L.TX), B2.axes(), B2.f(x => 2.5 * Math.cos(x), L.T2, { w: 1.4, b: 6.28 }), d >= 0 ? B2.pt(d, v, c) : null, L.t(420, L.Y0 + 306, 'slope = ' + L.num(v, 2), { size: 22, c, b: 1 })]; }; });
A('um2l2_descent', 350, [
  'The contour map of $x^2 + 3y^2$. The ball starts at (−2.5, 1.5). The value is 13.',
  'First step: against the gradient (−5, 9), times 0.12. It leaves the line at a right angle.',
  'At the new place there is a new gradient. Next step.',
  'The steps get shorter, because the gradient gets shorter near the bottom.',
  'After 8 steps the value is almost 0. Nobody told the ball where the bottom is.',
], L => { const f = (x, y) => x * x + 3 * y * y, { G, d } = CMAP(L, [20, 10, 430, 270], [-3.2, 3.2], [-2, 2], f, [0.3, 1, 3, 6, 10, 15], { sx: 1, sy: 1, c: L.T2, w: 1.3 }), P = [[-2.5, 1.5]]; for (let i = 0; i < 8; i++) { const [x, y] = P[i]; P.push([x - 0.12 * 2 * x, y - 0.12 * 6 * y]); } const W = [0, 1, 2, 4, 8]; return p => { const i = Math.min(3, Math.floor(p)), s = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), k = Math.min(7, Math.floor(s)), e = s - k, q = [0, 1].map(j => P[k][j] + (P[k + 1][j] - P[k][j]) * e), g = [2 * q[0], 6 * q[1]];
  return [d, ...P.slice(0, k).map((a, j) => h('g', { key: 'v' + j }, G.arr(a, P[j + 1], L.BLUE, 3))), G.arr(P[k], q, L.BLUE, 3), G.pt(q[0], q[1], L.ORANGE, null, { r: 8 }), L.t(490, L.Y0 + 60, 'step ' + Math.floor(s + 0.001), { size: 21, b: 1 }), L.t(490, L.Y0 + 96, 'place: (' + L.num(q[0], 2) + ', ' + L.num(q[1], 2) + ')', { size: 17 }), L.t(490, L.Y0 + 126, '$∇f$ = (' + L.num(g[0], 2) + ', ' + L.num(g[1], 2) + ')', { size: 17, c: L.RED }), L.t(490, L.Y0 + 162, 'value: ' + L.num(f(...q), 2), { size: 21, c: L.ORANGE, b: 1 })]; }; });
// ---------- 2.3 articles ----------
A('um2l3_peaks', 370, [
  'The gradient field of $−x^4 + 4(x^2 − y^2) − 3$. Ten hikers stand in the fog.',
  'Each hiker follows the arrow under their feet, always the steepest way up.',
  'They collect at two places: (−1.41, 0) and (1.41, 0). These are the two peaks.',
], L => { const G = L.graph({ x: [-2.4, 2.4], y: [-1.7, 1.7], at: [90, 10, 440, 312], sx: 1, sy: 1 }), F = (x, y) => [-4 * x * x * x + 8 * x, -8 * y], cl = (x, y) => { const v = F(x, y), m = Math.hypot(...v), k = m ? Math.min(1, 6 / m) : 1; return [v[0] * k, v[1] * k]; }, S0 = [[-2.1, 1.2], [-1.2, 1.4], [-0.3, 1.3], [0.4, 1.4], [1.5, 1.4], [2.1, 0.9], [-2, -1.1], [-0.4, -1.3], [0.7, -1.4], [1.9, -1.3]], N = 160, T = S0.map(s => { const q = [s]; for (let i = 0; i < N; i++) { const [x, y] = q[i], v = F(x, y), m = Math.hypot(...v) || 1, st = Math.min(0.018, m * 0.012); q.push([x + v[0] / m * st, y + v[1] / m * st]); } return q; });
  return p => { const k = Math.round(Math.min(2, p) / 2 * N); return [G.axes(), FIELD(L, G, cl, [-2.4, 2.4], [-1.7, 1.7], 11, { c: L.T2 }), ...T.map((q, i) => h('g', { key: i }, h('path', { d: q.slice(0, k + 1).map((e, j) => (j ? 'L' : 'M') + G.X(e[0]).toFixed(1) + ' ' + G.Y(e[1]).toFixed(1)).join(''), fill: 'none', stroke: L.BLUE, strokeWidth: 2 }), G.pt(q[k][0], q[k][1], L.ORANGE, null, { r: 6 })))]; }; });
// ---------- 2.4 velocity ----------
A('um2l4_race', 380, [
  'Two walkers start at (0, 0) and go to (2, 4) along the parabola. Red: $(t, t^2)$. Blue: $(2t, 4t^2)$.',
  '$t = 0.5$. Blue is already at (1, 1). Its velocity is (2, 4).',
  '$t = 1$. Now red is at (1, 1). Its velocity is (1, 2). Blue has arrived at (2, 4).',
  'At (1, 1) both arrows have the same direction. The blue one is twice as long.',
], L => { const G = L.graph({ x: [-0.4, 4], y: [-0.5, 5.4], at: [40, 8, 330, 320], sx: 1, sy: 1 }); return p => { const t = p <= 2 ? p / 2 : 1, a = [t, t * t], tb = Math.min(1, t), b = [2 * tb, 4 * tb * tb], g = p > 2 ? Math.min(1, p - 2) : 0; return [G.axes(), G.f(x => x * x, L.T2, { a: 0, b: 2, w: 1.6 }), G.arr(b, [b[0] + 2 * (tb < 1 ? 1 : 0.0001) * 0.5, b[1] + 8 * tb * (tb < 1 ? 1 : 0.0001) * 0.5], L.BLUE, 3), G.arr(a, [a[0] + 0.5, a[1] + t], L.RED, 3), G.pt(b[0], b[1], L.BLUE, null, { r: 7 }), G.pt(a[0], a[1], L.RED, null, { r: 6 }), g ? h('g', { key: 'g', opacity: g }, G.arr([1, 1], [2, 3], L.BLUE, 3), G.arr([1, 1], [1.5, 2], L.RED, 5)) : null, L.t(430, L.Y0 + 60, '$t$ = ' + L.num(t, 2), { size: 22, b: 1 }), L.t(430, L.Y0 + 100, 'red velocity: (1, ' + L.num(2 * t, 1) + ')', { size: 18, c: L.RED }), L.t(430, L.Y0 + 130, 'blue velocity: (2, ' + L.num(8 * tb, 1) + ')', { size: 18, c: L.BLUE }), L.t(430, L.Y0 + 168, 'Arrows are drawn at half length.', { size: 14, c: L.T2 })]; }; });
