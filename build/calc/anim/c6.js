// Calculus 1, unit 6: step animations (c6-1 to c6-16). at: [left, top (below the caption), width, height]
A('uc6l1_fill', 350, [
  'The rate rises from 0 to 6 liters per minute. At the start the tank is empty.',
  'After 2 minutes: the triangle has the area 1.2. So 1.2 liters have come out.',
  'After 5 minutes: area 7.5. That is only a quarter of the final amount.',
  'After 10 minutes: area 30. There are 30 liters in the tank.',
], L => { const G = L.graph({ x: [0, 11], y: [0, 7], at: [40, 8, 340, 236], sx: 2, sy: 2, xl: 't', yl: 'rate' }), W = [0, 2, 5, 10];
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), a = 0.3 * x * x, k = a / 30, y0 = L.Y0 + 244, H = 190; return [G.axes(), x > 0.02 ? G.area(t => 0.6 * t, 0, x, L.BLUE, 0.25) : null, G.f(t => 0.6 * t, L.BLUE, { a: 0, b: 10, w: 3 }), G.seg([x, 0], [x, 0.6 * x], L.RED, 2.4), G.pt(x, 0.6 * x, L.RED, null, { r: 6 }), h('rect', { key: 'w', x: 470, y: y0 - H * k, width: 100, height: H * k, fill: L.BLUE, fillOpacity: 0.3 }), L.ln([470, y0], [570, y0], L.TX, 3), L.ln([470, y0], [470, y0 - 214], L.TX, 3), L.ln([570, y0], [570, y0 - 214], L.TX, 3), L.t(520, y0 - H * k - 10, L.num(a, 1) + ' liters', { a: 'middle', size: 19, b: 1, c: L.BLUE }), L.t(430, L.Y0 + 266, 'rate now: ' + L.num(0.6 * x, 1) + ' liters per minute', { size: 15, c: L.RED })]; }; });
A('uc6l1_pieces', 340, [
  'How many patients arrive in 9 hours? Cut the region where the graph has a corner.',
  'The first triangle: ½ · 4 · 12 = 24.',
  'The rectangle: 3 · 12 = 36. Together 60.',
  'The last triangle: ½ · 2 · 12 = 12. Together 72.',
], L => { const G = L.graph({ x: [0, 10], y: [0, 14], at: [44, 6, 400, 230], sx: 1, sy: 4, xl: 't', yl: 'rate' }), S = [[[0, 0], [4, 0], [4, 12]], [[4, 0], [7, 0], [7, 12], [4, 12]], [[7, 0], [9, 0], [7, 12]]], C = [L.BLUE, L.GREEN, L.ORANGE], N = [24, 36, 12], T = [[2.7, 3], [5.5, 5.6], [7.62, 3]];
  return p => [G.axes(), ...S.map((s, i) => { const m = L.seg(p, i + 1); return m > 0.02 ? h('g', { key: i, opacity: m }, L.poly(s.map(q => G.P(q[0], q[1])), C[i], 0.25, C[i]), G.t(T[i][0], T[i][1], '' + N[i], { a: 'middle', size: 20, b: 1, c: C[i] })) : null; }), G.seg([0, 0], [4, 12], L.TX, 3), G.seg([4, 12], [7, 12], L.TX, 3), G.seg([7, 12], [9, 0], L.TX, 3), L.t(476, L.Y0 + 110, 'sum: ' + L.num(24 * L.seg(p, 1) + 36 * L.seg(p, 2) + 12 * L.seg(p, 3), 0), { size: 24, b: 1 })]; });
// ---------- 6.2 Riemann sums ----------
A('uc6l2_kinds', 360, [
  'Left ends: the left upper corners lie on the curve. Sum 11, too small.',
  'Right ends: the right upper corners lie on the curve. Sum 19, too large.',
  'The middle: a bit too much on one side, a bit too little on the other. Sum 14.5.',
  'Trapezoids: join the points. Sum 15. The exact area is 14.67.',
], L => { const f = x => x * x / 2 + 1, G = L.graph({ x: [0, 4.8], y: [0, 10], at: [40, 8, 370, 256], sx: 1, sy: 2 }), S = [11, 19, 14.5, 15];
  return p => { const i = Math.min(2, Math.floor(p)), m = Math.min(1, p - i), k = [0, 1, 0.5][Math.min(2, i)], k2 = [1, 0.5, 0.5][i], t = L.lerp(k, k2, m), tr = p > 2 ? p - 2 : 0, r = []; for (let j = 0; j < 4; j++) { const hh = f(j + t), a = L.lerp(hh, f(j), tr), b = L.lerp(hh, f(j + 1), tr); r.push(L.poly([G.P(j, 0), G.P(j + 1, 0), G.P(j + 1, b), G.P(j, a)], tr > 0.5 ? L.GREEN : L.ORANGE, 0.22, tr > 0.5 ? L.GREEN : L.ORANGE)); if (!tr) r.push(G.pt(j + t, hh, L.RED, null, { r: 6 })); } if (tr) for (let j = 0; j <= 4; j++) r.push(G.pt(j, f(j), L.RED, null, { r: 6 })); const at = Math.abs(p - Math.round(p)) < 0.02;
    return [G.axes(), ...r, G.f(f, L.BLUE, { a: 0, b: 4.15, w: 3.4 }), at ? L.t(440, L.Y0 + 60, 'sum: ' + S[Math.round(p)], { size: 26, b: 1, c: L.RED }) : null, L.t(440, L.Y0 + 96, 'exact: 14.67', { size: 18 })]; }; });
A('uc6l2_more', 350, [
  '4 rectangles: the left sum is 11. Large gaps.',
  '8 rectangles: 12.75. Half the gaps are filled.',
  '16 rectangles: 13.69.',
  '40 rectangles: 14.27. The exact area is 14.67.',
], L => { const f = x => x * x / 2 + 1, G = L.graph({ x: [0, 4.8], y: [0, 10], at: [40, 8, 370, 256], sx: 1, sy: 2 }), N = [4, 8, 16, 40];
  return p => { const n = N[Math.min(3, Math.floor(p + 0.5))], w = 4 / n; let s = 0; for (let j = 0; j < n; j++) s += f(j * w) * w; return [G.axes(), G.area(f, 0, 4, L.RED, 0.16), G.bars(f, 0, 4, n, 'left'), G.f(f, L.BLUE, { a: 0, b: 4.15, w: 3.4 }), L.t(440, L.Y0 + 60, n + ' pieces', { size: 22, b: 1 }), L.t(440, L.Y0 + 96, 'left sum: ' + L.num(s, 2), { size: 20, b: 1, c: L.ORANGE }), L.t(440, L.Y0 + 128, 'exact: 14.67', { size: 18 })]; }; });
// ---------- 6.3 sigma ----------
A('uc6l3_loop', 285, [
  'The total starts at 0. Now the counter $n$ runs from 1 to 4.',
  '$n=1$: 3 · 1 + 1 = 4. Total 4.',
  '$n=2$: 3 · 2 + 1 = 7. Total 11.',
  '$n=3$: 3 · 3 + 1 = 10. Total 21.',
  '$n=4$: 3 · 4 + 1 = 13. Total 34. The top number is reached: stop.',
], L => { const V = [4, 7, 10, 13], C = [L.BLUE, L.GREEN, L.ORANGE, L.PURPLE];
  return p => { const k = Math.min(4, Math.floor(p + 0.001)), m = p - Math.floor(p + 0.001), y = L.Y0; let tot = 0; for (let i = 0; i < 4; i++) tot += V[i] * L.seg(p, i + 1); return [...V.map((v, i) => { const x = 60 + i * 118, on = L.seg(p, i + 1); return h('g', { key: i }, h('rect', { x, y: y + 24, width: 92, height: 44, rx: 8, fill: on > 0 ? C[i] : 'none', fillOpacity: 0.18, stroke: on > 0 ? C[i] : L.AX, strokeWidth: on > 0 && on < 1 ? 4 : 1.8 }), L.t(x + 46, y + 53, '$n=' + (i + 1) + '$', { a: 'middle', size: 19, c: on > 0 ? C[i] : L.T2 }), on > 0.3 ? L.t(x + 46, y + 106, '' + v, { a: 'middle', size: 25, b: 1, c: C[i] }) : null, i < 3 && L.seg(p, i + 2) > 0.3 ? L.t(x + 105, y + 105, '+', { a: 'middle', size: 22 }) : null); }), h('rect', { key: 'b', x: 60, y: y + 140, width: 446, height: 40, rx: 6, fill: 'none', stroke: L.AX, strokeWidth: 1.4 }), ...V.map((v, i) => { const s = V.slice(0, i).reduce((a, b) => a + b, 0), on = L.seg(p, i + 1); return on > 0 ? h('rect', { key: 'r' + i, x: 60 + s * 446 / 34, y: y + 140, width: v * on * 446 / 34, height: 40, fill: C[i], fillOpacity: 0.35 }) : null; }), L.t(526, y + 168, 'total ' + L.num(tot, 0), { size: 22, b: 1 })]; }; });
A('uc6l3_mean', 285, [
  'The mean of four values: one over $n$ times the sum of all $x_i$.',
  '$i$ walks along the list. After $x_1$ and $x_2$ the total is 9.',
  'After $x_3$ and $x_4$ the total is 24.',
  'There are 4 values: 24 ÷ 4 = 6. That is the mean.',
], L => { const V = [2, 7, 4, 11], S = [2, 9, 13, 24];
  return p => { const y = L.Y0, q = p < 1 ? p * 2 : p < 2 ? 2 + (p - 1) * 2 : 4, k = Math.min(4, Math.floor(q + 0.01)); return [...V.map((v, i) => { const x = 70 + i * 112, on = q > i + 0.4; return h('g', { key: i }, h('rect', { x, y: y + 40, width: 84, height: 52, rx: 8, fill: on ? L.BLUE : 'none', fillOpacity: 0.18, stroke: on ? L.BLUE : L.AX, strokeWidth: 1.8 }), L.t(x + 42, y + 74, '' + v, { a: 'middle', size: 24, b: 1 }), L.t(x + 42, y + 28, '$x_' + (i + 1) + '$', { a: 'middle', size: 18, c: L.T2 })); }), q > 0.1 && p <= 2 ? L.arr([70 + (Math.max(1, q) - 1) * 112 + 42, y + 132], [70 + (Math.max(1, q) - 1) * 112 + 42, y + 100], L.RED, 4) : null, L.t(70, y + 172, 'total: ' + (k ? S[k - 1] : 0), { size: 24, b: 1, c: L.BLUE }), p > 2.2 ? L.t(230, y + 172, '24 ÷ 4 = 6', { size: 24, b: 1, c: L.GREEN }) : null, p > 2.6 ? L.t(396, y + 172, 'the mean', { size: 18, c: L.GREEN }) : null]; }; });
// ---------- 6.4 Riemann sums with sigma ----------
A('uc6l4_ith', 345, [
  '$i=1$: the place is 1 + 0.5 · 1 = 1.5. Height 1/1.5, area 0.333.',
  '$i=2$: the place is 2. Height 0.5, area 0.25.',
  '$i=3$: the place is 2.5. Height 0.4, area 0.2.',
  '$i=4$: the place is 3. Height 0.333, area 0.167. All together 0.95.',
], L => { const f = x => 1 / x, G = L.graph({ x: [0, 3.5], y: [0, 1.35], at: [40, 8, 360, 250], sx: 1, sy: 0.5 });
  return p => { const k = Math.min(4, Math.floor(p + 0.5) + 1), x = 1 + 0.5 * k; let s = 0; for (let j = 1; j <= k; j++) s += 0.5 / (1 + 0.5 * j); return [G.axes(), ...[1, 2, 3, 4].map(j => { const a = 1 + 0.5 * (j - 1), v = f(a + 0.5), on = j === k; return L.poly([G.P(a, 0), G.P(a + 0.5, 0), G.P(a + 0.5, v), G.P(a, v)], on ? L.ORANGE : j < k ? L.BLUE : L.AX, on ? 0.45 : j < k ? 0.22 : 0.06, on ? L.ORANGE : j < k ? L.BLUE : L.AX); }), G.f(f, L.BLUE, { a: 0.78, b: 3.4, w: 3.2 }), G.pt(x, f(x), L.RED, null, { r: 7 }), L.t(424, L.Y0 + 44, '$i=' + k + '$', { size: 26, b: 1, c: L.ORANGE }), L.t(424, L.Y0 + 82, 'place: 1 + 0.5 · ' + k + ' = ' + L.num(x, 1), { size: 17 }), L.t(424, L.Y0 + 110, 'height: ' + L.num(f(x), 3), { size: 17, c: L.RED }), L.t(424, L.Y0 + 138, 'area: ' + L.num(0.5 * f(x), 3), { size: 17, c: L.ORANGE }), L.t(424, L.Y0 + 184, 'sum so far: ' + L.num(s, 2), { size: 20, b: 1, c: L.BLUE })]; }; });
A('uc6l4_match', 360, [
  'Left sum of cos x on [1, 3] with 8 pieces. Which one is it?',
  'The last factor must be the width (3 − 1)/8 = 0.25. The last choice is out.',
  'The first place must be the left end 1. The third choice starts at 0: out.',
  'The first choice starts at 1.25: that is the right sum. Only one is left.',
], L => { const R = [['8', 'i=1', 'cos(1 + 0.25 i) · 0.25', 3], ['7', 'i=0', 'cos(1 + 0.25 i) · 0.25', 9], ['7', 'i=0', 'cos(0.25 i) · 0.25', 2], ['7', 'i=0', 'cos(1 + 3 i) · 3', 1]];
  return p => R.map((r, k) => { const y = L.Y0 + 40 + k * 62, out = L.seg(p, r[3]), win = k === 1 && p > 2.9; return h('g', { key: k, opacity: 1 - 0.55 * out }, win ? h('rect', { x: 60, y: y - 30, width: 420, height: 56, rx: 10, fill: L.GREEN, fillOpacity: 0.15, stroke: L.GREEN, strokeWidth: 3 }) : null, L.t(104, y + 10, 'Σ', { a: 'middle', size: 34 }), L.t(104, y - 16, r[0], { a: 'middle', size: 13 }), L.t(104, y + 24, r[1], { a: 'middle', size: 13 }), L.t(136, y + 8, r[2], { size: 21 }), out > 0 ? L.ln([70, y + 2], [70 + 390 * out, y + 2], L.RED, 3) : null); }); });
// ---------- 6.5 the limit ----------
A('uc6l5_limit', 350, [
  '4 rectangles: 26.91. A lot sticks out above the curve.',
  '10 rectangles: 23.29.',
  '30 rectangles: 21.76.',
  '100 rectangles: 21.23. In the limit nothing sticks out: exactly 21.',
], L => { const f = x => x * x, G = L.graph({ x: [0, 4.7], y: [0, 18], at: [44, 8, 370, 240], sx: 1, sy: 5 }), N = [4, 10, 30, 100];
  return p => { const n = N[Math.min(3, Math.floor(p + 0.5))], w = 3 / n; let s = 0; for (let j = 1; j <= n; j++) s += f(1 + j * w) * w; return [G.axes(), G.bars(f, 1, 4, n, 'right', L.ORANGE), G.area(f, 1, 4, L.BLUE, 0.28), G.f(f, L.BLUE, { a: 0, b: 4.2, w: 3.2 }), L.t(446, L.Y0 + 50, '$n=' + n + '$', { size: 24, b: 1 }), L.t(446, L.Y0 + 86, 'width ' + L.num(w, 2), { size: 18 }), L.t(446, L.Y0 + 118, 'sum ' + L.num(s, 2), { size: 22, b: 1, c: L.ORANGE }), L.t(446, L.Y0 + 150, 'exact 21', { size: 20, b: 1, c: L.BLUE })]; }; });
A('uc6l5_back', 320, [
  'Which integral is this limit?',
  'The last factor is the width. The interval has the length 6. Δx becomes $dx$.',
  'The place 4 + 6i/n becomes $x$. The height is the place to the power 3.',
  '$i=0$ gives the lower bound 4, $i=n$ gives the upper bound 4 + 6 = 10.',
], L => p => { const y = L.Y0 + 50, a = L.seg(p, 1), b = L.seg(p, 2), c = L.seg(p, 3); return [L.t(40, y + 8, 'lim', { size: 22 }), L.t(40, y + 26, 'n → ∞', { size: 12, c: L.T2 }), L.t(116, y + 12, 'Σ', { a: 'middle', size: 40 }), L.t(116, y - 24, '$n$', { a: 'middle', size: 15 }), L.t(116, y + 36, '$i=1$', { a: 'middle', size: 15 }), b > 0 ? h('rect', { key: 'p', x: 146, y: y - 24, width: 116, height: 44, rx: 6, fill: L.BLUE, fillOpacity: 0.18 * b, stroke: L.BLUE, strokeWidth: 2 }) : null, L.t(142, y + 8, '(', { size: 28 }), L.t(204, y + 7, '4 + 6i/n', { a: 'middle', size: 23, c: b > 0 ? L.BLUE : L.TX, b: b > 0 ? 1 : 0 }), L.t(266, y + 8, ')³', { size: 28 }), L.t(304, y + 8, '·', { size: 26 }), a > 0 ? h('rect', { key: 'w', x: 322, y: y - 24, width: 62, height: 44, rx: 6, fill: L.ORANGE, fillOpacity: 0.2 * a, stroke: L.ORANGE, strokeWidth: 2 }) : null, L.t(353, y + 7, '6/n', { a: 'middle', size: 23, c: a > 0 ? L.ORANGE : L.TX, b: a > 0 ? 1 : 0 }),
    a > 0.5 ? L.t(410, y + 6, 'length 6', { size: 17, c: L.ORANGE }) : null, L.t(150, y + 116, '∫', { a: 'middle', size: 52 }), c > 0.2 ? L.t(172, y + 130, '4', { size: 20, c: L.GREEN, b: 1 }) : null, c > 0.6 ? L.t(172, y + 82, '10', { size: 20, c: L.GREEN, b: 1 }) : null, b > 0 ? [L.arr([204, y + 26], [220, y + 26 + 58 * b], L.BLUE, 2.4), b > 0.8 ? L.t(210, y + 116, 'x³', { size: 30, b: 1, c: L.BLUE }) : null] : null, a > 0 ? [L.arr([353, y + 26], [310, y + 26 + 58 * a], L.ORANGE, 2.4), a > 0.8 ? L.t(290, y + 116, 'dx', { size: 30, b: 1, c: L.ORANGE }) : null] : null, c > 0.2 ? L.t(370, y + 100, 'i = 0: 4 + 0 = 4', { size: 17, c: L.GREEN }) : null, c > 0.6 ? L.t(370, y + 126, 'i = n: 4 + 6 = 10', { size: 17, c: L.GREEN }) : null]; });
// ---------- 6.6 accumulation functions ----------
const F66 = H('F66', t => t < 2 ? 2 + t : t < 4 ? 4 : 4 - 2 * (t - 4) > 0 ? 4 - 2 * (t - 4) : -(t - 6)), G66 = H('G66', t => t < 2 ? 2 * t + t * t / 2 : t < 4 ? 6 + 4 * (t - 2) : t < 6 ? 14 + 4 * (t - 4) - (t - 4) * (t - 4) : 18 - (t - 6) * (t - 6) / 2);
A('uc6l6_sweep', 455, [
  'Above is $f$. Below we draw $g(x)$, the area from 0 to $x$. At 0 it is 0.',
  'Up to 2: area 6. The graph of $g$ gets steeper, because $f$ rises.',
  'Up to 4: area 14. Here $f$ is constant 4, so $g$ is a line with slope 4.',
  'Up to 6: area 18. $f$ goes down to 0, so $g$ gets flat.',
  'Up to 8: $f$ is negative, area is taken away. $g$ falls to 16.',
], L => { const A1 = L.graph({ x: [0, 8.8], y: [-2.4, 4.8], at: [40, 6, 420, 160], sx: 2, sy: 2, xl: 't', yl: 'f' }), B1 = L.graph({ x: [0, 8.8], y: [0, 20], at: [40, 200, 420, 150], sx: 2, sy: 5, yl: 'g' });
  return p => { const x = Math.max(0.001, p * 2); return [A1.axes(), A1.area(F66, 0, Math.min(x, 6), L.BLUE, 0.28), x > 6 ? A1.area(F66, 6, x, L.RED, 0.28) : null, ...[[0, 2, 2, 4], [2, 4, 4, 4], [4, 4, 6, 0], [6, 0, 8, -2]].map(s => A1.seg([s[0], s[1]], [s[2], s[3]], L.BLUE, 3)), A1.seg([x, 0], [x, F66(x)], L.RED, 3), B1.axes(), B1.f(G66, L.GREEN, { a: 0, b: x, w: 3.4 }), L.ln([B1.X(x), A1.Y(Math.min(0, F66(x)))], [B1.X(x), B1.Y(G66(x))], L.T2, 1.2, { d: 1 }), B1.pt(x, G66(x), L.GREEN, null, { r: 7 }), L.t(484, L.Y0 + 60, 'height $f(x)$ = ' + L.num(F66(x), 1), { size: 17, b: 1, c: L.RED }), L.t(484, L.Y0 + 270, 'area $g(x)$ = ' + L.num(G66(x), 1), { size: 17, b: 1, c: L.GREEN })]; }; });
A('uc6l6_edge', 360, [
  'The edge is not at $x$ but at $x^2$. For $x=0.5$ it is at 0.25.',
  '$x$ goes 0.5 farther, to 1. The edge goes from 0.25 to 1.',
  '$x$ goes 0.5 farther, to 1.5. Now the edge moves 1.25.',
  '$x$ goes 0.5 farther, to 2. The edge moves 1.75. Its speed is $2x$.',
], L => { const f = u => Math.sqrt(4 + u), G = L.graph({ x: [0, 4.8], y: [0, 3.4], at: [40, 8, 420, 220], sx: 1, sy: 1, xl: 't' }), C = [L.BLUE, L.GREEN, L.ORANGE, L.PURPLE], B = [0, 0.25, 1, 2.25, 4];
  return p => { const x = 0.5 + p / 2, u = x * x; return [G.axes(), ...[0, 1, 2, 3].map(i => { const b = Math.min(u, B[i + 1]); return b > B[i] + 0.001 ? G.area(f, B[i], b, C[i], 0.3) : null; }), G.f(f, L.BLUE, { a: 0, b: 4.6, w: 3 }), G.seg([u, 0], [u, f(u)], L.RED, 3.4), L.t(G.X(u), G.Y(0) + 38, 'edge ' + L.num(u, 2), { a: 'middle', size: 17, b: 1, c: L.RED }), L.t(490, L.Y0 + 50, '$x$ = ' + L.num(x, 2), { size: 21, b: 1 }), L.t(490, L.Y0 + 84, 'height ' + L.num(f(u), 2), { size: 17, c: L.BLUE }), L.t(490, L.Y0 + 112, 'speed ' + L.num(2 * x, 1), { size: 17, c: L.RED })]; }; });
// ---------- 6.7 behavior of accumulation functions ----------
A('uc6l7_pair', 465, [
  'Above is $f$, below is $g$, the area from 0 to $x$.',
  'To 2: $f$ is positive, $g$ rises. At 2 $f$ crosses the axis: $g$ has a maximum.',
  'To 4: $f$ is negative, $g$ falls. At 4 $f$ is lowest: inflection point.',
  'To 6: $f$ is still negative, $g$ still falls. At 6 $f$ crosses the axis: minimum.',
  'To 8: $f$ is positive, $g$ rises again.',
], L => { const f = t => 3 * Math.cos(Math.PI * t / 4), g = x => 12 / Math.PI * Math.sin(Math.PI * x / 4), A1 = L.graph({ x: [0, 8.8], y: [-3.4, 3.8], at: [40, 6, 420, 165], sx: 2, sy: 2, xl: 't', yl: 'f' }), B1 = L.graph({ x: [0, 8.8], y: [-4.6, 5], at: [40, 192, 420, 175], sx: 2, sy: 2, yl: 'g' });
  return p => { const x = Math.max(0.001, p * 2), S = [[2, 'maximum', L.ORANGE, 1], [4, 'inflection point', L.PURPLE, 2], [6, 'minimum', L.ORANGE, 3]]; return [A1.axes(), A1.area(f, 0, Math.min(x, 2), L.BLUE, 0.28), x > 2 ? A1.area(f, 2, Math.min(x, 6), L.RED, 0.26) : null, x > 6 ? A1.area(f, 6, x, L.BLUE, 0.28) : null, A1.f(f, L.BLUE, { a: 0, b: 8, w: 3 }), A1.seg([x, 0], [x, f(x)], L.RED, 3), B1.axes(), B1.f(g, L.GREEN, { a: 0, b: x, w: 3.4 }), B1.pt(x, g(x), L.GREEN, null, { r: 6 }), ...S.map(s => p >= s[3] - 0.001 ? [L.ln([A1.X(s[0]), A1.Y(f(s[0]))], [B1.X(s[0]), B1.Y(g(s[0]))], s[2], 1.6, { d: 1 }), B1.pt(s[0], g(s[0]), s[2], null, { r: 7 }), L.t(492, L.Y0 + 205 + 34 * s[3], 'at ' + s[0] + ': ' + s[1], { size: 17, b: 1, c: s[2] })] : null), L.t(486, L.Y0 + 60, f(x) > 0.02 ? '$f$ positive' : f(x) < -0.02 ? '$f$ negative' : '$f$ = 0', { size: 18, b: 1, c: f(x) > 0.02 ? L.BLUE : f(x) < -0.02 ? L.RED : L.TX }), L.t(486, L.Y0 + 90, '$g(x)$ = ' + L.num(g(x), 1), { size: 18, c: L.GREEN })]; }; });
A('uc6l7_level', 305, [
  'Three rungs. A property of $g$ stands on one of them.',
  'Claim: $g$ is increasing. One rung down: $f$ is positive. That is the reason.',
  'Claim: $g$ is concave up. One rung down: $f$ is increasing. That is the reason.',
], L => { const Y = [30, 100, 170], N = ['concave up', 'increasing', 'positive'];
  return p => { const a = p <= 1 ? [1, L.seg(p, 1), L.BLUE] : [0, L.seg(p, 2), L.ORANGE], y0 = Y[a[0]], y = L.lerp(y0, Y[a[0] + 1], a[1]);
    return [...Y.map((q, i) => [L.ln([210, L.Y0 + q + 24], [500, L.Y0 + q + 24], L.AX, 2.4), L.t(355, L.Y0 + q + 14, N[i], { a: 'middle', size: 20, b: 1 })]), p > 0.02 ? [L.t(120, L.Y0 + y0 + 14, '$g$ is', { a: 'middle', size: 21, b: 1, c: L.GREEN }), L.t(580, L.Y0 + y + 14, a[1] > 0.95 ? '$f$ is' : '', { a: 'middle', size: 21, b: 1, c: L.BLUE }), L.ln([530, L.Y0 + y0 + 8], [530, L.Y0 + y + 8], a[2], 3.4), L.dot([530, L.Y0 + y + 8], a[2], 7)] : null]; }; });
// ---------- 6.8 properties ----------
A('uc6l8_scale', 350, [
  'The area under $f$ from 0 to 5 is 4.',
  'Every height is doubled. Every strip is twice as large: area 8.',
  'Every height is tripled: area 12. The 3 can stand in front of the integral.',
], L => { const f = x => 0.8 + 0.35 * Math.sin(2 * Math.PI * x / 5), G = L.graph({ x: [0, 5.8], y: [0, 3.9], at: [40, 8, 420, 240], sx: 1, sy: 1 });
  return p => { const k = 1 + p, h = x => k * f(x); return [G.axes(), G.bars(h, 0, 5, 10, 'mid', L.BLUE), G.f(f, L.T2, { a: 0, b: 5, w: 2 }), G.f(h, L.BLUE, { a: 0, b: 5, w: 3.4 }), L.t(490, L.Y0 + 70, L.num(k, 1) + ' · $f(x)$', { size: 22, b: 1, c: L.BLUE }), L.t(490, L.Y0 + 108, 'area ' + L.num(4 * k, 1), { size: 22, b: 1 })]; }; });
A('uc6l8_both', 345, [
  'The area lies between $x$ and $x^2$. For $x=1$ both edges are at 1: area 0.',
  '$x$ goes to 1.5. The right edge runs to 2.25, the left one to 1.5.',
  '$x$ goes to 2. Right edge: 4, left edge: 2. More is gained than lost.',
], L => { const f = t => 1.6 + 0.3 * Math.sin(1.4 * t), G = L.graph({ x: [0, 4.9], y: [0, 2.6], at: [40, 8, 420, 230], sx: 1, sy: 1, xl: 't' });
  return p => { const x = 1 + p / 2, u = x * x; return [G.axes(), x > 1.001 ? G.area(f, 1, x, L.RED, 0.16) : null, u > x + 0.001 ? G.area(f, x, u, L.BLUE, 0.32) : null, G.f(f, L.BLUE, { a: 0, b: 4.7, w: 3 }), G.seg([x, 0], [x, f(x)], L.RED, 3.6), G.seg([u, 0], [u, f(u)], L.GREEN, 3.6), L.t(490, L.Y0 + 50, '$x$ = ' + L.num(x, 2), { size: 20, b: 1 }), L.t(490, L.Y0 + 86, 'right edge ' + L.num(u, 2), { size: 17, b: 1, c: L.GREEN }), L.t(490, L.Y0 + 114, 'its speed ' + L.num(2 * x, 1), { size: 17, c: L.GREEN }), L.t(490, L.Y0 + 150, 'left edge ' + L.num(x, 2), { size: 17, b: 1, c: L.RED }), L.t(490, L.Y0 + 178, 'its speed 1', { size: 17, c: L.RED })]; }; });
// ---------- 6.9 the theorem, part 2 ----------
A('uc6l9_two', 420, [
  'Left $f(x)=2x$, right $F(x)=x^2$. We start at 1. Area 0, climb 0.',
  'To 2: the area is 3. On the right the climb goes from 1 to 4: also 3.',
  'To 3: the area is 8. On the right $9-1=8$.',
  'To 4: the area is 15. On the right $16-1=15$.',
], L => { const A1 = L.graph({ x: [0, 4.8], y: [0, 9], at: [50, 6, 260, 270], sx: 1, sy: 2, yl: 'f' }), B1 = L.graph({ x: [0, 4.8], y: [0, 18], at: [400, 6, 260, 270], sx: 1, sy: 4, yl: 'F' }), f = x => 2 * x, g = x => x * x;
  return p => { const x = Math.max(1.0005, 1 + p); return [A1.axes(), A1.area(f, 1, x, L.BLUE, 0.3), A1.f(f, L.BLUE, { a: 0, b: 4.3, w: 3 }), A1.seg([x, 0], [x, f(x)], L.RED, 3), B1.axes(), B1.f(g, L.GREEN, { a: 0, b: 4.15, w: 3 }), B1.seg([1, 1], [x, 1], L.T2, 1.6, 1), B1.seg([x, 1], [x, g(x)], L.ORANGE, 4), B1.pt(1, 1, L.TX, null, { r: 5 }), B1.pt(x, g(x), L.GREEN, null, { r: 7 }), L.t(170, L.Y0 + 312, 'area ' + L.num(x * x - 1, 1), { a: 'middle', size: 20, b: 1, c: L.BLUE }), L.t(520, L.Y0 + 312, 'climb ' + L.num(x * x, 1) + ' − 1 = ' + L.num(x * x - 1, 1), { a: 'middle', size: 20, b: 1, c: L.ORANGE })]; }; });
A('uc6l9_c', 360, [
  'The parabola $x^2$. From 1 to 2 it climbs from 1 to 4: 3.',
  'Move it up by 2. The climb from 1 to 2 is still 3.',
  'Move it down to $x^2-2$. Still 3. That is why $C$ plays no role.',
], L => { const G = L.graph({ x: [-0.4, 3.2], y: [-2.4, 7.4], at: [50, 8, 380, 250], sx: 1, sy: 2 });
  return p => { const c = p <= 1 ? 2 * p : 2 - 4 * (p - 1), f = x => x * x + c; return [G.axes(), G.f(x => x * x, L.AX, { a: 0, b: 2.6, w: 1.6 }), G.f(f, L.GREEN, { a: 0, b: 2.3, w: 3.4 }), G.seg([1, 1 + c], [2, 1 + c], L.T2, 1.6, 1), G.seg([2, 1 + c], [2, 4 + c], L.ORANGE, 4.4), G.pt(1, 1 + c, L.TX, null, { r: 6 }), G.pt(2, 4 + c, L.TX, null, { r: 6 }), L.t(470, L.Y0 + 60, '$C$ = ' + L.num(c, 1), { size: 21, b: 1, c: L.GREEN }), L.t(470, L.Y0 + 98, L.num(4 + c, 1) + ' − ' + (1 + c < -0.001 ? '(' + L.num(1 + c, 1) + ')' : L.num(1 + c, 1)) + ' = 3', { size: 21, b: 1, c: L.ORANGE })]; }; });
// ---------- 6.10 reverse power rule ----------
A('uc6l10_square', 400, [
  'The unit square has the area 1. Under the line $x$ lies one half.',
  'Under $x^2$ lies one third.',
  'Under $x^3$ lies one fourth.',
  'Under $x^4$ lies one fifth. Under $x^n$ it is 1 over $n+1$.',
], L => { const G = L.graph({ x: [0, 1.15], y: [0, 1.15], at: [60, 8, 275, 275], sx: 1, sy: 1 });
  return p => { const n = 1 + p, f = x => Math.pow(x, n), C = [L.BLUE, L.GREEN, L.ORANGE, L.PURPLE][Math.min(3, Math.round(p))]; return [G.axes(), G.seg([0, 1], [1, 1], L.T2, 1.4, 1), G.seg([1, 0], [1, 1], L.T2, 1.4, 1), G.area(f, 0, 1, C, 0.32), G.f(f, C, { a: 0, b: 1, w: 3.4 }), L.t(400, L.Y0 + 90, 'power ' + L.num(n, 1), { size: 23, b: 1, c: C }), L.t(400, L.Y0 + 132, 'area ' + L.num(1 / (n + 1), 3), { size: 23, b: 1 }), Math.abs(p - Math.round(p)) < 0.01 ? L.t(400, L.Y0 + 170, '= 1/' + Math.round(n + 1), { size: 23, b: 1, c: C }) : null]; }; });
A('uc6l10_steps', 350, [
  'Three powers of $x$. All need the same two steps.',
  'Step 1: the power goes up by 1.',
  'Step 2: divide by the new power. With a fraction: turn it over and put it in front.',
], L => { const R = [['4', '5', '1/5', L.BLUE], ['−4', '−3', '−1/3', L.GREEN], ['2/3', '5/3', '3/5', L.ORANGE]];
  return p => { const a = L.seg(p, 1), b = L.seg(p, 2); return [L.t(130, L.Y0 + 26, 'power', { a: 'middle', size: 16, c: L.T2 }), L.t(330, L.Y0 + 26, 'up by 1', { a: 'middle', size: 16, c: L.T2 }), L.t(560, L.Y0 + 26, 'divide', { a: 'middle', size: 16, c: L.T2 }), ...R.map((r, i) => { const y = L.Y0 + 78 + 66 * i, pw = (x, s, c, pre) => [L.t(x, y, (pre ? pre + ' ' : '') + 'x', { a: 'end', size: 27, b: 1, c }), L.t(x + 2, y - 13, s, { size: 18, b: 1, c: pre || s !== r[0] ? L.RED : c })]; return [pw(130, r[0], r[3]), a > 0.02 ? L.arr([190, y - 8], [190 + 85 * a, y - 8], L.T2, 2) : null, a > 0.9 ? pw(330, r[1], r[3]) : null, b > 0.02 ? L.arr([385, y - 8], [385 + 85 * b, y - 8], L.T2, 2) : null, b > 0.9 ? pw(565, r[1], r[3], r[2]) : null]; })]; }; });
// ---------- 6.11 common functions ----------
A('uc6l11_ln', 370, [
  'The graph of $ln|x|$ has two branches. We walk on the right one first.',
  'From 0.5 to 4: the slope falls from 2 to 0.25. It is $1/x$.',
  'Now the left branch, at $-4$. The slope is $-0.25$, again $1/x$.',
  'From $-4$ to $-0.5$: the slope falls to $-2$. Always $1/x$.',
], L => { const f = x => Math.log(Math.abs(x)), G = L.graph({ x: [-4.9, 5], y: [-2.6, 2.2], at: [40, 8, 430, 260], sx: 1, sy: 1 });
  return p => { const x = p <= 1 ? 0.5 + 3.5 * p : p <= 2 ? -4 : -4 + 3.5 * (p - 2), m = 1 / x, c = x > 0 ? L.GREEN : L.RED; return [G.axes(), G.f(f, L.BLUE, { a: -4.6, b: -0.08, w: 3 }), G.f(f, L.BLUE, { a: 0.08, b: 4.7, w: 3 }), G.line(x, f(x), m, c, 2.8), G.pt(x, f(x), c, null, { r: 7 }), L.t(500, L.Y0 + 80, '$x$ = ' + L.num(x, 2), { size: 21, b: 1 }), L.t(500, L.Y0 + 118, 'slope ' + L.num(m, 2), { size: 21, b: 1, c }), L.t(500, L.Y0 + 156, '$1/x$ = ' + L.num(m, 2), { size: 21, c })]; }; });
A('uc6l11_circle', 345, [
  'The circle of sine and cosine. We start at $cos x$ and integrate.',
  'One step back: $sin x$.',
  'Another step back: $-cos x$. This is the integral of $sin x$.',
  'Another step back: $-sin x$.',
  'And we are at $cos x$ again.',
], L => { const cx = 350, cy = L.Y0 + 130, N = [['cos x', 190, 0, L.GREEN], ['sin x', 0, -95, L.BLUE], ['−cos x', -190, 0, L.PURPLE], ['−sin x', 0, 95, L.ORANGE]], at = q => { const a = -q * Math.PI / 2; return [cx + 190 * Math.cos(a), cy + 95 * Math.sin(a)]; };
  return p => { const k = Math.round(p) % 4, on = Math.abs(p - Math.round(p)) < 0.03, pts = []; for (let i = 0; i <= 80; i++) pts.push(at(4 * i / 80)); const tr = []; for (let i = 0; i <= 40; i++) tr.push(at(p * i / 40)); const free = q => !N.some(n => Math.abs(q[0] - cx - n[1]) < 58 && Math.abs(q[1] - cy - n[2]) < 24), path = (P, c, w) => P.slice(1).map((q, i) => free(q) && free(P[i]) ? L.ln(P[i], q, c, w) : null); return [...path(pts, L.AX, 1.6), ...(p > 0.01 ? path(tr, L.RED, 3.6) : []), ...N.map((n, i) => [L.box(cx + n[1] - 58, cy + n[2] - 24, 116, 48, on && i === k ? L.RED : n[3]), L.t(cx + n[1], cy + n[2] + 8, n[0], { a: 'middle', size: 21, b: 1, c: n[3] })]), on ? null : L.dot(at(p), L.RED, 8), L.t(cx, cy + 6, 'integrate', { a: 'middle', size: 18, b: 1, c: L.RED })]; }; });
// ---------- 6.12 definite integrals of common functions ----------
A('uc6l12_cut', 370, [
  'The function is $x^2$ up to 3 and then $12-x$.',
  'The edge runs to 3. This piece uses $x^2$: area 9.',
  'The edge runs to 6. This piece uses $12-x$: area 22.5. Together 31.5.',
], L => { const f = x => x < 3 ? x * x : 12 - x, F = x => x < 3 ? x * x * x / 3 : 12 * x - x * x / 2 - 31.5, G = L.graph({ x: [0, 6.9], y: [0, 10.4], at: [50, 8, 400, 260], sx: 1, sy: 3 });
  return p => { const x = Math.max(0.001, 3 * p), a = F(Math.min(x, 2.99999)), b = x > 3 ? F(x) : 0; return [G.axes(), G.area(x => x * x, 0, Math.min(3, x), L.BLUE, 0.3), x > 3.001 ? G.area(x => 12 - x, 3, x, L.GREEN, 0.3) : null, G.f(x => x * x, L.BLUE, { a: 0, b: 3, w: 3.2 }), G.f(x => 12 - x, L.GREEN, { a: 3, b: 6.4, w: 3.2 }), G.seg([3, 0], [3, 10], L.ORANGE, 2, 1), G.seg([x, 0], [x, f(x)], L.RED, 3), L.t(490, L.Y0 + 70, 'first piece ' + L.num(a, 1), { size: 19, b: 1, c: L.BLUE }), L.t(490, L.Y0 + 104, 'second piece ' + L.num(b, 1), { size: 19, b: 1, c: L.GREEN }), L.t(490, L.Y0 + 150, 'together ' + L.num(a + b, 1), { size: 21, b: 1 })]; }; });
A('uc6l12_abs', 395, [
  'The line $2x-6$ from 0 to 5. Below the axis 9, above the axis 4.',
  'The absolute value folds the lower part up. Now both triangles count plus: $9+4=13$.',
], L => { const G = L.graph({ x: [0, 5.8], y: [-6.6, 6.8], at: [50, 8, 380, 280], sx: 1, sy: 2 });
  return p => { const k = L.seg(p, 1), s = -1 + 2 * k, g = x => s * (6 - 2 * x); return [G.axes(), G.area(g, 0, 3, s < 0 ? L.RED : L.BLUE, 0.3), G.area(x => 2 * x - 6, 3, 5, L.GREEN, 0.3), G.seg([0, -6], [3, 0], L.T2, 1.6, 1), G.seg([0, 6 * s], [3, 0], s < 0 ? L.RED : L.BLUE, 3.4), G.seg([3, 0], [5, 4], L.GREEN, 3.4), L.t(480, L.Y0 + 80, p < 0.03 ? '−9 + 4 = −5' : p > 0.97 ? '9 + 4 = 13' : 'folding', { size: 24, b: 1, c: p > 0.97 ? L.BLUE : L.RED })]; }; });
// ---------- 6.13 u-substitution ----------
A('uc6l13_stretch', 385, [
  'Five strips over $x$ from 1 to 2. Their height is $f(x^2)$ times $2x$.',
  'Each strip moves to $u=x^2$: $2x$ times as wide, and lower by the same factor. Same area, now below $f(u)$.',
], L => { const f = u => 0.55 + 0.25 * Math.sin(1.2 * u), G = L.graph({ x: [0, 4.8], y: [0, 2.7], at: [50, 8, 600, 250], sx: 1, sy: 1, nox: 1, xl: '' }), C = [L.BLUE, L.GREEN, L.ORANGE, L.PURPLE, L.RED];
  return p => { const k = L.seg(p, 1), out = [G.axes(), [1, 2, 3, 4].map(v => L.t(G.X(v), G.Y(0) + 22, '' + v, { a: 'middle', size: 15, c: L.T2 }))]; if (k < 0.02) out.push(G.f(x => 2 * x * f(x * x), L.T2, { a: 0.6, b: 2.2, w: 2.4 })); if (k > 0.98) out.push(G.f(f, L.T2, { a: 0.3, b: 4.5, w: 2.4 }));
    let s = 0; for (let i = 0; i < 5; i++) { const a = 1 + 0.2 * i, b = a + 0.2, m = (a + b) / 2, A0 = 0.2 * 2 * m * f(m * m); s += A0; const l = L.lerp(a, a * a, k), r = L.lerp(b, b * b, k), y = A0 / (r - l); out.push(L.poly([G.P(l, 0), G.P(r, 0), G.P(r, y), G.P(l, y)], C[i], 0.35, C[i])); }
    out.push(L.t(650, L.Y0 + 50, k < 0.5 ? 'over $x$' : 'over $u$', { a: 'end', size: 21, b: 1 }), L.t(650, L.Y0 + 84, 'area ' + L.num(s, 2), { a: 'end', size: 21, b: 1, c: L.GREEN })); return out; }; });
A('uc6l13_translate', 380, [
  'The integral from 0 to 2. The inside is $x^2+1$.',
  'The inside is called $u$. The power stays.',
  'The rest: $x$ $dx$ is one half of $du$.',
  'The lower bound: $x=0$ gives $u=1$.',
  'The upper bound: $x=2$ gives $u=5$. Now everything is in $u$. The result is 78.',
], L => { const R = [['inside', 'x² + 1', 'u', L.BLUE], ['rest', 'x dx', '½ du', L.ORANGE], ['lower bound', 'x = 0', 'u = 1', L.GREEN], ['upper bound', 'x = 2', 'u = 5', L.PURPLE]];
  return p => R.map((r, i) => { const y = L.Y0 + 14 + 58 * i, s = L.seg(p, i + 1); return [L.t(60, y + 28, r[0], { size: 18, c: L.T2 }), L.box(210, y, 150, 44, r[3]), L.t(285, y + 29, r[1], { a: 'middle', size: 21, b: 1, c: r[3] }), s > 0.02 ? L.arr([370, y + 22], [370 + 80 * s, y + 22], L.T2, 2.4) : null, s > 0.95 ? [L.box(462, y, 150, 44, r[3]), L.t(537, y + 29, r[2], { a: 'middle', size: 21, b: 1, c: r[3] })] : null]; }); });
// ---------- 6.14 long division, completing the square ----------
A('uc6l14_div', 400, [
  'Divide $x^3+2x^2-5x+1$ by $x-1$. Look only at the first terms.',
  '$x^3$ divided by $x$ is $x^2$. Multiply, subtract: $3x^2-5x+1$ is left.',
  '$3x^2$ divided by $x$ is $3x$. Multiply, subtract: $-2x+1$ is left.',
  '$-2x$ divided by $x$ is $-2$. Multiply, subtract: $-1$ is left.',
], L => { const X = [300, 390, 480, 560], Y = i => L.Y0 + 62 + 34 * i, row = (i, a, c) => a.map((s, k) => s ? L.t(X[k], Y(i), s, { a: 'end', size: 20, b: 1, c }) : null), W = [[1, ['x³', '− x²', '', ''], L.BLUE, 1], [2, ['', '3x²', '− 5x', '+ 1'], L.TX, 1], [3, ['', '3x²', '− 3x', ''], L.GREEN, 2], [4, ['', '', '−2x', '+ 1'], L.TX, 2], [5, ['', '', '−2x', '+ 2'], L.ORANGE, 3], [6, ['', '', '', '−1'], L.RED, 3]];
  return p => [L.t(60, Y(0), 'x − 1', { size: 20, b: 1, c: L.PURPLE }), L.ln([150, L.Y0 + 40], [150, L.Y0 + 74], L.T2, 2), L.ln([150, L.Y0 + 40], [580, L.Y0 + 40], L.T2, 2), row(0, ['x³', '+ 2x²', '− 5x', '+ 1'], L.TX), p > 0.3 ? L.t(X[1], L.Y0 + 28, 'x²', { a: 'end', size: 20, b: 1, c: L.BLUE }) : null, p > 1.3 ? L.t(X[2], L.Y0 + 28, '+ 3x', { a: 'end', size: 20, b: 1, c: L.GREEN }) : null, p > 2.3 ? L.t(X[3], L.Y0 + 28, '− 2', { a: 'end', size: 20, b: 1, c: L.ORANGE }) : null, ...W.map((w, i) => { const at = w[3] - (i % 2 ? 0.12 : 0.45); return p >= at - 0.001 ? [row(w[0], w[1], w[2]), i % 2 === 0 ? [L.t(X[Math.floor(i / 2)] - 82, Y(w[0]), '−', { a: 'end', size: 20, b: 1, c: L.RED }), L.ln([X[Math.floor(i / 2)] - 60, Y(w[0]) + 9], [X[Math.min(3, Math.floor(i / 2) + 1)] + 10, Y(w[0]) + 9], w[2], 1.6)] : null] : null; }), p > 2.95 ? L.t(X[3] + 24, Y(6), 'remainder', { size: 16, c: L.RED }) : null]; });
A('uc6l14_square', 345, [
  '$x^2+10x$ as a picture: a square and a strip of the width 10.',
  'Cut the strip into two halves of the width 5. Move one half below the square.',
  'A corner is missing: 5 times 5, so 25. With it the square $(x+5)^2$ is full.',
], L => { const s = 130, w = 46, x0 = 150, y0 = L.Y0 + 12, box = (x, y, a, b, c, o) => L.poly([[x, y], [x + a, y], [x + a, y + b], [x, y + b]], c, o, c);
  return p => { const k = L.seg(p, 1), m = L.seg(p, 2), rx = L.lerp(x0 + s + w, x0, k), ry = L.lerp(y0, y0 + s, k); return [box(x0, y0, s, s, L.BLUE, 0.25), L.t(x0 + s / 2, y0 + s / 2 + 8, 'x²', { a: 'middle', size: 24, b: 1, c: L.BLUE }), box(x0 + s, y0, w, s, L.GREEN, 0.28), L.t(x0 + s + w / 2, y0 + s / 2 + 7, '5x', { a: 'middle', size: 19, b: 1, c: L.GREEN }), k < 0.98 ? L.poly((() => { const a = k * Math.PI / 2, cx = L.lerp(x0 + s + 1.5 * w, x0 + s / 2, k), cy = L.lerp(y0 + s / 2, y0 + s + w / 2, k), q = [[-w / 2, -s / 2], [w / 2, -s / 2], [w / 2, s / 2], [-w / 2, s / 2]]; return q.map(v => [cx + v[0] * Math.cos(a) - v[1] * Math.sin(a), cy + v[0] * Math.sin(a) + v[1] * Math.cos(a)]); })(), L.GREEN, 0.28, L.GREEN) : [box(x0, y0 + s, s, w, L.GREEN, 0.28), L.t(x0 + s / 2, y0 + s + w / 2 + 7, '5x', { a: 'middle', size: 19, b: 1, c: L.GREEN })], k < 0.02 ? L.t(x0 + s + 1.5 * w, y0 + s / 2 + 7, '5x', { a: 'middle', size: 19, b: 1, c: L.GREEN }) : null, m > 0.02 ? [L.poly([[x0 + s, y0 + s], [x0 + s + w, y0 + s], [x0 + s + w, y0 + s + w * m], [x0 + s, y0 + s + w * m]], L.ORANGE, 0.4, L.ORANGE), L.t(x0 + s + w / 2, y0 + s + w / 2 + 7, '25', { a: 'middle', size: 18, b: 1, c: L.ORANGE })] : null, L.t(430, y0 + 60, p < 1.5 ? 'x² + 10x' : 'x² + 10x + 25', { size: 22, b: 1 }), m > 0.98 ? L.t(430, y0 + 98, '= (x + 5)²', { size: 22, b: 1, c: L.ORANGE }) : null]; }; });
// ---------- 6.15 powers of sine and cosine ----------
A('uc6l15_split', 300, [
  '$sin^3x$ is three factors.',
  'One factor is split off and stays with $dx$. For $u$ = cos x it becomes −du.',
  'The other two are $sin^2x$. That is 1 − cos²x, so $1-u^2$.',
], L => { const b = (x, y, w, t, c) => [L.box(x, y, w, 46, c), L.t(x + w / 2, y + 30, t, { a: 'middle', size: 20, b: 1, c })];
  return p => { const k = L.seg(p, 1), m = L.seg(p, 2), y = L.Y0 + 20; return [b(130, y, 100, 'sin x', L.BLUE), b(240, y, 100, 'sin x', L.BLUE), b(350 + 90 * k, y, 100, 'sin x', L.ORANGE), k > 0.9 ? L.t(552, y + 30, 'dx', { size: 20, b: 1, c: L.ORANGE }) : null, k > 0.9 ? [L.arr([500, y + 56], [500, y + 100], L.ORANGE, 2.4), b(450, y + 108, 100, '−du', L.ORANGE)] : null, m > 0.05 ? [L.ln([130, y + 54], [340, y + 54], L.BLUE, 2.4), L.arr([235, y + 58], [235, y + 58 + 42 * m], L.BLUE, 2.4), m > 0.9 ? b(175, y + 108, 120, '1 − u²', L.BLUE) : null] : null]; }; });
A('uc6l15_fill', 360, [
  'A strip of the height 1 and the width 2π. Its area is 2π.',
  'Below $sin^2x$ (blue) and the rest up to 1, that is $cos^2x$ (green), up to π.',
  'After a full wave both have the same area: half of 2π, so π.',
], L => { const T = 2 * Math.PI, f = x => Math.sin(x) ** 2, G = L.graph({ x: [0, 6.9], y: [0, 1.25], at: [50, 8, 420, 220], sx: 9, sy: 1, nox: 1 }), F = x => x / 2 - Math.sin(2 * x) / 4;
  return p => { const x = Math.max(0.001, p * Math.PI); return [G.axes(), [[0.5, 'π/2'], [1, 'π'], [1.5, '3π/2'], [2, '2π']].map(v => L.t(G.X(v[0] * Math.PI), G.Y(0) + 24, v[1], { a: 'middle', size: 15, c: L.T2 })), G.seg([0, 1], [T, 1], L.T2, 1.8), G.seg([T, 0], [T, 1], L.T2, 1.8), G.area(f, 0, x, L.BLUE, 0.3), G.area(() => 1, 0, x, L.GREEN, 0.3, f), G.f(f, L.BLUE, { a: 0, b: x, w: 3.2 }), L.t(500, L.Y0 + 70, 'below: ' + L.num(F(x), 2), { size: 19, b: 1, c: L.BLUE }), L.t(500, L.Y0 + 104, 'above: ' + L.num(x - F(x), 2), { size: 19, b: 1, c: L.GREEN }), L.t(500, L.Y0 + 144, 'together: ' + L.num(x, 2), { size: 19, b: 1 })]; }; });
// ---------- 6.16 the proofs ----------
A('uc6l16_squeeze', 385, [
  '$f(t)=t^2$ at $x=2$. The strip has the width $h=1$.',
  '$h=0.5$. Low rectangle 4, high rectangle 6.25, the average in between.',
  '$h=0.1$. Low 4, high 4.41, average 4.20. All go to 4.',
], L => { const f = t => t * t, G = L.graph({ x: [1.4, 3.4], y: [0, 10], at: [60, 8, 400, 260], sx: 1, sy: 2, xl: 't' });
  return p => { const h = p <= 1 ? L.lerp(1, 0.5, p) : L.lerp(0.5, 0.1, p - 1), M = f(2 + h), av = ((2 + h) ** 3 - 8) / (3 * h), R = (y, c, o) => L.poly([G.P(2, 0), G.P(2 + h, 0), G.P(2 + h, y), G.P(2, y)], c, o, c); return [G.axes(), R(M, L.RED, 0.14), R(4, L.BLUE, 0.3), G.f(f, L.TX, { a: 1.4, b: 3.15, w: 3 }), G.pt(2, 4, L.BLUE, null, { r: 6 }), L.t(490, L.Y0 + 50, '$h$ = ' + L.num(h, 2), { size: 21, b: 1 }), L.t(490, L.Y0 + 92, 'high: ' + L.num(M, 2), { size: 19, b: 1, c: L.RED }), L.t(490, L.Y0 + 126, 'average: ' + L.num(av, 2), { size: 19, b: 1, c: L.GREEN }), L.t(490, L.Y0 + 160, 'low: 4.00', { size: 19, b: 1, c: L.BLUE })]; }; });
A('uc6l16_mean', 400, [
  'The area under $t^2$ from 0 to 3 is 9. A rectangle of the height 0 is too small.',
  'The height rises. At 3 the rectangle has the area 9. It fits, and $t^2$ has this height at 1.73.',
  'The height goes on to 9. Now the area is 27, much too large.',
], L => { const f = t => t * t, G = L.graph({ x: [0, 3.5], y: [0, 10], at: [60, 8, 380, 260], sx: 1, sy: 3, xl: 't' });
  return p => { const y = p <= 1 ? 3 * p : 3 + 6 * (p - 1), c = Math.sqrt(y), ok = Math.abs(y - 3) < 0.04; return [G.axes(), G.area(f, 0, 3, L.BLUE, 0.22), y > 0.02 ? L.poly([G.P(0, 0), G.P(3, 0), G.P(3, y), G.P(0, y)], ok ? L.GREEN : L.ORANGE, 0.2, ok ? L.GREEN : L.ORANGE) : null, G.f(f, L.BLUE, { a: 0, b: 3.1, w: 3 }), G.pt(c, y, L.RED, null, { r: 7 }), L.t(480, L.Y0 + 60, 'height ' + L.num(y, 1), { size: 21, b: 1 }), L.t(480, L.Y0 + 98, 'rectangle ' + L.num(3 * y, 1), { size: 21, b: 1, c: ok ? L.GREEN : L.ORANGE }), L.t(480, L.Y0 + 136, ok ? 'fits exactly' : y < 3 ? 'too small' : 'too large', { size: 19, c: ok ? L.GREEN : L.ORANGE })]; }; });
