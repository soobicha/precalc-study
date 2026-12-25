// Calculus 2, unit 1: step animations (d1-1 to d1-13). at: [left, top (below the caption), width, height]
A('ud1l1_fill', 345, [
  'The rate rises. After 2 hours the triangle has the area 30: 30 doses.',
  'The rate stays at 30 per hour. After 6 hours: $30+120=150$ doses.',
  'The rate falls, but doses are still given. After 9 hours: 195 doses.',
], L => { const r = t => t < 2 ? 15 * t : t < 6 ? 30 : 10 * (9 - t), S = t => t < 2 ? 7.5 * t * t : t < 6 ? 30 + 30 * (t - 2) : 195 - 5 * (9 - t) * (9 - t), G = L.graph({ x: [0, 10], y: [0, 36], at: [44, 6, 380, 236], sx: 1, sy: 10, xl: 't', yl: 'rate' }), W = [2, 6, 9];
  return p => { const i = Math.min(1, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), y0 = L.Y0 + 236, k = S(x) / 210; return [G.axes(), G.area(r, 0, x, L.BLUE, .28), G.seg([0, 0], [2, 30], L.TX, 3), G.seg([2, 30], [6, 30], L.TX, 3), G.seg([6, 30], [9, 0], L.TX, 3), G.seg([x, 0], [x, r(x)], L.RED, 2.6), G.pt(x, r(x), L.RED, null, { r: 6 }), L.box(500, y0 - 200, 80, 200, {}), L.box(500, y0 - 200 * k, 80, 200 * k, { f: L.BLUE, op: .35, c: L.BLUE, r: 2 }), L.t(540, y0 + 24, L.num(S(x), 0) + ' doses', { a: 'middle', size: 19, b: 1, c: L.BLUE })]; }; });
A('ud1l1_ward', 400, [
  'Day 0: 20 patients. The rate is $+4$ per day.',
  'Day 3: 32 patients. From now on the rate falls, but it is still positive.',
  'Day 5: the rate is 0. The ward is fullest: 36 patients.',
  'Day 7: the rate is $-4$. There are 32 patients.',
  'Day 10: 20 patients again. The areas above and below are equal.',
], L => { const r = t => t < 3 ? 4 : t < 7 ? 4 - 2 * (t - 3) : -4, N = t => t < 3 ? 20 + 4 * t : t < 7 ? 32 + 4 * (t - 3) - (t - 3) * (t - 3) : 32 - 4 * (t - 7), G = L.graph({ x: [0, 11], y: [-5, 5], at: [44, 4, 500, 140], sx: 1, sy: 4, xl: 't', yl: 'rate' }), Q = L.graph({ x: [0, 11], y: [10, 40], at: [44, 180, 500, 150], sx: 1, sy: 10, xl: 't', yl: 'patients' }), W = [0, 3, 5, 7, 10];
  return p => { const i = Math.min(3, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)); return [G.axes(), G.area(r, 0, Math.min(x, 5), L.GREEN, .28), x > 5 ? G.area(r, 5, x, L.RED, .28) : null, G.seg([0, 4], [3, 4], L.TX, 2.8), G.seg([3, 4], [7, -4], L.TX, 2.8), G.seg([7, -4], [10, -4], L.TX, 2.8), G.pt(x, r(x), L.RED, null, { r: 6 }), Q.axes(), Q.f(N, L.BLUE, { a: 0, b: Math.max(.02, x), w: 3.2 }), Q.pt(x, N(x), L.BLUE, L.num(N(x), 0), { r: 6 })]; }; });
A('ud1l2_slide', 350, [
  'Left ends: every rectangle is too high. Sum 7.7.',
  'The middle: a bit too much, a bit too little. Sum 6.54. The exact area is 6.59.',
  'Right ends: every rectangle is too low. Sum 5.7.',
], L => { const f = x => 6 / x, G = L.graph({ x: [0, 3.6], y: [0, 7], at: [40, 6, 380, 250], sx: .5, sy: 2 });
  return p => { const k = p / 2, R = []; let s = 0; for (let j = 0; j < 4; j++) { const a = 1 + .5 * j, y = f(a + .5 * k); s += .5 * y; R.push(L.poly([G.P(a, 0), G.P(a, y), G.P(a + .5, y), G.P(a + .5, 0)], L.ORANGE, .25, L.ORANGE), G.pt(a + .5 * k, y, L.RED, null, { r: 5 })); }
    return [G.axes(), ...R, G.f(f, L.BLUE, { a: .87, b: 3.5, w: 3.2 }), L.t(450, L.Y0 + 70, 'sum: ' + L.num(s, 2), { size: 24, b: 1, c: L.ORANGE }), L.t(450, L.Y0 + 104, 'exact: 6.59', { size: 18 })]; }; });
A('ud1l2_err', 365, [
  '4 strips. Left sum: error 1.11. Trapezoids: error 0.11.',
  '8 strips. The error of the left sum is halved. The error of the trapezoids is a quarter.',
  '16 strips. Again a half, and again a quarter.',
], L => { const f = x => 6 / x, G = L.graph({ x: [0.8, 3.2], y: [0, 7], at: [30, 6, 250, 190], sx: 1, sy: 2 }), Q = L.graph({ x: [0.8, 3.2], y: [0, 7], at: [340, 6, 250, 190], sx: 1, sy: 2 }), N = [4, 8, 16], E1 = [1.108, .528, .257], E2 = [.108, .028, .007];
  return p => { const i = Math.min(2, Math.round(p)), y = L.Y0 + 236; return [G.axes(), G.bars(f, 1, 3, N[i], 'left', L.ORANGE), G.f(f, L.BLUE, { a: .9, b: 3.1, w: 2.8 }), Q.axes(), Q.bars(f, 1, 3, N[i], 'trap', L.GREEN), Q.f(f, L.BLUE, { a: .9, b: 3.1, w: 2.8 }), L.t(30, y, 'error of the left sum', { size: 15 }), L.box(200, y - 14, 340 * E1[i] / 1.108, 18, { f: L.ORANGE, op: .5, c: L.ORANGE, r: 2 }), L.t(208 + 340 * E1[i] / 1.108, y, L.num(E1[i], 2), { size: 15 }), L.t(30, y + 34, 'error of the trapezoids', { size: 15 }), L.box(200, y + 20, 340 * E2[i] / 1.108, 18, { f: L.GREEN, op: .5, c: L.GREEN, r: 1 }), L.t(208 + 340 * E2[i] / 1.108, y + 34, L.num(E2[i], 3), { size: 15 })]; }; });
A('ud1l3_shift', 260, [
  'The counter goes from 1 to 5. The rule is $4n-1$.',
  'Slide the counter down by one: 0 to 4. The terms must not change.',
  'So the rule gets $n+1$ for $n$: $4(n+1)-1=4n+3$.',
], L => p => { const m = L.seg(p, 1), X = i => 190 + 84 * i, y = L.Y0 + 40, R = []; for (let i = 0; i < 5; i++) R.push(L.box(X(i) - 30, y + 70, 60, 42, { t: '' + (4 * i + 3), size: 21, b: 1 }), L.t(X(i), y + 14, 'n = ' + (m > .5 ? i : i + 1), { a: 'middle', size: 18, c: m > .5 ? L.ORANGE : L.BLUE, op: Math.max(.15, Math.abs(1 - 2 * m)) }), L.arr([X(i), y + 26], [X(i), y + 62], m > .5 ? L.ORANGE : L.BLUE, 2));
  return [...R, L.t(30, y + 14, 'counter', { size: 17 }), L.t(30, y + 98, 'terms', { size: 17 }), L.till(p, 2, L.t(30, y + 168, 'rule: $4n-1$', { size: 22, b: 1, c: L.BLUE })), L.show(p, 2, L.t(30, y + 168, 'rule: $4n+3$', { size: 22, b: 1, c: L.ORANGE }), L.t(250, y + 168, 'first term: $4 · 0+3=3$', { size: 19 }))]; });
A('ud1l3_stairs', 330, [
  'A staircase with the columns 1, 2, 3, 4, 5. How many squares?',
  'Make a copy and turn it upside down.',
  'Both together fill a rectangle: 5 columns, 6 rows, 30 squares. One staircase has 15.',
], L => p => { const z = 36, x0 = 60, y0 = L.Y0 + 236, m = L.ease(L.seg(p, 2)), R = [], B = []; for (let i = 0; i < 5; i++) { for (let j = 0; j <= i; j++) R.push(L.box(x0 + z * i, y0 - z * (j + 1), z, z, { f: L.BLUE, op: .3, c: L.BLUE, r: 0 })); for (let j = i + 1; j < 6; j++) B.push(L.box(x0 + z * i + 270 * (1 - m), y0 - z * (j + 1), z, z, { f: L.ORANGE, op: .35, c: L.ORANGE, r: 0 })); }
  return [...R, L.show(p, 1, ...B), L.show(p, 2, L.t(300, L.Y0 + 90, '$5 · 6=30$ squares', { size: 21, b: 1 }), L.t(300, L.Y0 + 126, 'half of it: 15', { size: 21, b: 1, c: L.BLUE }))]; });
A('ud1l4_walk', 360, [
  'Start at 1. One step of 0.5 leads to 1.5. Read the height there.',
  '$i=2$: position $1+0.5 · 2=2$.',
  '$i=3$: position 2.5.',
  '$i=4$: position 3. The interval is full. Four strips.',
], L => { const f = x => Math.sqrt(x) + 1, G = L.graph({ x: [0, 3.6], y: [0, 3.2], at: [40, 6, 400, 240], sx: .5, sy: 1 });
  return p => { const k = p + 1, R = []; let s = 0; for (let j = 0; j < 4; j++) { const m = Math.max(0, Math.min(1, k - j)); if (m > .01) { const x = 1 + .5 * (j + 1), y = f(x); if (m > .99) s += .5 * y; R.push(h('g', { key: j, opacity: m }, L.poly([G.P(x - .5, 0), G.P(x - .5, y), G.P(x, y), G.P(x, 0)], L.GREEN, .25, L.GREEN), G.pt(x, y, L.RED, null, { r: 5 }), L.arr([G.X(x - .5), G.Y(0) + 28], [G.X(x), G.Y(0) + 28], L.ORANGE, 2.6))); } }
    return [G.axes(), ...R, G.f(f, L.BLUE, { a: .3, b: 3.5, w: 3 }), L.t(462, L.Y0 + 80, '$i=' + Math.round(k) + '$', { size: 22, b: 1 }), L.t(462, L.Y0 + 112, 'position ' + L.num(1 + .5 * k, 1), { size: 18, c: L.ORANGE }), L.t(462, L.Y0 + 144, 'sum ' + L.num(s, 2), { size: 18, c: L.GREEN })]; }; });
A('ud1l4_n', 350, [
  '$n=4$: width $2/4=0.5$. Position $1+0.5i$.',
  '$n=8$: width $2/8=0.25$. Position $1+0.25i$.',
  '$n=20$: width $2/20=0.1$. Position $1+0.1i$. The line in sigma keeps its form.',
], L => { const f = x => Math.sqrt(x) + 1, G = L.graph({ x: [0, 3.6], y: [0, 3.2], at: [40, 6, 400, 246], sx: 1, sy: 1 }), N = [4, 8, 20];
  return p => { const n = N[Math.min(2, Math.round(p))]; let s = 0; for (let i = 1; i <= n; i++) s += f(1 + 2 * i / n) * 2 / n; return [G.axes(), G.bars(f, 1, 3, n, 'right', L.GREEN), G.f(f, L.BLUE, { a: .3, b: 3.5, w: 3 }), L.t(462, L.Y0 + 80, '$n=' + n + '$', { size: 24, b: 1 }), L.t(462, L.Y0 + 114, 'sum ' + L.num(s, 3), { size: 19, c: L.GREEN }), L.t(462, L.Y0 + 146, 'exact 4.797', { size: 18 })]; }; });
A('ud1l5_read', 290, [
  'Read this sum in three steps.',
  'The width is $4/n$. So the interval is 4 long, and the width becomes $dx$.',
  'At $i=0$ the position is 3. So the interval goes from 3 to 7.',
  'The position becomes $x$. The function is ln.',
], L => p => { const y = L.Y0 + 60, z = y + 130; return [L.t(60, y, 'lim', { size: 22 }), L.t(56, y + 18, '$n$→∞', { size: 13 }), L.t(118, y + 6, 'Σ', { size: 40 }), L.t(160, y, 'ln(', { size: 24 }), L.box(196, y - 26, 104, 38, { t: '$3+4i/n$', size: 20, f: L.BLUE, op: p > 1.5 ? .25 : .06, c: L.BLUE }), L.t(306, y, ') ·', { size: 24 }), L.box(338, y - 26, 62, 38, { t: '$4/n$', size: 20, f: L.ORANGE, op: p > .5 ? .3 : .06, c: L.ORANGE }), L.show(p, 1, L.arr([369, y + 18], [369, z - 28], L.ORANGE, 2.4), L.t(356, z, '$dx$', { size: 25, b: 1, c: L.ORANGE }), L.t(430, y, 'length 4', { size: 18, c: L.ORANGE })), L.show(p, 2, L.t(120, z + 8, '∫', { size: 46 }), L.t(146, z + 26, '3', { size: 18, b: 1, c: L.BLUE }), L.t(152, z - 26, '7', { size: 18, b: 1, c: L.BLUE }), L.t(430, y + 30, 'from 3 to $3+4=7$', { size: 18, c: L.BLUE })), L.show(p, 3, L.arr([248, y + 18], [248, z - 28], L.BLUE, 2.4), L.t(200, z, 'ln $x$', { size: 25, b: 1, c: L.BLUE }))]; });
A('ud1l5_limit', 355, [
  '$n=2$: the right sum is 15. Far too large.',
  '$n=5$: 10.56.',
  '$n=10$: 9.24.',
  '$n=40$: 8.30. The limit is 8.',
], L => { const f = x => 3 * x * x, G = L.graph({ x: [0, 2.3], y: [0, 13], at: [40, 6, 360, 252], sx: .5, sy: 4 }), N = [2, 5, 10, 40];
  return p => { const n = N[Math.min(3, Math.round(p))], s = 4 * (n + 1) * (2 * n + 1) / n / n; return [G.axes(), G.bars(f, 0, 2, n, 'right', L.ORANGE), G.f(f, L.BLUE, { a: 0, b: 2.06, w: 3 }), L.t(430, L.Y0 + 80, '$n=' + n + '$', { size: 24, b: 1 }), L.t(430, L.Y0 + 114, 'sum ' + L.num(s, 2), { size: 21, b: 1, c: L.ORANGE }), L.t(430, L.Y0 + 146, 'limit 8', { size: 18, c: L.BLUE })]; }; });
A('ud1l6_sweep', 470, [
  'The edge starts at $-2$. No area yet: $g(-2)=0$.',
  'To 0: a triangle, 4. $g(0)=4$.',
  'To 2: a rectangle, 8 more. $g(2)=12$.',
  'To 4: a triangle, 4 more. $g(4)=16$, the highest value.',
  'To 5: below the axis. 1 is taken away. $g(5)=15$.',
], L => { const f = t => t < 0 ? 2 * t + 4 : t < 2 ? 4 : 8 - 2 * t, g = x => x < 0 ? (x + 2) * (x + 2) : x < 2 ? 4 + 4 * x : 16 - (4 - x) * (4 - x), G = L.graph({ x: [-2.6, 5.8], y: [-2.6, 5], at: [30, 4, 480, 160], sx: 1, sy: 2, xl: 't', yl: 'f' }), Q = L.graph({ x: [-2.6, 5.8], y: [-1, 18], at: [30, 186, 480, 180], sx: 1, sy: 4, yl: 'g' }), W = [-2, 0, 2, 4, 5];
  return p => { const i = Math.min(3, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)); return [G.axes(), G.area(f, -2, Math.min(x, 4), L.BLUE, .28), x > 4 ? G.area(f, 4, x, L.RED, .3) : null, G.seg([-2, 0], [0, 4], L.TX, 2.8), G.seg([0, 4], [2, 4], L.TX, 2.8), G.seg([2, 4], [5, -2], L.TX, 2.8), G.seg([x, 0], [x, f(x)], L.RED, 2.6), Q.axes(), Q.f(g, L.GREEN, { a: -2, b: Math.max(-1.98, x), w: 3.2 }), Q.pt(x, g(x), L.GREEN, null, { r: 6 }), L.t(545, L.Y0 + 60, 'height ' + L.num(f(x), 1), { size: 19, c: L.RED }), L.t(545, L.Y0 + 270, 'area ' + L.num(g(x), 1), { size: 21, b: 1, c: L.GREEN })]; }; });
A('ud1l6_chain', 400, [
  '$x$ moves with even speed. The edge stands at $x^2$. Now both are at 1.',
  '$x$ goes from 1 to 1.5. The edge goes from 1 to 2.25: a strip of width 1.25.',
  '$x$ goes from 1.5 to 2. The edge goes from 2.25 to 4: width 1.75. That is the factor $2x$.',
], L => { const f = t => 2.6 - .35 * t, G = L.graph({ x: [0, 4.8], y: [0, 3], at: [40, 4, 560, 190], sx: 1, sy: 1, xl: 't' }), y = L.Y0 + 262, X = x => 40 + 560 * x / 4.8;
  return p => { const x = 1 + .5 * p, u = x * x; return [G.axes(), G.area(f, 0, 1, L.BLUE, .25), u > 1.001 ? G.area(f, 1, Math.min(u, 2.25), L.ORANGE, .35) : null, u > 2.251 ? G.area(f, 2.25, u, L.GREEN, .35) : null, G.f(f, L.BLUE, { a: 0, b: 4.6, w: 3 }), G.seg([u, 0], [u, f(u)], L.RED, 3), L.ln([40, y], [600, y], L.AX, 2), ...[0, 1, 2, 3, 4].map(v => [L.ln([X(v), y - 5], [X(v), y + 5], L.AX, 2), L.t(X(v), y + 22, '' + v, { a: 'middle', size: 13 })]), p > .01 ? L.ln([X(1), y], [X(Math.min(x, 1.5)), y], L.ORANGE, 8) : null, p > 1.01 ? L.ln([X(1.5), y], [X(x), y], L.GREEN, 8) : null, L.dot([X(x), y], L.RED, 7), L.t(615, y + 5, '$x=' + L.num(x, 2) + '$', { size: 18, b: 1 }), L.t(615, L.Y0 + 150, '$x^2=' + L.num(u, 2) + '$', { size: 18, b: 1, c: L.RED })]; }; });
A('ud1l7_trace', 470, [
  '$f$ is positive, so $g$ starts to rise.',
  'At 1 $f$ crosses the axis from + to $-$: $g$ has a maximum, 0.92.',
  'At 2.5 $f$ is lowest: $g$ changes its bend.',
  'At 4 $f$ crosses from $-$ to +: $g$ has a minimum, $-1.33$.',
  'To 6 $f$ is positive: $g$ rises and ends at 3, higher than its maximum at 1.',
], L => { const f = t => .5 * (t - 1) * (t - 4), g = x => x * x * x / 6 - 1.25 * x * x + 2 * x, G = L.graph({ x: [0, 6.7], y: [-1.7, 5.3], at: [40, 4, 450, 165], sx: 1, sy: 2, xl: 't', yl: 'f' }), Q = L.graph({ x: [0, 6.7], y: [-1.9, 3.5], at: [40, 190, 450, 175], sx: 1, sy: 1, yl: 'g' }), W = [0, 1, 2.5, 4, 6], M = [[1, 'maximum', L.ORANGE], [2.5, 'inflection point', L.PURPLE], [4, 'minimum', L.ORANGE]];
  return p => { const i = Math.min(3, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)); return [G.axes(), G.area(f, 0, Math.min(x, 1), L.BLUE, .28), x > 1 ? G.area(f, 1, Math.min(x, 4), L.RED, .28) : null, x > 4 ? G.area(f, 4, x, L.BLUE, .28) : null, G.f(f, L.TX, { a: 0, b: 6, w: 2.8 }), G.pt(x, f(x), L.RED, null, { r: 6 }), Q.axes(), Q.f(g, L.GREEN, { a: 0, b: Math.max(.02, x), w: 3.2 }), Q.pt(x, g(x), L.GREEN, null, { r: 6 }), ...M.map((m, j) => p >= j + .999 ? [L.ln([G.X(m[0]), G.Y(f(m[0]))], [Q.X(m[0]), Q.Y(g(m[0]))], m[2], 1.6, { d: 1 }), Q.pt(m[0], g(m[0]), m[2], null, { r: 6.5 }), L.t(520, L.Y0 + 230 + 32 * j, 'at ' + m[0] + ': ' + m[1], { size: 17, b: 1, c: m[2] })] : null)]; }; });
A('ud1l7_reason', 345, [
  'The strip at the start is high: $g$ rises fast.',
  'Lower strips, but still above the axis: $g$ rises more slowly. It bends downward.',
  'At 4 the height is 0: $g$ has its maximum, 8.',
  'Now $f$ is negative: $g$ falls.',
], L => { const f = t => 4 - t, g = x => 4 * x - x * x / 2, G = L.graph({ x: [0, 6.6], y: [-2.6, 4.6], at: [36, 6, 300, 240], sx: 1, sy: 2, xl: 't', yl: 'f' }), Q = L.graph({ x: [0, 6.6], y: [0, 9.4], at: [400, 6, 300, 240], sx: 1, sy: 2, yl: 'g' });
  return p => { const x = [.5, 2, 4, 6].reduce((s, v, i, a) => i && p > i - 1 ? L.lerp(a[i - 1], v, Math.min(1, p - i + 1)) : s, .5), w = .25, R = []; for (let a = 0; a < x - 1e-6; a += w) { const y = f(a + w / 2); R.push(L.poly([G.P(a, 0), G.P(a, y), G.P(a + w, y), G.P(a + w, 0)], y > 0 ? L.BLUE : L.RED, .25, y > 0 ? L.BLUE : L.RED)); }
    return [G.axes(), ...R, G.f(f, L.TX, { a: 0, b: 6, w: 2.8 }), Q.axes(), Q.f(g, L.GREEN, { a: 0, b: x, w: 3.2 }), Q.pt(x, g(x), L.GREEN, L.num(g(x), 1), { r: 6 })]; }; });
A('ud1l8_flip', 340, [
  'Start at 2. The curve is below the axis.',
  'Walk to the right to 6: the area counts minus. The integral from 2 to 6 is $-8$.',
  'Now walk back to 2. Everything is given back: this way counts $+8$. Together 0.',
], L => { const f = x => -3.1416 * Math.sin(Math.PI * (x - 2) / 4), G = L.graph({ x: [0, 7.4], y: [-3.8, 1.2], at: [40, 6, 420, 230], sx: 1, sy: 1 });
  return p => { const x = p <= 1 ? 2 + 4 * p : 6 - 4 * (p - 1), A0 = u => 4 * (1 - Math.cos(Math.PI * (u - 2) / 4)), y = L.Y0 + 60; return [G.axes(), G.area(f, 2, x, L.RED, .3), G.f(f, L.BLUE, { a: 2, b: 6, w: 3 }), G.seg([x, 0], [x, f(x)], L.RED, 3), G.pt(x, 0, L.RED, null, { r: 6 }), L.arr(p <= 1 ? [G.X(2), G.Y(.75)] : [G.X(6), G.Y(.75)], p <= 1 ? [G.X(2 + 4 * p) + .1, G.Y(.75)] : [G.X(x) - .1, G.Y(.75)], p <= 1 ? L.ORANGE : L.GREEN, 3), L.t(490, y, 'to the right: ' + L.num(-A0(p <= 1 ? x : 6), 1), { size: 19, b: 1, c: L.ORANGE }), L.show(p, 2, L.t(490, y + 36, 'back: +' + L.num(8 - A0(x), 1), { size: 19, b: 1, c: L.GREEN })), L.t(490, y + 80, 'total: ' + L.num(-A0(x), 1), { size: 21, b: 1 })]; }; });
A('ud1l8_window', 345, [
  'The window from 1 to 2 under $1/t$. Area 0.693.',
  'The window from 2 to 4: twice as wide, half as high. Area 0.693.',
  'The window from 3 to 6: still 0.693.',
], L => { const f = t => 1 / t, G = L.graph({ x: [0, 6.8], y: [0, 1.5], at: [40, 6, 480, 245], sx: 1, sy: .5, xl: 't' });
  return p => { const x = 1 + p; return [G.axes(), G.area(f, x, 2 * x, L.GREEN, .32), G.f(f, L.BLUE, { a: .67, b: 6.6, w: 3 }), G.seg([x, 0], [x, f(x)], L.ORANGE, 3), G.seg([2 * x, 0], [2 * x, f(2 * x)], L.RED, 3), L.t(545, L.Y0 + 70, 'from ' + L.num(x, 2), { size: 18, c: L.ORANGE }), L.t(545, L.Y0 + 100, 'to ' + L.num(2 * x, 2), { size: 18, c: L.RED }), L.t(545, L.Y0 + 142, 'area ' + L.num(Math.log(2), 3), { size: 21, b: 1, c: L.GREEN })]; }; });
A('ud1l9_tele', 360, [
  '$F$ climbs from 1.5 to 9 between $x=1$ and $x=4$. Cut the way into four steps.',
  'First step: $F$ climbs 1.03. The first strip under $f$ has the same area.',
  'Second step: 1.59.',
  'Third step: 2.16.',
  'Fourth step: 2.72. Stacked up: 7.5, the whole climb.',
], L => { const F = x => .5 * x * x + 1, G = L.graph({ x: [0, 4.6], y: [0, 10], at: [34, 6, 280, 250], sx: 1, sy: 2, yl: 'F' }), Q = L.graph({ x: [0, 4.6], y: [0, 5], at: [372, 6, 230, 250], sx: 1, sy: 1, yl: 'f' }), C = [L.BLUE, L.GREEN, L.ORANGE, L.PURPLE], X = [1, 1.75, 2.5, 3.25, 4], k = 25;
  return p => { const y0 = L.Y0 + 256, R = []; for (let i = 0; i < 4; i++) { const a = X[i], b = X[i + 1], m = (a + b) / 2, d = F(b) - F(a); R.push(L.show(p, i + 1, G.seg([a, F(a)], [b, F(a)], L.T2, 1.4), G.seg([b, F(a)], [b, F(b)], C[i], 5), L.poly([Q.P(a, 0), Q.P(a, m), Q.P(b, m), Q.P(b, 0)], C[i], .3, C[i]), L.box(650, y0 - k * (F(b) - 1.5), 46, k * d, { f: C[i], op: .4, c: C[i], r: 0 }), L.t(704, y0 - k * ((F(a) + F(b)) / 2 - 1.5) + 5, L.num(d, 2), { size: 14, c: C[i] }))); }
    return [G.axes(), G.f(F, L.TX, { a: .2, b: 4.1, w: 2.6 }), G.pt(1, 1.5, L.TX), G.pt(4, 9, L.TX), Q.axes(), Q.f(x => x, L.TX, { a: 0, b: 4.4, w: 2.6 }), ...R, L.show(p, 4, L.t(673, y0 + 22, '7.5', { a: 'middle', size: 19, b: 1 }))]; }; });
A('ud1l9_family', 370, [
  '$C=0$: from $x=1$ to $x=2$ the curve climbs from 1 to 4. That is 3.',
  '$C=3$: from 4 to 7. Again 3.',
  '$C=-2$: from $-1$ to 2. Again 3. The constant cancels.',
], L => { const G = L.graph({ x: [0, 3.2], y: [-2.5, 8], at: [40, 6, 380, 270], sx: 1, sy: 2 });
  return p => { const c = p <= 1 ? 3 * p : 3 - 5 * (p - 1), f = x => x * x + c; return [G.axes(), G.f(x => x * x, L.T2, { a: 0, b: 2.6, w: 1.6, d: 1 }), G.f(f, L.BLUE, { a: 0, b: 2.6, w: 3 }), G.seg([1, 1 + c], [2, 1 + c], L.T2, 1.6), G.seg([2, 1 + c], [2, 4 + c], L.ORANGE, 5), G.pt(1, 1 + c, L.BLUE), G.pt(2, 4 + c, L.BLUE), L.t(450, L.Y0 + 70, '$C=' + L.num(c, 1) + '$', { size: 21, b: 1, c: L.BLUE }), L.t(450, L.Y0 + 106, L.num(4 + c, 1) + (1 + c < 0 ? ' $-$ (' + L.num(1 + c, 1) + ')' : ' $-$ ' + L.num(1 + c, 1)) + ' = 3', { size: 21, b: 1, c: L.ORANGE })]; }; });
A('ud1l10_step', 285, [
  'The exponent $-4$. One step to the right.',
  'It becomes $-3$. Divide by $-3$.',
  'The exponent $-1/2$ becomes $1/2$. Dividing by $1/2$ is multiplying by 2.',
], L => p => { const y = L.Y0 + 70, X = v => 380 + 78 * v, hop = (a, k, c) => { const n = 24, P = []; for (let i = 0; i <= n * k; i++) { const s = i / n; P.push([X(a + s), y - 8 - 46 * 4 * s * (1 - s)]); } return [h('path', { d: P.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join(' '), fill: 'none', stroke: c, strokeWidth: 3 }), L.dot(P[P.length - 1], c, 7)]; };
  return [L.arr([30, y], [735, y], L.AX, 2), ...[-4, -3, -2, -1, 0, 1, 2, 3, 4].map(v => [L.ln([X(v), y - 5], [X(v), y + 5], L.AX, 2), L.t(X(v), y + 25, L.num(v, 0), { a: 'middle', size: 16, c: v === 0 ? L.RED : L.TX })]), ...hop(-4, L.seg(p, 1), L.GREEN), L.show(p, 2, ...hop(-.5, L.seg(p, 2), L.ORANGE)), L.t(40, y + 92, '$x^{-4}$', { size: 24, c: L.GREEN }), L.show(p, 1, L.arr([90, y + 86], [128, y + 86], L.GREEN, 2.4), L.frac(178, y + 86, '$x^{-3}$', '$-3$', { size: 22, c: L.GREEN })), L.show(p, 2, L.t(330, y + 92, '$x^{-1/2}$', { size: 24, c: L.ORANGE }), L.arr([396, y + 86], [434, y + 86], L.ORANGE, 2.4), L.frac(484, y + 86, '$x^{1/2}$', '$1/2$', { size: 22, c: L.ORANGE }), L.t(530, y + 93, '= $2x^{1/2}$', { size: 24, c: L.ORANGE }))]; });
A('ud1l10_split', 335, [
  'One fraction, one term below.',
  'Every term of the top gets its own $x^3$.',
  'Subtract the exponents: $4-3$, $1-3$, $0-3$.',
  'Up by one, divide by the new exponent.',
], L => p => { const y = L.Y0 + 46, X = [150, 330, 510], C = [L.BLUE, L.GREEN, L.ORANGE], a = ['$x^4$', '$6x$', '5'], b = ['$x$', '$6x^{-2}$', '$5x^{-3}$'], c = ['$x^2/2$', '$6x^{-1}/(-1)$', '$5x^{-2}/(-2)$'], S = ['', '+', '−'];
  return [L.till(p, 1, L.frac(330, y, '$x^4+6x-5$', '$x^3$', { size: 24 })), L.show(p, 1, ...X.map((x, i) => [L.frac(x, y, a[i], '$x^3$', { size: 23, c: C[i], w: 54 }), L.t(x - 90, y + 7, S[i], { a: 'middle', size: 24 })])), L.show(p, 2, ...X.map((x, i) => [L.arr([x, y + 30], [x, y + 54], C[i], 2), L.t(x, y + 84, b[i], { a: 'middle', size: 24, c: C[i], b: 1 }), L.t(x - 90, y + 84, S[i], { a: 'middle', size: 24 })])), L.show(p, 3, ...X.map((x, i) => [L.arr([x, y + 98], [x, y + 122], C[i], 2), L.t(x, y + 152, c[i], { a: 'middle', size: 21, c: C[i], b: 1 }), L.t(x - 90, y + 152, S[i], { a: 'middle', size: 24 })]), L.t(600, y + 152, '+ $C$', { size: 21 }))]; });
A('ud1l11_slope', 375, [
  'Left branch, $x=-4$. The slope is $-0.25$, which is $1/x$.',
  '$x=-0.5$: steep downward, slope $-2$.',
  'Right branch, $x=0.5$: slope $2$.',
  '$x=4$: slope 0.25. On both sides the slope is $1/x$.',
], L => { const f = x => Math.log(Math.abs(x)), G = L.graph({ x: [-5, 5], y: [-3, 2.6], at: [40, 6, 480, 280], sx: 1, sy: 1 });
  return p => { const x = p <= 1 ? L.lerp(-4, -.5, p) : p < 1.5 ? -.5 : p <= 2 ? .5 : L.lerp(.5, 4, p - 2), m = 1 / x, w = 1 / Math.hypot(1, m) * 1.3; return [G.axes(), G.f(f, L.GREEN, { a: -4.8, b: -.05, w: 3 }), G.f(f, L.GREEN, { a: .05, b: 4.8, w: 3 }), G.seg([x - w, f(x) - m * w], [x + w, f(x) + m * w], L.RED, 3.4), G.pt(x, f(x), L.RED, null, { r: 6 }), L.t(550, L.Y0 + 70, '$x=' + L.num(x, 2) + '$', { size: 20, b: 1 }), L.t(550, L.Y0 + 104, 'slope ' + L.num(m, 2), { size: 20, b: 1, c: L.RED })]; }; });
A('ud1l11_grow', 440, [
  'No area yet: 1 − cos 0 = 0.',
  'To $π/2$: the area is 1.',
  'To $π$: the area is 2.',
], L => { const G = L.graph({ x: [0, 3.5], y: [0, 1.25], at: [40, 4, 440, 145], sx: .5, sy: .5, nox: 1, xl: 'x', yl: 'sin x' }), Q = L.graph({ x: [0, 3.5], y: [0, 2.4], at: [40, 180, 440, 170], sx: 1, sy: 1, nox: 1, yl: '1 − cos x' });
  return p => { const x = Math.max(.001, p * Math.PI / 2); return [G.axes(), G.area(Math.sin, 0, x, L.BLUE, .3), G.f(Math.sin, L.TX, { a: 0, b: Math.PI, w: 2.8 }), G.seg([x, 0], [x, Math.sin(x)], L.RED, 3), Q.axes(), Q.f(u => 1 - Math.cos(u), L.ORANGE, { a: 0, b: x, w: 3.4 }), Q.pt(x, 1 - Math.cos(x), L.ORANGE, null, { r: 6 }), ...[[Math.PI / 2, 'π/2'], [Math.PI, 'π']].map(v => [L.t(G.X(v[0]), G.Y(0) + 18, v[1], { a: 'middle', size: 14 }), L.t(Q.X(v[0]), Q.Y(0) + 18, v[1], { a: 'middle', size: 14 })]), L.t(520, L.Y0 + 270, 'area ' + L.num(1 - Math.cos(x), 2), { size: 21, b: 1, c: L.ORANGE })]; }; });
A('ud1l12_auc', 345, [
  'The concentration starts at 8 mg per liter.',
  'After 2 hours the area is 10.1.',
  'After 4 hours: 13.8.',
  'After 8 hours: 15.7. The area gets close to 16, but never passes it.',
], L => { const f = t => 8 * Math.exp(-.5 * t), S = t => 16 * (1 - Math.exp(-.5 * t)), G = L.graph({ x: [0, 9.6], y: [0, 9], at: [40, 6, 420, 245], sx: 1, sy: 2, xl: 't' }), W = [0, 2, 4, 8];
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), y0 = L.Y0 + 236; return [G.axes(), G.area(f, 0, x, L.BLUE, .3), G.f(f, L.BLUE, { a: 0, b: 9.2, w: 3 }), G.seg([x, 0], [x, f(x)], L.RED, 2.6), L.box(560, y0 - 208, 70, 208, {}), L.box(560, y0 - 13 * S(x), 70, 13 * S(x), { f: L.BLUE, op: .4, c: L.BLUE, r: 0 }), L.t(552, y0 - 202, '16', { size: 16, c: L.RED, a: 'end' }), L.t(642, y0 - 13 * S(x) + 14, L.num(S(x), 1), { size: 19, b: 1, c: L.BLUE })]; }; });
A('ud1l12_fold', 345, [
  'Without bars: $x-3$. Left of 3 the area counts $-4.5$, right of 3 it counts $+2$.',
  'The bars fold the part below the axis up.',
  'Now both triangles count plus: $4.5+2=6.5$.',
], L => { const G = L.graph({ x: [0, 5.8], y: [-3.4, 3.6], at: [40, 6, 440, 250], sx: 1, sy: 1 });
  return p => { const k = 2 * L.seg(p, 1) - 1, f = x => x < 3 ? k * (3 - x) : x - 3, c = k > 0 ? L.BLUE : L.RED; return [G.axes(), L.poly([G.P(0, 0), G.P(0, 3 * k), G.P(3, 0)], c, .3), G.area(f, 3, 5, L.GREEN, .3), G.seg([0, 3 * k], [3, 0], L.TX, 3), G.seg([3, 0], [5.3, 2.3], L.TX, 3), G.t(.75, 1.05 * k - .1, L.num(4.5 * Math.sign(k || 1), 1), { size: 19, b: 1, c }), G.t(4.2, .4, '2', { size: 19, b: 1, c: L.GREEN }), L.t(510, L.Y0 + 80, k > .99 ? 'total 6.5' : k < -.99 ? 'total −2.5' : '', { size: 21, b: 1 })]; }; });
A('ud1l13_squeeze', 385, [
  '$h=1$: low rectangle 2, high rectangle 5. The strip divided by $h$ is 3.33.',
  '$h=0.5$: between 2 and 3.25. The strip gives 2.58.',
  '$h=0.1$: between 2 and 2.21. The strip gives 2.10.',
  '$h=0.01$: between 2 and 2.02. Everything goes to $f(1)=2$.',
], L => { const f = t => t * t + 1, G = L.graph({ x: [0, 2.3], y: [0, 5.6], at: [40, 6, 330, 290], sx: 1, sy: 1, xl: 't' }), H = [1, .5, .1, .01];
  return p => { const i = Math.min(2, Math.floor(p)), q = L.lerp(H[i], H[i + 1], Math.min(1, p - i)), M = f(1 + q), S = (((1 + q) ** 3 - 1) / 3 + q) / q, y = v => L.Y0 + 296 - v * 52; return [G.axes(), L.poly([G.P(1, 0), G.P(1, M), G.P(1 + q, M), G.P(1 + q, 0)], L.ORANGE, .25, L.ORANGE), G.area(f, 1, 1 + q, L.GREEN, .5), L.poly([G.P(1, 0), G.P(1, 2), G.P(1 + q, 2), G.P(1 + q, 0)], L.BLUE, .3, L.BLUE), G.f(f, L.TX, { a: 0, b: 2.1, w: 2.8 }), L.ln([500, y(0)], [500, y(5.4)], L.AX, 2), ...[0, 1, 2, 3, 4, 5].map(v => [L.ln([495, y(v)], [505, y(v)], L.AX, 2), L.t(486, y(v) + 5, '' + v, { a: 'end', size: 13 })]), L.ln([500, y(2)], [560, y(2)], L.BLUE, 4), L.ln([500, y(M)], [560, y(M)], L.ORANGE, 4), L.dot([530, y(S)], L.GREEN, 7), L.t(570, L.Y0 + 60, '$M=' + L.num(M, 2) + '$', { size: 19, b: 1, c: L.ORANGE }), L.t(570, L.Y0 + 92, 'strip ÷ $h$: ' + L.num(S, 2), { size: 18, b: 1, c: L.GREEN }), L.t(570, L.Y0 + 124, '$m=2$', { size: 19, b: 1, c: L.BLUE })]; }; });
A('ud1l13_two', 360, [
  '$g$ is the area function. It starts at $a$ with 0.',
  '$F$ is another antiderivative. It runs parallel to $g$, here 2 higher.',
  'The climb from $a$ to $b$ is the same on both: $F(b)-F(a)=g(b)$.',
], L => { const g = x => .25 * (x * x - 1), G = L.graph({ x: [0, 5], y: [0, 7], at: [40, 6, 420, 260], sx: 1, sy: 2, nox: 1 });
  return p => [G.axes(), G.f(g, L.GREEN, { a: 1, b: 4.3, w: 3.2 }), G.pt(1, 0, L.GREEN), G.t(4.35, g(4.3) - .1, '$g$', { size: 20, b: 1, c: L.GREEN }), L.t(G.X(1), G.Y(0) + 19, '$a$', { a: 'middle', size: 18 }), L.t(G.X(4), G.Y(0) + 19, '$b$', { a: 'middle', size: 18 }), L.show(p, 1, G.f(x => g(x) + 2, L.BLUE, { a: 1, b: 4.3, w: 3.2 }), G.t(4.35, g(4.3) + 1.9, '$F$', { size: 20, b: 1, c: L.BLUE }), G.arr([1.6, g(1.6) + .1], [1.6, g(1.6) + 1.95], L.T2, 2), G.t(1.7, g(1.6) + .85, '$C=2$', { size: 16 })), L.show(p, 2, G.seg([4, 0], [4, g(4)], L.GREEN, 5), G.seg([1, 2], [4, 2], L.T2, 1.5), G.seg([4, 2.02], [4, g(4) + 2], L.BLUE, 3), L.t(500, L.Y0 + 90, 'climb of $g$: 3.75', { size: 19, b: 1, c: L.GREEN }), L.t(500, L.Y0 + 122, 'climb of $F$: 3.75', { size: 19, b: 1, c: L.BLUE }))]; });
A('ud1l1_thin', 330, [
  'Four strips. Each rectangle takes its height at the right edge. The sum is too large.',
  'Eight strips, each half as wide. The corners above the curve are smaller.',
  '16 strips. The sum hardly changes any more.',
  '32 strips. The sums close in on one number: the integral, 17.49.',
], L => { const f = x => 1 + x * x / 6 + .55 * x, S = 4 + (125 - 1) / 18 + .275 * 24, G = L.graph({ x: [0, 5.6], y: [0, 9], at: [40, 6, 390, 240], sx: 1, sy: 2 }), N = [4, 8, 16, 32];
  return p => { const n = N[Math.min(3, Math.round(p))]; let s = 0; for (let i = 1; i <= n; i++) s += f(1 + 4 * i / n) * 4 / n; return [G.axes(), G.bars(f, 1, 5, n, 'right', L.ORANGE), G.f(f, L.BLUE, { a: .3, b: 5.3, w: 3 }), L.t(456, L.Y0 + 70, n + ' strips', { size: 22, b: 1 }), L.t(456, L.Y0 + 104, 'sum ' + L.num(s, 2), { size: 20, c: L.ORANGE }), L.t(456, L.Y0 + 138, 'integral ' + L.num(S, 2), { size: 18, c: L.BLUE })]; }; });
A('ud1l3_run', 270, [
  'The counter starts at the bottom number: $n=1$. The term is $4 · 1-1=3$.',
  '$n=2$: the term is 7. Running total 10.',
  '$n=3$: the term is 11. Running total 21.',
  '$n=4$: the term is 15. Running total 36.',
  '$n=5$: the top number. The term is 19. Stop. The sum is 55.',
], L => p => { const k = Math.min(4, Math.round(p)), y = L.Y0 + 40, R = []; let s = 0; for (let i = 0; i <= k; i++) { s += 4 * i + 3; R.push(L.box(40 + 112 * i, y + 60, 74, 48, { t: '' + (4 * i + 3), size: 23, b: 1, f: i === k ? L.ORANGE : L.BLUE, op: .25, c: i === k ? L.ORANGE : L.BLUE }), i < k ? L.t(133 + 112 * i, y + 91, '+', { a: 'middle', size: 22 }) : null); }
  return [L.t(40, y + 10, '$n=' + (k + 1) + '$', { size: 27, b: 1, c: L.BLUE }), L.t(150, y + 10, '$4 · ' + (k + 1) + '-1=' + (4 * k + 3) + '$', { size: 23 }), ...R, L.t(40, y + 160, 'running total: ' + s, { size: 23, b: 1, c: L.GREEN })]; });
A('ud1l9_sub', 320, [
  'From $c$ to $b$: the whole area, $F(b)=9$.',
  'From $c$ to $a$: this part is $F(a)=3$.',
  'Take it away: $9-3=6$ is left, the area from $a$ to $b$.',
], L => { const f = x => 1 + .25 * x, G = L.graph({ x: [0, 6.6], y: [0, 3], at: [40, 6, 400, 226], xl: 't' }), a = 2, b = -4 + Math.sqrt(16 + 72 + 0), F = x => x + .125 * x * x, A0 = 2 * (Math.sqrt(10) - 2), B0 = 2 * (Math.sqrt(22) - 2);
  return p => [G.axes(), L.till(1.6, p, G.area(f, 0, B0, L.BLUE, .25)), L.show(1, p, G.area(f, 0, A0, L.RED, .35)), L.show(2, p, G.area(f, A0, B0, L.GREEN, .4)), G.f(f, L.TX, { a: 0, b: 6.4, w: 2.8 }), G.t(0, -.32, 'c', { size: 18 }), G.t(A0, -.32, 'a', { size: 18 }), G.t(B0, -.32, 'b', { size: 18 }), L.t(456, L.Y0 + 64, '$F(b)=9$', { size: 20, c: L.BLUE }), L.show(1, p, L.t(456, L.Y0 + 100, '$F(a)=3$', { size: 20, c: L.RED })), L.show(2, p, L.t(456, L.Y0 + 140, '9 − 3 = 6', { size: 22, c: L.GREEN, b: 1 }))]; });
A('ud1l4_kinds', 340, [
  'Right sum: strip $i$ takes the height at $x_i$, its right end.',
  'Left sum: the height at $x_{i-1}$, its left end.',
  'Midpoint sum: the height in the middle of $x_{i-1}$ and $x_i$.',
  'Trapezoids: both heights, joined by a straight line.',
], L => { const f = x => 1 + .22 * x * x, G = L.graph({ x: [0, 4.6], y: [0, 5.4], at: [40, 6, 360, 240], sx: 1, sy: 1 }), T = ['$f(x_i)$', '$f(x_{i-1})$', 'f(middle)', 'average'];
  return p => { const k = Math.min(3, Math.round(p)), R = []; for (let i = 0; i < 4; i++) { const a = i, b = i + 1, c = i === 2 ? L.ORANGE : L.GREEN, u = k === 0 ? b : k === 1 ? a : a + .5; const y = f(u); R.push(L.poly(k === 3 ? [G.P(a, 0), G.P(a, f(a)), G.P(b, f(b)), G.P(b, 0)] : [G.P(a, 0), G.P(a, y), G.P(b, y), G.P(b, 0)], c, i === 2 ? .4 : .2, c)); if (i === 2) { if (k === 3) R.push(G.pt(a, f(a), L.RED), G.pt(b, f(b), L.RED)); else R.push(G.pt(u, y, L.RED)); } }
    return [G.axes(), ...R, G.f(f, L.BLUE, { a: 0, b: 4.3, w: 2.8 }), L.t(430, L.Y0 + 70, 'strip $i=3$', { size: 20, c: L.ORANGE, b: 1 }), L.t(430, L.Y0 + 102, 'from $x_2$ to $x_3$', { size: 18 }), L.t(430, L.Y0 + 140, 'height: ' + T[k], { size: 18, c: L.RED })]; }; });
A('ud1l5_ends', 345, [
  '$n=4$. Left sum 3.89, right sum 6.70. The area lies between.',
  '$n=10$. The two sums come closer together.',
  '$n=30$. The gap is $11.25/n$.',
  '$n=100$. Both sums head for the same limit: 5.25.',
], L => { const f = x => x * x / 4, G = L.graph({ x: [0, 4.6], y: [0, 4.6], at: [40, 6, 330, 240], sx: 1, sy: 1 }), N = [4, 10, 30, 100], S = (n, k) => { let s = 0; for (let i = 0; i < n; i++) s += f(1 + 3 * (i + k) / n) * 3 / n; return s; }, X = v => 410 + (v - 3.5) / 3.5 * 200;
  return p => { const n = N[Math.min(3, Math.round(p))], a = S(n, 0), b = S(n, 1), y = L.Y0 + 150; return [G.axes(), G.bars(f, 1, 4, n, 'right', L.ORANGE), G.bars(f, 1, 4, n, 'left', L.GREEN), G.f(f, L.BLUE, { a: .4, b: 4.25, w: 2.6 }), L.t(410, L.Y0 + 40, '$n=' + n + '$', { size: 22, b: 1 }), L.ln([400, y], [620, y], L.TX, 1.6), L.ln([X(5.25), y - 12], [X(5.25), y + 12], L.BLUE, 3), L.t(X(5.25), y + 32, '5.25', { a: 'middle', size: 15, c: L.BLUE }), L.dot([X(a), y], L.GREEN, 6), L.dot([X(b), y], L.ORANGE, 6), L.t(410, y - 50, 'left ' + L.num(a, 2), { size: 18, c: L.GREEN }), L.t(520, y - 50, 'right ' + L.num(b, 2), { size: 18, c: L.ORANGE })]; }; });
A('ud1l6_strip', 335, [
  '$h=1$. New area 2.20. Divided by $h$: 2.20. The height at $x$ is 2.',
  '$h=0.5$. New area 1.05. Divided by $h$: 2.10.',
  '$h=0.2$. New area 0.408. Divided by $h$: 2.04.',
  '$h=0.05$. New area 0.1005. Divided by $h$: 2.01. In the limit: exactly $f(x)=2$.',
], L => { const f = x => 2 + .4 * (x - 3) , H = [1, .5, .2, .05], G = L.graph({ x: [0, 5.2], y: [0, 3.4], at: [40, 6, 370, 230], sx: 1, sy: 1, xl: 't' });
  return p => { const i = Math.min(2, Math.floor(p)), w = L.lerp(H[i], H[i + 1], Math.min(1, p - i)), a = w * f(3 + w / 2); return [G.axes(), G.area(f, .5, 3, L.BLUE, .2), G.area(f, 3, 3 + w, L.ORANGE, .55), G.f(f, L.TX, { a: .5, b: 4.8, w: 2.8 }), G.seg([3, 0], [3, 2], L.RED, 3), G.t(2.9, .35, 'x', { a: 'end', size: 17, b: 1 }), L.t(440, L.Y0 + 60, '$h=' + L.num(w, 2) + '$', { size: 21, c: L.ORANGE, b: 1 }), L.t(440, L.Y0 + 94, 'new area ' + L.num(a, 3), { size: 18, c: L.ORANGE }), L.t(440, L.Y0 + 128, 'area/$h$ = ' + L.num(a / w, 3), { size: 18, b: 1 }), L.t(440, L.Y0 + 162, 'height $f(x)$ = 2', { size: 18, c: L.RED })]; }; });
A('ud1l7_level', 330, [
  '$f$ is positive: every strip adds area, $g$ rises.',
  'From 4 on $f$ falls but stays positive: $g$ still rises, flatter and flatter.',
  '$f$ is zero from 7 to 12: nothing is added, nothing is taken away. $g$ stays at 27.5.',
  'After 12 $f$ is negative: $g$ falls. But its value is still positive.',
], L => { const f = x => x < 4 ? 5 : x < 7 ? 5 - 5 * (x - 4) / 3 : x < 12 ? 0 : -1.5 * (x - 12), g = x => x < 4 ? 5 * x : x < 7 ? 20 + 5 * (x - 4) - 5 * (x - 4) * (x - 4) / 6 : x < 12 ? 27.5 : 27.5 - .75 * (x - 12) * (x - 12), G = L.graph({ x: [0, 15], y: [-4, 6], at: [44, 4, 500, 110], sx: 2, sy: 4, yl: 'f' }), Q = L.graph({ x: [0, 15], y: [0, 32], at: [44, 146, 500, 120], sx: 2, sy: 10, yl: 'g' }), W = [4, 7, 12, 14];
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)); return [G.axes(), G.area(f, 0, Math.min(x, 12), L.BLUE, .25), x > 12 ? G.area(f, 12, x, L.RED, .3) : null, G.f(f, L.TX, { a: 0, b: 14, w: 2.6 }), G.pt(x, f(x), L.RED), Q.axes(), Q.f(g, L.GREEN, { a: 0, b: x, w: 3 }), Q.pt(x, g(x), L.GREEN, L.num(g(x), 1), { dy: 20 })]; }; });
A('ud1l8_scale', 335, [
  'The function $f$. The area under it from 1 to 5 is 4.',
  'All heights times 2: the area is $2\\cdot4=8$.',
  'All heights times 0.5: the area is 2.',
  'Times $-1$: the graph flips below the axis, the integral is $-4$.',
], L => { const f = x => 1 + .45 * Math.sin(Math.PI * (x - 1) / 2), C = [1, 2, .5, -1], G = L.graph({ x: [0, 6], y: [-1.8, 3.2], at: [40, 6, 390, 244], sx: 1, sy: 1 });
  return p => { const i = Math.min(2, Math.floor(p)), c = L.lerp(C[i], C[i + 1], Math.min(1, p - i)), g = x => c * f(x); return [G.axes(), G.area(g, 1, 5, c >= 0 ? L.BLUE : L.RED, .28), G.f(f, L.MU, { a: .3, b: 5.6, w: 2 }), G.f(g, c >= 0 ? L.BLUE : L.RED, { a: .3, b: 5.6, w: 3 }), L.t(456, L.Y0 + 70, 'factor ' + L.num(c, 2), { size: 20, c: L.ORANGE, b: 1 }), L.t(456, L.Y0 + 108, 'integral ' + L.num(4 * c, 2), { size: 20, b: 1 })]; }; });
A('ud1l10_terms', 300, [
  'Three terms. Take them one at a time.',
  '$6x^2$: up to $x^3$, divide by 3. Result $2x^3$.',
  '$-8x$: up to $x^2$, divide by 2. Result $-4x^2$.',
  '$5=5x^0$: up to $x$. Result $5x$.',
  'One constant for all three. Finished.',
], L => { const X = [90, 230, 360], T = ['$6x^2$', '$-8x$', '$+5$'], U = ['$2x^3$', '$-4x^2$', '$+5x$'], C = [L.BLUE, L.RED, L.GREEN];
  return p => [L.t(20, L.Y0 + 40, 'function', { size: 16, c: L.MU, a: 'start' }), L.t(20, L.Y0 + 160, 'antiderivative', { size: 16, c: L.MU, a: 'start' }), ...T.map((s, i) => L.t(X[i] + 20, L.Y0 + 84, s, { size: 28, c: C[i], a: 'middle', b: Math.round(p) === i + 1 ? 1 : 0 })), ...U.map((s, i) => L.show(i + 1, p, [L.arr(X[i] + 20, L.Y0 + 100, X[i] + 20, L.Y0 + 176, C[i]), L.t(X[i] + 20, L.Y0 + 208, s, { size: 28, c: C[i], a: 'middle' })])), L.show(4, p, L.t(480, L.Y0 + 208, '$+C$', { size: 28, a: 'middle', b: 1 }))]; });
A('ud1l11_ring', 330, [
  'Four functions on a circle. One step clockwise is a derivative.',
  'From $\\sin x$ the derivative is $\\cos x$, then $-\\sin x$, then $-\\cos x$, then $\\sin x$ again.',
  'Integrating goes back: from $\\sin x$ to $-\\cos x$.',
  'From $\\cos x$ back to $\\sin x$. No minus.',
  'From $-\\sin x$ back to $\\cos x$.',
], L => { const T = ['$\\sin x$', '$\\cos x$', '$-\\sin x$', '$-\\cos x$'], P = [[280, 36], [440, 134], [280, 232], [120, 134]], Q = i => [P[i][0], L.Y0 + P[i][1]], ar = (i, j, c) => { const a = Q(i), b = Q(j), u = [b[0] - a[0], b[1] - a[1]]; return L.arr(a[0] + .3 * u[0], a[1] + .3 * u[1], a[0] + .72 * u[0], a[1] + .72 * u[1], c); };
  return p => { const k = Math.round(p); return [...T.map((s, i) => L.t(P[i][0], Q(i)[1] + 8, s, { size: 25, a: 'middle', b: (k === 2 && (i === 0 || i === 3)) || (k === 3 && (i === 0 || i === 1)) || (k === 4 && (i === 1 || i === 2)) ? 1 : 0 })), k < 2 ? [0, 1, 2, 3].map(i => ar(i, (i + 1) % 4, L.BLUE)) : null, k === 2 ? ar(0, 3, L.GREEN) : null, k === 3 ? ar(1, 0, L.GREEN) : null, k === 4 ? ar(2, 1, L.GREEN) : null, L.t(280, L.Y0 + 140, k < 2 ? 'differentiate' : 'integrate', { size: 18, a: 'middle', c: k < 2 ? L.BLUE : L.GREEN })]; }; });
A('ud1l12_piece', 330, [
  'Two formulas, one integral. Cut at 0, where the formula changes.',
  'Left of 0 the first formula is valid: the triangle has the area 2.',
  'From 0 to $\\frac{\\pi}{2}$ the second formula: $+2$. The total is 4.',
  'From $\\frac{\\pi}{2}$ to $\\pi$ the cosine is negative: $-2$. The total is 2.',
], L => { const f = x => x < 0 ? x + 2 : 2 * Math.cos(x), G = L.graph({ x: [-2.4, 3.6], y: [-2.4, 2.6], at: [30, 6, 400, 240], sx: 1, sy: 1 }), W = [-2, 0, Math.PI / 2, Math.PI], S = [0, 2, 4, 2];
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), k = Math.round(p); return [G.axes(), G.vl ? G.seg([0, -2.3], [0, 2.4], L.ORANGE, 2) : null, G.area(f, -2, Math.min(x, 0), L.GREEN, .3), x > 0 ? G.area(f, 0, Math.min(x, W[2]), L.BLUE, .3) : null, x > W[2] ? G.area(f, W[2], x, L.RED, .3) : null, G.f(f, L.TX, { a: -2, b: -0.001, w: 2.8 }), G.f(f, L.TX, { a: 0, b: Math.PI, w: 2.8 }), L.t(450, L.Y0 + 70, 'total', { size: 17, c: L.MU }), L.t(450, L.Y0 + 102, String(S[k]), { size: 28, b: 1 })]; }; });
A('ud1l13_mean', 330, [
  'A wide strip from 1 to 3. Its mean height is taken at $c\\approx2.08$.',
  'A thinner strip, from 1 to 2: $c\\approx1.53$.',
  'From 1 to 1.4: $c\\approx1.21$.',
  'From 1 to 1.1: $c\\approx1.05$. When $h\\to0$, $c$ is caught between $x$ and $x+h$ and goes to $x$.',
], L => { const f = t => .3 * (t * t + 1), H = [2, 1, .4, .1], G = L.graph({ x: [0, 3.6], y: [0, 3.4], at: [40, 6, 370, 230], sx: 1, sy: 1, xl: 't' });
  return p => { const i = Math.min(2, Math.floor(p)), h = L.lerp(H[i], H[i + 1], Math.min(1, p - i)), b = 1 + h, c = Math.sqrt((b * b * b - 1) / 3 / h), y = f(c); return [G.axes(), G.area(f, 1, b, L.BLUE, .3), G.f(f, L.TX, { a: 0, b: 3.2, w: 2.8 }), G.seg([1, 0], [1, y], L.ORANGE, 2.4), G.seg([b, 0], [b, y], L.ORANGE, 2.4), G.seg([1, y], [b, y], L.ORANGE, 2.8), G.seg([c, 0], [c, y], L.RED, 1.8), G.pt(c, y, L.RED), L.t(440, L.Y0 + 70, '$h=' + L.num(h, 2) + '$', { size: 20, c: L.BLUE }), L.t(440, L.Y0 + 104, '$c=' + L.num(c, 2) + '$', { size: 20, c: L.RED, b: 1 })]; }; });
A('ud1l2_trap', 345, [
  'First strip: the average of the heights 6 and 4, times the width.',
  'Second strip: heights 4 and 3. The height 4 is used a second time.',
  'Third strip: heights 3 and 2.4. Now 3 has been used twice.',
  'Fourth strip: 2.4 and 2. The ends 6 and 2 were used only once. Sum 6.7.',
], L => { const f = x => 6 / x, H = ['6', '4', '3', '2.4', '2'], G = L.graph({ x: [0, 3.6], y: [0, 7], at: [40, 6, 350, 250], sx: .5, sy: 2 });
  return p => { const k = Math.min(3, Math.round(p)), R = []; let s = 0; for (let j = 0; j <= k; j++) { const a = 1 + .5 * j, b = a + .5; s += .25 * (f(a) + f(b)); R.push(L.poly([G.P(a, 0), G.P(a, f(a)), G.P(b, f(b)), G.P(b, 0)], j === k ? L.ORANGE : L.GREEN, .3, j === k ? L.ORANGE : L.GREEN)); }
    return [G.axes(), ...R, G.f(f, L.BLUE, { a: .87, b: 3.4, w: 2.6 }), G.seg([1 + .5 * k, 0], [1 + .5 * k, f(1 + .5 * k)], L.RED, 3.6), G.seg([1.5 + .5 * k, 0], [1.5 + .5 * k, f(1.5 + .5 * k)], L.RED, 3.6),
      ...H.map((t, i) => { const used = (i <= k ? 1 : 0) + (i >= 1 && i <= k + 1 ? 1 : 0); return h('g', { key: i }, L.t(430, L.Y0 + 60 + 30 * i, 'height ' + t, { size: 18 }), L.t(560, L.Y0 + 60 + 30 * i, used + ' ×', { size: 18, b: 1, c: used === 2 ? L.GREEN : used === 1 ? L.ORANGE : L.T2 })); }), L.t(430, L.Y0 + 30, 'used so far', { size: 16, c: L.T2 }), L.t(430, L.Y0 + 226, 'sum ' + L.num(s, 2), { size: 20, b: 1 })]; }; });
A('ud1l2_auc', 360, [
  'Six measurements, five strips of different width.',
  '0 to 0.5 hours: $1.5$.',
  '0.5 to 1: plus $3.5$, together 5.',
  '1 to 2: plus $6.5$, together $11.5$.',
  '2 to 4: plus 7, together $18.5$.',
  '4 to 8: low but wide, plus 5. Together $23.5$.',
], L => { const X = [0, .5, 1, 2, 4, 8], Y = [0, 6, 8, 5, 2, .5], G = L.graph({ x: [0, 8.8], y: [0, 9.2], at: [50, 6, 440, 300], sx: 1, sy: 2, xl: 'hours', yl: 'mg/L' }), C = [L.BLUE, L.GREEN, L.ORANGE, L.PURPLE, L.RED];
  return p => { const out = [G.axes()]; let s = 0; for (let i = 0; i < 5; i++) { const f = Math.max(0, Math.min(1, p - i)); if (f > .01) { const x = L.lerp(X[i], X[i + 1], f), y = L.lerp(Y[i], Y[i + 1], f); s += (x - X[i]) * (Y[i] + y) / 2; out.push(L.poly([[X[i], 0], [X[i], Y[i]], [x, y], [x, 0]].map(z => G.P(z[0], z[1])), { fill: C[i], op: .4 })); } out.push(G.seg([X[i], Y[i]], [X[i + 1], Y[i + 1]], L.TX, 3)); }
    X.forEach((x, i) => out.push(G.pt(x, Y[i], L.TX, null, { r: 5 }))); out.push(L.t(568, L.Y0 + 110, 'area', { size: 19 }), L.t(568, L.Y0 + 145, L.num(s, 1), { size: 23, b: 1, c: L.RED })); return out; }; });
