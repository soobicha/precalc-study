// ---------- 2.8 where a wave starts; which half of the lap ----------
A('u2l8_starts', 330, [
  'One point walks around the unit circle. Its left-right position is the cosine, its height is the sine. The inside, $x$, says how far it has walked.',
  'One lap for the cosine: it starts at the top, $1$, goes down to $-1$ and comes back. The cycle is complete at $2π$.',
  'The same lap for the sine: it starts at the midline, goes up first, then down. It is complete at $2π$ too: the period is the same.',
  'A minus sign in front of the cosine turns the wave over: it starts at the bottom and goes up first.',
  'A minus sign in front of the sine: still the midline at the start, but down first. The period has not changed.',
], L => { const G = L.graph({ x: [0, 6.8], y: [-1.3, 1.3], at: [330, 24, 370, 270], nox: 1, sy: 1 }), C = [150, L.Y0 + 160], R = 92, W = 2 * Math.PI;
  return p => { const k = Math.max(1, Math.min(4, Math.ceil(p - 1e-6))), u = p <= 0 ? 0 : L.seg(p, k) * W, fs = [x => Math.cos(x), x => Math.sin(x), x => -Math.cos(x), x => -Math.sin(x)], f = fs[k - 1], c = k % 2 ? L.BLUE : L.RED, q = [C[0] + R * Math.cos(u), C[1] - R * Math.sin(u)], x = k % 2;
    return [h('circle', { cx: C[0], cy: C[1], r: R, fill: 'none', stroke: L.AX, strokeWidth: 1.4 }), L.ln([C[0] - R - 18, C[1]], [C[0] + R + 18, C[1]], L.AX, 1), L.ln([C[0], C[1] - R - 18], [C[0], C[1] + R + 18], L.AX, 1),
      L.ln(C, q, L.TX, 2.2), x ? L.ln([C[0], C[1]], [q[0], C[1]], L.BLUE, 5) : L.ln([q[0], C[1]], q, L.RED, 5), L.dot(q, L.TX, 7),
      G.axes(), L.ln(G.P(W, -1.2), G.P(W, 1.2), L.GREEN, 1.4, { d: 1 }), L.t(G.X(W), G.Y(-1.3) + 14, '$2π$', { a: 'middle', c: L.GREEN, size: 15 }), L.t(G.X(Math.PI), G.Y(-1.3) + 14, '$π$', { a: 'middle', c: L.T2, size: 15 }),
      k > 2 ? G.f(fs[k - 3], L.GRAY, { a: 0, b: W, d: 1, w: 1.6 }) : null, p > 0 ? G.f(f, c, { a: 0, b: Math.max(u, .01), w: 3 }) : null, p > 0 ? G.pt(0, f(0), L.TX) : null, p > 0 ? G.pt(u, f(u), c, '', { r: 7 }) : null,
      L.t(G.X(3.4), L.Y0 + 14, p > 0 ? ['cos $x$', 'sin $x$', '−cos $x$', '−sin $x$'][k - 1] : '', { c, b: 1, size: 19, a: 'middle' }), L.t(20, L.Y0 + 312, p > 0 ? `$x$ = ${L.num(u, 2)}   output = ${L.num(f(u), 2)}` : '', { size: 17 })]; }; });
A('u2l8_halves', 330, [
  'The lake: $L(d) = 2.4 + 0.6$ cos$(2πd/365)$, $d$ days after April 1. Question: when does the level first pass $2.2$ m on its way up?',
  'Day $0$ is the top, $3$ m. In the first half of the lap the level can only fall. It passes $2.2$ m on day $111$: the calculator’s angle, $1.91$.',
  'The bottom, $1.8$ m, comes after half a year. This is where the answers of cos⁻¹ end: it never gives an angle beyond $π$.',
  'In the second half the level rises. It passes $2.2$ m on day $254$: the partner, $2π - 1.91 ≈ 4.37$.',
  '“On the way up” asks for the second half of the lap, so the partner is the answer: day $254$.',
], L => { const G = L.graph({ x: [0, 385], y: [1.6, 3.1], at: [330, 20, 370, 270], sx: 100, sy: .4, xl: 'd', yl: 'L' }), C = [150, L.Y0 + 150], R = 92, K = 365 / 2 / Math.PI, f = d => 2.4 + .6 * Math.cos(d / K), a = Math.acos(-1 / 3), P = (t, r) => [C[0] + (r || R) * Math.cos(t), C[1] - (r || R) * Math.sin(t)];
  return p => { const u = p <= 1 ? a * L.seg(p, 1) : p <= 2 ? L.lerp(a, Math.PI, L.seg(p, 2)) : p <= 3 ? L.lerp(Math.PI, 2 * Math.PI - a, L.seg(p, 3)) : 2 * Math.PI - a, d = u * K, q = P(u), vx = C[0] - R / 3;
    return [h('circle', { cx: C[0], cy: C[1], r: R, fill: 'none', stroke: L.AX, strokeWidth: 1.4 }), L.ln([C[0] - R - 18, C[1]], [C[0] + R + 18, C[1]], L.AX, 1), L.ln([C[0], C[1] - R - 14], [C[0], C[1] + R + 14], L.AX, 1), L.ln([vx, C[1] - R - 8], [vx, C[1] + R + 8], L.ORANGE, 1.4, { d: 1 }), L.t(vx - 4, C[1] + R + 26, 'cos = $-1/3$', { c: L.ORANGE, size: 14, a: 'middle' }),
      L.t(C[0] + 8, C[1] - R - 22, 'first half: falling', { c: L.BLUE, size: 15, a: 'middle' }), L.show(p, 3, L.t(C[0] + 8, C[1] + R + 48, 'second half: rising', { c: L.GREEN, size: 15, a: 'middle' })),
      G.axes(), G.hl(2.2, L.ORANGE, { w: 1.6 }), L.t(G.X(385), G.Y(2.2) - 7, '$2.2$ m', { c: L.ORANGE, size: 14, a: 'end' }), G.f(f, L.GRAY, { a: 0, b: 365, w: 1.4, d: 1 }), G.f(f, L.BLUE, { a: 0, b: Math.max(.5, Math.min(d, 182.5)), w: 3 }), d > 182.5 ? G.f(f, L.GREEN, { a: 182.5, b: d, w: 3 }) : null,
      L.ln(C, q, L.TX, 2.2), L.dot(q, L.TX, 7), G.pt(d, f(d), L.TX, '', { r: 7 }), p > .98 ? h('g', {}, L.dot(P(a), L.BLUE, 6), G.pt(a * K, 2.2, L.BLUE), L.t(G.X(a * K) - 8, G.Y(2.2) + 20, 'day $111$', { c: L.BLUE, size: 15, a: 'end' })) : null,
      p > 2.98 ? h('g', {}, L.dot(P(2 * Math.PI - a), L.GREEN, 6), G.pt(365 - a * K, 2.2, L.GREEN), L.t(G.X(365 - a * K) + 12, G.Y(2.2) + 20, 'day $254$', { c: L.GREEN, size: 15 })) : null, L.show(p, 4, h('circle', { cx: G.X(365 - a * K), cy: G.Y(2.2), r: 13, fill: 'none', stroke: L.GREEN, strokeWidth: 3 })),
      L.t(20, L.Y0 + 318, `day ${L.num(d, 0)}   inside = ${L.num(u, 2)}   level = ${L.num(f(d), 2)} m`, { size: 17 })]; }; });
