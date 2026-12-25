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
A('um1l2_cross', 350, [
  '$a$ has length 2, $b$ has length 1.5, and they make a right angle. The area is 3, so $a × b$ is 3 long.',
  'The angle shrinks to 30°. The parallelogram gets flat: area 2 · 1.5 · sin 30° = 1.5.',
  'At 0° both arrows lie on one line. No area, and the cross product is the zero vector.',
  'Now $b$ is on the other side of $a$. The right hand turns over, and the arrow points down.',
], L => { const S = SPACE(L, { x: [-1, 2.6], y: [-1.7, 1.9], z: [-3, 3], scale: [1, 1, 0.5], at: [36, 0, 410, 290], tilt: 20, turn: -50 }), W = [90, 30, 0, -60]; return p => { const i = Math.min(2, Math.floor(p)), d = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), t = d * Math.PI / 180, b = [1.5 * Math.cos(t), 1.5 * Math.sin(t), 0], z = 3 * Math.sin(t), c = z >= 0 ? L.GREEN : L.ORANGE;
  return [S.draw([S.floor(), S.face([[0, 0, 0], [2, 0, 0], [2 + b[0], b[1], 0], b], L.BLUE, 0.3), S.arr([0, 0, 0], [2, 0, 0], L.RED, 3.4, '$a$', { dx: 4, dy: 18 }), S.arr([0, 0, 0], b, L.BLUE, 3.4, '$b$', { dx: 8, dy: -6 }), Math.abs(z) > 0.06 ? S.arr([0, 0, 0], [0, 0, z], c, 4, '$a × b$', { dx: -58, dy: 4 }) : S.pt([0, 0, 0], L.TX, null, { r: 6 })]), L.t(470, L.Y0 + 70, 'angle: ' + Math.round(d).toString().replace('-', '−') + '°', { size: 20 }), L.t(470, L.Y0 + 108, 'area: ' + L.num(Math.abs(z), 2), { size: 20, c: L.BLUE }), L.t(470, L.Y0 + 146, 'arrow: ' + L.num(Math.abs(z), 2) + (Math.abs(z) < 0.02 ? '' : z > 0 ? ' up' : ' down'), { size: 20, c })]; }; });
A('um1l2_det', 330, [
  'The columns are (2, 0) and (0, 1.5). The rectangle has area 3, and the determinant is 3.',
  'Push the green tip to the right. Base and height stay, so the area stays 3.',
  'Lower the green arrow to (1.5, 0.75). The height is halved, and so is the area: 1.5.',
  'Both arrows lie on one line. The determinant is 0: the whole plane is squashed.',
  'Green has crossed the red line. Now you turn right to get from red to green: the determinant is −1.5.',
], L => { const G = L.graph({ x: [-0.7, 4], y: [-1.2, 2], at: [20, 8, 400, 272], sx: 1, sy: 1 }), W = [[0, 1.5], [1, 1.5], [1.5, 0.75], [1.5, 0], [1.5, -0.75]]; return p => { const i = Math.min(3, Math.floor(p)), t = L.ease(Math.min(1, p - i)), g = [0, 1].map(k => L.lerp(W[i][k], W[i + 1][k], t)), d = 2 * g[1], c = d > 0.02 ? L.GREEN : d < -0.02 ? L.ORANGE : L.TX;
  return [G.axes(), L.poly([G.P(0, 0), G.P(2, 0), G.P(2 + g[0], g[1]), G.P(g[0], g[1])], c, 0.25, c), G.arr([0, 0], [2, 0], L.RED, 4), G.arr([0, 0], g, L.GREEN, 4), L.t(460, L.Y0 + 60, 'red: (2, 0)', { size: 19, c: L.RED }), L.t(460, L.Y0 + 92, 'green: (' + L.num(g[0], 2) + ', ' + L.num(g[1], 2) + ')', { size: 19, c: L.GREEN }), L.t(460, L.Y0 + 140, 'determinant: ' + L.num(d, 2), { size: 21, b: 1, c })]; }; });
// ---------- 1.3 graphs, slices, contour maps ----------
A('um1l3_walk', 350, [
  'Three axes. The goal is the point (3, 2, 4).',
  'The first number: 3 along the $x$-axis.',
  'The second number: 2 parallel to the $y$-axis. Here is the shadow, (3, 2, 0).',
  'The third number: 4 straight up. You have arrived.',
  'Turn the picture. The point stays above its shadow, whatever the view.',
], L => p => { const S = SPACE(L, { x: [0, 4], y: [0, 4], z: [0, 5], at: [120, 0, 440, 290], tilt: 24, turn: -50 + (p > 3 ? 55 * L.ease(Math.min(1, p - 3)) : 0) }), a = L.ease(Math.min(1, p)), b = L.ease(Math.max(0, Math.min(1, p - 1))), c = L.ease(Math.max(0, Math.min(1, p - 2)));
  return [S.draw([S.floor(), a > 0 ? S.seg([0, 0, 0], [3 * a, 0, 0], L.RED, 5) : null, b > 0 ? S.seg([3, 0, 0], [3, 2 * b, 0], L.GREEN, 5) : null, c > 0 ? S.seg([3, 2, 0], [3, 2, 4 * c], L.BLUE, 5) : null, b >= 1 ? S.pt([3, 2, 0], L.T2, '(3, 2, 0)', { dx: 10, dy: 18, r: 5 }) : null, S.pt([3 * a, 2 * b, 4 * c], L.ORANGE, c >= 1 ? '(3, 2, 4)' : null, { dx: 12, dy: -8, r: 7 })])]; });
A('um1l3_slice', 350, [
  'The saddle $z = x^2 − y^2$ and the wall $y = 0$. The cut is the parabola $z = x^2$.',
  'The wall slides to $y = 1$. The cut is $z = x^2 − 1$: the same parabola, one lower.',
  'At $y = 2$ the cut is $z = x^2 − 4$. The slice shows how the output depends on $x$ alone.',
], L => { const f = (x, y) => x * x - y * y, S = SPACE(L, { x: [-2, 2], y: [-2, 2], z: [-4, 4], at: [10, 0, 370, 285], turn: -35 }), G = L.graph({ x: [-2.3, 2.3], y: [-4.4, 4.6], at: [430, 34, 230, 240], sx: 1, sy: 1, yl: 'z' }); return p => { const c = Math.min(2, p); return [S.draw([S.floor(), S.surf(f, { n: 18, op: 0.55 }), S.face([[-2, c, -4], [2, c, -4], [2, c, 4], [-2, c, 4]], L.T2, 0.16), S.cur(t => [t, c, f(t, c)], -2, 2, L.RED, 4, { lift: 3 })]), G.axes(), G.f(x => x * x, L.T2, { d: 1, w: 1.4 }), G.f(x => x * x - c * c, L.RED, { a: -2, b: 2, w: 3.4 }), G.t(-2.2, 5.5, 'slice at $y$ = ' + L.num(c, 1), { size: 17, c: L.RED })]; }; });
A('um1l3_wave', 350, [
  'The surface $z = y sin x$ and the wall $y = 2$. The slice is $2 sin x$, a wave of height 2.',
  'The wall slides to $y = 1$. The slice is $sin x$: the same wave, half as high.',
  'At $y = 0$ the slice is $0$ for every $x$. The wave has disappeared.',
  'At $y = −1$ the wave comes back, upside down: $−sin x$.',
], L => { const f = (x, y) => y * Math.sin(x), S = SPACE(L, { x: [0, TAU], y: [-3, 3], z: [-3, 3], at: [0, 0, 400, 285], turn: -62, tilt: 28, scale: [1.3, 1, 0.75] }), G = L.graph({ x: [0, 6.6], y: [-2.5, 2.6], at: [430, 26, 240, 230], sx: 1, sy: 1, yl: 'z' }), W = [2, 1, 0, -1]; return p => { const i = Math.min(2, Math.floor(p)), c = L.lerp(W[i], W[i + 1], Math.min(1, p - i)); return [S.draw([S.floor(), S.surf(f, { n: 24, op: 0.55 }), S.face([[0, c, -3], [TAU, c, -3], [TAU, c, 3], [0, c, 3]], L.T2, 0.16), S.cur(t => [t, c, f(t, c)], 0, TAU, L.RED, 4, { lift: 3 })]), G.axes(), G.f(x => Math.sin(x), L.T2, { d: 1, w: 1.4, a: 0, b: TAU }), G.f(x => c * Math.sin(x), L.RED, { a: 0, b: TAU, w: 3.4 }), G.t(1.2, 2.75, 'slice at $y$ = ' + L.num(c, 1).replace('-', '−'), { size: 17, c: L.RED })]; }; });
A('um1l3_flood', 350, [
  'The bowl $x^2 + y^2$ is empty. Water starts to run in.',
  'The water stands at height 1. The shoreline is a circle with radius 1.',
  'Height 2. The radius is $√2 ≈ 1.41$. The shore moved only 0.41.',
  'Height 3: radius 1.73. The bowl is steeper there, so the lines come closer.',
  'Height 4: radius 2. Four shorelines, one contour map.',
], L => { const S = SPACE(L, { x: [-2.4, 2.4], y: [-2.4, 2.4], z: [0, 5], at: [10, 0, 360, 285], tilt: 30 }), G = L.graph({ x: [-2.6, 2.6], y: [-2.6, 2.6], at: [420, 12, 250, 250], sx: 1, sy: 1 }); return p => { const z = Math.max(0.001, p), r = Math.sqrt(z), disc = Array.from({ length: 48 }, (_, i) => CIR(r, z)(i / 48 * TAU)); return [S.draw([S.floor(), S.psurf((u, v) => [u * Math.cos(v), u * Math.sin(v), u * u], [0, 2.23], [0, TAU], { n: 10, m: 36, op: 0.45 }), S.face(disc, L.BLUE, 0.45, { lift: 1 }), S.cur(CIR(r, z), 0, TAU, L.BLUE, 3.4, { lift: 3 })]), G.axes(), ...[1, 2, 3, 4].filter(k => k <= p + 0.01).map(k => h('g', { key: k }, LEVELS(L, G, BOWL, [-2.6, 2.6], [-2.6, 2.6], [k], { c: L.T2 }), G.t(Math.sqrt(k) * 0.707 + 0.03, Math.sqrt(k) * 0.707 + 0.06, String(k), { size: 15 }))), h('circle', { key: 'c', cx: G.X(0), cy: G.Y(0), r: G.X(r) - G.X(0), fill: L.BLUE, fillOpacity: 0.15, stroke: L.BLUE, strokeWidth: 3 })]; }; });
// ---------- 1.4 curves, surfaces, fields ----------
A('um1l4_spiral', 360, [
  '$t = 0$. The arrow has length 0. The beetle sits at the origin.',
  '$t = 1.57$, a quarter turn. The arrow has length 0.5 and points straight up.',
  '$t = 3.14$, half a turn. The arrow has length 1 and points to the left.',
  '$t = 6.28$, a full turn. Length 2, to the right. The trail of the tip is a spiral.',
], L => { const G = L.graph({ x: [-2.2, 2.4], y: [-1.87, 1], at: [20, 10, 448, 280], sx: 1, sy: 1 }), W = [0, Math.PI / 2, Math.PI, TAU]; return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), P = s => [s / Math.PI * Math.cos(s), s / Math.PI * Math.sin(s)], n = 120, d = Array.from({ length: n + 1 }, (_, k) => { const e = P(t * k / n); return (k ? 'L' : 'M') + G.X(e[0]).toFixed(1) + ' ' + G.Y(e[1]).toFixed(1); }).join(''), e = P(t); return [G.axes(), h('path', { key: 'p', d, fill: 'none', stroke: L.RED, strokeWidth: 3 }), G.arr([0, 0], e, L.BLUE, 2.6), G.pt(e[0], e[1], L.RED), L.t(520, L.Y0 + 70, '$t$ = ' + L.num(t, 2), { size: 22, b: 1 }), L.t(520, L.Y0 + 104, 'length: ' + L.num(t / Math.PI, 2), { size: 18, c: L.BLUE }), L.t(520, L.Y0 + 144, 'point:', { size: 18 }), L.t(520, L.Y0 + 172, '(' + L.num(e[0], 2) + ', ' + L.num(e[1], 2) + ')', { size: 20, c: L.RED })]; }; });
A('um1l4_speed', 330, [
  'Three beetles start together at (1, 0).',
  '$t = 2.1$. Blue walks evenly. Red is twice as fast. Green starts slowly.',
  '$t = 4.2$. Red is on its second lap. Green catches up with blue.',
  '$t = 6.28$. All are back at the start. Three walks, one circle.',
], L => { const G = L.graph({ x: [-1.45, 1.45], y: [-1.25, 1.25], at: [30, 10, 302, 260], sx: 1, sy: 1 }), F = [['blue: $(cos t, sin t)$', t => t, L.BLUE, 1], ['red: $(cos 2t, sin 2t)$', t => 2 * t, L.RED, 1.09], ['green: slow, then fast', t => t * t / TAU, L.GREEN, 0.91]]; return p => { const t = Math.min(3, p) / 3 * TAU; return [G.axes(), h('circle', { key: 'c', cx: G.X(0), cy: G.Y(0), r: G.X(1) - G.X(0), fill: 'none', stroke: L.AX, strokeWidth: 1.4, strokeDasharray: '4 4' }), ...F.map(([n, g, c, r], i) => { const a = Math.min(TAU, g(t)), m = Math.max(2, Math.ceil(a * 12)), d = Array.from({ length: m + 1 }, (_, k) => (k ? 'L' : 'M') + G.X(r * Math.cos(a * k / m)).toFixed(1) + ' ' + G.Y(r * Math.sin(a * k / m)).toFixed(1)).join(''); return h('g', { key: 'b' + i }, h('path', { d, fill: 'none', stroke: c, strokeWidth: 2.6 }), G.pt(r * Math.cos(g(t)), r * Math.sin(g(t)), c, null, { r: 7 }), L.t(390, L.Y0 + 100 + 34 * i, n, { size: 18, c })); }), L.t(390, L.Y0 + 50, '$t$ = ' + L.num(t, 2), { size: 22, b: 1 })]; }; });
A('um1l4_torus', 330, [
  'A small circle with radius 2. Its center is 5 away from the $z$-axis. Here $t = 0$ and $s$ runs.',
  'Now $t$ grows. The circle is carried around the axis and leaves a surface behind.',
  'Half way: $t = π$.',
  '$t = 2π$. The surface is closed. It is a torus, the skin of a doughnut.',
], L => { const S = SPACE(L, { x: [-7.2, 7.2], y: [-7.2, 7.2], z: [-3, 3], scale: [1, 1, 0.417], at: [90, 0, 520, 270], tilt: 34 }), W = [0, 1.6, Math.PI, TAU]; const TOR = (t, s) => [(5 + 2 * Math.cos(s)) * Math.cos(t), (5 + 2 * Math.cos(s)) * Math.sin(t), 2 * Math.sin(s)]; return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)); return [S.draw([S.axes(), t > 0.01 ? S.psurf(TOR, [0, t], [0, TAU], { n: Math.max(2, Math.ceil(t * 6)), m: 16, c: [143, 187, 224] }) : null, S.cur(s => TOR(t, s), 0, TAU, L.RED, 4, { lift: 0.12 }), S.seg([0, 0, 0], [5 * Math.cos(t), 5 * Math.sin(t), 0], L.ORANGE, 2.6), S.pt([5 * Math.cos(t), 5 * Math.sin(t), 0], L.ORANGE, null, { r: 4 })]), L.t(560, L.Y0 + 40, '$t$ = ' + L.num(t, 2), { size: 20 })]; }; });
A('um1l4_attach', 370, [
  'The field is $F(x, y) = (−y, x)$. We ask at the place (2, 1).',
  'The output is (−1, 2). Draw it as an arrow from the origin.',
  'A vector may start anywhere. Move it to its place.',
  'The same at three more places: each place gets its own arrow.',
  'Now at every point of a grid, all arrows shortened. That is the vector field.',
], L => { const G = L.graph({ x: [-3.6, 3.6], y: [-3.3, 3.3], at: [20, 8, 360, 330], sx: 1, sy: 1 }), Q = [[2, 1], [-1, 2], [-2, -1], [1, -2]]; return p => { const b = L.ease(Math.max(0, Math.min(1, p - 1))), full = Math.max(0, Math.min(1, p - 3)), a = L.ease(Math.min(1, p)); return [G.axes(), full < 1 ? h('g', { key: 'one', opacity: 1 - full }, a > 0 ? G.arr([2 * b, b], [2 * b - a, b + 2 * a], L.BLUE, 3.4) : null, ...Q.slice(1).map((q, i) => { const g = L.ease(Math.max(0, Math.min(1, (p - 2) * 1.6 - 0.2 * i))); return g > 0 ? h('g', { key: 'q' + i }, G.arr(q, [q[0] - q[1] * g, q[1] + q[0] * g], L.BLUE, 3.4), G.pt(q[0], q[1], L.RED)) : null; }), G.pt(2, 1, L.RED, '(2, 1)', { dx: 10, dy: 18 })) : null, full > 0 ? h('g', { key: 'all', opacity: full }, FIELD(L, G, (x, y) => [-y, x], [-3.5, 3.5], [-3.5, 3.5], 7, { grow: full })) : null, L.t(420, L.Y0 + 70, 'place: (2, 1)', { size: 19, c: L.RED }), L.show(p, 1, L.t(420, L.Y0 + 104, 'arrow: (−1, 2)', { size: 19, c: L.BLUE })), L.show(p, 2, L.t(420, L.Y0 + 138, 'tip: (2 − 1, 1 + 2) = (1, 3)', { size: 19 }))]; }; });
A('um1l4_flow', 360, [
  'The field $(−y, x)$. Eight leaves lie on the water.',
  'Each leaf follows the arrows. All of them turn around the origin.',
  'The leaves do not get closer and do not drift apart: the water only turns.',
  'Another field: $(x, y)$. All arrows point away from the origin.',
  'The leaves drift outward and away from each other: the water flows apart.',
], L => { const G = L.graph({ x: [-3, 3], y: [-3, 3], at: [180, 8, 300, 300], sx: 1, sy: 1 }), Q = [0, 1, 2, 3, 4, 5, 6, 7]; return p => { const two = p >= 2.5, F = two ? (x, y) => [x, y] : (x, y) => [-y, x], T = Math.min(2, p) * 0.9; return [G.axes(), h('g', { key: 'f', opacity: Math.min(1, Math.abs(p - 2.5) * 2) }, FIELD(L, G, F, [-3, 3], [-3, 3], 9, { max: 4.2 })), ...Q.map(i => { const r = i % 2 ? 2.2 : 1.2, a = i * Math.PI / 4 + (two ? 0 : T), k = two ? 0.62 * Math.exp(Math.max(0, p - 3) * 0.72) : 1; return h('g', { key: 'l' + i, opacity: Math.min(1, Math.abs(p - 2.5) * 2) }, G.pt(r * k * Math.cos(a), r * k * Math.sin(a), i % 2 ? L.ORANGE : L.GREEN, null, { r: 7 })); })]; }; });
// ---------- 1.5 transformations ----------
A('um1l5_line', 300, [
  'The number line. Each number will move to its output $x^2 − 2$.',
  'Halfway. The movement itself has no meaning. Only start and goal count.',
  'Arrived. $−2$ and 2 both sit on 2: the line is folded at 0.',
  'Between 0 and 1 the line kept its length 1. Between 2 and 3 it is stretched to length 5.',
], L => { const X = v => 60 + (v + 4) * 52, y0 = L.Y0 + 60, y1 = L.Y0 + 190; return p => { const s = L.ease(Math.min(1, p / 2)), y = y0 + (y1 - y0) * s, pos = v => v + s * (v * v - 2 - v), C = v => v < 0 ? L.RED : v > 0 ? L.BLUE : L.GREEN, off = v => v < 0 ? -9 * s : 9 * s, pts = Array.from({ length: 121 }, (_, i) => -3 + i / 20); const path = q => 'M' + q.map(v => X(pos(v)).toFixed(1) + ' ' + (y + off(v)).toFixed(1)).join('L');
  return [L.arr([X(-4), y0], [X(4), y0], L.T2, 1.2), L.arr([X(-4), y1], [X(7.9), y1], L.AX, 1.4), ...Array.from({ length: 12 }, (_, i) => i - 4).map(v => h('g', { key: 'k' + v }, L.ln([X(v), y1 - 4], [X(v), y1 + 4], L.AX, 1.2), L.t(X(v), y1 + 34, String(v).replace('-', '−'), { a: 'middle', size: 14, c: L.T2 }))), h('path', { key: 'a', d: path(pts.filter(v => v <= 0)), stroke: L.RED, strokeWidth: 4, fill: 'none' }), h('path', { key: 'b', d: path(pts.filter(v => v >= 0)), stroke: L.BLUE, strokeWidth: 4, fill: 'none' }), ...[-3, -2, -1, 0, 1, 2, 3].map(v => h('g', { key: 'p' + v }, L.dot([X(pos(v)), y + off(v)], C(v)), L.t(X(pos(v)), y + off(v) + (v > 0 ? (s > 0.5 ? -12 : -14) : v < 0 && s > 0.5 ? -12 : -14), String(v).replace('-', '−'), { a: 'middle', size: 15, c: C(v), op: v < 0 && s > 0.6 ? 0 : 1 }))), L.show(p, 3, h('rect', { key: 'r1', x: X(-2), y: y1 + 40, width: X(-1) - X(-2), height: 9, fill: L.GREEN }), h('rect', { key: 'r2', x: X(2), y: y1 + 40, width: X(7) - X(2), height: 9, fill: L.ORANGE }))]; }; });
A('um1l5_wrap', 330, [
  'The piece of the number line from 0 to $2π$, with four colored marks.',
  'On the way. The function only counts at the end.',
  'Arrived: $(2 cos t, sin t)$. The line lies once around the ellipse.',
  'The next piece, from $2π$ to $4π$, would lie on top of it. $2π$ sits where 0 sits.',
], L => { const G = L.graph({ x: [-3.5, 3.5], y: [-1.5, 1.9], at: [30, 14, 560, 262], sx: 1, sy: 1 }), M = [[0, L.GREEN, '0'], [Math.PI / 2, L.RED, 'π/2'], [Math.PI, L.PURPLE, 'π'], [3 * Math.PI / 2, L.BLUE, '3π/2'], [TAU, L.TX, '2π']]; return p => { const s = L.ease(Math.min(1, p / 2)), f = t => [L.lerp(t - Math.PI, 2 * Math.cos(t), s), L.lerp(1.6, Math.sin(t), s)], d = Array.from({ length: 91 }, (_, k) => { const e = f(TAU * k / 90); return (k ? 'L' : 'M') + G.X(e[0]).toFixed(1) + ' ' + G.Y(e[1]).toFixed(1); }).join(''); return [h('g', { key: 'a', opacity: s }, G.axes()), h('path', { key: 'd', d, fill: 'none', stroke: L.T2, strokeWidth: 4 }), ...M.map(([t, c, n], i) => { const e = f(t), o = i === 0 ? [L.lerp(0, 26, s), L.lerp(-14, 24, s)] : i === 4 ? [L.lerp(0, 28, s), -14] : i === 3 ? [L.lerp(0, 24, s), L.lerp(-14, 26, s)] : i === 1 ? [L.lerp(0, 24, s), -14] : [L.lerp(0, -20, s), -14]; return h('g', { key: 'm' + i }, G.pt(e[0], e[1], c, null, { r: i === 4 ? 5 : 8 }), L.t(G.X(e[0]) + o[0], G.Y(e[1]) + o[1], n, { size: 17, c, a: 'middle' })); })]; }; });
A('um1l5_plane', 380, [
  'A square grid. The matrix with the columns (1, 1) and (−1, 1) starts to move it.',
  'The grid is turned and larger, but all lines are straight, parallel and evenly spaced.',
  'Back to the start, now with $(x + 0.2y^2, y + 0.2x^2)$.',
  'The lines bend. This transformation is not linear.',
  'The small orange square is still almost a parallelogram. Near one point a matrix is enough.',
], L => { const G = L.graph({ x: [-4.2, 5.4], y: [-3.6, 4.4], at: [130, 8, 384, 320], sx: 1, sy: 1 }); return p => { const lin = p <= 1.5, s = lin ? (p <= 1 ? L.ease(p) : L.ease(Math.max(0, 1 - 2 * (p - 1)))) : L.ease(Math.max(0, Math.min(1, p - 2))), f = lin ? (x, y) => [x + s * (-y), y + s * x] : (x, y) => [x + s * 0.2 * y * y, y + s * 0.2 * x * x], sq = []; [[0, 0, 1, 0], [1, 0, 0, 1], [1, 1, -1, 0], [0, 1, 0, -1]].forEach(e => { for (let k = 0; k < 8; k++) sq.push(G.P(...f(1 + 0.25 * (e[0] + e[2] * k / 8), 1 + 0.25 * (e[1] + e[3] * k / 8)))); });
  return [GRID(L, G, (x, y) => [x, y], [-2, 2], [-2, 2], { n: 8, c: L.T2, op: 0.22 }), G.axes(), GRID(L, G, f, [-2, 2], [-2, 2], { n: 8 }), p > 1.5 ? L.poly(sq, L.ORANGE, 0.65, L.ORANGE) : null]; }; });
A('um1l5_bend', 380, [
  'The square grid from 0 to 1.5. Red: the point (1, 1).',
  'After $(x^2 − y^2, 2xy)$: the lines have become parabolas, and (1, 1) sits on (0, 2).',
  'Now the grid in the opposite corner, with the green point (−1, −1).',
  'It lands exactly on top of the first one. Two points, one place: this can’t be undone.',
], L => { const G = L.graph({ x: [-3.2, 3.2], y: [-1.8, 4.7], at: [170, 8, 320, 325], sx: 1, sy: 1 }), F = s => (x, y) => [L.lerp(x, x * x - y * y, s), L.lerp(y, 2 * x * y, s)]; return p => { const a = F(L.ease(Math.min(1, p))), b = F(L.ease(Math.max(0, Math.min(1, p - 2)))), P = a(1, 1), Q = b(-1, -1); return [GRID(L, G, (x, y) => [x, y], [0, 1.5], [0, 1.5], { n: 6, c: L.T2, op: 0.22 }), G.axes(), GRID(L, G, a, [0, 1.5], [0, 1.5], { n: 6 }), G.pt(P[0], P[1], L.RED, p < 0.02 ? '(1, 1)' : p >= 1 && p < 2.9 ? '(0, 2)' : null, { dx: 10, dy: -8 }), L.show(p, 2, GRID(L, G, b, [-1.5, 0], [-1.5, 0], { n: 6, c: L.GREEN, op: p > 1 ? Math.min(0.8, p - 1) : 0 }), G.pt(Q[0], Q[1], L.GREEN, p < 2.05 ? '(−1, −1)' : p >= 3 ? '(1, 1) and (−1, −1)' : null, { dx: 10, dy: p >= 3 ? -8 : 18 }))]; }; });
A('um1l5_roll', 360, [
  'A flat sheet. The red edges are 0 and $2π$ of $s$, the green edges are 0 and $2π$ of $t$.',
  'Roll it up in the $s$-direction until the red edges meet: a tube.',
  'Bend the tube in the $t$-direction until its ends meet: a doughnut.',
], L => { const S = SPACE(L, { x: [-9, 9], y: [-9, 9], z: [-6, 6], scale: [1, 1, 0.667], at: [90, 0, 520, 305], turn: -62, tilt: 26 }); return p => { const a = Math.max(0.02, L.ease(Math.min(1, p))), b = Math.max(0.02, L.ease(Math.max(0, Math.min(1, p - 1)))), k = L.lerp(0.52, 1, b), M = L.lerp(-2, 0, b), f = (t, s) => { const c = 2 + 2 / a * (Math.cos(a * s) - 1), d = 2 / a * Math.sin(a * s), r = 5 / b + c; return [k * (r * Math.cos(b * t) - 5 / b + 5 * b + M), k * r * Math.sin(b * t), k * d]; }, PI = Math.PI;
  return [S.draw([S.psurf(f, [-PI, PI], [-PI, PI], { n: 40, m: 16, c: [143, 187, 224] }), ...[-PI, PI].map(s => S.cur(t => f(t, s), -PI, PI, L.RED, 4, { lift: 0.06 })), ...[-PI, PI].map(t => S.cur(s => f(t, s), -PI, PI, L.GREEN, 4, { lift: 0.06 }))])]; }; });
// ---------- 1.6 build a curve ----------
A('um1l6_turn', 360, [
  'The points $(x, cos x, x^2/4)$ form a curve in space.',
  'Look from straight above. The heights disappear, and you see $y = cos x$.',
  'Look from the side. Now you see the heights: $z = x^2/4$, a parabola.',
], L => { const lp = (a, b, t) => L.lerp(a, b, L.ease(Math.max(0, Math.min(1, t)))); return p => { const turn = p <= 1 ? lp(-40, 0, p) : 0, tilt = p <= 1 ? lp(24, 90, p) : lp(90, 0, p - 1), S = SPACE(L, { x: [-4, 4], y: [-4, 4], z: [0, 4], scale: [1, 1, 0.5], at: [205, 6, 470, 300], size: 142, turn, tilt }); return [S.draw([S.floor({ no: p > 1.02 && p < 1.98 }), S.cur(x => [x, Math.cos(x), 0], -4, 4, L.BLUE, 2.4, { lift: 0 }), p > 1.02 ? null : S.face([[-4, 4, 0], [4, 4, 0], [4, 4, 4], [-4, 4, 4]], L.T2, 0.08, { lift: -9 }), S.cur(x => [x, 4, x * x / 4], -4, 4, L.GREEN, 2.4, { lift: 0 }), S.cur(x => [x, Math.cos(x), x * x / 4], -4, 4, L.RED, 4, { lift: 9, n: 90 })]), L.t(20, L.Y0 + 24, 'red: the curve', { size: 16, c: L.RED }), L.t(20, L.Y0 + 46, 'blue: shadow on the floor', { size: 16, c: L.BLUE }), L.t(20, L.Y0 + 68, 'green: shadow on the wall', { size: 16, c: L.GREEN })]; }; });
A('um1l6_moves', 360, [
  'The dashed circle has radius 5. It is the middle line of the tube.',
  'Move 1: the orange arrow $c$ goes to a point of this circle.',
  'Move 2: the red arrow $d$, length 2, goes on to the skin. When $u$ runs, it draws a small circle.',
  'Now $t$ runs, too. The small circle turns along with the orange arrow and sweeps out the doughnut.',
], L => { const S = SPACE(L, { x: [-7.2, 7.2], y: [-7.2, 7.2], z: [-3, 3], scale: [1, 1, 0.417], at: [40, 0, 560, 305], turn: -40, tilt: 32 }), F = (t, u) => [(5 + 2 * Math.cos(u)) * Math.cos(t), (5 + 2 * Math.cos(u)) * Math.sin(t), 2 * Math.sin(u)]; return p => { const a = L.ease(Math.min(1, p)), b = L.ease(Math.max(0, Math.min(1, p - 1))), c = Math.max(0, Math.min(1, p - 2)), t = c * TAU, u = b * TAU, M = [5 * Math.cos(t), 5 * Math.sin(t), 0];
  return [S.draw([S.axes(), S.cur(CIR(5, 0), 0, TAU, L.T2, 2, { d: 1, n: 120, lift: 0 }), c > 0.004 ? S.psurf(F, [0, t], [0, TAU], { n: Math.max(2, Math.ceil(t * 6)), m: 16, c: [143, 187, 224], op: 0.85 }) : null, a > 0 ? S.arr([0, 0, 0], M.map(v => v * a), L.ORANGE, 4, a >= 1 && c === 0 ? '$c$' : null, { dx: -44, dy: 4, lift: 9 }) : null, b > 0 ? S.cur(w => F(t, w), 0, u, L.RED, 3.4, { lift: 0.12 }) : null, b > 0 ? S.arr(M, F(t, u + 0.9), L.RED, 4, c === 0 && b >= 1 ? '$d$' : null, { dx: 8, dy: -6, lift: 9 }) : null])]; }; });
A('um1l6_loopy', 255, [
  'First only the circle: $(cos t, sin t)$. The point starts at (1, 0).',
  'Now the center moves steadily to the right, 3 units for each loop.',
  'After one loop, at $t = 2π$, the point is at (4, 0).',
  'Four loops, $t = 8π$. The point is at (13, 0). Circle + push = loopy curve.',
], L => { const G = L.graph({ x: [-1.6, 14.4], y: [-1.7, 1.7], at: [16, 40, 660, 140], sx: 1, sy: 1 }), k = 3 / TAU, W = [0, 3, TAU, 4 * TAU]; return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), P = s => [Math.cos(s) + k * s, Math.sin(s)], n = Math.max(2, Math.ceil(t * 14)), d = Array.from({ length: n + 1 }, (_, j) => { const e = P(t * j / n); return (j ? 'L' : 'M') + G.X(e[0]).toFixed(1) + ' ' + G.Y(e[1]).toFixed(1); }).join(''), e = P(t); return [G.axes(), h('circle', { key: 'c', cx: G.X(k * t), cy: G.Y(0), r: G.X(1) - G.X(0), fill: 'none', stroke: L.BLUE, strokeWidth: 2, strokeDasharray: '5 4' }), h('path', { key: 'p', d, fill: 'none', stroke: L.RED, strokeWidth: 3 }), G.arr([0, 0], [k * t, 0], L.GREEN, 3), G.arr([k * t, 0], e, L.BLUE, 2.6), G.pt(e[0], e[1], L.RED), L.t(30, L.Y0 + 18, '$t$ = ' + L.num(t, 2) + '     push: ' + L.num(k * t, 2), { size: 18 })]; }; });
