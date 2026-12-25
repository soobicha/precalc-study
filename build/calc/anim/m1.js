// Calculus 3, unit 1: thinking about multivariable functions. One A(id, height, captions, scene) per animation.
H('BOWL', (x, y) => x * x + y * y); H('CIR', (r, z) => t => [r * Math.cos(t), r * Math.sin(t), z]); H('TAU', '2*Math.PI'); H('TOR', (t, s) => [(3 + Math.cos(s)) * Math.cos(t), (3 + Math.cos(s)) * Math.sin(t), Math.sin(s)]);
// ---------- 1.1 introduction ----------
A('um1l1_views', 350, [
  'The graph of $x^2 + y^2$: a bowl. The inputs lie on the floor, the output is the height.',
  'A flat sheet at height 4 cuts the bowl. The cut is a circle: $x^2 + y^2 = 4$.',
  'Lay the circle down on the floor. It becomes one line of the contour map.',
  'The same with the heights 1, 2, 6 and 8. Now you have the whole map.',
], L => { const G = L.graph({ x: [-3.2, 3.2], y: [-3.2, 3.2], at: [420, 10, 250, 250], sx: 1, sy: 1 }), S = SPACE(L, { x: [-3, 3], y: [-3, 3], z: [0, 9], at: [10, 0, 360, 280], tilt: 22 });
  return p => { const a = L.ease(Math.min(1, p)), b = L.ease(Math.max(0, Math.min(1, p - 1))), z = 4 * (1 - b); return [S.draw([S.floor(), S.surf(BOWL, { n: 18, op: p > 1 ? 0.35 : 0.8 }), a > 0 ? S.face([[-2.9, -2.9, 4], [2.9, -2.9, 4], [2.9, 2.9, 4], [-2.9, 2.9, 4]], L.ORANGE, 0.28 * a * (1 - b)) : null, a > 0 ? S.cur(CIR(2, z), 0, TAU, L.RED, 4 * a, { lift: 3 }) : null]), G.axes(),
    L.show(p, 2, LEVELS(L, G, BOWL, [-3.2, 3.2], [-3.2, 3.2], [4], { c: L.RED, w: 3 }), G.t(1.5, 1.6, '4', { size: 15, c: L.RED })), L.show(p, 3, LEVELS(L, G, BOWL, [-3.2, 3.2], [-3.2, 3.2], [1, 2, 6, 8], { c: L.BLUE }), ...[1, 2, 6, 8].map(k => G.t(Math.sqrt(k) * 0.707 + 0.08, Math.sqrt(k) * 0.707 + 0.12, String(k), { size: 14, c: L.BLUE, k })))]; }; });
A('um1l1_point', 300, [
  'Two numbers, $x = 3$ and $y = 2$, on two separate lines.',
  'Together they are one point of the plane: 3 to the right, 2 up.',
  'The function $f(x, y) = x^2 + y$ answers at this point: 9 + 2 = 11.',
  'Move the point to (2, 3). The same two numbers, but another point: 4 + 3 = 7.',
  'Move it to (−1, −1). The answer is 1 − 1 = 0.',
], L => { const G = L.graph({ x: [-2.6, 4.6], y: [-2.6, 3.8], at: [350, 6, 300, 267], sx: 1, sy: 1, grid: 1 }), W = [[3, 2], [3, 2], [3, 2], [2, 3], [-1, -1]], X = v => 60 + (v + 2) * 38;
  return p => { const i = Math.min(3, Math.floor(p)), t = L.ease(Math.min(1, p - i)), x = L.lerp(W[i][0], W[i + 1][0], t), y = L.lerp(W[i][1], W[i + 1][1], t), row = (h0, v, c, n) => [L.ln([X(-2.3), L.Y0 + h0], [X(4.5), L.Y0 + h0], L.AX, 1.5), ...[-2, -1, 0, 1, 2, 3, 4].map(k => L.t(X(k), L.Y0 + h0 + 22, String(k).replace('-', '−'), { size: 13, a: 'middle', c: L.T2, k: n + k })), L.dot([X(v), L.Y0 + h0], c, 7), L.t(20, L.Y0 + h0 + 5, '$' + n + '$', { size: 19, c })];
    return [...row(50, x, L.RED, 'x'), ...row(125, y, L.GREEN, 'y'), L.show(p, 1, G.axes(), G.seg([0, 0], [x, 0], L.RED, 4), G.seg([x, 0], [x, y], L.GREEN, 4), G.pt(x, y, L.TX, null, { r: 7 })), L.show(p, 2, L.t(20, L.Y0 + 205, '$f(x, y) = x^2 + y$', { size: 19 }), L.t(20, L.Y0 + 240, 'answer: ' + L.num(x * x + y, p % 1 < 0.02 || p % 1 > 0.98 ? 0 : 1), { size: 22, b: 1, c: L.BLUE }))]; }; });
A('um1l1_two', 330, [
  'The function $(−y, x)$ at the point (2, 1): the output is (−1, 2).',
  'Left: draw the output as an arrow that starts at the point. Right: let the point travel to (−1, 2).',
  'Left: an arrow at every point, a vector field. Right: every point travels, a quarter turn.',
], L => { const g = x0 => L.graph({ x: [-3.3, 3.3], y: [-3.3, 3.3], at: [x0, 26, 270, 270], sx: 1, sy: 1 }), G1 = g(20), G2 = g(370); return p => { const a = L.ease(Math.min(1, p)), b = L.ease(Math.max(0, Math.min(1, p - 1))), w = a * Math.PI / 2, u = b * Math.PI / 2, rot = v => (x, y) => [x * Math.cos(v) - y * Math.sin(v), x * Math.sin(v) + y * Math.cos(v)], P = rot(w)(2, 1);
  return [L.t(155, L.Y0 + 10, 'as a vector field', { size: 16, a: 'middle', c: L.T2 }), L.t(505, L.Y0 + 10, 'as a movement', { size: 16, a: 'middle', c: L.T2 }), G1.axes(), G2.axes(), b > 0 ? FIELD(L, G1, (x, y) => [-y, x], [-3, 3], [-3, 3], 7, { grow: b, k: 0.95 }) : null, a > 0 ? G1.arr([2, 1], [2 - a, 1 + 2 * a], L.RED, 3.4) : null, G1.pt(2, 1, L.TX, '(2, 1)', { dx: 8, dy: 18 }), GRID(L, G2, rot(p > 1 ? u : 0), [-2, 2], [-2, 2], { n: 4, op: p > 1 ? 0.8 : 0.25 }), G2.pt(2, 1, L.T2, '(2, 1)', { dx: 8, dy: 18 }), G2.pt(P[0], P[1], L.RED, a > 0.98 ? '(−1, 2)' : null, { dx: -20, dy: -14, r: 7 })]; }; });
// ---------- 1.2 vectors and matrices ----------
A('um1l2_dot', 285, [
  'Arrow $a$ has length 2, arrow $b$ has length 3. Both point to the right: $a · b = 2 · 3 = 6$.',
  'Turned by 60°. Half of $a$ still points along $b$: $a · b = 6 · cos 60° = 3$.',
  'A right angle. Nothing of $a$ points along $b$: $a · b = 0$.',
  'Turned further, the shadow lies on the other side. The dot product is negative.',
  'Exactly opposite: $a · b = −6$. Smaller is not possible.',
], L => { const G = L.graph({ x: [-3, 3.6], y: [-0.7, 2.4], at: [20, 10, 420, 197] }), W = [0, 60, 90, 120, 180]; return p => { const i = Math.min(3, Math.floor(p)), d = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), t = d * Math.PI / 180, v = 6 * Math.cos(t), c = v > 0.05 ? L.GREEN : v < -0.05 ? L.ORANGE : L.TX, tip = [2 * Math.cos(t), 2 * Math.sin(t)];
  return [G.axes(), G.seg([0, 0], [tip[0], 0], c, 8), G.arr([0, 0], [3, 0], L.BLUE, 3), G.seg(tip, [tip[0], 0], L.T2, 1.5, 1), G.arr([0, 0], tip, L.RED, 3), G.t(tip[0] + 0.08, tip[1] + 0.15, '$a$', { size: 19, c: L.RED }), G.t(2.6, -0.45, '$b$', { size: 19, c: L.BLUE }), L.t(490, L.Y0 + 60, 'angle: ' + Math.round(d) + '°', { size: 20 }), L.t(490, L.Y0 + 98, 'shadow: ' + L.num(tip[0], 2), { size: 20, c }), L.t(490, L.Y0 + 136, '$a · b$ = ' + L.num(v, 2), { size: 22, c, b: 1 })]; }; });
A('um1l2_grid', 380, [
  'The plane with a square grid. Red is (1, 0), green is (0, 1). The point is (1, 2).',
  'The matrix sends red to its first column (2, 1) and green to its second column (−1, 1).',
  'The point rides along. It is still 1 red + 2 green: (2, 1) + 2(−1, 1) = (0, 3).',
], L => { const G = L.graph({ x: [-6.3, 6.3], y: [-4.2, 4.4], at: [90, 12, 460, 314], sx: 1, sy: 1 }); return p => { const s = L.ease(Math.min(1, p)), f = (x, y) => [x + s * (2 * x - y - x), y + s * (x + y - y)], P = f(1, 2), r = f(1, 0), g = f(0, 1);
  return [GRID(L, G, (x, y) => [x, y], [-2, 2], [-2, 2], { n: 4, c: L.T2, op: 0.25 }), GRID(L, G, f, [-2, 2], [-2, 2], { n: 4 }), G.axes(), G.arr([0, 0], r, L.RED, 4), G.arr([0, 0], g, L.GREEN, 4), L.show(p, 2, G.seg([0, 0], [2, 1], L.RED, 2, 1), G.arr([2, 1], [1, 2], L.GREEN, 3), G.arr([1, 2], [0, 3], L.GREEN, 3)), G.pt(P[0], P[1], L.ORANGE, p < 0.02 ? '(1, 2)' : p >= 1 ? '(0, 3)' : null, { dx: 12, size: 17 })]; }; });
// ---------- 1.3 graphs, slices, contour maps ----------
A('um1l3_slice', 350, [
  'The saddle $z = x^2 − y^2$ and the wall $y = 0$. The cut is the parabola $z = x^2$.',
  'The wall slides to $y = 1$. The cut is $z = x^2 − 1$: the same parabola, one lower.',
  'At $y = 2$ the cut is $z = x^2 − 4$. The slice shows how the output depends on $x$ alone.',
], L => { const f = (x, y) => x * x - y * y, S = SPACE(L, { x: [-2, 2], y: [-2, 2], z: [-4, 4], at: [10, 0, 370, 285], turn: -35 }), G = L.graph({ x: [-2.3, 2.3], y: [-4.4, 4.6], at: [430, 16, 230, 250], sx: 1, sy: 1, yl: 'z' }); return p => { const c = Math.min(2, p); return [S.draw([S.floor(), S.surf(f, { n: 18, op: 0.55 }), S.face([[-2, c, -4], [2, c, -4], [2, c, 4], [-2, c, 4]], L.T2, 0.16), S.cur(t => [t, c, f(t, c)], -2, 2, L.RED, 4, { lift: 3 })]), G.axes(), G.f(x => x * x, L.T2, { d: 1, w: 1.4 }), G.f(x => x * x - c * c, L.RED, { a: -2, b: 2, w: 3.4 }), G.t(-2.2, 4.9, 'slice at $y$ = ' + L.num(c, 1), { size: 17, c: L.RED })]; }; });
A('um1l3_flood', 350, [
  'The bowl $x^2 + y^2$ is empty. Water starts to run in.',
  'The water stands at height 1. The shoreline is a circle with radius 1.',
  'Height 2. The radius is $√2 ≈ 1.41$. The shore moved only 0.41.',
  'Height 3: radius 1.73. The bowl is steeper there, so the lines come closer.',
  'Height 4: radius 2. Four shorelines, one contour map.',
], L => { const S = SPACE(L, { x: [-2.4, 2.4], y: [-2.4, 2.4], z: [0, 5], at: [10, 0, 360, 285], tilt: 30 }), G = L.graph({ x: [-2.6, 2.6], y: [-2.6, 2.6], at: [420, 12, 250, 250], sx: 1, sy: 1 }); return p => { const z = Math.max(0.001, p), r = Math.sqrt(z), disc = Array.from({ length: 48 }, (_, i) => CIR(r, z)(i / 48 * TAU)); return [S.draw([S.floor(), S.psurf((u, v) => [u * Math.cos(v), u * Math.sin(v), u * u], [0, 2.23], [0, TAU], { n: 10, m: 36, op: 0.45 }), S.face(disc, L.BLUE, 0.45, { lift: 1 }), S.cur(CIR(r, z), 0, TAU, L.BLUE, 3.4, { lift: 3 })]), G.axes(), ...[1, 2, 3, 4].filter(k => k <= p + 0.01).map(k => h('g', { key: k }, LEVELS(L, G, BOWL, [-2.6, 2.6], [-2.6, 2.6], [k], { c: L.T2 }), G.t(Math.sqrt(k) * 0.707 + 0.03, Math.sqrt(k) * 0.707 + 0.06, String(k), { size: 15 }))), h('circle', { key: 'c', cx: G.X(0), cy: G.Y(0), r: G.X(r) - G.X(0), fill: L.BLUE, fillOpacity: 0.15, stroke: L.BLUE, strokeWidth: 3 })]; }; });
// ---------- 1.4 curves, surfaces, fields ----------
A('um1l4_spiral', 360, [
  '$t = 0$. The arrow $(t cos t, t sin t)$ has length 0. The beetle sits at the origin.',
  '$t = 1.57$, a quarter turn. The arrow has length 1.57 and points straight up.',
  '$t = 3.14$, half a turn. The arrow is twice as long.',
  '$t = 6.28$, a full turn. The trail of the tip is a spiral.',
], L => { const G = L.graph({ x: [-6.6, 7.2], y: [-5.6, 3], at: [20, 10, 448, 280], sx: 2, sy: 2 }), W = [0, Math.PI / 2, Math.PI, TAU]; return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), P = s => [s * Math.cos(s), s * Math.sin(s)], n = 120, d = Array.from({ length: n + 1 }, (_, k) => { const e = P(t * k / n); return (k ? 'L' : 'M') + G.X(e[0]).toFixed(1) + ' ' + G.Y(e[1]).toFixed(1); }).join(''), e = P(t); return [G.axes(), h('path', { key: 'p', d, fill: 'none', stroke: L.RED, strokeWidth: 3 }), G.arr([0, 0], e, L.BLUE, 2.6), G.pt(e[0], e[1], L.RED), L.t(520, L.Y0 + 70, '$t$ = ' + L.num(t, 2), { size: 22, b: 1 }), L.t(520, L.Y0 + 110, 'point:', { size: 18 }), L.t(520, L.Y0 + 138, '(' + L.num(e[0], 2) + ', ' + L.num(e[1], 2) + ')', { size: 20, c: L.RED })]; }; });
A('um1l4_torus', 330, [
  'A small circle with radius 1. Its center is 3 away from the $z$-axis. Here $t = 0$ and $s$ runs.',
  'Now $t$ grows. The circle is carried around the axis and leaves a surface behind.',
  'Half way: $t = π$.',
  '$t = 2π$. The surface is closed. It is a torus, the skin of a doughnut.',
], L => { const S = SPACE(L, { x: [-4.2, 4.2], y: [-4.2, 4.2], z: [-2, 2], scale: [1, 1, 0.48], at: [90, 0, 520, 270], tilt: 34 }), W = [0, 1.6, Math.PI, TAU]; return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)); return [S.draw([S.axes(), t > 0.01 ? S.psurf(TOR, [0, t], [0, TAU], { n: Math.max(2, Math.ceil(t * 6)), m: 16, c: [143, 187, 224] }) : null, S.cur(s => TOR(t, s), 0, TAU, L.RED, 4, { lift: 0.12 }), S.seg([0, 0, 0], [3 * Math.cos(t), 3 * Math.sin(t), 0], L.ORANGE, 2.6), S.pt([3 * Math.cos(t), 3 * Math.sin(t), 0], L.ORANGE, null, { r: 4 })]), L.t(560, L.Y0 + 40, '$t$ = ' + L.num(t, 2), { size: 20 })]; }; });
A('um1l4_flow', 360, [
  'The field $(−y, x)$. Eight leaves lie on the water.',
  'Each leaf follows the arrows. All of them turn around the origin.',
  'The leaves do not get closer and do not drift apart: the water only turns.',
  'Another field: $(x, y)$. All arrows point away from the origin.',
  'The leaves drift outward and away from each other: the water flows apart.',
], L => { const G = L.graph({ x: [-3, 3], y: [-3, 3], at: [180, 8, 300, 300], sx: 1, sy: 1 }), Q = [0, 1, 2, 3, 4, 5, 6, 7]; return p => { const two = p >= 2.5, F = two ? (x, y) => [x, y] : (x, y) => [-y, x], T = Math.min(2, p) * 0.9; return [G.axes(), h('g', { key: 'f', opacity: Math.min(1, Math.abs(p - 2.5) * 2) }, FIELD(L, G, F, [-3, 3], [-3, 3], 9, { max: 4.2 })), ...Q.map(i => { const r = i % 2 ? 2.2 : 1.2, a = i * Math.PI / 4 + (two ? 0 : T), k = two ? 0.62 * Math.exp(Math.max(0, p - 3) * 0.72) : 1; return h('g', { key: 'l' + i, opacity: Math.min(1, Math.abs(p - 2.5) * 2) }, G.pt(r * k * Math.cos(a), r * k * Math.sin(a), i % 2 ? L.ORANGE : L.GREEN, null, { r: 7 })); })]; }; });
// ---------- 1.5 transformations ----------
A('um1l5_line', 300, [
  'The number line. Each number will move to its output $x^2 − 3$.',
  'Halfway. The movement itself has no meaning. Only start and goal count.',
  'Arrived. $−2$ and 2 both sit on 1: the line is folded at 0.',
  'Between 0 and 1 the line kept its length 1. Between 2 and 3 it is stretched to length 5.',
], L => { const X = v => 60 + (v + 4) * 52, y0 = L.Y0 + 60, y1 = L.Y0 + 190; return p => { const s = L.ease(Math.min(1, p / 2)), y = y0 + (y1 - y0) * s, pos = v => v + s * (v * v - 3 - v), C = v => v < 0 ? L.RED : v > 0 ? L.BLUE : L.GREEN, off = v => v < 0 ? -9 * s : 9 * s, pts = Array.from({ length: 121 }, (_, i) => -3 + i / 20); const path = q => 'M' + q.map(v => X(pos(v)).toFixed(1) + ' ' + (y + off(v)).toFixed(1)).join('L');
  return [L.arr([X(-4), y0], [X(4), y0], L.T2, 1.2), L.arr([X(-4), y1], [X(7.4), y1], L.AX, 1.4), ...Array.from({ length: 11 }, (_, i) => i - 4).map(v => h('g', { key: 'k' + v }, L.ln([X(v), y1 - 4], [X(v), y1 + 4], L.AX, 1.2), L.t(X(v), y1 + 34, String(v).replace('-', '−'), { a: 'middle', size: 14, c: L.T2 }))), h('path', { key: 'a', d: path(pts.filter(v => v <= 0)), stroke: L.RED, strokeWidth: 4, fill: 'none' }), h('path', { key: 'b', d: path(pts.filter(v => v >= 0)), stroke: L.BLUE, strokeWidth: 4, fill: 'none' }), ...[-3, -2, -1, 0, 1, 2, 3].map(v => h('g', { key: 'p' + v }, L.dot([X(pos(v)), y + off(v)], C(v)), L.t(X(pos(v)), y + off(v) + (v > 0 ? (s > 0.5 ? -12 : -14) : v < 0 && s > 0.5 ? -12 : -14), String(v).replace('-', '−'), { a: 'middle', size: 15, c: C(v), op: v < 0 && s > 0.6 ? 0 : 1 }))), L.show(p, 3, h('rect', { key: 'r1', x: X(-3), y: y1 + 40, width: X(-2) - X(-3), height: 9, fill: L.GREEN }), h('rect', { key: 'r2', x: X(1), y: y1 + 40, width: X(6) - X(1), height: 9, fill: L.ORANGE }))]; }; });
A('um1l5_plane', 380, [
  'A square grid. The matrix with the columns (1, 1) and (−1, 1) starts to move it.',
  'The grid is turned and larger, but all lines are straight, parallel and evenly spaced.',
  'Back to the start, now with $(x + 0.2y^2, y + 0.2x^2)$.',
  'The lines bend. This transformation is not linear.',
  'The small orange square is still almost a parallelogram. Near one point a matrix is enough.',
], L => { const G = L.graph({ x: [-4.2, 5.4], y: [-3.6, 4.4], at: [130, 8, 384, 320], sx: 1, sy: 1 }); return p => { const lin = p <= 1.5, s = lin ? (p <= 1 ? L.ease(p) : L.ease(Math.max(0, 1 - 2 * (p - 1)))) : L.ease(Math.max(0, Math.min(1, p - 2))), f = lin ? (x, y) => [x + s * (-y), y + s * x] : (x, y) => [x + s * 0.2 * y * y, y + s * 0.2 * x * x], sq = []; [[0, 0, 1, 0], [1, 0, 0, 1], [1, 1, -1, 0], [0, 1, 0, -1]].forEach(e => { for (let k = 0; k < 8; k++) sq.push(G.P(...f(1 + 0.25 * (e[0] + e[2] * k / 8), 1 + 0.25 * (e[1] + e[3] * k / 8)))); });
  return [GRID(L, G, (x, y) => [x, y], [-2, 2], [-2, 2], { n: 8, c: L.T2, op: 0.22 }), G.axes(), GRID(L, G, f, [-2, 2], [-2, 2], { n: 8 }), p > 1.5 ? L.poly(sq, L.ORANGE, 0.65, L.ORANGE) : null]; }; });
// ---------- 1.6 build a curve ----------
A('um1l6_loopy', 255, [
  'First only the circle: $(cos t, sin t)$. The point starts at (1, 0).',
  'Now the center moves steadily to the right, 3 units for each loop.',
  'After one loop, at $t = 2π$, the point is at (4, 0).',
  'Four loops, $t = 8π$. The point is at (13, 0). Circle + push = loopy curve.',
], L => { const G = L.graph({ x: [-1.6, 14.4], y: [-1.7, 1.7], at: [16, 40, 660, 140], sx: 1, sy: 1 }), k = 3 / TAU, W = [0, 3, TAU, 4 * TAU]; return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), P = s => [Math.cos(s) + k * s, Math.sin(s)], n = Math.max(2, Math.ceil(t * 14)), d = Array.from({ length: n + 1 }, (_, j) => { const e = P(t * j / n); return (j ? 'L' : 'M') + G.X(e[0]).toFixed(1) + ' ' + G.Y(e[1]).toFixed(1); }).join(''), e = P(t); return [G.axes(), h('circle', { key: 'c', cx: G.X(k * t), cy: G.Y(0), r: G.X(1) - G.X(0), fill: 'none', stroke: L.BLUE, strokeWidth: 2, strokeDasharray: '5 4' }), h('path', { key: 'p', d, fill: 'none', stroke: L.RED, strokeWidth: 3 }), G.arr([0, 0], [k * t, 0], L.GREEN, 3), G.arr([k * t, 0], e, L.BLUE, 2.6), G.pt(e[0], e[1], L.RED), L.t(30, L.Y0 + 18, '$t$ = ' + L.num(t, 2) + '     push: ' + L.num(k * t, 2), { size: 18 })]; }; });
