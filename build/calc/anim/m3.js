// Calculus 3, unit 3: applications of multivariable derivatives
H('TAU', 6.283185307179586);
// contour map: {G, d}
H('CMAP', (L, at, x, y, f, levels, q) => { const G = L.graph({ x, y, at, sx: (q && q.sx) || 1, sy: (q && q.sy) || 1, nox: q && q.no, noy: q && q.no }); return { G, d: h('g', { key: 'cm' }, (q && q.no) ? null : G.axes(), LEVELS(L, G, f, x, y, levels, { c: q && q.c, w: (q && q.w) || 1.4 })) }; });
// ---------- 3.1 tangent plane ----------
A('um3l1_fit', 390, [
  'A surface and one point on it. The orange plane is level and too low.',
  'The height fits: the plane goes through the point.',
  'The plane tilts until the slope in the $x$-direction fits (red).',
  'It tilts in the $y$-direction too (green). Now it is the tangent plane.',
], L => { const f = (x, y) => 2.6 - 0.35 * x * x - 0.25 * y * y + 0.25 * x, a = -0.7, b = -0.7, fx = -0.7 * a + 0.25, fy = -0.5 * b, S = SPACE(L, { x: [-2, 2], y: [-2, 2], z: [0, 3.8], at: [90, 0, 500, 325], turn: -140, scale: [1, 1, 0.8] }); return p => { const c = L.lerp(0.9, f(a, b), Math.min(1, p)), sx = fx * Math.max(0, Math.min(1, p - 1)), sy = fy * Math.max(0, Math.min(1, p - 2)), T = (x, y) => c + sx * (x - a) + sy * (y - b), k = 1.2, q = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(e => [a + e[0] * k, b + e[1] * k, T(a + e[0] * k, b + e[1] * k)]); return [S.draw([S.floor(), S.surf(f, { n: 18, op: 0.75 }), S.face(q, L.ORANGE, 0.4, { lift: 3 }), S.seg([a - k, b, T(a - k, b)], [a + k, b, T(a + k, b)], L.RED, 3.4, { lift: 4 }), S.seg([a, b - k, T(a, b - k)], [a, b + k, T(a, b + k)], L.GREEN, 3.4, { lift: 4 }), S.pt([a, b, f(a, b)], L.TX, null, { lift: 6, r: 6 })]), L.t(20, L.Y0 + 40, 'height ' + L.num(c, 2), { size: 17, c: L.ORANGE, b: 1 }), L.t(20, L.Y0 + 66, 'slope in $x$: ' + L.num(sx, 2), { size: 17, c: L.RED }), L.t(20, L.Y0 + 92, 'slope in $y$: ' + L.num(sy, 2), { size: 17, c: L.GREEN })]; }; });
// ---------- 3.2 quadratic approximation ----------
A('um3l2_bend', 390, [
  'The surface $sin x · cos y$ and a level approximation. Only the height fits.',
  'Height and both slopes fit: the tangent plane.',
  'Now the curving is added. The approximation bends like the surface.',
  'It follows the surface much farther from the point than the plane did.',
], L => { const f = (x, y) => Math.sin(x) * Math.cos(y), a = Math.PI / 3, b = Math.PI / 6, F = f(a, b), fx = Math.cos(a) * Math.cos(b), fy = -Math.sin(a) * Math.sin(b), xy = -Math.cos(a) * Math.sin(b), S = SPACE(L, { x: [a - 2.3, a + 2.3], y: [b - 2.3, b + 2.3], z: [-1.2, 1.9], at: [90, 0, 520, 325], turn: -52, scale: [1, 1, 0.75] }), T = []; for (let i = 0; i <= 10; i++) T.push(-1 + i / 5); return p => { const u = Math.min(1, p), v = Math.max(0, Math.min(1, p - 1)), k = L.lerp(1.2, 1.6, Math.max(0, p - 2)), g = (x, y) => F + u * (fx * (x - a) + fy * (y - b)) + v * (-0.5 * F * (x - a) * (x - a) + xy * (x - a) * (y - b) - 0.5 * F * (y - b) * (y - b)), fc = []; for (let i = 0; i < 10; i++) for (let j = 0; j < 10; j++) fc.push(S.face([[0, 0], [1, 0], [1, 1], [0, 1]].map(e => { const x = a + k * T[i + e[0]], y = b + k * T[j + e[1]]; return [x, y, g(x, y)]; }), L.ORANGE, 0.5, {})); return [S.draw([S.surf(f, { n: 20, op: 0.8 }), ...fc, S.pt([a, b, F], L.RED, null, { lift: 8, r: 6 })]), L.t(20, L.Y0 + 40, v > 0.5 ? 'height, slopes, curving' : u > 0.5 ? 'height, slopes' : 'height', { size: 18, c: L.ORANGE, b: 1 })]; }; });
// ---------- 3.3 turning cut ----------
A('um3l3_turn', 390, [
  'A valley, $x^2 + y^2$. The red cut goes through the critical point.',
  'The cut turns by half a turn. In every direction it is a valley: a minimum.',
  'A peak, $−x^2 − y^2$. In every direction it goes down: a maximum.',
  'A saddle, $x^2 − y^2$. Along the $x$-axis it is a valley.',
  'A quarter turn later it is a peak. Neither maximum nor minimum.',
], L => { const FF = [(x, y) => x * x + y * y, (x, y) => -x * x - y * y, (x, y) => x * x - y * y], R0 = 1.3, SS = FF.map((f, i) => SPACE(L, { x: [-R0, R0], y: [-R0, R0], z: [[-0.4, 3.4], [-3.4, 0.4], [-1.8, 1.8]][i], at: [10, 0, 380, 325], turn: -58, scale: [1, 1, 0.7] })), G = L.graph({ x: [-1.5, 1.5], y: [-1.9, 1.9], at: [430, 40, 230, 250], sx: 9, sy: 9, xl: 'way' }); return p => { const k = p < 1.02 ? 0 : p < 2.02 ? 1 : 2, S = SS[k], f = FF[k], a = k === 0 ? p * Math.PI : k === 1 ? (p - 1) * Math.PI : p < 3 ? 0 : (p - 3) * Math.PI / 2, c = Math.cos(a), s = Math.sin(a), w = t => [t * c, t * s, f(t * c, t * s)]; return [S.draw([S.surf(f, { n: 18, op: 0.75 }), S.cur(w, -R0, R0, L.RED, 4.5, { lift: 5 }), S.pt([0, 0, 0], L.TX, null, { lift: 8, r: 6 })]), G.axes(), G.f(t => w(t)[2], L.RED, { a: -R0, b: R0, w: 4 }), G.pt(0, 0, L.TX), L.t(430, L.Y0 + 318, 'the curve in the cut', { size: 15, c: L.RED })]; }; });
// ---------- 3.4 learning rates ----------
A('um3l4_rate', 390, [
  'Four times the same valley $f = x^2$ and the same start.',
  'One step. Every ball jumps along the slope times its learning rate.',
  'Two steps. The second one is nearly at the bottom.',
  'Three steps. The first one has hardly moved. The third one changes sides every time.',
  'Six steps. The fourth one is thrown out of the valley.',
], L => { const AL = [0.02, 0.4, 0.9, 1.1], C = [L.BLUE, L.GREEN, L.ORANGE, L.RED], GG = AL.map((a, i) => L.graph({ x: [-3.2, 3.2], y: [-0.6, 7.5], at: [20 + (i % 2) * 345, 26 + Math.floor(i / 2) * 170, 290, 125], nox: 1, noy: 1 })), N = [0, 1, 2, 3, 6]; return p => { const i0 = Math.min(3, Math.floor(p)), n = L.lerp(N[i0], N[i0 + 1], Math.min(1, p - i0)); return AL.map((a, i) => { const G = GG[i], X = k => 1.1 * Math.pow(1 - 2 * a, k), m = Math.floor(n + 1e-6), fr = n - m, out = []; for (let k = 0; k < m; k++) out.push(G.seg([X(k), X(k) * X(k)], [X(k + 1), X(k + 1) * X(k + 1)], C[i], 1.8)); for (let k = 0; k <= m; k++) out.push(L.dot(G.P(X(k), X(k) * X(k)), C[i], 3)); const x0 = X(m), x1 = X(m + 1), q = [L.lerp(x0, x1, fr), L.lerp(x0 * x0, x1 * x1, fr)]; if (fr > 0) out.push(G.seg([x0, x0 * x0], q, C[i], 1.8)); return h('g', { key: 'v' + i }, L.t(20 + (i % 2) * 345, L.Y0 + 16 + Math.floor(i / 2) * 170, 'α = ' + a, { size: 17, c: C[i], b: 1 }), G.f(x => x * x, L.T2, { a: -2.7, b: 2.7, w: 2.4 }), ...out.map((e, j) => h('g', { key: 'e' + j }, e)), L.dot(G.P(q[0], q[1]), C[i], 7)); }); }; });
// ---------- 3.5 walk around the circle ----------
A('um3l5_walk', 380, [
  'The contour map of $x^2 y$ and the constraint, the unit circle. Start at (1, 0), the value is 0.',
  'The best point: the contour line only touches the circle. Both gradients point the same way.',
  'Further up the value falls again. At (0, 1) it is 0.',
  'On the left side there is a second best point with the same value.',
  'In the lower half the values are negative. The lowest one is −0.385.',
], L => { const f = (x, y) => x * x * y, { G, d } = CMAP(L, [10, 10, 320, 315], [-1.55, 1.55], [-1.5, 1.5], f, [-1.2, -0.7, -0.385, -0.15, 0.15, 0.385, 0.7, 1.2], { c: L.T2, w: 1.1 }), t0 = 0.6155, W = [0, t0, Math.PI / 2, Math.PI - t0, Math.PI + t0], H2 = L.graph({ x: [0, 4.2], y: [-0.5, 0.52], at: [400, 40, 260, 200], sx: 1, sy: 9, xl: 'way' }); return p => { const i = Math.min(3, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), x = Math.cos(t), y = Math.sin(t), g = [2 * x * y, x * x], hh = u => f(Math.cos(u), Math.sin(u)), near = Math.abs(2 * x * y * y - x * x * x) < 0.03 && Math.abs(x) > 0.1; return [d, h('circle', { key: 'c', cx: G.X(0), cy: G.Y(0), r: G.X(1) - G.X(0), fill: 'none', stroke: L.TX, strokeWidth: 3 }), G.arr([x, y], [x + x * 0.5, y + y * 0.5], L.BLUE, 3), G.arr([x, y], [x + g[0] * 0.45, y + g[1] * 0.45], L.RED, 3.6), G.pt(x, y, L.ORANGE, null, { r: 7 }), H2.axes(), H2.f(hh, L.T2, { a: 0, b: 4.1, w: 1.3 }), H2.f(hh, L.ORANGE, { a: 0, b: Math.max(0.01, t), w: 3.6 }), H2.pt(t, hh(t), L.ORANGE), L.t(400, L.Y0 + 275, 'value ' + L.num(hh(t), 3), { size: 20, c: L.ORANGE, b: 1 }), L.t(400, L.Y0 + 305, near ? 'gradients parallel' : 'gradients not parallel', { size: 17, c: near ? L.GREEN : L.T2 }), L.t(400, L.Y0 + 330, 'red: of $f$, blue: of the constraint', { size: 14, c: L.T2 })]; }; });
// ---------- 3.6 entropy ----------
A('um3l6_entropy', 360, [
  'Almost certain: outcome 1 has the probability 0.94. The entropy is small.',
  'More evenly spread: 0.6, 0.3 and 0.1. The entropy grows.',
  'All equal: one third each. This is the largest entropy, ln 3 ≈ 1.10.',
  'Uneven again, 0.1, 0.2 and 0.7. The entropy falls. The sum was 1 all the time.',
], L => { const W = [[0.94, 0.03, 0.03], [0.6, 0.3, 0.1], [1 / 3, 1 / 3, 1 / 3], [0.1, 0.2, 0.7]], C = [L.BLUE, L.GREEN, L.ORANGE], ent = q => -q.reduce((s, v) => s + v * Math.log(v), 0); return p => { const i = Math.min(2, Math.floor(p)), u = Math.min(1, p - i), q = W[i].map((v, j) => L.lerp(v, W[i + 1][j], u)), e = ent(q), B0 = L.Y0 + 290; return [L.ln([40, B0], [370, B0], L.AX, 2), ...q.map((v, j) => h('g', { key: 'b' + j }, h('rect', { x: 60 + j * 105, y: B0 - v * 250, width: 80, height: v * 250, fill: C[j], fillOpacity: 0.8 }), L.t(100 + j * 105, B0 - v * 250 - 10, L.num(v, 2), { size: 17, a: 'middle', b: 1 }), L.t(100 + j * 105, B0 + 22, String(j + 1), { size: 16, a: 'middle', c: L.T2 }))), h('rect', { key: 'o', x: 470, y: B0 - 220, width: 70, height: 220, fill: 'none', stroke: L.AX }), h('rect', { key: 'e', x: 470, y: B0 - 220 * e / Math.log(3), width: 70, height: 220 * e / Math.log(3), fill: L.RED, fillOpacity: 0.7 }), L.t(505, B0 + 22, 'entropy', { size: 16, a: 'middle', c: L.RED }), L.t(556, B0 - 220 * e / Math.log(3) + 6, L.num(e, 2), { size: 19, c: L.RED, b: 1 }), L.t(505, B0 - 230, 'ln 3', { size: 14, a: 'middle', c: L.T2 })]; }; });
