// Calculus 3, unit 4: integrating multivariable functions
H('TAU', 6.283185307179586);
// strips of a curtain between the floor and f along r(t), a <= t <= b
H('CURTAIN', (S, r, f, a, b, c, o) => { const n = Math.max(1, Math.ceil(48 * (b - a) / ((o && o.full) || (b - a)))), out = []; if (b - a < 1e-4) return out; for (let i = 0; i < n; i++) { const p = r(a + (b - a) * i / n), q = r(a + (b - a) * (i + 1) / n); out.push(S.face([[p[0], p[1], 0], [q[0], q[1], 0], [q[0], q[1], f(q[0], q[1])], [p[0], p[1], f(p[0], p[1])]], c, (o && o.op) || 0.55, {})); } return out; });
// ---------- 4.1 curtain ----------
A('um4l1_curtain', 390, [
  'A quarter circle on the floor. Above it is the surface $z = xy$.',
  'The curtain grows. Up to here the area is 0.125.',
  'Half of the way: the curtain is highest here.',
  'The whole curtain. Its area is $0.5$.',
], L => { const f = (x, y) => x * y, r = t => [Math.cos(t), Math.sin(t)], S = SPACE(L, { x: [0, 1.25], y: [0, 1.25], z: [0, 1], at: [40, 0, 420, 325], turn: 48, scale: [1, 1, 0.8] }), W = [0, Math.PI / 6, Math.PI / 4, Math.PI / 2]; return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), c = [Math.cos(t), Math.sin(t)]; return [S.draw([S.floor(), S.axes(), S.surf(f, { n: 12, op: 0.25 }), ...CURTAIN(S, r, f, 0, t, L.BLUE, { full: Math.PI / 2, op: 0.65 }), S.cur(u => [...r(u), 0], 0, Math.PI / 2, L.TX, 3, { lift: 3 }), t > 0.01 ? S.cur(u => [...r(u), f(...r(u))], 0, t, L.BLUE, 3.4, { lift: 3 }) : null, S.seg([...c, 0], [...c, f(...c)], L.ORANGE, 3, { lift: 4 }), S.pt([...c, 0], L.ORANGE, null, { lift: 6, r: 7 })]), L.t(480, L.Y0 + 110, 'height ' + L.num(f(...c), 3), { size: 19, c: L.ORANGE }), L.t(480, L.Y0 + 150, 'area ' + L.num(Math.sin(t) * Math.sin(t) / 2, 3), { size: 23, c: L.BLUE, b: 1 })]; }; });
// ---------- 4.2 length ----------
A('um4l2_length', 380, [
  'The curve $(t^2, t − t^3/3)$ starts at the origin. The speed at the start is 1.',
  '$t = 1$. The way so far is 1.33 long. The speed is 2.',
  '$t = 2$. The way is 4.67 long, the speed is 5.',
  '$t = 3$. The way is 12 long, just as large as the area under the speed curve.',
], L => { const G = L.graph({ x: [-0.5, 9.8], y: [-6.8, 2], at: [10, 10, 350, 310], sx: 2, sy: 2 }), V = L.graph({ x: [0, 3.4], y: [0, 11], at: [420, 40, 240, 230], sx: 1, sy: 2, xl: 't', yl: 'speed' }), r = t => [t * t, t - t * t * t / 3], v = t => 1 + t * t; return p => { const t = Math.min(3, p), q = r(t), poly = []; for (let i = 0; i <= 40; i++) poly.push(G ? V.P(t * i / 40, v(t * i / 40)).join(',') : ''); const c = (a, b) => { let d = ''; for (let i = 0; i <= 80; i++) { const z = G.P(...r(a + (b - a) * i / 80)); d += (i ? 'L' : 'M') + z[0].toFixed(1) + ' ' + z[1].toFixed(1); } return d; }; return [G.axes(), h('path', { key: 'a', d: c(0, 3), fill: 'none', stroke: L.T2, strokeWidth: 1.3 }), h('path', { key: 'b', d: c(0, Math.max(0.001, t)), fill: 'none', stroke: L.BLUE, strokeWidth: 4 }), G.pt(q[0], q[1], L.ORANGE, null, { r: 7 }), V.axes(), h('polygon', { key: 'p', points: [V.P(0, 0).join(','), ...poly, V.P(t, 0).join(',')].join(' '), fill: L.BLUE, fillOpacity: 0.3 }), V.f(v, L.BLUE, { a: 0, b: 3, w: 2.6 }), V.pt(t, v(t), L.ORANGE), L.t(420, L.Y0 + 310, 'way so far ' + L.num(t + t * t * t / 3, 2), { size: 20, c: L.BLUE, b: 1 })]; }; });
// ---------- 4.3 help from the wind ----------
A('um4l3_walk', 390, [
  'The field $(−y, x)$. The point starts at (1, 0) and walks counterclockwise.',
  'One round: the wind pushed from behind all the way. The sum is 2π ≈ 6.28.',
  'The field $(x, y)$ blows straight out, across the way. The sum stays 0.',
  'The field $(1, 0)$. On the upper half the wind blows against you: the sum falls.',
  'On the lower half it helps. In the end the sum is 0 again.',
], L => { const F = [(x, y) => [-y, x], (x, y) => [x, y], () => [1, 0]], I = [t => t, () => 0, t => Math.cos(t) - 1], G = L.graph({ x: [-1.8, 1.8], y: [-1.8, 1.8], at: [20, 10, 320, 320], nox: 1, noy: 1 }), V = L.graph({ x: [0, 6.6], y: [-2.6, 7], at: [410, 30, 250, 250], sx: 9, sy: 2, xl: 'way' }); return p => { const k = p < 1.02 ? 0 : p < 2.02 ? 1 : 2, t = Math.min(1, k === 0 ? p : k === 1 ? p - 1 : (p - 2) / 2) * TAU, x = Math.cos(t), y = Math.sin(t), w = F[k](x, y); return [FIELD(L, G, F[k], [-1.8, 1.8], [-1.8, 1.8], 8, { c: L.T2, op: 0.5 }), h('circle', { key: 'c', cx: G.X(0), cy: G.Y(0), r: G.X(1) - G.X(0), fill: 'none', stroke: L.TX, strokeWidth: 2.4 }), G.arr([x, y], [x - y * 0.6, y + x * 0.6], L.BLUE, 3.4), G.arr([x, y], [x + w[0] * 0.6, y + w[1] * 0.6], L.RED, 3.4), G.pt(x, y, L.ORANGE, null, { r: 7 }), V.axes(), t > 0.01 ? V.f(I[k], L.ORANGE, { a: 0, b: t, w: 4 }) : null, V.pt(t, I[k](t), L.ORANGE), L.t(410, L.Y0 + 310, 'sum ' + L.num(I[k](t), 2), { size: 21, c: L.ORANGE, b: 1 }), L.t(20, L.Y0 + 350, 'blue: step, red: wind', { size: 14, c: L.T2 })]; }; });
// ---------- 4.4 endless stairs ----------
A('um4l4_stairs', 390, [
  'Two fields, one circle. Left the gradient field $(x, 2y)$, right the turning field $(−y, x)$.',
  'Half a round. On the left the sum is back at 0, on the right it is π.',
  'One round: left 0, right 2π. The start and the end are the same place.',
  'Two rounds: left 0, right 4π. On the right you gain without end.',
], L => { const F = [(x, y) => [x, 2 * y], (x, y) => [-y, x]], I = [t => 0.5 * Math.sin(t) * Math.sin(t), t => t], GG = [0, 1].map(i => L.graph({ x: [-1.7, 1.7], y: [-1.7, 1.7], at: [30 + i * 350, 5, 190, 190], nox: 1, noy: 1 })), VV = [0, 1].map(i => L.graph({ x: [0, 13], y: [0, 13.4], at: [30 + i * 350, 215, 260, 125], sx: 99, sy: 4, xl: 'way' })), W = [0, 0.5, 1, 2]; return p => { const i0 = Math.min(2, Math.floor(p)), t = L.lerp(W[i0], W[i0 + 1], Math.min(1, p - i0)) * TAU, x = Math.cos(t), y = Math.sin(t); return [0, 1].map(k => h('g', { key: 'k' + k }, FIELD(L, GG[k], F[k], [-1.7, 1.7], [-1.7, 1.7], 7, { c: L.T2, op: 0.5 }), h('circle', { cx: GG[k].X(0), cy: GG[k].Y(0), r: GG[k].X(1) - GG[k].X(0), fill: 'none', stroke: L.TX, strokeWidth: 2.2 }), GG[k].pt(x, y, L.ORANGE, null, { r: 6 }), VV[k].axes(), t > 0.01 ? VV[k].f(I[k], k ? L.RED : L.GREEN, { a: 0, b: t, w: 3.4 }) : null, L.t(235 + k * 350, L.Y0 + 110, 'sum ' + L.num(I[k](t), 2), { size: 18, c: k ? L.RED : L.GREEN, b: 1 }))); }; });
