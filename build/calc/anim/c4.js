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
  'The tank holds 3000 liters. The drain is opened. At the start 300 liters flow out per minute.',
  'After 5 minutes: less pressure, slower. The rate is −225 liters per minute.',
  'After 10 minutes 750 liters are left. The rate is −150 liters per minute.',
  'After 20 minutes the tank is empty and the rate is 0.',
], L => { const G = L.graph({ x: [0, 22], y: [0, 3300], at: [310, L.Y0 + 6, 330, 244], sx: 5, sy: 1000, xl: 't', yl: 'V' }), f = t => 3000 * Math.pow(1 - 0.05 * t, 2), d = t => -300 * (1 - 0.05 * t), x0 = 50, w = 150, yb = L.Y0 + 200, H = 160;
  return p => { const t = p <= 2 ? 5 * p : Math.min(20, 10 + 10 * (p - 2)), k = f(t) / 3000; return [h('rect', { key: 'w', x: x0, y: yb - H * k, width: w, height: H * k, fill: L.BLUE + '55' }), h('path', { key: 't', d: `M ${x0} ${yb - H - 8} V ${yb} H ${x0 + w} V ${yb - H - 8}`, fill: 'none', stroke: L.TX, strokeWidth: 2.6 }), d(t) < -4 ? L.ln([x0 + w + 6, yb - 4], [x0 + w + 6, yb + 26], L.BLUE, Math.max(1, -d(t) / 40)) : null, L.t(x0, yb + 30, L.num(f(t), 0) + ' liters', { size: 19, c: L.BLUE, b: 1 }), L.t(x0, yb + 58, L.num(d(t), 0) + ' liters per minute', { size: 19, c: L.RED, b: 1 }), G.axes(), G.f(f, L.BLUE, { a: 0, b: Math.max(0.1, t), w: 3.2 }), G.line(t, f(t), d(t), L.RED, 1.8), G.pt(t, f(t), L.RED)]; }; });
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
  'A balloon rises straight up. You stand 500 m away from the place where it started.',
  'Draw it. The height $h$ changes. The distance 500 m stays the same.',
  'You measure the angle $θ$. It changes, too.',
  'Known: the rate of $θ$. Asked: the rate of $h$. The function with opposite and adjacent is the tangent.',
], L => { const A0 = [60, L.Y0 + 236], B0 = [330, L.Y0 + 236];
  return p => { const y = L.Y0 + 236 - 90 - 60 * Math.min(1, p / 3); return [L.ln([30, A0[1]], [370, A0[1]], L.T2, 2), L.dot(A0, L.TX, 6), h('circle', { key: 'b', cx: B0[0], cy: y - 18, r: 18, fill: L.RED + '55', stroke: L.RED, strokeWidth: 2 }), L.show(p, 1, L.ln(A0, B0, L.GREEN, 3.4), L.t(195, A0[1] + 24, '500 m, fixed', { a: 'middle', size: 18, c: L.GREEN }), L.ln(B0, [B0[0], y], L.RED, 3.4), L.t(B0[0] + 12, (A0[1] + y) / 2 + 6, '$h$', { size: 22, c: L.RED })), L.show(p, 2, L.ln(A0, [B0[0], y], L.BLUE, 2), h('path', { d: `M ${A0[0] + 56} ${A0[1]} A 56 56 0 0 0 ${A0[0] + 56 * Math.cos(Math.atan2(A0[1] - y, 270))} ${A0[1] - 56 * Math.sin(Math.atan2(A0[1] - y, 270))}`, fill: 'none', stroke: L.BLUE, strokeWidth: 2.4 }), L.t(A0[0] + 70, A0[1] - 12, '$θ$', { size: 20, c: L.BLUE })), L.show(p, 3, L.t(420, L.Y0 + 100, 'tan $θ$ =', { size: 23 }), L.frac(546, L.Y0 + 93, '$h$', '500', { w: 46, size: 22 }))]; }; });
// ---------- 4.5 related rates ----------
A('uc4l5_ladder', 350, [
  'A 25 m ladder. The foot slides away from the wall at 3 m per minute. Now it is 7 m from the wall.',
  'At $x = 15$ the top falls at 2.25 m per minute.',
  'At $x = 20$ it falls at 4 m per minute.',
  'At $x = 24$ the top is 7 m high and falls at about 10.3 m per minute.',
], L => { const S = 9.2, X0 = 70, gy = () => L.Y0 + 262, W = [7, 15, 20, 24];
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), y = Math.sqrt(625 - x * x), v = -3 * x / y; return [L.ln([X0, L.Y0 + 16], [X0, gy()], L.T2, 3), L.ln([X0 - 30, gy()], [X0 + 270, gy()], L.T2, 3), L.ln([X0, gy() - y * S], [X0 + x * S, gy()], L.ORANGE, 6), L.ln([X0, gy()], [X0 + x * S, gy()], L.BLUE, 3), L.ln([X0, gy()], [X0, gy() - y * S], L.RED, 3), L.arr([X0 + x * S, gy() - 12], [X0 + x * S + 34, gy() - 12], L.BLUE, 3), L.arr([X0 - 14, gy() - y * S], [X0 - 14, gy() - y * S + Math.min(110, 9 * -v)], L.RED, 3), L.t(X0 + x * S / 2, gy() - 8, '$x$', { a: 'middle', size: 18, c: L.BLUE }), L.t(X0 + 8, gy() - y * S / 2, '$y$', { size: 18, c: L.RED }), L.t(390, L.Y0 + 60, '$x$ = ' + L.num(x, 1) + ' m', { size: 20, c: L.BLUE }), L.t(390, L.Y0 + 94, '$dx/dt$ = 3 m per minute', { size: 20, c: L.BLUE }), L.t(390, L.Y0 + 142, '$y$ = ' + L.num(y, 1) + ' m', { size: 20, c: L.RED }), L.t(390, L.Y0 + 176, '$dy/dt$ = ' + L.num(v, 2) + ' m per minute', { size: 20, c: L.RED, b: 1 })]; }; });
A('uc4l5_cone', 340, [
  'Water runs in at 2 cm³ per second, always the same. At a depth of 1 cm the level rises at 2.55 cm per second.',
  'At 2 cm: 0.64 cm per second. The surface is wider now.',
  'At 3 cm: only 0.28 cm per second.',
], L => { const cx = 180, S = 54, yb = () => L.Y0 + 248;
  return p => { const hh = 1 + Math.min(2, p), r = hh / 2, v = 8 / (Math.PI * hh * hh); return [L.poly([[cx - r * S, yb() - hh * S], [cx + r * S, yb() - hh * S], [cx, yb()]], L.BLUE + '55', L.BLUE), L.ln([cx - 2 * S, yb() - 4 * S], [cx, yb()], L.TX, 3), L.ln([cx + 2 * S, yb() - 4 * S], [cx, yb()], L.TX, 3), L.ln([cx, L.Y0 + 2], [cx, yb() - hh * S], L.BLUE, 3), L.arr([cx + r * S + 14, yb() - hh * S], [cx + r * S + 14, yb() - hh * S - Math.max(9, 26 * v)], L.RED, 3), L.t(370, L.Y0 + 70, 'inflow: 2 cm³ per second', { size: 20, c: L.BLUE }), L.t(370, L.Y0 + 116, 'depth $h$ = ' + L.num(hh, 2) + ' cm', { size: 20 }), L.t(370, L.Y0 + 162, '$dh/dt$ = ' + L.num(v, 2) + ' cm per second', { size: 20, c: L.RED, b: 1 })]; }; });
// ---------- 4.6 local linearity ----------
A('uc4l6_zoom', 330, [
  'Left: $y = x^2$ at the point (1, 1). Right: a corner at (1, 0).',
  'Zoom in, 4 times larger. The parabola gets straighter. The corner is still a corner.',
  '16 times: the parabola looks like a line with slope 2. The corner has not changed.',
], L => { const bx = [30, 350], w = 270, hh = 230, cy = () => L.Y0 + 22 + hh / 2;
  return p => { const z = Math.pow(4, Math.min(2, p)), R = 1.1 / z, sc = (w / 2) / R, one = (k, f, y0, c) => { const cx = bx[k] + w / 2, pts = []; for (let i = 0; i <= 120; i++) { const x = 1 - R + 2 * R * i / 120, y = cy() - (f(x) - y0) * sc; pts.push([cx + (x - 1) * sc, y]); } let d = ''; pts.forEach((q, i) => { const ok = q[1] > L.Y0 + 22 && q[1] < L.Y0 + 22 + hh; d += ok ? (d && pts[i - 1] && pts[i - 1].ok ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + ' ' : ''; q.ok = ok; }); return h('g', { key: k }, h('rect', { x: bx[k], y: L.Y0 + 22, width: w, height: hh, fill: 'none', stroke: L.T2, strokeWidth: 1.4 }), h('path', { d, fill: 'none', stroke: c, strokeWidth: 3.2 }), L.dot([cx, cy()], L.TX, 5)); }; return [one(0, x => x * x, 1, L.BLUE), one(1, x => Math.abs(x - 1), 0, L.RED), L.t(bx[0] + 10, L.Y0 + 14, 'parabola', { size: 17, c: L.BLUE, b: 1 }), L.t(bx[1] + 10, L.Y0 + 14, 'corner', { size: 17, c: L.RED, b: 1 }), L.t(bx[1] + w, L.Y0 + 14, L.num(z, 0) + ' times larger', { a: 'end', size: 16, c: L.T2 })]; }; });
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
