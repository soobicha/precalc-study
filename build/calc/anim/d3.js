// Calculus 2, unit 3: step animations. at: [left, top (below the caption), width, height]
H('FIELD', (L, G, m, xs, ys, len, skip) => { const r = [], ux = Math.abs(G.X(1) - G.X(0)), uy = Math.abs(G.Y(1) - G.Y(0)); xs.forEach((a, i) => ys.forEach((b, j) => { if (skip && skip(a, b, i, j)) return; const q = m(a, b), t = isFinite(q) ? Math.atan2(q * uy, ux) : Math.PI / 2, dx = len * Math.cos(t), dy = len * Math.sin(t), X = G.X(a), Y = G.Y(b); r.push(L.ln([X - dx, Y + dy], [X + dx, Y - dy], L.T2, 2)); })); return r; });
A('ud3l1_coffee', 350, [
  'Coffee: 80 degrees. Room: 20 degrees. The gap is 60, so the rate is −6 degrees per minute.',
  'After 6.9 minutes the gap is 30. The rate is −3.',
  'After 13.9 minutes the gap is 15. The rate is −1.5.',
  'Later the gap is almost 0, and the coffee almost stops cooling.',
], L => { const f = t => 20 + 60 * Math.exp(-t / 10), G = L.graph({ x: [0, 42], y: [0, 92], at: [50, 6, 430, 240], sx: 10, sy: 20, xl: 't', yl: 'T' }), W = [0, 6.93, 13.86, 38];
  return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), g = f(t) - 20, m = -g / 10; return [G.axes(), G.hl(20, L.BLUE), G.t(29, 11, 'room: 20', { size: 15, c: L.BLUE }), G.f(f, L.GRAY, { a: 0, b: 41, w: 1.6, op: .6 }), G.f(f, L.TX, { a: 0, b: t + .01, w: 3 }), g > 2 ? G.arr([t, 20], [t, f(t)], L.ORANGE, 3) : null, G.seg([Math.max(0, t - 4), f(t) - m * (t - Math.max(0, t - 4))], [t + 5, f(t) + m * 5], L.RED, 3), G.pt(t, f(t), L.RED, null, { r: 6 }), L.t(520, L.Y0 + 80, 'gap ' + L.num(g, 0), { size: 20, b: 1, c: L.ORANGE }), L.t(520, L.Y0 + 116, 'rate ' + L.num(m, 1), { size: 20, b: 1, c: L.RED })]; }; });
A('ud3l1_tank', 340, [
  'At the start there is no salt: 100 grams per minute flow in, nothing flows out.',
  'With 1000 grams in the tank, 50 grams per minute flow out. The amount grows by 50.',
  'With 1600 grams: 80 out. The amount grows only by 20.',
  'Near 2000 grams the outflow is as large as the inflow. The amount stays the same.',
], L => p => { const W = [0, 1000, 1600, 1990], i = Math.min(2, Math.floor(p)), s = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), y = L.Y0 + 20, o = .05 * s, k = 2.6, h0 = 190 * s / 2000; return [L.box(40, y, 170, 210, { r: 4, c: L.TX, w: 2.4 }), L.box(42, y + 208 - h0, 166, h0 + .1, { f: L.BLUE, op: .12 + .4 * s / 2000, c: L.BLUE, r: 0, w: .5 }), L.t(125, y + 120, L.num(s, 0) + ' g', { a: 'middle', size: 21, b: 1 }), L.t(260, y + 34, 'in', { size: 19, b: 1, c: L.GREEN }), L.box(310, y + 14, 100 * k, 28, { f: L.GREEN, op: .45, c: L.GREEN, r: 0 }), L.t(318 + 100 * k, y + 34, '100', { size: 18, c: L.GREEN }), L.t(260, y + 90, 'out', { size: 19, b: 1, c: L.RED }), L.box(310, y + 70, o * k + .1, 28, { f: L.RED, op: .45, c: L.RED, r: 0 }), L.t(318 + o * k, y + 90, L.num(o, 0), { size: 18, c: L.RED }), L.t(260, y + 160, 'rate = 100 − ' + L.num(o, 0) + ' = ' + L.num(100 - Number(o.toFixed(0)), 0), { size: 21, b: 1 })]; });
A('ud3l2_test', 365, [
  'Left $y=3x^2$, right $y=x^2+1$. The rule says: slope = $2y/x$.',
  'At $x=1$: left slope 6 and rule 6. Right slope 2, but rule 4.',
  'At $x=1.5$: left 9 and 9. Right 3, but 4.33. Left it fits everywhere, right nowhere.',
], L => { const f = x => 3 * x * x, g = x => x * x + 1, G = L.graph({ x: [0, 1.9], y: [0, 8], at: [40, 6, 270, 190], sx: .5, sy: 2 }), Q = L.graph({ x: [0, 1.9], y: [0, 8], at: [410, 6, 270, 190], sx: .5, sy: 2 }), W = [.5, 1, 1.5];
  return p => { const i = Math.min(1, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), y = L.Y0 + 228, side = (H, F, X0, ok) => { const s = L.D(F, x), r = 2 * F(x) / x, z = 22; return [H.axes(), H.f(F, L.BLUE, { a: 0, w: 3 }), H.line(x, F(x), s, L.GREEN, 2.6, { a: Math.max(0, x - .4), b: x + .4 }), H.pt(x, F(x), L.GREEN, null, { r: 6 }), L.t(X0, y + 17, 'slope', { size: 16, c: L.GREEN }), L.box(X0 + 52, y, s * z, 22, { f: L.GREEN, op: .5, c: L.GREEN, r: 0 }), L.t(X0 + 58 + s * z, y + 17, L.num(s, 2), { size: 16, c: L.GREEN }), L.t(X0, y + 49, 'rule', { size: 16, c: L.ORANGE }), L.box(X0 + 52, y + 32, r * z, 22, { f: L.ORANGE, op: .5, c: L.ORANGE, r: 0 }), L.t(X0 + 58 + r * z, y + 49, L.num(r, 2), { size: 16, c: L.ORANGE })]; };
    return [...side(G, f, 30, 1), ...side(Q, g, 400, 0)]; }; });
A('ud3l2_C', 350, [
  '$C=-0.6$. At $x=0$ the height is 0.4. The rule $y-x$ gives the slope 0.4.',
  '$C=0$: the straight line. Height 1, slope 1.',
  '$C=0.6$: height 1.6, slope 1.6. Every $C$ fits.',
], L => { const G = L.graph({ x: [-2.2, 2.4], y: [-2, 5], at: [40, 6, 400, 250], sx: 1, sy: 1 });
  return p => { const C = -.6 + .6 * p, f = x => x + 1 + C * Math.exp(x); return [G.axes(), ...[-.6, -.3, .3, .6].map(c => G.f(x => x + 1 + c * Math.exp(x), L.GRAY, { w: 1.4, op: .5 })), G.f(x => x + 1, L.GRAY, { w: 1.4, op: .5 }), G.f(f, L.BLUE, { w: 3.2 }), G.line(0, 1 + C, 1 + C, L.RED, 3, { a: -.7, b: .7 }), G.pt(0, 1 + C, L.RED, null, { r: 6 }), L.t(490, L.Y0 + 70, '$C=' + L.num(C, 2) + '$', { size: 20, b: 1, c: L.BLUE }), L.t(490, L.Y0 + 108, '$y-x=' + L.num(1 + C, 2) + '$', { size: 19 }), L.t(490, L.Y0 + 142, 'slope ' + L.num(1 + C, 2), { size: 19, b: 1, c: L.RED })]; }; });
A('ud3l3_iso', 385, [
  'The equation is slope = $x-y$. The field is still empty.',
  'On $y=x$ the slope is 0. All marks on this line are horizontal.',
  'On $y=x-1$ the slope is 1.',
  'On $y=x+1$ the slope is −1.',
  'The other lines in the same way: 2, 3 below, −2, −3 above.',
], L => { const G = L.graph({ x: [-2.4, 2.4], y: [-2.4, 2.4], at: [40, 6, 300, 300], sx: 1, sy: 1 }), X = [-2, -1.5, -1, -.5, 0, .5, 1, 1.5, 2], one = (c, m, col, k) => { const r = []; X.forEach((x, i) => { const y = x - c; if (Math.abs(y) < 2.05) { const e = Math.max(0, Math.min(1, m * 4 - i * .33)); if (e > .02) { const t = Math.atan(c), dx = 13 * Math.cos(t) * e, dy = 13 * Math.sin(t) * e, a = G.X(x), b = G.Y(y); r.push(L.ln([a - dx, b + dy], [a + dx, b - dy], col, k)); } } }); return r; };
  return p => [G.axes(), L.show(p, 1, G.line(0, 0, 1, L.GREEN, 1.4, { d: 1 })), L.show(p, 2, G.line(0, -1, 1, L.BLUE, 1.4, { d: 1 })), L.show(p, 3, G.line(0, 1, 1, L.RED, 1.4, { d: 1 })), ...one(0, L.seg(p, 1), L.GREEN, 4), ...one(1, L.seg(p, 2), L.BLUE, 4), ...one(-1, L.seg(p, 3), L.RED, 4), ...[2, 3, -2, -3, 1.5, -1.5, .5, -.5, 2.5, -2.5, 3.5, -3.5].flatMap(c => one(c, L.seg(p, 4), L.T2, 2.4)), L.show(p, 1, L.t(400, L.Y0 + 70, '$y=x$: slope 0', { size: 19, b: 1, c: L.GREEN })), L.show(p, 2, L.t(400, L.Y0 + 110, '$y=x-1$: slope 1', { size: 19, b: 1, c: L.BLUE })), L.show(p, 3, L.t(400, L.Y0 + 150, '$y=x+1$: slope −1', { size: 19, b: 1, c: L.RED }))]; });
A('ud3l3_circle', 385, [
  'The field of $-x/y$. Start at (2, 0): the marks there are vertical.',
  'Up and to the left. At (0, 2) the mark is horizontal.',
  'Down again to (−2, 0): vertical.',
  'And back below. The path is a circle.',
], L => { const G = L.graph({ x: [-2.6, 2.6], y: [-2.6, 2.6], at: [40, 6, 300, 300], sx: 1, sy: 1 }), X = [-2.4, -1.8, -1.2, -.6, 0, .6, 1.2, 1.8, 2.4];
  return p => { const t = p < 1 ? Math.PI / 2 * p : p < 2 ? Math.PI / 2 * p : Math.PI + Math.PI * (p - 2), x = 2 * Math.cos(t), y = 2 * Math.sin(t), r = [], n = 80; for (let i = 0; i <= n; i++) r.push(G.P(2 * Math.cos(t * i / n), 2 * Math.sin(t * i / n))); const s = -x / y; return [G.axes(), ...FIELD(L, G, (a, b) => b === 0 ? (a === 0 ? 0 : Infinity) : -a / b, X, X, 10, (a, b) => a === 0 && b === 0), h('polyline', { points: r.map(q => q.join(',')).join(' '), fill: 'none', stroke: L.BLUE, strokeWidth: 3.4 }), G.pt(x, y, L.RED, null, { r: 7 }), L.t(400, L.Y0 + 90, '$x=' + L.num(x, 1) + '$, $y=' + L.num(y, 1) + '$', { size: 19 }), L.t(400, L.Y0 + 126, 'slope ' + (Math.abs(y) < .03 ? 'vertical' : L.num(s, 1)), { size: 19, b: 1, c: L.RED })]; }; });
A('ud3l4_marbles', 385, [
  'Four starts: 4.2, 3.8, 2 and 0. The horizontal lines are the levels 1 and 4.',
  'Between the levels the curves fall. Below 1 the curve rises.',
  'The curve from 4.2 leaves upward. The other three come close to 1.',
], L => { const G = L.graph({ x: [0, 6], y: [-.6, 6.4], at: [40, 6, 420, 300], sx: 1, sy: 1 }), S = [[4.2, L.RED], [3.8, L.ORANGE], [2, L.BLUE], [0, L.PURPLE]], F = s => { const A = (s - 4) / (s - 1); return x => (4 - A * Math.exp(x)) / (1 - A * Math.exp(x)); }, X = [], Y = []; for (let i = .4; i < 5.9; i += .6) X.push(i); for (let j = -.5; j < 6.3; j += .5) Y.push(j);
  return p => { const b = 5.6 * L.ease(Math.min(1, p / 2)); return [G.axes(), h('g', { opacity: .45 }, ...FIELD(L, G, (a, c) => (c - 1) * (c - 4) / 3, X, Y, 9)), G.hl(4, L.T2, { s: 1, w: 2 }), G.hl(1, L.GREEN, { s: 1, w: 2.6 }), L.t(476, G.Y(4) + 5, 'repels', { size: 17, c: L.T2 }), L.t(476, G.Y(1) + 5, 'attracts', { size: 17, b: 1, c: L.GREEN }), ...S.flatMap(([s, c]) => { const f = F(s), e = s > 4 ? Math.min(b, 2.27) : b; return [G.pt(0, s, c, null, { r: 5 }), b > .02 ? G.f(f, c, { a: 0, b: e, w: 3.2 }) : null, G.pt(e, f(e), c, null, { r: 6 })]; })]; }; });
A('ud3l4_bell', 350, [
  'The field of $y′=-xy$. Start at (0, 2): the slope is 0.',
  'To the right the slope is negative: the curve falls, first more and more, then less.',
  'To the left the slope is positive, so the curve comes up from there. The result is a bell.',
], L => { const f = x => 2 * Math.exp(-x * x / 2), G = L.graph({ x: [-3.4, 3.4], y: [-.3, 2.7], at: [40, 6, 560, 250], sx: 1, sy: 1 }), X = [], Y = [0, .4, .8, 1.2, 1.6, 2, 2.4]; for (let i = -3; i < 3.1; i += .5) X.push(i);
  return p => { const a = 3.2 * L.seg(p, 1), b = 3.2 * L.seg(p, 2); return [G.axes(), h('g', { opacity: .6 }, ...FIELD(L, G, (x, y) => -x * y, X, Y, 11)), a > .02 ? G.f(f, L.BLUE, { a: 0, b: a, w: 3.6 }) : null, b > .02 ? G.f(f, L.BLUE, { a: -b, b: 0, w: 3.6 }) : null, p <= 1 ? G.pt(a, f(a), L.RED, null, { r: 7 }) : G.pt(-b, f(b), L.RED, null, { r: 7 })]; }; });
A('ud3l5_walk', 385, [
  'Start at (0, 3). The slope is 0 − 3 = −3.',
  'Step 0.5: the height changes by −3 · 0.5 = −1.5. Now at (0.5, 1.5), slope −0.5.',
  'Next step: −0.25. Now at (1, 1.25), slope 0.75.',
  'Next step: +0.375. Now at (1.5, 1.625), slope 1.375.',
  'Last step: +0.6875. The goal is (2, 2.3125).',
], L => { const m = (x, y) => 2 * x - y, G = L.graph({ x: [0, 2.4], y: [0, 3.5], at: [44, 6, 420, 300], sx: .5, sy: 1 }), R = [[0, 3], [.5, 1.5], [1, 1.25], [1.5, 1.625], [2, 2.3125]], X = [], Y = []; for (let i = .25; i < 2.4; i += .25) X.push(i); for (let j = .25; j < 3.4; j += .25) Y.push(j);
  return p => { const k = Math.min(3, Math.floor(p + 1e-6)), e = p >= 4 ? 1 : p - k, a = R[k], b = R[k + 1], q = [L.lerp(a[0], b[0], e), L.lerp(a[1], b[1], e)], c = p >= 4 ? R[4] : a, s = m(c[0], c[1]); return [G.axes(), h('g', { opacity: .45 }, ...FIELD(L, G, m, X, Y, 10)), ...R.slice(0, k).map((r, i) => G.seg(r, R[i + 1], L.RED, 3.4)), G.seg(a, q, L.RED, 3.4), ...R.slice(0, k + 1).map(r => G.pt(r[0], r[1], L.RED, null, { r: 5 })), G.pt(q[0], q[1], L.RED, null, { r: 7 }), L.t(500, L.Y0 + 70, '$x=' + L.num(c[0], 1) + '$', { size: 19 }), L.t(500, L.Y0 + 102, '$y=' + L.num(c[1], c[1] === 3 ? 0 : 4).replace(/0+$/, '').replace(/^$/, '0') + '$', { size: 19 }), p < 4 ? L.t(500, L.Y0 + 140, 'slope ' + String(s).replace('-', '−'), { size: 19, b: 1, c: L.ORANGE }) : L.t(500, L.Y0 + 140, 'finished', { size: 19, b: 1, c: L.GREEN })]; }; });
A('ud3l5_half', 370, [
  'Step 1: two steps. $y(2)$ is about 2.00. True: 2.68.',
  'Step 0.5: 2.31.',
  'Step 0.25: 2.50.',
  'Step 0.1: 2.61. The path is hard to tell from the curve.',
], L => { const m = (x, y) => 2 * x - y, f = x => 2 * x - 2 + 5 * Math.exp(-x), G = L.graph({ x: [0, 2.4], y: [0, 3.5], at: [44, 6, 420, 280], sx: .5, sy: 1 }), E = n => { const r = [[0, 3]], z = 2 / n; for (let i = 0; i < n; i++) { const [x, y] = r[i]; r.push([x + z, y + z * m(x, y)]); } return r; }, S = [[2, 1], [4, .5], [8, .25], [20, .1]].map(q => [E(q[0]), q[1]]), C = [L.RED, L.ORANGE, L.PURPLE, L.GREEN];
  return p => { const k = Math.round(p); return [G.axes(), G.f(f, L.BLUE, { a: 0, b: 2.3, w: 3 }), ...S.map(([r], i) => { const o = i === k ? 1 : i < k ? .28 : 0; return o ? h('g', { opacity: o }, h('polyline', { points: r.map(q => G.P(q[0], q[1]).join(',')).join(' '), fill: 'none', stroke: C[i], strokeWidth: 3 }), ...r.map(q => G.pt(q[0], q[1], C[i], null, { r: 3.5 }))) : null; }), L.t(500, L.Y0 + 70, 'step ' + S[k][1], { size: 20, b: 1, c: C[k] }), L.t(500, L.Y0 + 104, '$y(2)≈' + L.num(S[k][0][S[k][0].length - 1][1], 2) + '$', { size: 19 }), L.t(500, L.Y0 + 138, 'error ' + L.num(f(2) - S[k][0][S[k][0].length - 1][1], 2), { size: 19 })]; }; });
A('ud3l5_rate', 385, [
  'The valley $L=w^2$. All three walks start at $w=2$.',
  'Rate 0.1: small steps. Each one goes to 0.8 of the old place.',
  'Rate 0.4: after three steps almost at the bottom.',
  'Rate 1.1: each step jumps over the valley and lands higher.',
], L => { const G = L.graph({ x: [-4.6, 4.6], y: [-1, 19], at: [40, 6, 440, 300], sx: 1, sy: 5, xl: 'w', yl: 'L' }), T = [null, [.1, 5, L.ORANGE], [.4, 3, L.GREEN], [1.1, 4, L.RED]], f = w => w * w;
  return p => { const k = Math.min(3, Math.ceil(p - 1e-6)), r = [G.axes(), G.f(f, L.BLUE, { w: 3 })]; if (k < 1) { r.push(G.pt(2, 4, L.RED, null, { r: 7 })); return r; } const [z, n, c] = T[k], e = (p - (k - 1)) * n; let w = 2; for (let i = 0; i < n; i++) { const v = w - 2 * z * w, m = Math.max(0, Math.min(1, e - i)); r.push(G.pt(w, f(w), c, null, { r: 5 })); if (m > .02) r.push(G.arr([w, f(w)], [L.lerp(w, v, m), L.lerp(f(w), f(v), m)], c, 2.6)); if (m < 1) break; w = v; if (i === n - 1) r.push(G.pt(w, f(w), c, null, { r: 6 })); } r.push(L.t(520, L.Y0 + 80, 'rate ' + z, { size: 20, b: 1, c })); r.push(L.t(520, L.Y0 + 114, 'factor ' + L.num(1 - 2 * z, 1), { size: 19 })); return r; }; });
A('ud3l6_C', 360, [
  '$C=0$. Both formulas give the same curve.',
  '$C=1$: inside the root the shape changes. Outside, the curve only moves up.',
  '$C=3$. At $x=1$ left: slope 0.5, rule $x/y=0.5$. Right: slope 1, rule 0.25. Only the left one is a solution.',
], L => { const G = L.graph({ x: [-3, 3], y: [0, 5.6], at: [30, 6, 290, 220], sx: 1, sy: 1 }), Q = L.graph({ x: [-3, 3], y: [0, 5.6], at: [400, 6, 290, 220], sx: 1, sy: 1 }), W = [0, 1, 3];
  return p => { const i = Math.min(1, Math.floor(p)), C = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), f = x => Math.sqrt(x * x + C), g = x => Math.abs(x) + C, y = L.Y0 + 272; const one = (H, F, X0, c, t) => { const s = L.D(F, 1), r = 1 / F(1); return [H.axes(), H.f(F, c, { w: 3.2, n: 240 }), H.line(1, F(1), s, L.GREEN, 2.6, { a: .3, b: 1.9 }), H.pt(1, F(1), L.GREEN, null, { r: 6 }), L.t(X0, y, t, { size: 18, b: 1, c }), L.t(X0, y + 28, 'slope ' + L.num(s, 2) + ',  rule ' + L.num(r, 2), { size: 17 })]; }; return [...one(G, f, 60, L.BLUE, 'C inside'), ...one(Q, g, 430, L.RED, 'C outside'), L.t(330, y, '$C=' + L.num(C, 1) + '$', { size: 17 })]; }; });
A('ud3l6_const', 330, [
  'After integrating, $C$ is added to $x^2$.',
  '$e$ to both sides. The whole right side goes into the exponent.',
  'A sum in the exponent is a product.',
  '$e^C$ is only a number. Call it $C$ again, now with any sign.',
], L => p => { const y = L.Y0 + 40, R = [['ln|$y$|  =  $x^2$ + ', '$C$'], ['|$y$|  =  $e^{x² + C}$', ''], ['|$y$|  =  ', '$e^C$', ' · $e^{x²}$'], ['$y$  =  ', '$C$', ' · $e^{x²}$']]; return R.map((r, i) => L.show(p, i, L.t(150, y + i * 56, r[0], { size: 25 }), r[1] ? L.t(i === 0 ? 300 : i === 2 ? 222 : 212, y + i * 56, r[1], { size: 25, b: 1, c: L.RED }) : null, r[2] ? L.t(i === 2 ? 256 : 236, y + i * 56, r[2], { size: 25 }) : null, L.t(400, y + i * 56, ['added', 'in the exponent', 'a factor', 'a factor, any number'][i], { size: 18, c: L.T2 }))); });
A('ud3l7_blow', 375, [
  'Start: $x=0$, height 0.25.',
  '$x=1$: height 0.33. It looks harmless.',
  '$x=1.7$: height 0.90.',
  '$x=1.9$: height 2.56. The slope is $2xy^2$, and $y^2$ makes it grow faster and faster.',
  '$x=1.96$: height 6.3. The wall at $x=2$ is never reached. The solution ends here.',
], L => { const f = x => 1 / (4 - x * x), G = L.graph({ x: [0, 2.6], y: [0, 7], at: [44, 6, 400, 280], sx: .5, sy: 1 }), W = [0, 1, 1.7, 1.9, 1.96];
  return p => { const i = Math.min(3, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)); return [G.axes(), G.vl(2, L.RED, { w: 2.4 }), G.f(f, L.GRAY, { a: 0, b: 1.963, w: 1.4, op: .5, n: 900 }), x > .01 ? G.f(f, L.BLUE, { a: 0, b: x, w: 3.6, n: 700 }) : null, G.pt(x, f(x), L.BLUE, null, { r: 7 }), L.t(490, L.Y0 + 70, '$x=' + L.num(x, 2) + '$', { size: 20 }), L.t(490, L.Y0 + 104, '$y=' + L.num(f(x), 2) + '$', { size: 20, b: 1, c: L.BLUE }), L.t(490, L.Y0 + 138, 'slope ' + L.num(2 * x * f(x) * f(x), 1), { size: 20, c: L.RED })]; }; });
A('ud3l7_pick', 370, [
  'The family $y^2=x^2+C$ with $C=1$. The point is (0, −3).',
  '$C=9$: now the lower branch goes through the point.',
  'The point has a negative height. So only the lower branch is the solution.',
], L => { const G = L.graph({ x: [-5, 5], y: [-6, 6], at: [40, 6, 380, 290], sx: 2, sy: 2 });
  return p => { const C = 1 + 8 * L.seg(p, 1), o = 1 - .85 * L.seg(p, 2), f = x => Math.sqrt(x * x + C); return [G.axes(), G.f(f, L.BLUE, { w: 3.2, op: o }), G.f(x => -f(x), p > 1.5 ? L.RED : L.BLUE, { w: 3.2 + L.seg(p, 2) }), G.pt(0, -3, L.RED, '(0, −3)', { r: 7, dx: 12, dy: -12, size: 17 }), L.t(470, L.Y0 + 80, '$C=' + L.num(C, 1) + '$', { size: 21, b: 1 }), L.show(p, 2, L.t(470, L.Y0 + 118, 'minus sign', { size: 19, b: 1, c: L.RED }))]; }; });
A('ud3l8_factor', 340, [
  'At the start: 120 mg.',
  'After 5 hours: 60 mg. The factor is 1/2. Lost: 60.',
  'After 10 hours: 30 mg. Again the factor 1/2. Lost: 30.',
  'After 15 hours: 15 mg. Lost only 15, but the factor is the same.',
], L => p => { const V = [120, 60, 30, 15], b = L.Y0 + 235, k = 1.7, r = [L.ln([60, b], [640, b], L.AX, 1.6)]; V.forEach((v, i) => { const m = L.seg(p, i); if (i && p <= i - 1) return; const x = 90 + i * 140, hh = i ? L.lerp(V[i - 1], v, m) : v; if (i) r.push(L.box(x, b - V[i - 1] * k, 70, V[i - 1] * k, { r: 0, c: L.GRAY, w: 1, op: 0 })); r.push(L.box(x, b - hh * k, 70, hh * k, { r: 0, f: L.BLUE, op: .5, c: L.BLUE })); r.push(L.t(x + 35, b - hh * k - 8, L.num(hh, 0), { a: 'middle', size: 18, b: 1, c: L.BLUE })); r.push(L.t(x + 35, b + 22, i * 5 + ' h', { a: 'middle', size: 16, c: L.T2 })); if (i) r.push(L.arr([x - 66, b + 40], [x + 28, b + 40], L.RED, 2), L.t(x - 20, b + 62, '· 1/2', { a: 'middle', size: 17, b: 1, c: L.RED })); }); return r; });
A('ud3l8_log', 370, [
  'Five points: 5, 10, 20, 40, 80. On a normal axis they lie on a bent curve.',
  'Now the height is the logarithm. Doubling is the same step every time.',
  'The points lie on a line. Its slope is $k$ = ln 2 = 0.69.',
], L => { const G = L.graph({ x: [-.2, 4.6], y: [0, 88], at: [60, 6, 430, 270], sx: 1, sy: 20, noy: 1, xl: 't' }), T = [0, 1, 2, 3, 4], f = t => 5 * Math.pow(2, t), yl = v => 8 + (Math.log(v) - Math.log(5)) / Math.log(16) * 72;
  return p => { const e = L.seg(p, 1), H = v => L.lerp(v, yl(v), e), pts = []; for (let t = 0; t <= 4.001; t += .05) pts.push(G.P(t, H(f(t)))); return [G.axes(), h('polyline', { points: pts.map(q => q.join(',')).join(' '), fill: 'none', stroke: L.BLUE, strokeWidth: 3 }), ...T.map(t => G.pt(t, H(f(t)), L.RED, null, { r: 6 })), ...T.map(t => L.t(G.X(-.2) + (e > .5 ? -6 : -6), G.Y(H(f(t))) + 5, e < .98 && e > .02 ? '' : String(f(t)), { a: 'end', size: 14, c: L.T2 })), ...T.map(t => L.ln([G.X(-.2), G.Y(H(f(t)))], [G.X(t), G.Y(H(f(t)))], L.GRAY, 1, { d: 1, op: .6 })), L.show(p, 2, L.t(330, L.Y0 + 190, 'slope ln 2', { size: 19, b: 1, c: L.RED }))]; }; });
A('ud3l9_starts', 370, [
  'Four starts: 5, 60, 150 and 260. The limit is $K=200$.',
  'The two lower ones rise. The small one has not used its room yet and looks exponential.',
  '260 is too much for the surroundings. This one falls.',
  'After some time all are close to 200. The start is forgotten.',
], L => { const G = L.graph({ x: [0, 16.5], y: [0, 285], at: [50, 6, 480, 270], sx: 2, sy: 50, xl: 't', yl: 'P' }), S = [[5, L.PURPLE], [60, L.BLUE], [150, L.GREEN], [260, L.RED]], F = s => t => 200 / (1 + (200 - s) / s * Math.exp(-.5 * t)), W = [0, 4, 8, 16];
  return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)); return [G.axes(), G.hl(200, L.ORANGE, { w: 2.4 }), L.t(G.X(16.5) + 6, G.Y(200) + 5, '$K$', { size: 18, b: 1, c: L.ORANGE }), ...S.flatMap(([s, c]) => [t > .02 ? G.f(F(s), c, { a: 0, b: t, w: 3.2 }) : null, G.pt(t, F(s)(t), c, null, { r: 6 })])]; }; });
A('ud3l9_two', 365, [
  '$P=20$. The rate is 9. Left: a point low on the parabola. Right: the curve is still flat.',
  '$P=100$, half of $K$. Left: the top, rate 25. Right: the steepest place.',
  '$P=180$. The rate is 9 again. The curve gets flat.',
  '$P=198$: the rate is almost 0.',
], L => { const g = q => .5 * q * (1 - q / 200), F = t => 200 / (1 + 9 * Math.exp(-.5 * t)), G = L.graph({ x: [0, 225], y: [0, 30], at: [44, 6, 270, 240], sx: 50, sy: 10, xl: 'P', yl: 'rate' }), Q = L.graph({ x: [0, 15], y: [0, 225], at: [410, 6, 260, 240], sx: 3, sy: 50, xl: 't', yl: 'P' }), W = [0, 4.394, 8.789, 13.6];
  return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), P = F(t), s = g(P); return [G.axes(), G.f(g, L.BLUE, { a: 0, b: 200, w: 3 }), G.seg([P, 0], [P, s], L.RED, 3), G.pt(P, s, L.RED, null, { r: 7 }), Q.axes(), Q.hl(200, L.ORANGE), Q.f(F, L.BLUE, { a: 0, b: 14.6, w: 3 }), Q.line(t, P, s, L.GREEN, 3, { a: Math.max(0, t - 1.6), b: t + 1.6 }), Q.pt(t, P, L.RED, null, { r: 7 }), L.t(120, L.Y0 + 290, '$P=' + L.num(P, 0) + '$', { size: 20, b: 1 }), L.t(240, L.Y0 + 290, 'rate ' + L.num(s, 1), { size: 20, b: 1, c: L.RED })]; }; });
A('ud3l9_logit', 370, [
  'The share $p=P/K$ as an S-curve: 0.12, 0.27, 0.5, 0.73, 0.88.',
  'Now the height is the logit ln($p$ / (1 − $p$)): −2, −1, 0, 1, 2.',
  'A straight line. Its slope is $r=0.5$. This is the line of logistic regression.',
], L => { const T = [-4, -2, 0, 2, 4], s = t => 1 / (1 + Math.exp(-.5 * t)), G = L.graph({ x: [0, 9.4], y: [-3, 3], at: [70, 6, 430, 280], sx: 2, noy: 1, xl: 't' }), a = q => (q - .5) * 5.4;
  return p => { const e = L.seg(p, 1), H = t => L.lerp(a(s(t)), .5 * t, e), pts = []; for (let t = -4.4; t <= 4.9; t += .1) pts.push(G.P(t + 4.4, H(t))); return [G.axes(), h('polyline', { points: pts.map(q => q.join(',')).join(' '), fill: 'none', stroke: L.BLUE, strokeWidth: 3.2 }), ...T.map(t => G.pt(t + 4.4, H(t), L.RED, e < .02 ? L.num(s(t), 2) : e > .98 ? L.num(.5 * t, 0) : null, { r: 6, dx: 10, dy: 20, size: 17 })), L.t(535, L.Y0 + 60, e < .5 ? 'share $p$' : 'logit of $p$', { size: 19, b: 1, c: L.BLUE })]; }; });
