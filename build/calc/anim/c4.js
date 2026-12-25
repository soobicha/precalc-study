// Calculus 1, unit 4: applications of derivatives. One A(id, height, captions, scene) per animation.
// ---------- 4.1 meaning ----------
A('uc4l1_sentence', 320, [
  '$V$ is the volume in liters, $t$ the time in minutes. What does the line say?',
  'The number in the brackets is the moment.',
  'The letter $V$ tells you which quantity.',
  'The sign: positive means growing.',
  'Number and unit: liters per minute.',
], L => { const y = L.Y0 + 70, bx = (x, w, c, on, k) => h('rect', { key: k, x, y: y - 34, width: w, height: 44, rx: 6, fill: on ? c + '2a' : 'none', stroke: on ? c : 'none', strokeWidth: 1.8 }), S = [['After 5 minutes', L.BLUE], ['the volume', L.GREEN], ['is growing', L.ORANGE], ['at a rate of 12 liters per minute.', L.RED]];
  return p => [bx(268, 30, L.BLUE, p >= 0.95, 'a'), bx(222, 36, L.GREEN, p >= 1.95, 'b'), bx(346, 22, L.ORANGE, p >= 2.95, 'c'), bx(368, 40, L.RED, p >= 3.95, 'd'), L.t(226, y, '$V′$', { size: 32 }), L.t(258, y, '(', { size: 32 }), L.t(275, y, '5', { size: 30 }), L.t(298, y, ')', { size: 32 }), L.t(318, y, '=', { size: 30 }), L.t(348, y, '+', { size: 28 }), L.t(371, y, '12', { size: 30 }), ...S.map((s, i) => L.show(p, i + 1, L.t(120, L.Y0 + 142 + i * 34, s[0], { size: 22, c: s[1], b: 1 })))]; });
A('uc4l1_speed', 340, [
  'A trip. $D$ is the distance in km after $t$ hours. The car starts slowly.',
  'After 1.5 hours the curve is steepest: 90 km per hour.',
  'After 2.5 hours the curve is flatter: only 50 km per hour.',
  'At 3 hours the curve is level: the car stands still, although the distance is large.',
], L => { const G = L.graph({ x: [0, 3.3], y: [0, 210], at: [46, L.Y0 + 6, 320, 232], sx: 1, sy: 50, xl: 't', yl: 'D' }), f = t => 180 * (3 * Math.pow(t / 3, 2) - 2 * Math.pow(t / 3, 3)), d = t => 180 * (6 * t / 9 - 6 * t * t / 27);
  return p => { const t = p <= 1 ? Math.max(0.02, 1.5 * p) : p <= 2 ? 1.5 + (p - 1) : Math.min(3, 2.5 + 0.5 * (p - 2)), v = Math.max(0, d(t)), cx = 500, cy = L.Y0 + 130, a = Math.PI * (1 - v / 120); return [G.axes(), G.f(f, L.BLUE, { a: 0, b: t, w: 3.4 }), G.line(t, f(t), v, L.RED, 2), G.pt(t, f(t), L.RED), h('path', { key: 'g', d: `M ${cx - 86} ${cy} A 86 86 0 0 1 ${cx + 86} ${cy}`, fill: 'none', stroke: L.T2, strokeWidth: 3 }), ...[0, 30, 60, 90, 120].map(n => { const b = Math.PI * (1 - n / 120); return h('g', { key: 'n' + n }, L.t(cx + 104 * Math.cos(b), cy - 104 * Math.sin(b) + 5, String(n), { a: 'middle', size: 15, c: L.T2 })); }), L.ln([cx, cy], [cx + 70 * Math.cos(a), cy - 70 * Math.sin(a)], L.RED, 4), L.dot([cx, cy], L.TX, 5), L.t(cx, cy + 34, 'speed: ' + L.num(v, 0) + ' km/h', { a: 'middle', size: 20, c: L.RED, b: 1 }), L.t(cx, cy + 64, 'distance: ' + L.num(f(t), 0) + ' km', { a: 'middle', size: 20, c: L.BLUE })]; }; });
// ---------- 4.2 motion ----------
A('uc4l2_walk', 360, [
  'A point starts at 0. Its position is $x = t^3 − 6t^2 + 9t$.',
  'Until $t = 1$ it moves right, to 4. The graph rises.',
  'From $t = 1$ to $t = 3$ it moves left, back to 0. The graph falls. At $t = 1$ and $t = 3$ it turns.',
  'After $t = 3$ it moves right again.',
], L => { const G = L.graph({ x: [0, 4.4], y: [-0.6, 4.8], at: [330, L.Y0 + 6, 320, 276], sx: 1, sy: 1, xl: 't', yl: 'x' }), f = t => t * t * t - 6 * t * t + 9 * t, v = t => 3 * (t - 1) * (t - 3), X = u => 40 + u * 56, yl = L.Y0 + 150;
  return p => { const t = p <= 1 ? p : p <= 2 ? 1 + 2 * (p - 1) : Math.min(4, 3 + (p - 2)), w = v(t); return [L.ln([22, yl], [292, yl], L.T2, 2), ...[0, 1, 2, 3, 4].map(n => h('g', { key: 'k' + n }, L.ln([X(n), yl - 5], [X(n), yl + 5], L.T2, 2), L.t(X(n), yl + 26, String(n), { a: 'middle', size: 16, c: L.T2 }))), L.dot([X(f(t)), yl], L.RED, 9), Math.abs(w) > 0.25 ? L.arr([X(f(t)), yl - 26], [X(f(t)) + Math.sign(w) * 40, yl - 26], L.RED, 3) : L.t(X(f(t)), yl - 24, 'v = 0', { a: 'middle', size: 17, c: L.RED, b: 1 }), L.t(40, L.Y0 + 46, '$t$ = ' + L.num(t, 2), { size: 19 }), L.t(150, L.Y0 + 46, '$v$ = ' + L.num(w, 1), { size: 19, c: L.RED }), L.t(40, L.Y0 + 230, w > 0.05 ? 'moving right' : w < -0.05 ? 'moving left' : 'turning around', { size: 20, b: 1 }), G.axes(), G.f(f, L.BLUE, { a: 0, b: Math.max(0.02, t), w: 3 }), G.pt(t, f(t), L.RED)]; }; });
A('uc4l2_distance', 320, [
  'The positions: 0 at the start, 4 at $t = 1$, 0 at $t = 3$ and 4 at $t = 4$.',
  'From 0 to 4: 4 meters.',
  'Back from 4 to 0: 4 more meters. They count, too.',
  'And again from 0 to 4. Total distance 12 meters. The displacement is only 4.',
], L => { const X = u => 60 + u * 80, y = i => L.Y0 + 50 + i * 48, S = [[0, 4, L.BLUE], [4, 0, L.ORANGE], [0, 4, L.GREEN]];
  return p => { const n = S.reduce((a, s, i) => a + 4 * L.seg(p, i + 1), 0); return [...S.map((s, i) => { const m = L.seg(p, i + 1); return m > 0.02 ? h('g', { key: i }, L.arr([X(s[0]), y(i)], [X(L.lerp(s[0], s[1], m)), y(i)], s[2], 5), L.t(X(4) + 26, y(i) + 6, '4 m', { size: 18, c: s[2], b: 1 })) : null; }), L.ln([40, L.Y0 + 196], [400, L.Y0 + 196], L.T2, 2), ...[0, 1, 2, 3, 4].map(k => h('g', { key: 'k' + k }, L.ln([X(k), L.Y0 + 191], [X(k), L.Y0 + 201], L.T2, 2), L.t(X(k), L.Y0 + 222, String(k), { a: 'middle', size: 16, c: L.T2 }))), L.t(480, L.Y0 + 90, 'distance', { size: 18, c: L.T2 }), L.t(480, L.Y0 + 124, L.num(n, 1) + ' m', { size: 28, b: 1 }), L.show(p, 3, L.t(480, L.Y0 + 172, 'displacement', { size: 18, c: L.T2 }), L.t(480, L.Y0 + 204, '4 m', { size: 24 }))]; }; });
// ---------- 4.3 other rates ----------
A('uc4l3_drain', 350, [
  'The tank holds 2000 liters. The drain is opened. At the start 160 liters flow out per minute.',
  'After 5 minutes: less pressure, slower. The rate is −128 liters per minute.',
  'After 10 minutes 720 liters are left. The rate is −96 liters per minute.',
  'After 25 minutes the tank is empty and the rate is 0.',
], L => { const G = L.graph({ x: [0, 27], y: [0, 2200], at: [310, L.Y0 + 6, 330, 244], sx: 5, sy: 500, xl: 't', yl: 'V' }), f = t => 2000 * Math.pow(1 - 0.04 * t, 2), d = t => -160 * (1 - 0.04 * t), x0 = 50, w = 150, yb = L.Y0 + 200, H = 160;
  return p => { const t = p <= 2 ? 5 * p : Math.min(25, 10 + 15 * (p - 2)), k = f(t) / 2000; return [h('rect', { key: 'w', x: x0, y: yb - H * k, width: w, height: H * k, fill: L.BLUE + '55' }), h('path', { key: 't', d: `M ${x0} ${yb - H - 8} V ${yb} H ${x0 + w} V ${yb - H - 8}`, fill: 'none', stroke: L.TX, strokeWidth: 2.6 }), d(t) < -4 ? L.ln([x0 + w + 6, yb - 4], [x0 + w + 6, yb + 26], L.BLUE, Math.max(1, -d(t) / 22)) : null, L.t(x0, yb + 30, L.num(f(t), 0) + ' liters', { size: 19, c: L.BLUE, b: 1 }), L.t(x0, yb + 58, L.num(d(t), 0) + ' liters per minute', { size: 19, c: L.RED, b: 1 }), G.axes(), G.f(f, L.BLUE, { a: 0, b: Math.max(0.1, t), w: 3.2 }), G.line(t, f(t), d(t), L.RED, 1.8), G.pt(t, f(t), L.RED)]; }; });
A('uc4l3_unit', 330, [
  'A graph: the number of steps $S$ of a search in a list with $n$ terms.',
  'The slope triangle. Up: a number of steps.',
  'To the right: a number of terms.',
  'Slope = up over right. So the unit is steps per term. Time does not appear.',
], L => { const G = L.graph({ x: [0, 26], y: [0, 24], at: [36, L.Y0 + 6, 330, 226], sx: 10, sy: 10, xl: 'n', yl: 'S' }), f = n => 5 * Math.log(2 * n), m = 0.5;
  return p => [G.axes(), G.f(f, L.BLUE, { a: 0.55, w: 3 }), G.line(10, f(10), m, L.RED, 2), G.pt(10, f(10), L.TX), L.show(p, 1, G.seg([20, f(10)], [20, f(10) + 5], L.GREEN, 4), L.t(420, L.Y0 + 60, 'up: 5 steps', { size: 21, c: L.GREEN, b: 1 })), L.show(p, 2, G.seg([10, f(10)], [20, f(10)], L.ORANGE, 4), L.t(420, L.Y0 + 106, 'right: 10 terms', { size: 21, c: L.ORANGE, b: 1 })), L.show(p, 3, L.frac(470, L.Y0 + 162, '5 steps', '10 terms', { w: 90, size: 20 }), L.t(420, L.Y0 + 218, '= 0.5 steps per term', { size: 21, c: L.RED, b: 1 }))]; });
// ---------- 4.4 related rates: set-up ----------
A('uc4l4_ring', 340, [
  'A ring in the water. The radius grows by 1 cm every second. Now $r = 1$.',
  '$r = 2$: the area grows at $2π · 2 · 1 = 4π$ cm² per second.',
  '$r = 3$: now at $6π$, about 18.8 cm² per second. The radius still grows at 1.',
], L => { const cx = 170, cy = () => L.Y0 + 138, S = 40;
  return p => { const r = Math.min(3, 1 + p); return [h('circle', { key: 'c', cx, cy: cy(), r: r * S, fill: L.BLUE + '2a', stroke: L.BLUE, strokeWidth: 2.6 }), h('circle', { key: 'd', cx, cy: cy(), r: (r + 0.12) * S, fill: 'none', stroke: L.RED, strokeWidth: 1.6, strokeDasharray: '5 5' }), L.ln([cx, cy()], [cx + r * S, cy()], L.TX, 2.4), L.t(cx + r * S / 2, cy() - 8, '$r$', { a: 'middle', size: 19 }), L.t(370, L.Y0 + 60, '$r$ = ' + L.num(r, 2) + ' cm', { size: 21 }), L.t(370, L.Y0 + 104, '$dr/dt$ = 1 cm per second', { size: 21, c: L.ORANGE }), L.t(370, L.Y0 + 156, '$dA/dt$ = $2πr$ · $dr/dt$', { size: 22, c: L.RED }), L.t(370, L.Y0 + 192, '= ' + L.num(2 * Math.PI * r, 1) + ' cm² per second', { size: 22, c: L.RED, b: 1 })]; }; });
A('uc4l4_pick', 330, [
  'A balloon rises straight up. You stand 300 m away from the place where it started.',
  'Draw it. The height $h$ changes. The distance 300 m stays the same.',
  'You measure the angle $θ$. It changes, too.',
  'Known: the rate of $θ$. Asked: the rate of $h$. The function with opposite and adjacent is the tangent.',
], L => { const A0 = [60, L.Y0 + 236], B0 = [330, L.Y0 + 236];
  return p => { const y = L.Y0 + 236 - 90 - 60 * Math.min(1, p / 3); return [L.ln([30, A0[1]], [370, A0[1]], L.T2, 2), L.dot(A0, L.TX, 6), h('circle', { key: 'b', cx: B0[0], cy: y - 18, r: 18, fill: L.RED + '55', stroke: L.RED, strokeWidth: 2 }), L.show(p, 1, L.ln(A0, B0, L.GREEN, 3.4), L.t(195, A0[1] + 24, '300 m, fixed', { a: 'middle', size: 18, c: L.GREEN }), L.ln(B0, [B0[0], y], L.RED, 3.4), L.t(B0[0] + 12, (A0[1] + y) / 2 + 6, '$h$', { size: 22, c: L.RED })), L.show(p, 2, L.ln(A0, [B0[0], y], L.BLUE, 2), h('path', { d: `M ${A0[0] + 56} ${A0[1]} A 56 56 0 0 0 ${A0[0] + 56 * Math.cos(Math.atan2(A0[1] - y, 270))} ${A0[1] - 56 * Math.sin(Math.atan2(A0[1] - y, 270))}`, fill: 'none', stroke: L.BLUE, strokeWidth: 2.4 }), L.t(A0[0] + 70, A0[1] - 12, '$θ$', { size: 20, c: L.BLUE })), L.show(p, 3, L.t(420, L.Y0 + 100, 'tan $θ$ =', { size: 23 }), L.frac(546, L.Y0 + 93, '$h$', '300', { w: 46, size: 22 }))]; }; });
// ---------- 4.5 related rates ----------
A('uc4l5_ladder', 350, [
  'A 17 m ladder. The foot slides away from the wall at 2 m per minute. Now it is 4 m from the wall.',
  'At $x = 8$ the top falls at 1.07 m per minute.',
  'At $x = 15$ the top is 8 m high and falls at 3.75 m per minute.',
  'At $x = 16.5$ it already falls at about 8 m per minute.',
], L => { const S = 13.4, X0 = 70, gy = () => L.Y0 + 262, W = [4, 8, 15, 16.5];
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), y = Math.sqrt(289 - x * x), v = -2 * x / y; return [L.ln([X0, L.Y0 + 16], [X0, gy()], L.T2, 3), L.ln([X0 - 30, gy()], [X0 + 270, gy()], L.T2, 3), L.ln([X0, gy() - y * S], [X0 + x * S, gy()], L.ORANGE, 6), L.ln([X0, gy()], [X0 + x * S, gy()], L.BLUE, 3), L.ln([X0, gy()], [X0, gy() - y * S], L.RED, 3), L.arr([X0 + x * S, gy() - 12], [X0 + x * S + 34, gy() - 12], L.BLUE, 3), L.arr([X0 - 14, gy() - y * S], [X0 - 14, gy() - y * S + Math.max(6, Math.min(110, 11 * -v))], L.RED, 3), L.t(X0 + x * S / 2, gy() - 8, '$x$', { a: 'middle', size: 18, c: L.BLUE }), L.t(X0 + 8, gy() - y * S / 2, '$y$', { size: 18, c: L.RED }), L.t(390, L.Y0 + 60, '$x$ = ' + L.num(x, 1) + ' m', { size: 20, c: L.BLUE }), L.t(390, L.Y0 + 94, '$dx/dt$ = 2 m per minute', { size: 20, c: L.BLUE }), L.t(390, L.Y0 + 142, '$y$ = ' + L.num(y, 1) + ' m', { size: 20, c: L.RED }), L.t(390, L.Y0 + 176, '$dy/dt$ = ' + L.num(v, 2) + ' m per minute', { size: 20, c: L.RED, b: 1 })]; }; });
A('uc4l5_cone', 350, [
  'Water runs in at 2 cm³ per second, always the same. At a depth of 1 cm the level rises at 5.73 cm per second.',
  'At 3 cm: 0.64 cm per second. The surface is wider now.',
  'At 6 cm: only 0.16 cm per second.',
  'At 9 cm the cup is full. The last bit rises at 0.07 cm per second.',
], L => { const cx = 170, S = 27, yb = () => L.Y0 + 256, W = [1, 3, 6, 9];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), hh = q >= 3 ? 9 : L.lerp(W[n], W[n + 1], q - n), r = hh / 3, v = 18 / (Math.PI * hh * hh), y = yb() - hh * S; return [L.poly([[cx - r * S, y], [cx + r * S, y], [cx, yb()]], L.BLUE + '55', L.BLUE), L.ln([cx - 3 * S, yb() - 9 * S], [cx, yb()], L.TX, 3), L.ln([cx + 3 * S, yb() - 9 * S], [cx, yb()], L.TX, 3), L.ln([cx, L.Y0 + 2], [cx, y], L.BLUE, 3), L.arr([cx + r * S + 18, y], [cx + r * S + 18, y - Math.max(8, 14 * v)], L.RED, 3), L.t(350, L.Y0 + 60, 'inflow: 2 cm³ per second', { size: 20, c: L.BLUE }), L.t(350, L.Y0 + 102, 'depth $h$ = ' + L.num(hh, 1) + ' cm', { size: 20 }), L.t(350, L.Y0 + 138, 'surface = ' + L.num(Math.PI * r * r, 1) + ' cm²', { size: 20 }), L.t(350, L.Y0 + 184, '$dh/dt$ = ' + L.num(v, 2) + ' cm per second', { size: 20, c: L.RED, b: 1 })]; }; });
// ---------- 4.6 local linearity ----------
A('uc4l6_zoom', 330, [
  'Left: a parabola, half of $x^2$, at the point (2, 2). Right: the corner of $|x − 2|$ at (2, 0).',
  'Zoom in, 4 times larger. The parabola gets straighter. The corner is still a corner.',
  '16 times: the parabola looks like a line with slope 2. The corner has not changed.',
], L => { const bx = [30, 350], w = 270, hh = 230, cy = () => L.Y0 + 22 + hh / 2;
  return p => { const z = Math.pow(4, Math.min(2, p)), R = 1.1 / z, sc = (w / 2) / R, one = (k, f, y0, c) => { const cx = bx[k] + w / 2, pts = []; for (let i = 0; i <= 120; i++) { const x = 1 - R + 2 * R * i / 120, y = cy() - (f(x) - y0) * sc; pts.push([cx + (x - 1) * sc, y]); } let d = ''; pts.forEach((q, i) => { const ok = q[1] > L.Y0 + 22 && q[1] < L.Y0 + 22 + hh; d += ok ? (d && pts[i - 1] && pts[i - 1].ok ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ' ' : ''; q.ok = ok; }); return h('g', { key: k }, h('rect', { x: bx[k], y: L.Y0 + 22, width: w, height: hh, fill: 'none', stroke: L.T2, strokeWidth: 1.4 }), h('path', { d, fill: 'none', stroke: c, strokeWidth: 3.2 }), L.dot([cx, cy()], L.TX, 5)); }; return [one(0, x => 0.5 * (x + 1) * (x + 1), 2, L.BLUE), one(1, x => Math.abs(x - 1), 0, L.RED), L.t(bx[0] + 10, L.Y0 + 14, 'parabola', { size: 17, c: L.BLUE, b: 1 }), L.t(bx[1] + 10, L.Y0 + 14, 'corner', { size: 17, c: L.RED, b: 1 }), L.t(bx[1] + w, L.Y0 + 14, L.num(z, 0) + ' times larger', { a: 'end', size: 16, c: L.T2 })]; }; });
A('uc4l6_step', 340, [
  'Wanted: the root of 9.3. Known: at 9 the height is 3.',
  'The step: $9.3 − 9 = 0.3$ to the right.',
  'The tangent line has slope $1/6$. On this step it rises $1/6 · 0.3 = 0.05$.',
  'Start plus rise: $3 + 0.05 = 3.05$. The curve is at 3.0496, a tiny bit lower.',
], L => { const G = L.graph({ x: [8.85, 9.5], y: [2.96, 3.1], at: [60, L.Y0 + 6, 340, 230], sx: 0.1, sy: 0.05, nox: 1, noy: 1 });
  return p => [G.axes(), G.f(Math.sqrt, L.BLUE, { w: 3 }), G.pt(9, 3, L.TX), G.t(9, 2.985, '(9, 3)', { size: 17, a: 'middle' }), L.show(p, 1, G.seg([9, 3], [9.3, 3], L.ORANGE, 4), G.t(9.15, 2.985, 'step 0.3', { size: 17, a: 'middle', c: L.ORANGE })), L.show(p, 2, G.line(9, 3, 1 / 6, L.RED, 2), G.seg([9.3, 3], [9.3, 3.05], L.GREEN, 4), G.t(9.31, 3.02, 'rise 0.05', { size: 17, c: L.GREEN })), L.show(p, 3, G.pt(9.3, 3.05, L.RED), L.t(440, L.Y0 + 90, '3 + 0.05 = 3.05', { size: 23, b: 1, c: L.RED }), L.t(440, L.Y0 + 126, 'calculator: 3.0496', { size: 18, c: L.T2 }))]; });
// ---------- 4.7 L'Hopital ----------
A('uc4l7_ratio', 340, [
  'Two functions: sin $3x$ and $x$. Both are 0 at $x = 0$. At $x = 0.9$ the ratio of the heights is 0.47.',
  'At $x = 0.5$ the ratio is 1.99.',
  'At $x = 0.3$ it is 2.61.',
  'Close to 0 it goes to 3. That is the ratio of the slopes, 3 and 1.',
], L => { const G = L.graph({ x: [-0.1, 1.15], y: [-0.15, 1.25], at: [36, L.Y0 + 6, 340, 246], sx: 0.5, sy: 0.5 }), f = x => Math.sin(3 * x), W = [0.9, 0.5, 0.3, 0.02];
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)); return [G.axes(), G.f(f, L.BLUE, { a: 0, b: 1.05, w: 3 }), G.f(u => u, L.GREEN, { a: 0, b: 1.1, w: 3 }), G.line(0, 0, 3, L.BLUE, 1), G.seg([x - 0.006, 0], [x - 0.006, f(x)], L.BLUE, 4), G.seg([x + 0.006, 0], [x + 0.006, x], L.GREEN, 4), L.t(430, L.Y0 + 56, '$x$ = ' + L.num(x, 2), { size: 20 }), L.t(430, L.Y0 + 100, 'sin $3x$ = ' + L.num(f(x), 3), { size: 20, c: L.BLUE }), L.t(430, L.Y0 + 134, '$x$ = ' + L.num(x, 3), { size: 20, c: L.GREEN }), L.t(430, L.Y0 + 184, 'ratio: ' + L.num(f(x) / x, 2), { size: 24, b: 1, c: L.RED })]; }; });
A('uc4l7_rounds', 330, [
  'Put 0 in: $e^0 − 1 − 0 = 0$, and below 0. The form is 0/0: the rule may be used.',
  'Differentiate the top and the bottom. Put 0 in again: 0/0 again.',
  'Once more. Now 0 gives $1/2$. That is a number: stop.',
], L => { const y = i => L.Y0 + 44 + i * 82, F = (i, a, b, w) => [L.t(40, y(i) + 6, i ? '= lim' : 'lim', { size: 20 }), L.frac(180, y(i), a, b, { w, size: 22 })], C = (i, t, c) => L.t(330, y(i) + 6, t, { size: 20, c, b: 1 });
  return p => [...F(0, '$e^x − 1 − x$', '$x^2$', 130), C(0, '0/0  →  differentiate', L.ORANGE), L.show(p, 1, ...F(1, '$e^x − 1$', '$2x$', 100), C(1, '0/0  →  once more', L.ORANGE)), L.show(p, 2, ...F(2, '$e^x$', '$2$', 50), C(2, 'gives 1/2, done', L.GREEN))]; });
// ---------- 4.8 composite exponentials ----------
A('uc4l8_moves', 330, [
  '$y = (1 + 3x)^{1/x}$ for $x → 0$. The form is "1 to the power infinity": open.',
  'Take ln. The exponent becomes a factor, and the product becomes a quotient.',
  'The quotient has the form 0/0. L\'Hôpital: the limit of ln $y$ is 3.',
  'Go back: if ln $y$ goes to 3, then $y$ goes to $e^3$.',
], L => { const bx = (x, y, w, c, k) => h('rect', { key: k, x, y, width: w, height: 66, rx: 8, fill: c + '1c', stroke: c, strokeWidth: 1.8 }), a = L.Y0 + 14, b = L.Y0 + 172;
  return p => [bx(40, a, 220, L.BLUE, 'a'), L.t(150, a + 42, '$y = (1 + 3x)^{1/x}$', { a: 'middle', size: 21 }), L.show(p, 1, L.arr([150, a + 72], [150, b - 6], L.TX, 3), L.t(162, (a + b) / 2 + 40, 'ln', { size: 21, b: 1 }), bx(40, b, 220, L.ORANGE, 'b'), L.t(64, b + 42, 'ln $y$ =', { size: 21 }), L.frac(192, b + 34, 'ln($1 + 3x$)', '$x$', { w: 96, size: 19 })), L.show(p, 2, L.arr([268, b + 33], [392, b + 33], L.TX, 3), L.t(330, b + 22, 'limit', { a: 'middle', size: 18 }), bx(400, b, 200, L.ORANGE, 'c'), L.t(500, b + 42, 'ln $y$ → 3', { a: 'middle', size: 23 })), L.show(p, 3, L.arr([500, b - 6], [500, a + 72], L.TX, 3), L.t(512, (a + b) / 2 + 40, '$e$ to the power', { size: 19, b: 1 }), bx(400, a, 200, L.GREEN, 'd'), L.t(500, a + 42, '$y → e^3$', { a: 'middle', size: 25, b: 1, c: L.GREEN }))]; });
A('uc4l8_interest', 330, [
  'One dollar with 100 % interest. Paid once a year: 2 dollars.',
  'Twice a year 50 %: 2.25. Four times 25 %: 2.44.',
  'Every month: 2.61. Every day: 2.71.',
  'More often does not help much more. The limit is $e$, about 2.718.',
], L => { const D = [['1', 2, 0], ['2', 2.25, 1], ['4', 2.4414, 1], ['12', 2.613, 2], ['365', 2.7146, 2]], yb = L.Y0 + 224, S = 74;
  return p => [L.ln([40, yb], [600, yb], L.T2, 2), ...D.map((d, i) => { const m = d[2] ? L.seg(p, d[2]) : 1, x = 60 + i * 96; return m > 0.02 ? h('g', { key: i }, h('rect', { x, y: yb - d[1] * S * m, width: 60, height: d[1] * S * m, fill: L.BLUE + '55', stroke: L.BLUE, strokeWidth: 1.6 }), m > 0.9 ? L.t(x + 30, yb - d[1] * S + 22, L.num(d[1], 2), { a: 'middle', size: 17, b: 1 }) : null, L.t(x + 30, yb + 22, d[0] + '×', { a: 'middle', size: 17, c: L.T2 })) : null; }), L.show(p, 3, L.ln([40, yb - 2.71828 * S], [600, yb - 2.71828 * S], L.RED, 2.4, '7 5'), L.t(560, yb - 2.71828 * S - 8, '$e$', { size: 22, c: L.RED, b: 1 }))]; });
A('uc4l1_drug', 330, [
  '$t = 0$: the slope is $−6$. "At the start the amount is decreasing at a rate of 6 mg per hour."',
  '$t = 2$: "After 2 hours it is decreasing at a rate of 4.4 mg per hour."',
  '$t = 5$: "After 5 hours it is decreasing at a rate of 2.8 mg per hour."',
  '$t = 10$: "After 10 hours it is decreasing at a rate of 1.3 mg per hour." The minus is in the word.',
], L => { const G = L.graph({ x: [0, 13], y: [0, 44], at: [40, L.Y0 + 6, 360, 256], sx: 2, sy: 10, xl: 't', yl: 'M' }), f = t => 40 * Math.exp(-0.15 * t), W = [0, 2, 5, 10];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), a = q >= 3 ? 10 : L.lerp(W[n], W[n + 1], q - n), m = -0.15 * f(a), l = Math.max(0, a - 2.4), r = a + 2.6; return [G.axes(), G.f(f, L.BLUE, { a: 0, b: 12.8, w: 3 }), G.seg([l, f(a) + m * (l - a)], [r, f(a) + m * (r - a)], L.RED, 2.8), G.pt(a, f(a), L.TX), L.t(425, L.Y0 + 70, '$t$ =', { size: 19 }), L.t(470, L.Y0 + 70, L.num(a, 1) + ' h', { size: 21, b: 1 }), L.t(425, L.Y0 + 114, 'amount:', { size: 19, c: L.BLUE }), L.t(505, L.Y0 + 114, L.num(f(a), 1) + ' mg', { size: 21, b: 1, c: L.BLUE }), L.t(425, L.Y0 + 158, '$M′$ =', { size: 19, c: L.RED }), L.t(505, L.Y0 + 158, L.num(m, 1), { size: 21, b: 1, c: L.RED }), L.t(425, L.Y0 + 202, 'decreasing at ' + L.num(-m, 1), { size: 18 }), L.t(425, L.Y0 + 226, 'mg per hour', { size: 18 })]; }; });
A('uc4l1_next', 330, [
  'At $t = 2$ the train has gone $120$ km, at a speed of $100$ km per hour.',
  '$0.1$ hours ahead: the tangent says $130$, really $130.2$. Very good.',
  '$0.5$ hours ahead: $170$ against $175$.',
  '$1$ hour ahead: $220$ against $240$. The farther you look, the worse.',
], L => { const G = L.graph({ x: [1.4, 3.3], y: [60, 260], at: [50, L.Y0 + 6, 350, 256], sx: 0.5, sy: 40, xl: 't', yl: 'D' }), f = t => 20 * t * t + 20 * t, W = [0.0001, 0.1, 0.5, 1];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), k = q >= 3 ? 1 : L.lerp(W[n], W[n + 1], q - n), a = 2 + k, g = 120 + 100 * k; return [G.axes(), G.f(f, L.BLUE, { a: 1.42, b: 3.08, w: 3 }), G.seg([1.7, 90], [a, g], L.RED, 2.8), k > 0.03 ? G.seg([a, g], [a, f(a)], L.ORANGE, 4) : null, G.pt(2, 120, L.TX), G.pt(a, g, L.RED), G.pt(a, f(a), L.BLUE), L.t(425, L.Y0 + 70, 'ahead:', { size: 19 }), L.t(515, L.Y0 + 70, L.num(k, 1) + ' h', { size: 21, b: 1 }), L.t(425, L.Y0 + 114, 'tangent:', { size: 19, c: L.RED }), L.t(515, L.Y0 + 114, L.num(g, 0), { size: 21, b: 1, c: L.RED }), L.t(425, L.Y0 + 158, 'really:', { size: 19, c: L.BLUE }), L.t(515, L.Y0 + 158, L.num(f(a), 1), { size: 21, b: 1, c: L.BLUE }), L.t(425, L.Y0 + 202, 'gap:', { size: 19, c: L.ORANGE }), L.t(515, L.Y0 + 202, L.num(f(a) - g, 1), { size: 21, b: 1, c: L.ORANGE })]; }; });
A('uc4l2_slopes', 392, [
  'Above: the position. At $t = 0.5$ its tangent has the slope $3.75$. Below, this number is a height.',
  'At $t = 1$ the tangent is level. The velocity is $0$.',
  'At $t = 2$ the position falls. The velocity is $−3$, below the axis.',
  'At $t = 3$ level again: velocity $0$.',
  'At $t = 3.7$ the position rises steeply: velocity $5.67$.',
], L => { const G = L.graph({ x: [0, 4.4], y: [-0.7, 5], at: [50, L.Y0 + 2, 370, 148], sx: 1, sy: 2, xl: 't', yl: 'x' }), F = L.graph({ x: [0, 4.4], y: [-4.2, 9.6], at: [50, L.Y0 + 164, 370, 148], sx: 1, sy: 3, xl: 't', yl: 'v' }), f = t => t * t * t - 6 * t * t + 9 * t, v = t => 3 * (t - 1) * (t - 3), W = [0.5, 1, 2, 3, 3.7];
  return p => { const q = Math.max(p, 0), n = Math.min(3, Math.floor(q)), a = q >= 4 ? 3.7 : L.lerp(W[n], W[n + 1], q - n), m = v(a), r = 0.75 / Math.sqrt(1 + (m * 0.35) * (m * 0.35)); return [G.axes(), G.f(f, L.BLUE, { a: 0, b: 4.05, w: 3 }), G.seg([a - r, f(a) - m * r], [a + r, f(a) + m * r], L.RED, 2.8), G.pt(a, f(a), L.TX), F.axes(), F.f(v, L.RED, { a: 0, b: a, w: 3 }), F.seg([a, 0], [a, m], L.RED, 4), F.pt(a, m, L.RED), L.t(450, L.Y0 + 60, '$t$ = ' + L.num(a, 1), { size: 19 }), L.t(450, L.Y0 + 96, 'slope above:', { size: 18, c: L.RED }), L.t(450, L.Y0 + 122, L.num(m, 2), { size: 22, b: 1, c: L.RED }), L.t(450, L.Y0 + 214, 'height below:', { size: 18, c: L.RED }), L.t(450, L.Y0 + 240, L.num(m, 2), { size: 22, b: 1, c: L.RED })]; }; });
A('uc4l2_speed', 340, [
  'Above the axis and rising: the velocity is positive and grows. The speed grows too.',
  'Above and falling: the velocity gets smaller, and so does the speed.',
  'Below and falling: the velocity gets more negative, but the speed grows!',
  'Below and rising: the velocity increases, and the speed gets smaller.',
], L => { const G = L.graph({ x: [0, 6.4], y: [-3.3, 3.3], at: [40, L.Y0 + 6, 330, 252], sx: 1, sy: 1, xl: 't', yl: 'v' }), f = t => 2.6 * Math.sin(t * Math.PI / 3), z = L.Y0 + 132, k = 38;
  return p => { const q = Math.max(p, 0), a = 0.75 + 1.5 * Math.min(q, 3), y = f(a), up = Math.cos(a * Math.PI / 3) > 0, fast = (y > 0) === up; return [G.axes(), G.f(f, L.BLUE, { a: 0, b: 6.2, w: 3 }), G.seg([a, 0], [a, y], L.RED, 4), G.pt(a, y, L.TX), L.ln([410, z], [640, z], L.T2, 1.6), h('rect', { key: 'v', x: 435, y: y > 0 ? z - y * k : z, width: 46, height: Math.max(1, Math.abs(y) * k), fill: L.RED }), h('rect', { key: 's', x: 560, y: z - Math.abs(y) * k, width: 46, height: Math.max(1, Math.abs(y) * k), fill: L.GREEN }), L.t(458, L.Y0 + 254, 'velocity ' + L.num(y, 1), { a: 'middle', size: 17, c: L.RED, b: 1 }), L.t(583, L.Y0 + 172, 'speed ' + L.num(Math.abs(y), 1), { a: 'middle', size: 17, c: L.GREEN, b: 1 }), L.t(583, L.Y0 + 204, fast ? 'speeding up' : 'slowing down', { a: 'middle', size: 18, b: 1 })]; }; });
A('uc4l3_avg', 354, [
  'Average rate from $t = 10$ to $t = 20$: the orange line has slope $−64$.',
  'From 10 to 15: slope $−80$.',
  'From 10 to 11: slope $−92.8$.',
  'The interval has almost no length. The slope is $−96$: the rate at the moment $t = 10$.',
], L => { const G = L.graph({ x: [0, 27], y: [0, 2200], at: [48, L.Y0 + 6, 360, 252], sx: 5, sy: 500, xl: 't', yl: 'V' }), f = t => 2000 * Math.pow(1 - 0.04 * t, 2), W = [10, 5, 1, 0.02];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), k = q >= 3 ? 0.02 : L.lerp(W[n], W[n + 1], q - n), m = (f(10 + k) - 720) / k, r = Math.min(14, 720 / -m); return [G.axes(), G.f(f, L.BLUE, { a: 0, b: 25, w: 3 }), G.seg([2, 720 - 8 * m], [10 + r, 720 + m * r], L.ORANGE, 2.8), G.pt(10, 720, L.RED), G.pt(10 + k, f(10 + k), L.ORANGE), L.t(430, L.Y0 + 60, 'length of the interval:', { size: 17 }), L.t(430, L.Y0 + 88, L.num(k, k < 0.5 ? 2 : 1) + ' minutes', { size: 21, b: 1 }), L.t(430, L.Y0 + 140, 'average rate:', { size: 17, c: L.ORANGE }), L.t(430, L.Y0 + 168, L.num(m, 1), { size: 24, b: 1, c: L.ORANGE }), L.t(430, L.Y0 + 194, 'liters per minute', { size: 17, c: L.ORANGE })]; }; });
A('uc4l3_stop', 340, [
  '100 units: the next one costs about 8 dollars and brings 16. Make it.',
  '200 units: 12 dollars. Still worth it.',
  '300 units: 16 dollars. Cost and price are equal: stop here.',
  '400 units: 20 dollars for something that brings 16. Too many.',
], L => { const G = L.graph({ x: [0, 460], y: [0, 6900], at: [50, L.Y0 + 6, 320, 252], sx: 100, sy: 2000, xl: 'q', yl: 'C' }), f = q => 1000 + 4 * q + 0.02 * q * q, z = L.Y0 + 214, k = 7.6;
  return p => { const a = 100 + 100 * Math.min(3, Math.max(p, 0)), m = 4 + 0.04 * a, ok = m < 15.9, eq = Math.abs(m - 16) < 0.1; return [G.axes(), G.f(f, L.BLUE, { a: 0, b: 450, w: 3 }), G.seg([a - 90, f(a) - 90 * m], [Math.min(455, a + 90), f(a) + (Math.min(455, a + 90) - a) * m], L.RED, 2.8), G.pt(a, f(a), L.TX), L.ln([400, z], [650, z], L.T2, 1.6), h('rect', { key: 'm', x: 425, y: z - m * k, width: 56, height: m * k, fill: L.RED }), h('rect', { key: 'p', x: 560, y: z - 16 * k, width: 56, height: 16 * k, fill: L.GREEN }), L.ln([400, z - 16 * k], [650, z - 16 * k], L.GREEN, 1.4, '5 5'), L.t(453, z + 22, 'next unit costs ' + L.num(m, 0), { a: 'middle', size: 16, c: L.RED, b: 1 }), L.t(588, z + 22, 'price 16', { a: 'middle', size: 16, c: L.GREEN, b: 1 }), L.t(520, z + 50, eq ? 'stop here' : ok ? 'make one more' : 'one too many', { a: 'middle', size: 19, b: 1 })]; }; });
A('uc4l4_ladder', 350, [
  'The foot is 2 m from the wall. The ladder is steep. The angle falls at $0.05$ radians per minute.',
  '6 m: the angle falls at $0.0625$ radians per minute. The foot still moves at $0.5$ m per minute.',
  '8 m: now $0.083$.',
  '9.6 m: the ladder is nearly flat, and the angle falls at $0.18$. Even motion of the foot, uneven rate of the angle.',
], L => { const S = 24, x0 = 70, y0 = () => L.Y0 + 252, W = [2, 6, 8, 9.6];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), x = q >= 3 ? 9.6 : L.lerp(W[n], W[n + 1], q - n), y = Math.sqrt(100 - x * x), g = y0(), th = Math.atan2(y, x), r = 34; return [L.ln([x0, g - 250], [x0, g], L.T2, 5), L.ln([x0 - 20, g], [x0 + 270, g], L.T2, 5), L.ln([x0, g - y * S], [x0 + x * S, g], L.RED, 5), h('path', { key: 'a', d: `M ${x0 + x * S - r} ${g} A ${r} ${r} 0 0 1 ${x0 + x * S - r * Math.cos(th)} ${g - r * Math.sin(th)}`, fill: 'none', stroke: L.TX, strokeWidth: 2 }), L.t(390, L.Y0 + 50, '$x$ = ' + L.num(x, 1) + ' m', { size: 20, c: L.BLUE }), L.t(390, L.Y0 + 86, '$y$ = ' + L.num(y, 1) + ' m', { size: 20, c: L.GREEN }), L.t(390, L.Y0 + 122, '$θ$ = ' + L.num(th * 180 / Math.PI, 0) + '°', { size: 20 }), L.t(390, L.Y0 + 172, '$dx/dt$ = 0.5 m per minute', { size: 18, c: L.BLUE }), L.t(390, L.Y0 + 206, '$dθ/dt$ = ' + L.num(-0.5 / y, 3), { size: 21, c: L.RED, b: 1 }), L.t(390, L.Y0 + 230, 'radians per minute', { size: 17, c: L.RED })]; }; });
A('uc4l4_corner', 340, [
  'One second: the two strips and the corner. Added area divided by time: $16$.',
  'Half a second: $15$. The strips are half as wide, the corner is only a quarter as large.',
  '$0.1$ seconds: $14.2$.',
  '$0.01$ seconds: $14.02$. The corner has disappeared. What remains is $2 · 4 + 6 · 1 = 14$.',
], L => { const S = 36, x0 = 50, y0 = () => L.Y0 + 240, W = [1, 0.5, 0.1, 0.01];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), d = q >= 3 ? 0.01 : L.lerp(W[n], W[n + 1], q - n), a = 2 * d * S, b = d * S, g = y0(); return [h('rect', { key: 'm', x: x0, y: g - 4 * S, width: 6 * S, height: 4 * S, fill: L.BLUE + '33', stroke: L.BLUE, strokeWidth: 2 }), h('rect', { key: 's', x: x0 + 6 * S, y: g - 4 * S, width: a, height: 4 * S, fill: L.ORANGE + '99', stroke: L.ORANGE }), h('rect', { key: 't', x: x0, y: g - 4 * S - b, width: 6 * S, height: b, fill: L.GREEN + '99', stroke: L.GREEN }), h('rect', { key: 'c', x: x0 + 6 * S, y: g - 4 * S - b, width: a, height: b, fill: L.RED, stroke: L.RED }), L.t(x0 + 3 * S, g + 24, '6 m, growing at 2', { a: 'middle', size: 17 }), L.t(x0 + 3 * S, g - 2 * S, '4 m, growing at 1', { a: 'middle', size: 17 }), L.t(390, L.Y0 + 50, 'time: ' + L.num(d, 2) + ' s', { size: 20, b: 1 }), L.t(390, L.Y0 + 90, 'side strip: ' + L.num(8 * d, 2), { size: 18, c: L.ORANGE }), L.t(390, L.Y0 + 118, 'top strip: ' + L.num(6 * d, 2), { size: 18, c: L.GREEN }), L.t(390, L.Y0 + 146, 'corner: ' + L.num(2 * d * d, 4), { size: 18, c: L.RED }), L.t(390, L.Y0 + 196, 'added area per second:', { size: 18 }), L.t(390, L.Y0 + 226, L.num(14 + 2 * d, 2), { size: 24, b: 1 })]; }; });
A('uc4l5_cars', 350, [
  'First car: 50 km per hour. Second car: 80 km per hour. The distance falls at about 94 km per hour.',
  'The first car is 0.3 km away, the second 0.4 km: exactly $−94$.',
  'Both are close to the crossing: about $−93$.',
  'The second car is on the crossing. Now only the first one brings them closer: $−50$.',
], L => { const cx = 60, S = 300, cy = () => L.Y0 + 252, W = [0.005, 0, -0.003, -0.005];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), k = q >= 3 ? -0.005 : L.lerp(W[n], W[n + 1], q - n), x = 0.3 + 50 * k, y = 0.4 + 80 * k, d = Math.hypot(x, y), v = -(x * 50 + y * 80) / d, c = cy(); return [h('rect', { key: 'r1', x: cx - 16, y: c - 256, width: 32, height: 274, fill: '#88888844' }), h('rect', { key: 'r2', x: cx - 40, y: c - 16, width: 250, height: 32, fill: '#88888844' }), L.ln([cx, c - y * S], [cx + x * S, c], L.RED, 3), h('rect', { key: 'a', x: cx + x * S - 12, y: c - 8, width: 24, height: 16, fill: L.BLUE }), h('rect', { key: 'b', x: cx - 8, y: c - y * S - 12, width: 16, height: 24, fill: L.GREEN }), L.t(330, L.Y0 + 50, 'first car: ' + L.num(x, 2) + ' km', { size: 19, c: L.BLUE }), L.t(330, L.Y0 + 84, 'second car: ' + L.num(y, 2) + ' km', { size: 19, c: L.GREEN }), L.t(330, L.Y0 + 118, 'distance $d$: ' + L.num(d, 2) + ' km', { size: 19, c: L.RED }), L.t(330, L.Y0 + 172, 'rate of $d$: ' + L.num(v, 1), { size: 22, c: L.RED, b: 1 }), L.t(330, L.Y0 + 198, 'km per hour', { size: 17, c: L.RED })]; }; });
A('uc4l5_drop', 350, [
  'The ball is 6 m high and falls at 5 m per second. Its shadow is 6 m away and runs in at 20 m per second.',
  'The ball at 4 m: the shadow is at 2 m and moves at 5 m per second.',
  'At 2 m: the shadow moves at 2.2 m per second.',
  'The ball touches the ground and meets its shadow. Rate now: 1.25 m per second.',
], L => { const x0 = 40, S = 27, g = () => L.Y0 + 236, W = [6, 4, 2, 0];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), y = q >= 3 ? 0 : L.lerp(W[n], W[n + 1], q - n), x = 2 * y / (8 - y), v = -80 / ((8 - y) * (8 - y)), G0 = g(); return [L.ln([x0 - 20, G0], [x0 + 9 * S, G0], L.T2, 2), L.ln([x0, G0], [x0, G0 - 8 * S], L.TX, 4), L.dot([x0, G0 - 8 * S], L.ORANGE, 8), h('line', { key: 'ray', x1: x0, y1: G0 - 8 * S, x2: x0 + (2 + x) * S, y2: G0, stroke: L.ORANGE, strokeWidth: 2, strokeDasharray: '6 5' }), L.dot([x0 + 2 * S, G0 - y * S], L.BLUE, 9), h('ellipse', { key: 'sh', cx: x0 + (2 + x) * S, cy: G0 + 4, rx: 12, ry: 4, fill: L.RED }), L.t(340, L.Y0 + 50, 'height $y$ = ' + L.num(y, 1) + ' m', { size: 20, c: L.BLUE }), L.t(340, L.Y0 + 84, '$dy/dt$ = −5 m per second', { size: 20, c: L.BLUE }), L.t(340, L.Y0 + 134, 'shadow at $x$ = ' + L.num(x, 1) + ' m', { size: 20, c: L.RED }), L.t(340, L.Y0 + 170, '$dx/dt$ = ' + L.num(v, 1) + ' m per second', { size: 20, c: L.RED, b: 1 })]; }; });
A('uc4l6_error', 340, [
  '$9.3$: the line says $3.05$. The error is only $0.0004$.',
  '$10$: the error is $0.0044$.',
  '$12$: the line says $3.5$, the root is $3.4641$. The error is $0.036$.',
  '$16$: the line says $4.1667$, the root is $4$. The error is $0.17$.',
], L => { const G = L.graph({ x: [6, 17.6], y: [2.3, 4.5], at: [44, L.Y0 + 6, 360, 252], sx: 2, sy: 0.5, xl: 'x', yl: 'y' }), f = Math.sqrt, W = [9.3, 10, 12, 16];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), a = q >= 3 ? 16 : L.lerp(W[n], W[n + 1], q - n), g = 3 + (a - 9) / 6; return [G.axes(), G.f(f, L.BLUE, { a: 6.1, b: 17.2, w: 3 }), G.seg([6.1, 3 - 2.9 / 6], [17.2, 3 + 8.2 / 6], L.RED, 2.4), G.pt(9, 3, L.TX), G.seg([a, f(a)], [a, g], L.ORANGE, 5), G.pt(a, g, L.RED), G.pt(a, f(a), L.BLUE), L.t(430, L.Y0 + 60, '$x$ = ' + L.num(a, 1), { size: 20 }), L.t(430, L.Y0 + 100, 'line: ' + L.num(g, 4), { size: 19, c: L.RED }), L.t(430, L.Y0 + 132, 'root: ' + L.num(f(a), 4), { size: 19, c: L.BLUE }), L.t(430, L.Y0 + 182, 'error: ' + L.num(g - f(a), 4), { size: 21, c: L.ORANGE, b: 1 })]; }; });
A('uc4l6_descent', 350, [
  'At $w = 2$ the error is 10 and the slope is $−6$. A step of $0.1$: the line promises $9.4$, true is $9.41$.',
  'A step of 1: promised 4, true 5.',
  'A step of 3: promised $−8$, true 1. A negative error is impossible.',
  'A step of 6: true 10. As bad as at the start, on the other side of the valley.',
], L => { const G = L.graph({ x: [0.6, 9], y: [-9, 15], at: [44, L.Y0 + 4, 360, 262], sx: 1, sy: 5, xl: 'w', yl: 'E' }), f = w => (w - 5) * (w - 5) + 1, W = [0.1, 1, 3, 6];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), k = q >= 3 ? 6 : L.lerp(W[n], W[n + 1], q - n), a = 2 + k, g = 10 - 6 * k, e = Math.min(k, 3.1); return [G.axes(), G.f(f, L.BLUE, { a: 1.4, b: 8.6, w: 3 }), G.seg([1.4, 13.6], [2 + e, 10 - 6 * e], L.RED, 2.6), g > -8.9 ? G.pt(a, g, L.RED) : null, G.pt(2, 10, L.TX), G.pt(a, f(a), L.BLUE), L.t(430, L.Y0 + 60, 'step: ' + L.num(k, 1), { size: 20 }), L.t(430, L.Y0 + 104, 'promised: ' + L.num(g, 1), { size: 20, c: L.RED }), L.t(430, L.Y0 + 140, 'true: ' + L.num(f(a), 2), { size: 20, c: L.BLUE, b: 1 })]; }; });
A('uc4l7_race', 340, [
  '$x = 1$: the power is $1$, $e^x$ is $2.7$. The quotient $x^3$ over $e^x$ is $0.37$.',
  '$x = 3$: $27$ against $20$. For a while the power leads: $1.34$.',
  '$x = 10$: $1000$ against $22 026$. The quotient is only $0.045$.',
  '$x = 20$: the quotient is $0.00002$. It goes to $0$.',
], L => { const G = L.graph({ x: [0, 22], y: [0, 1.55], at: [50, L.Y0 + 6, 350, 252], sx: 5, sy: 0.5, xl: 'x', yl: 'y' }), f = x => x * x * x * Math.exp(-x), W = [1, 3, 10, 20];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), a = q >= 3 ? 20 : L.lerp(W[n], W[n + 1], q - n); return [G.axes(), G.f(f, L.BLUE, { a: 0, b: 21.5, w: 3 }), G.seg([a, 0], [a, f(a)], L.RED, 3), G.pt(a, f(a), L.RED), L.t(425, L.Y0 + 60, '$x$ = ' + L.num(a, 1), { size: 20 }), L.t(425, L.Y0 + 100, '$x^3$ = ' + L.num(a * a * a, 0), { size: 19, c: L.GREEN }), L.t(425, L.Y0 + 134, '$e^x$ = ' + (a > 14 ? L.num(Math.exp(a) / 1e6, 1) + ' million' : L.num(Math.exp(a), a < 4 ? 1 : 0)), { size: 19, c: L.ORANGE }), L.t(425, L.Y0 + 184, 'quotient: ' + L.num(f(a), a > 14 ? 5 : 2), { size: 21, c: L.RED, b: 1 })]; }; });
A('uc4l7_gap', 340, [
  '$x = 1$: the values are $1$ and $0.582$. Difference $0.418$.',
  '$x = 0.5$: both are larger. Difference $0.459$.',
  '$x = 0.1$: $10$ and $9.508$. Difference $0.492$.',
  '$x = 0.01$: $100$ and $99.501$. Both go to infinity, the difference goes to one half.',
], L => { const G = L.graph({ x: [0, 1.3], y: [0, 0.62], at: [54, L.Y0 + 6, 350, 252], sx: 0.5, sy: 0.1, xl: 'x', yl: 'y' }), f = x => 1 / x - 1 / Math.expm1(x), W = [1, 0.5, 0.1, 0.01];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), a = q >= 3 ? 0.01 : L.lerp(W[n], W[n + 1], q - n); return [G.axes(), G.hl(0.5, L.T2, { w: 1.4 }), G.f(f, L.ORANGE, { a: 0.005, b: 1.25, w: 3 }), G.pt(a, f(a), L.RED), L.t(425, L.Y0 + 60, '$x$ = ' + L.num(a, 2), { size: 20 }), L.t(425, L.Y0 + 100, 'first: ' + L.num(1 / a, 3), { size: 19, c: L.BLUE }), L.t(425, L.Y0 + 134, 'second: ' + L.num(1 / Math.expm1(a), 3), { size: 19, c: L.GREEN }), L.t(425, L.Y0 + 184, 'difference: ' + L.num(f(a), 3), { size: 21, c: L.RED, b: 1 }), L.t(70, L.Y0 + 34, 'height = difference', { size: 16, c: L.ORANGE })]; }; });
A('uc4l8_back', 354, [
  'Input ln $y$ = 2. The curve $e^u$ gives the output $y$ = 7.4.',
  'ln $y$ = 2.7: $y$ = 14.9.',
  'ln $y$ = 2.9: $y$ = 18.2.',
  'ln $y$ goes to 3. No jump on the way, so $y$ goes to $e^3$, about 20.1.',
], L => { const G = L.graph({ x: [0, 3.6], y: [0, 26], at: [60, L.Y0 + 6, 350, 256], sx: 1, sy: 5, xl: 'u', yl: 'y' }), W = [2, 2.7, 2.9, 3];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), a = q >= 3 ? 3 : L.lerp(W[n], W[n + 1], q - n), v = Math.exp(a); return [G.axes(), G.f(Math.exp, L.BLUE, { a: 0, b: 3.25, w: 3 }), G.seg([a, 0], [a, v], L.ORANGE, 3), G.seg([a, v], [0, v], L.GREEN, 3), G.pt(a, 0, L.ORANGE), G.pt(0, v, L.GREEN), G.pt(a, v, L.TX), L.t(430, L.Y0 + 70, 'ln $y$ = ' + L.num(a, 2), { size: 21, c: L.ORANGE }), L.t(430, L.Y0 + 112, '$y$ = ' + L.num(v, 1), { size: 21, c: L.GREEN }), L.show(p, 3, L.t(430, L.Y0 + 162, '$y → e^3$', { size: 24, b: 1, c: L.RED }))]; }; });
A('uc4l8_slow', 340, [
  '$x = 0.1$: the value is 9.99.',
  '$x = 0.01$: 8.59. Still far from the limit.',
  '$x = 0.0001$: 7.97.',
  '$x = 0.00000001$: 7.67. It moves toward $e^2 ≈ 7.389$, but very slowly.',
], L => { const X = i => 90 + i * 118, Y = v => L.Y0 + 250 - (v - 6.5) * 62, V = [9.99, 8.59, 7.97, 7.67], N = ['0.1', '0.01', '0.0001', '0.00000001'];
  return p => { const s = [L.ln([60, Y(6.5)], [540, Y(6.5)], L.AX, 1.6), L.ln([60, Y(7.389)], [540, Y(7.389)], L.RED, 2), L.t(548, Y(7.389) + 6, '$e^2$', { size: 20, c: L.RED })]; V.forEach((v, i) => { const k = i ? L.seg(p, i) : 1; if (k > 0) s.push(h('rect', { key: 'r' + i, x: X(i) - 26, y: L.lerp(Y(6.5), Y(v), k), width: 52, height: Y(6.5) - L.lerp(Y(6.5), Y(v), k), fill: L.BLUE, opacity: .8 }), L.t(X(i), Y(v) - 8, String(v), { a: 'middle', size: 18, b: 1 }), L.t(X(i), Y(6.5) + 20, N[i], { a: 'middle', size: 16 })); }); return s; }; });
