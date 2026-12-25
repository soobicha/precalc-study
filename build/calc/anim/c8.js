// Calculus 1, unit 8: step animations (c8-1 to c8-13). at: [left, top (below the caption), width, height]
// ---------- 8.1 average value ----------
A('uc8l1_samples', 350, [
  '3 measurements: 5, 9, 5. Average 6.33.',
  '6 measurements: average 6.08.',
  '12 measurements: average 6.02.',
  '48 measurements: average 6.00. The number settles at 6.',
], L => { const f = x => 6 * x - x * x, G = L.graph({ x: [0, 7], y: [0, 10], at: [36, 6, 380, 254], sx: 1, sy: 3 }), N = [3, 6, 12, 48];
  return p => { const n = N[Math.min(3, Math.floor(p + 0.5))], w = 6 / n, r = [G.axes()]; let s = 0; for (let i = 0; i < n; i++) { const x = w * (i + 0.5); s += f(x) / n; r.push(G.seg([x, 0], [x, f(x)], L.ORANGE, n > 20 ? 2.4 : 5)); if (n < 20) r.push(G.pt(x, f(x), L.RED, null, { r: 5 })); } r.push(G.f(f, L.BLUE, { a: 0, b: 6, w: 3 }), G.seg([0, s], [6.4, s], L.GREEN, 3), L.t(440, L.Y0 + 70, n + ' heights', { size: 20 }), L.t(440, L.Y0 + 104, 'average ' + L.num(s, 2), { size: 22, b: 1, c: L.GREEN })); return r; }; });
A('uc8l1_level', 350, [
  'The hill 6x − x² from 0 to 6. Area 36.',
  'It sinks where it is high and rises where it is low.',
  'Now it is flat: a rectangle with the height 6. Area still 36.',
], L => { const f = x => 6 * x - x * x, G = L.graph({ x: [0, 7], y: [0, 10], at: [36, 6, 380, 254], sx: 1, sy: 3 });
  return p => { const m = p / 2, g = x => (1 - m) * f(x) + m * 6; return [G.axes(), G.area(g, 0, 6, L.BLUE, 0.28), G.f(f, L.T2, { a: 0, b: 6, w: 1.6 }), G.f(g, L.BLUE, { a: 0, b: 6, w: 4 }), m > 0.02 ? G.seg([0, 0], [0, g(0)], L.BLUE, 4) : null, m > 0.02 ? G.seg([6, 0], [6, g(6)], L.BLUE, 4) : null, G.seg([0, 6], [6.4, 6], L.ORANGE, 2, 1), L.t(440, L.Y0 + 70, 'area 36', { size: 22, b: 1, c: L.BLUE }), L.t(440, L.Y0 + 106, 'width 6', { size: 20 }), L.t(440, L.Y0 + 140, 'height 36 / 6 = 6', { size: 20, c: L.ORANGE })]; }; });
// ---------- 8.2 motion ----------
A('uc8l2_walk', 420, [
  'The velocity is 6 at first. The point starts at 0.',
  'After 1 second: area 5. The point is at 5.',
  'After 3 seconds: area 9. The velocity is 0, the point turns around.',
  'After 5 seconds: 4 back. Displacement 5, distance 13.',
], L => { const v = t => 6 - 2 * t, G = L.graph({ x: [0, 5.8], y: [-5, 7], at: [36, 6, 330, 220], sx: 1, sy: 2, xl: 't', yl: 'v' }), T = [0, 1, 3, 5], X = s => 60 + 46 * s;
  return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), s = 6 * t - t * t, d = t <= 3 ? s : 18 - s, y = L.Y0 + 285, r = [G.axes()]; if (t > 0.02) r.push(G.area(v, 0, Math.min(t, 3), L.GREEN, 0.3)); if (t > 3.02) r.push(G.area(v, 3, t, L.RED, 0.3)); r.push(G.f(v, L.BLUE, { a: 0, b: 5, w: 3 }), G.pt(t, v(t), L.ORANGE, null, { r: 6 }));
    r.push(L.ln([X(-0.4), y], [X(10.4), y], L.TX, 2)); for (let k = 0; k <= 10; k++) r.push(L.ln([X(k), y - 5], [X(k), y + 5], L.TX, 1.5), L.t(X(k), y + 22, '' + k, { a: 'middle', size: 13 })); if (t > 0.02) r.push(L.ln([X(0), y - 14], [X(Math.min(9, t <= 3 ? s : 9)), y - 14], L.GREEN, 5)); if (t > 3.02) r.push(L.ln([X(9), y - 24], [X(s), y - 24], L.RED, 5)); r.push(L.dot([X(s), y], L.ORANGE, 8));
    r.push(L.t(390, L.Y0 + 80, 'displacement: ' + L.num(s, 1), { size: 19, b: 1, c: L.ORANGE }), L.t(390, L.Y0 + 114, 'distance: ' + L.num(d, 1), { size: 19, b: 1, c: L.GREEN })); return r; }; });
A('uc8l2_climb', 370, [
  'Given: a = 2. All velocities 2t + C fit. Which one?',
  'v(1) = 5 fixes it: v = 2t + 3.',
  'All positions t² + 3t + D fit. Which one?',
  's(2) = 3 fixes it: s = t² + 3t − 7. At t = 5 it is 33.',
], L => { const V = L.graph({ x: [0, 5.6], y: [-3, 16], at: [34, 24, 240, 230], sx: 1, sy: 5, xl: 't', yl: 'v' }), S = L.graph({ x: [0, 5.6], y: [-12, 40], at: [330, 24, 240, 230], sx: 1, sy: 10, xl: 't', yl: 's' });
  return p => { const a = L.seg(p, 1), b = L.seg(p, 2), c = L.seg(p, 3), k = L.lerp(-2, 3, a), d = L.lerp(4, -7, c), r = [V.axes()]; if (a < 0.98) [-2, 0, 5].forEach(q => r.push(V.f(t => 2 * t + q, L.T2, { a: 0, b: 5, w: 1.4 }))); r.push(V.f(t => 2 * t + k, a > 0.98 ? L.GREEN : L.BLUE, { a: 0, b: 5, w: 4 }), V.pt(1, 5, L.RED, null, { r: 6 }));
    if (b > 0.02) r.push(h('g', { key: 's', opacity: b }, S.axes(), ...(c < 0.98 ? [-7, -1, 4].map(q => S.f(t => t * t + 3 * t + q, L.T2, { a: 0, b: q > 0 ? 4.6 : 5, w: 1.4 })) : []), S.f(t => t * t + 3 * t + d, c > 0.98 ? L.GREEN : L.BLUE, { a: 0, b: d > -1 ? 4.6 : 5, w: 4 }), S.pt(2, 3, L.RED, null, { r: 6 }), c > 0.98 ? S.pt(5, 33, L.ORANGE, null, { r: 6 }) : null)); return r; }; });
// ---------- 8.3 rates ----------
A('uc8l3_fill', 370, [
  'The rate: 3 liters per minute for 2 minutes, then 5. The tank is empty.',
  'After 2 minutes: 2 · 3 = 6 liters.',
  'After 4 minutes: 2 · 5 = 10 more. Together 16.',
  'After 5 minutes: 21 liters. Area and water are the same number.',
], L => { const G = L.graph({ x: [0, 5.8], y: [0, 6.4], at: [40, 6, 330, 236], sx: 1, sy: 1, xl: 'min' }), T = [0, 2, 4, 5];
  return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), a = t <= 2 ? 3 * t : 6 + 5 * (t - 2), y0 = L.Y0 + 244, H = 8.6 * a, r = [G.axes()]; for (let k = 0; k < 5; k++) { const e = Math.min(k + 1, t); if (e > k + 0.02) { const q = k < 2 ? 3 : 5; r.push(L.poly([G.P(k, 0), G.P(e, 0), G.P(e, q), G.P(k, q)], k < 2 ? L.BLUE : L.GREEN, 0.3, k < 2 ? L.BLUE : L.GREEN)); } } r.push(G.seg([0, 3], [2, 3], L.TX, 3), G.seg([2, 5], [5.2, 5], L.TX, 3), h('rect', { key: 'w', x: 440, y: y0 - H, width: 110, height: H, fill: L.BLUE, fillOpacity: 0.35 }), L.ln([440, y0], [550, y0], L.TX, 3), L.ln([440, y0], [440, y0 - 206], L.TX, 3), L.ln([550, y0], [550, y0 - 206], L.TX, 3), L.t(495, y0 + 26, L.num(a, 1) + ' liters', { a: 'middle', size: 20, b: 1, c: L.BLUE })); return r; }; });
A('uc8l3_hours', 300, [
  'The first hour: from 0 to 1.',
  'The second hour: from 1 to 2.',
  'The third hour: from 2 to 3.',
  'The fourth hour: from 3 to 4. It ends when the clock shows 4.',
], L => { const X = t => 60 + 100 * t, f = t => 60 + 26 * Math.sin(0.9 * t + 0.4);
  return p => { const y0 = L.Y0 + 170, P = (a, b) => { const q = [[X(a), y0]]; for (let i = 0; i <= 30; i++) { const t = a + (b - a) * i / 30; q.push([X(t), y0 - f(t)]); } q.push([X(b), y0]); return q; }, c = [L.BLUE, L.GREEN, L.PURPLE, L.ORANGE][Math.min(3, Math.floor(p + 0.5))], r = []; r.push(L.poly(P(p, p + 1), c, 0.35, c)); const q = P(0, 5).slice(1, -1); for (let i = 0; i + 1 < q.length; i++) r.push(L.ln(q[i], q[i + 1], L.TX, 2.4)); r.push(L.ln([X(-0.1), y0], [X(5.2), y0], L.TX, 2)); for (let k = 0; k <= 5; k++) r.push(L.ln([X(k), y0 - 5], [X(k), y0 + 5], L.TX, 1.6), L.t(X(k), y0 + 24, '' + k, { a: 'middle', size: 16 })); r.push(L.t(X(p + 0.5), y0 - 104, 'hour ' + (Math.floor(p + 0.5) + 1), { a: 'middle', size: 20, b: 1, c })); return r; }; });
// ---------- 8.4 area, upright strips ----------
A('uc8l4_strip', 370, [
  'The strip is at the left end. Top and bottom are the same: height 0.',
  'At x = 1: top 3, bottom 1, height 2.',
  'At x = 2: top 4, bottom 2, height 2.',
  'At x = 3 the curves meet again. Area 4.5.',
], L => { const f = x => 4 * x - x * x, g = x => x, S = x => 1.5 * x * x - x * x * x / 3, G = L.graph({ x: [0, 4.4], y: [0, 4.8], at: [36, 6, 380, 272], sx: 1, sy: 1 });
  return p => { const x = p, r = [G.axes()]; if (x > 0.02) r.push(G.area(f, 0, x, L.BLUE, 0.28, g)); r.push(G.f(f, L.BLUE, { a: 0, b: 4, w: 3 }), G.f(g, L.GREEN, { a: 0, b: 4, w: 3 }), G.seg([x, g(x)], [x, f(x)], L.ORANGE, 8), G.pt(x, f(x), L.BLUE, null, { r: 5 }), G.pt(x, g(x), L.GREEN, null, { r: 5 }));
    r.push(L.t(440, L.Y0 + 60, 'top ' + L.num(f(x), 2), { size: 19, c: L.BLUE }), L.t(440, L.Y0 + 90, 'bottom ' + L.num(g(x), 2), { size: 19, c: L.GREEN }), L.t(440, L.Y0 + 120, 'height ' + L.num(f(x) - g(x), 2), { size: 19, b: 1, c: L.ORANGE }), L.t(440, L.Y0 + 170, 'area ' + L.num(S(x), 2), { size: 21, b: 1 })); return r; }; });
A('uc8l4_shift', 390, [
  'Both curves above the axis. At x = 1: 3 − 1 = 2.',
  '2 lower: 1 − (−1) = 2.',
  '5 lower: −2 − (−4) = 2. The area is still 4.5.',
], L => { const f = x => 4 * x - x * x, G = L.graph({ x: [0, 4], y: [-5.4, 4.6], at: [36, 6, 330, 290], sx: 1, sy: 1 });
  return p => { const s = p <= 1 ? -2 * p : -2 - 3 * (p - 1), F = x => f(x) + s, g = x => x + s, q = v => (v < -0.005 ? '(' + L.num(v, 1) + ')' : L.num(v, 1)); return [G.axes(), G.area(F, 0, 3, L.BLUE, 0.28, g), G.f(F, L.BLUE, { a: 0, b: 3.6, w: 3 }), G.f(g, L.GREEN, { a: 0, b: 3.6, w: 3 }), G.seg([1, g(1)], [1, F(1)], L.ORANGE, 8), L.t(424, L.Y0 + 80, 'top ' + L.num(F(1), 1), { size: 19, c: L.BLUE }), L.t(424, L.Y0 + 110, 'bottom ' + L.num(g(1), 1), { size: 19, c: L.GREEN }), L.t(424, L.Y0 + 144, L.num(F(1), 1) + ' − ' + q(g(1)) + ' = 2', { size: 20, b: 1, c: L.ORANGE })]; }; });
// ---------- 8.5 area, lying strips ----------
A('uc8l5_strip', 330, [
  'At the bottom, y = 0: from 0 to 6. Length 6.',
  'At y = 1: from 1 to 5. Length 4.',
  'At y = 2 the curves meet: length 0. Area 22/3 ≈ 7.33.',
], L => { const G = L.graph({ x: [0, 6.8], y: [0, 3.2], at: [36, 6, 400, 210], sx: 1, sy: 1 }), S = y => 6 * y - y * y / 2 - y * y * y / 3;
  return p => { const y = p, a = y * y, b = 6 - y, r = [G.axes()], P = []; if (y > 0.02) { for (let i = 0; i <= 30; i++) { const v = y * i / 30; P.push(G.P(v * v, v)); } P.push(G.P(b, y), G.P(6, 0)); r.push(L.poly(P, L.BLUE, 0.28)); } r.push(G.f(Math.sqrt, L.GREEN, { a: 0, b: 6.4, w: 3 }), G.f(x => 6 - x, L.BLUE, { a: 3, b: 6, w: 3 }), G.seg([a, y], [b, y], L.ORANGE, 8), G.pt(a, y, L.GREEN, null, { r: 5 }), G.pt(b, y, L.BLUE, null, { r: 5 }), L.t(458, L.Y0 + 46, 'right ' + L.num(b, 2), { size: 18, c: L.BLUE }), L.t(458, L.Y0 + 74, 'left ' + L.num(a, 2), { size: 18, c: L.GREEN }), L.t(458, L.Y0 + 102, 'length ' + L.num(b - a, 2), { size: 18, b: 1, c: L.ORANGE }), L.t(458, L.Y0 + 146, 'area ' + L.num(S(y), 2), { size: 20, b: 1 })); return r; }; });
A('uc8l5_flip', 420, [
  'The region with a lying strip at the height 1: from −2 to 2.',
  'Halfway through the mirroring at the diagonal.',
  'x and y are swapped. The strip stands upright at 1: from −2 to 2. Same length, same area.',
], L => { const G = L.graph({ x: [-3.6, 6.6], y: [-3.6, 6.6], at: [36, 6, 330, 330], sx: 2, sy: 2 });
  return p => { const m = p / 2, T = (x, y) => [(1 - m) * x + m * y, (1 - m) * y + m * x], c = (X, a, b, col) => { const r = []; for (let i = 0; i < 40; i++) { const u = a + (b - a) * i / 40, v = a + (b - a) * (i + 1) / 40; r.push(G.seg(T(X(u), u), T(X(v), v), col, 3)); } return r; }, Q = []; for (let i = 0; i <= 40; i++) { const u = -1 + 4 * i / 40; Q.push(G.P(...T(u * u - 3, u))); } return [G.axes(), G.seg([-3.4, -3.4], [6.4, 6.4], L.T2, 1.4, 1), L.poly(Q, L.BLUE, 0.28), ...c(y => y * y - 3, -1.6, 3.06, L.GREEN), ...c(y => 2 * y, -1.6, 3.2, L.BLUE), G.seg(T(-2, 1), T(2, 1), L.ORANGE, 8), L.t(400, L.Y0 + 90, m > 0.98 ? 'top: 2x' : 'right: 2y', { size: 19, c: L.BLUE }), L.t(400, L.Y0 + 120, m > 0.98 ? 'bottom: x² − 3' : 'left: y² − 3', { size: 19, c: L.GREEN }), L.t(400, L.Y0 + 154, 'length 4', { size: 20, b: 1, c: L.ORANGE })]; }; });
// ---------- 8.6 more than two crossings ----------
A('uc8l6_swap', 400, [
  'The strip starts at −2. Both counters show 0.',
  'From −2 to 0 the cubic is at the top. Integral 4, area 4.',
  'At x = 1 the line is at the top. The integral falls, the area grows.',
  'At x = 2: integral 0, area 8.',
], L => { const f = x => x * x * x - 3 * x, g = x => x, D = x => x * x * x * x / 4 - 2 * x * x + 4, G = L.graph({ x: [-2.6, 2.6], y: [-3.2, 3.2], at: [36, 6, 340, 300], sx: 1, sy: 1 }), T = [-2, 0, 1, 2];
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), r = [G.axes()]; if (x > -1.98) r.push(G.area(f, -2, Math.min(x, 0), L.BLUE, 0.3, g)); if (x > 0.02) r.push(G.area(g, 0, x, L.RED, 0.3, f)); r.push(G.f(f, L.BLUE, { a: -2.1, b: 2.1, w: 3 }), G.f(g, L.GREEN, { a: -2.5, b: 2.5, w: 3 }), G.seg([x, f(x)], [x, g(x)], x <= 0 ? L.BLUE : L.RED, 8)); const n = D(x), a = x <= 0 ? n : 8 - n; r.push(L.t(416, L.Y0 + 70, 'top: ' + (x <= 0 ? 'x³ − 3x' : 'x'), { size: 19, c: x <= 0 ? L.BLUE : L.GREEN }), L.t(416, L.Y0 + 116, 'integral of f − g: ' + L.num(n, 2), { size: 18, c: L.RED }), L.t(416, L.Y0 + 148, 'area: ' + L.num(a, 2), { size: 21, b: 1 })); return r; }; });
A('uc8l6_fold', 370, [
  'f − g = x³ − 4x. Together 4 − 4 = 0.',
  'The negative part is folded up.',
  '|f − g|: together 4 + 4 = 8.',
], L => { const d = x => x * x * x - 4 * x, G = L.graph({ x: [-2.6, 2.6], y: [-3.6, 3.6], at: [36, 6, 360, 272], sx: 1, sy: 1 });
  return p => { const m = 1 - p, e = x => m * d(x); return [G.axes(), G.area(d, -2, 0, L.BLUE, 0.3), G.area(e, 0, 2, m > 0 ? L.RED : L.BLUE, 0.3), G.f(d, L.BLUE, { a: -2, b: 0, w: 3 }), G.f(d, L.T2, { a: 0, b: 2, w: 1.4 }), G.f(e, m > 0 ? L.RED : L.BLUE, { a: 0, b: 2, w: 3 }), L.t(446, L.Y0 + 80, 'left: 4', { size: 20, c: L.BLUE }), L.t(446, L.Y0 + 112, 'right: ' + L.num(-4 * m, 1), { size: 20, c: m > 0 ? L.RED : L.BLUE }), L.t(446, L.Y0 + 152, 'sum: ' + L.num(4 - 4 * m, 1), { size: 22, b: 1 })]; }; });
// ---------- helpers for solids: parallel projection, x to the right and a little forward, y to the back, z up ----------
H('SP', (L, o) => { const X = o.ex || [0.95, 0.18], Y = o.ey || [0.62, -0.4], k = o.k, P = (x, y, z) => [o.at[0] + k * (x * X[0] + y * Y[0]), L.Y0 + o.at[1] + k * (x * X[1] + y * Y[1] - (z || 0))]; return { P, poly: (ps, c, op, st) => L.poly(ps.map(q => P(...q)), c, op === undefined ? 1 : op, st), curve: (fn, a, b, c, w) => { const r = []; let q = P(...fn(a)); for (let i = 1; i <= 40; i++) { const n = P(...fn(a + (b - a) * i / 40)); r.push(L.ln(q, n, c, w || 3)); q = n; } return r; }, axes: (xm, ym) => { const a = P(0, 0, 0), b = P(xm, 0, 0), d = P(0, ym, 0); return [L.arr(a, b, L.TX, 1.5), L.arr(a, d, L.TX, 1.5), L.t(b[0] + 8, b[1] + 8, 'x', { size: 15 }), L.t(d[0] + 6, d[1] - 4, 'y', { size: 15 })]; } }; });
H('OUTL', (shape, w, h) => shape === 'semi' ? Array.from({ length: 25 }, (_, i) => [w / 2 - w / 2 * Math.cos(Math.PI * i / 24), w / 2 * Math.sin(Math.PI * i / 24)]) : shape === 'eq' ? [[0, 0], [w, 0], [w / 2, w * Math.sqrt(3) / 2]] : shape === 'hyp' ? [[0, 0], [w, 0], [w / 2, w / 2]] : shape === 'leg' ? [[0, 0], [w, 0], [0, w]] : [[0, 0], [w, 0], [w, h === undefined ? w : h], [0, h === undefined ? w : h]]);
H('SLX', (S, x, lo, out, d, fill, st) => { const A = out.map(([u, z]) => [x - d / 2, lo + u, z]), C = out.map(([u, z]) => [x + d / 2, lo + u, z]), n = out.length, r = [S.poly(A, fill, 1, st)]; for (let i = 0; i < n; i++) { const j = (i + 1) % n; r.push(S.poly([A[i], A[j], C[j], C[i]], fill, 1, n > 8 ? fill : st)); } r.push(S.poly(C, fill, 1, st)); return r; });
// ---------- 8.7 squares and rectangles ----------
A('uc8l7_build', 370, [
  'The base lies on the table: under y = √x from 0 to 4.',
  'Squares up to x = 1. The last one has the side 1. Volume so far 0.5.',
  'Up to x = 2: side 1.41, area 2. Volume so far 2.',
  'Up to x = 4: side 2, area 4. The whole volume is 8.',
], L => { const S = SP(L, { at: [26, 196], k: 62 }), T = [0, 1, 2, 4], f = Math.sqrt;
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), r = [...S.axes(5, 3)], B = [[0, 0, 0]]; for (let j = 0; j <= 30; j++) B.push([4 * j / 30, f(4 * j / 30), 0]); B.push([4, 0, 0]); r.push(S.poly(B, '#dfe5ea', 1), ...S.curve(t => [t * t, t, 0], 0, 2.05, L.GREEN, 3)); let n = 0; for (let q = 0.25; q <= x + 0.001; q += 0.25) { r.push(...SLX(S, q, 0, OUTL('sq', f(q)), 0.13, '#cfe2f5', L.BLUE)); n++; }
    if (x > 0.02) { const s = f(x), k = 56, x0 = 470, y0 = L.Y0 + 150; r.push(L.poly([[x0, y0], [x0 + k * s, y0], [x0 + k * s, y0 - k * s], [x0, y0 - k * s]], '#cfe2f5', 1, L.BLUE), L.t(x0, y0 + 30, 'side ' + L.num(s, 2), { size: 18, c: L.BLUE }), L.t(x0, y0 + 56, 'area ' + L.num(x, 2), { size: 18, c: L.BLUE }), L.t(x0, y0 + 92, 'volume ' + L.num(x * x / 2, 2), { size: 20, b: 1 })); } return r; }; });
A('uc8l7_heights', 400, [
  'Squares: the height is the length of the strip. Volume 8.1.',
  'Rectangles with the height 2. Volume 9.',
  'Rectangles with the height x: low on the left, high on the right. Volume 6.75.',
], L => { const S = SP(L, { at: [26, 236], k: 62 }), f = x => 4 * x - x * x, g = x => x;
  return p => { const m = Math.min(1, p), n = Math.max(0, p - 1), r = [...S.axes(4, 3)], B = []; for (let j = 0; j <= 30; j++) B.push([3 * j / 30, f(3 * j / 30), 0]); B.push([0, 0, 0]); r.push(S.poly(B, '#dfe5ea', 1)); for (let q = 0.25; q < 2.99; q += 0.25) { const s = f(q) - g(q), H0 = L.lerp(L.lerp(s, 2, m), q, n); r.push(...SLX(S, q, g(q), OUTL('rect', s, H0), 0.13, n > 0.02 ? '#fbe3cd' : m > 0.02 ? '#dcefdc' : '#cfe2f5', n > 0.02 ? L.ORANGE : m > 0.02 ? L.GREEN : L.BLUE)); }
    const V = L.lerp(L.lerp(8.1, 9, m), 6.75, n); r.push(L.t(430, L.Y0 + 90, p < 0.5 ? 'height = strip' : p < 1.5 ? 'height = 2' : 'height = x', { size: 20, c: p < 0.5 ? L.BLUE : p < 1.5 ? L.GREEN : L.ORANGE, b: 1 }), L.t(430, L.Y0 + 128, 'volume ' + L.num(V, 2), { size: 22, b: 1 })); return r; }; });
// ---------- 8.8 triangles and half circles ----------
A('uc8l8_shapes', 330, [
  'A square: height s. Area s².',
  'A right triangle with a leg on the base: half of it. ½ s².',
  'An equilateral triangle: 0.433 s².',
  'A half circle with the diameter s: 0.393 s².',
  'A right triangle with the hypotenuse below: ¼ s².',
], L => { const N = 48, res = q => { const o = [], n = q.length, len = []; let T = 0; for (let i = 1; i < n + 1; i++) { const a = q[i - 1], b = q[i % n]; T += i < n || 1 ? Math.hypot(b[0] - a[0], b[1] - a[1]) : 0; len.push(T); } for (let k = 0; k < N; k++) { const t = T * k / N; let i = 0; while (len[i] < t) i++; const a = q[i], b = q[(i + 1) % n], s0 = i ? len[i - 1] : 0, m = (t - s0) / ((len[i] - s0) || 1); o.push([a[0] + m * (b[0] - a[0]), a[1] + m * (b[1] - a[1])]); } return o; }, rot = q => [...q.slice(1), q[0]], Q = [[[1, 0], [1, 1], [0, 1], [0, 0]], [[1, 0], [0.5, 0.5], [0, 1], [0, 0]], [[1, 0], [0.75, Math.sqrt(3) / 4], [0.5, Math.sqrt(3) / 2], [0, 0]], null, [[1, 0], [0.75, 0.25], [0.5, 0.5], [0, 0]]].map(q => q || Array.from({ length: 33 }, (_, i) => [0.5 + 0.5 * Math.cos(Math.PI * i / 32), 0.5 * Math.sin(Math.PI * i / 32)])), up = q => { const o = []; let T = 0; const c = [0]; for (let i = 1; i < q.length; i++) { T += Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]); c.push(T); } for (let k = 0; k <= N; k++) { const t = T * k / N; let i = 1; while (i < q.length - 1 && c[i] < t) i++; const m = (t - c[i - 1]) / ((c[i] - c[i - 1]) || 1); o.push([q[i - 1][0] + m * (q[i][0] - q[i - 1][0]), q[i - 1][1] + m * (q[i][1] - q[i - 1][1])]); } return o; }, U = Q.map(up), V = [1, 0.5, Math.sqrt(3) / 4, Math.PI / 8, 0.25], C = [L.BLUE, L.GREEN, L.ORANGE, L.RED, L.PURPLE];
  return p => { const i = Math.min(3, Math.floor(p)), m = Math.min(1, p - i), k = 210, x0 = 80, y0 = L.Y0 + 232, c = C[Math.round(Math.min(4, p))], pts = U[i].map((a, j) => [x0 + k * L.lerp(a[0], U[i + 1][j][0], m), y0 - k * L.lerp(a[1], U[i + 1][j][1], m)]); return [L.poly(pts, c, 0.25, c), L.ln([x0, y0], [x0 + k, y0], L.TX, 5), L.t(x0 + k / 2, y0 + 26, 's', { a: 'middle', size: 20 }), L.t(370, L.Y0 + 100, 'area = ' + L.num(L.lerp(V[i], V[i + 1], m), 3) + ' · s²', { size: 24, b: 1, c })]; }; });
A('uc8l8_circle', 400, [
  'The base is the circle with the radius 3. The cut is at x = −3.',
  'At x = −1: strip 5.66. Volume so far 16.2.',
  'At x = 1: the strip is 5.66 again and gets shorter now. Volume so far 46.2.',
  'At x = 3 the solid is finished: 36√3 ≈ 62.4.',
], L => { const S = SP(L, { at: [180, 226], k: 40 }), R = x => Math.sqrt(Math.max(0, 9 - x * x)), T = [-3, -1, 1, 3], V = x => Math.sqrt(3) * (9 * x - x * x * x / 3 + 18);
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), r = [], B = []; for (let j = 0; j < 60; j++) B.push([3 * Math.cos(j * Math.PI / 30), 3 * Math.sin(j * Math.PI / 30), 0]); r.push(S.poly(B, '#dfe5ea', 1, L.GREEN)); for (let q = -2.75; q <= x + 0.001; q += 0.25) r.push(...SLX(S, q, -R(q), OUTL('eq', 2 * R(q)), 0.13, '#fbe3cd', L.ORANGE)); const s = 2 * R(x), k = 24, x0 = 510, y0 = L.Y0 + 160; if (s > 0.05) r.push(L.poly([[x0 - k * s / 2, y0], [x0 + k * s / 2, y0], [x0, y0 - k * s * Math.sqrt(3) / 2]], '#fbe3cd', 1, L.ORANGE)); r.push(L.t(x0, y0 + 30, 'strip ' + L.num(s, 2), { a: 'middle', size: 18, c: L.ORANGE }), L.t(x0, y0 + 58, 'x = ' + L.num(x, 2), { a: 'middle', size: 18 }), L.t(x0, y0 + 94, 'volume ' + L.num(V(x), 1), { a: 'middle', size: 21, b: 1 })); return r; }; });
// ---------- helpers for solids of revolution, seen from the side ----------
H('ELL', (L, G, c, axis, r, k, col, op, st, vert) => { const q = []; for (let i = 0; i < 48; i++) { const w = Math.PI * i / 24, u = c + k * r * Math.cos(w), v = axis + r * Math.sin(w); q.push(vert ? G.P(v, u) : G.P(u, v)); } return L.poly(q, col, op, st); });
H('SOL', (L, G, r, a, b, axis, k, vert) => { const top = [], bot = [], n = 50, P = (u, v) => vert ? G.P(v, u) : G.P(u, v); for (let i = 0; i <= n; i++) { const u = a + (b - a) * i / n; top.push(P(u, axis + r(u))); bot.unshift(P(u, axis - r(u))); } return [L.poly([...top, ...bot], '#cfe2f5', 1), ...(r(a) > 0.01 ? [ELL(L, G, a, axis, r(a), k, '#cfe2f5', 1, L.BLUE, vert)] : []), L.poly([...top, ...bot], '#cfe2f5', 1, L.BLUE), r(b) > 0.01 ? ELL(L, G, b, axis, r(b), k, '#e4effa', 1, L.BLUE, vert) : null]; });
// ---------- 8.9 discs ----------
A('uc8l9_spin', 390, [
  'The region under y = √x from 0 to 4. The x-axis is the axis of rotation.',
  'After half a turn. The curve has gone over to the other side.',
  'After a full turn: a solid with the x-axis in the middle. Each cut is a circle.',
], L => { const G = L.graph({ x: [0, 5], y: [-2.6, 2.6], at: [36, 6, 440, 296], sx: 1, sy: 1 }), f = Math.sqrt, k = 0.2;
  return p => { const w = Math.PI * p, r = [], n = 36, C = t => { const q = []; for (let i = 0; i <= 40; i++) { const x = 4 * i / 40, R = f(x); q.push(G.P(x + k * R * Math.sin(t), R * Math.cos(t))); } return q; }; if (p > 1.98) r.push(...SOL(L, G, f, 0, 4, 0, k)); else for (let j = 0; j <= n; j++) { const t = w * j / n; if (j < n) { const A0 = C(t), A1 = C(w * (j + 1) / n); r.push(L.poly([...A0, ...A1.reverse()], '#cfe2f5', 0.55)); } }
    r.push(G.axes()); const q = C(w); r.push(L.poly([...q, G.P(4, 0)], L.ORANGE, 0.45, L.ORANGE)); return r; }; });
A('uc8l9_disc', 390, [
  'The disc starts at x = 0. Radius 0.',
  'At x = 1: radius 1, area π. Volume so far 0.5 π.',
  'At x = 2: radius 1.41, area 2π. Volume so far 2 π.',
  'At x = 4: radius 2, area 4π. The whole volume is 8 π.',
], L => { const G = L.graph({ x: [0, 5], y: [-2.6, 2.6], at: [36, 6, 370, 296], sx: 1, sy: 1 }), f = Math.sqrt, T = [0, 1, 2, 4];
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), R = f(x), r = []; if (x > 0.02) r.push(...SOL(L, G, f, 0, x, 0, 0.2)); r.push(G.axes(), G.f(f, L.BLUE, { a: 0, b: 4.6, w: 2 }), G.f(t => -f(t), L.T2, { a: 0, b: 4.6, w: 1.2 })); if (R > 0.05) r.push(ELL(L, G, x, 0, R, 0.2, '#fbe3cd', 1, L.ORANGE), G.seg([x, 0], [x, R], L.TX, 2.4)); r.push(L.t(440, L.Y0 + 90, 'radius ' + L.num(R, 2), { size: 19, c: L.ORANGE }), L.t(440, L.Y0 + 120, 'area ' + L.num(x, 2) + ' π', { size: 19, c: L.ORANGE }), L.t(440, L.Y0 + 160, 'volume ' + L.num(x * x / 2, 2) + ' π', { size: 21, b: 1 })); return r; }; });
// ---------- 8.10 other axes ----------
A('uc8l10_disc', 370, [
  'At x = 0 the strip goes from the line y = 2 down to 0. Radius 2.',
  'At x = 1: radius 2 − 1 = 1.',
  'At x = 4 the curve reaches the axis: radius 0. Volume 8π/3 ≈ 8.4.',
], L => { const G = L.graph({ x: [-0.6, 5], y: [-0.3, 4.4], at: [36, 6, 380, 272], sx: 1, sy: 1 }), f = x => 2 - Math.sqrt(Math.max(0, x)), T = [0, 1, 4], V = x => Math.PI * (4 * x - 8 / 3 * x * Math.sqrt(x) + x * x / 2);
  return p => { const i = Math.min(1, Math.floor(p)), x = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), R = f(x), r = []; if (x > 0.02) r.push(...SOL(L, G, f, 0, x, 2, 0.2)); r.push(G.axes(), G.f(Math.sqrt, L.BLUE, { a: 0, b: 4.6, w: 3 }), G.seg([-0.5, 2], [4.8, 2], L.RED, 2.4)); if (R > 0.04) r.push(ELL(L, G, x, 2, R, 0.2, '#fbe3cd', 1, L.ORANGE), G.seg([x, 2], [x, 2 - R], L.TX, 2.6)); r.push(L.t(446, L.Y0 + 80, 'axis y = 2', { size: 18, c: L.RED }), L.t(446, L.Y0 + 112, 'radius ' + L.num(R, 2), { size: 19, c: L.ORANGE }), L.t(446, L.Y0 + 152, 'volume ' + L.num(V(x), 2), { size: 21, b: 1 })); return r; }; });
A('uc8l10_axis', 380, [
  'The axis is y = 1. The curve is at the height 3 at x = 1. Radius 3 − 1 = 2.',
  'The axis is y = 0. Radius 3 − 0 = 3.',
  'The axis is y = −2. Radius 3 − (−2) = 5.',
], L => { const G = L.graph({ x: [0, 3], y: [-2.6, 5.4], at: [36, 6, 340, 286], sx: 1, sy: 1 }), f = x => x * x / 2 + 2.5;
  return p => { const k = p <= 1 ? 1 - p : -2 * (p - 1), q = v => (v < -0.005 ? '(' + L.num(v, 1) + ')' : L.num(v, 1)); return [G.axes(), G.f(f, L.BLUE, { a: 0, b: 2.3, w: 3.4 }), G.seg([0, k], [2.8, k], L.RED, 3), G.arr([1, k], [1, 3], L.ORANGE, 4), G.pt(1, 3, L.BLUE, null, { r: 5 }), L.t(410, L.Y0 + 90, 'axis y = ' + L.num(k, 1), { size: 19, c: L.RED }), L.t(410, L.Y0 + 126, 'radius 3 − ' + q(k), { size: 20, c: L.ORANGE }), L.t(410, L.Y0 + 158, '= ' + L.num(3 - k, 1), { size: 22, b: 1, c: L.ORANGE })]; }; });
// ---------- 8.11 washers ----------
A('uc8l11_ring', 340, [
  'A full disc with the radius 5: area 25π.',
  'A hole with the radius 1: 25π − 1π = 24π.',
  'A hole with the radius 2: 25π − 4π = 21π.',
  'A hole with the radius 3: 25π − 9π = 16π.',
], L => p => { const k = 23, c = [150, L.Y0 + 126], circ = r => Array.from({ length: 60 }, (_, i) => [c[0] + k * r * Math.cos(Math.PI * i / 30), c[1] + k * r * Math.sin(Math.PI * i / 30)]), r = p; return [L.poly(circ(5), '#fbe3cd', 1, L.ORANGE), r > 0.03 ? L.poly(circ(r), '#ffffff', 1, L.ORANGE) : null, L.ln(c, [c[0] + k * 5 * 0.8, c[1] - k * 5 * 0.6], L.RED, 3), r > 0.1 ? L.ln(c, [c[0] - k * r, c[1]], L.PURPLE, 3) : null, L.t(320, L.Y0 + 60, 'R = 5', { size: 20, c: L.RED }), L.t(320, L.Y0 + 90, 'r = ' + L.num(r, 1), { size: 20, c: L.PURPLE }), L.t(320, L.Y0 + 134, 'right: R² − r² = ' + L.num(25 - r * r, 1), { size: 20, b: 1, c: L.GREEN }), L.t(320, L.Y0 + 168, 'wrong: (R − r)² = ' + L.num((5 - r) * (5 - r), 1), { size: 18, c: L.T2 })]; });
A('uc8l11_run', 400, [
  'The ring starts at x = 0. Both radii are 0.',
  'At x = 1: R = 2, r = 1. Area 3π.',
  'At x = 1.6: R = 3.2, r = 2.56. The hole catches up.',
  'At x = 2 both radii are 4. The ring is gone. Volume 64π/15 ≈ 13.4.',
], L => { const G = L.graph({ x: [0, 2.8], y: [-4.6, 4.8], at: [36, 6, 350, 302], sx: 1, sy: 2 }), T = [0, 1, 1.6, 2], k = 0.075, V = x => Math.PI * (4 * x * x * x / 3 - Math.pow(x, 5) / 5);
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), R = 2 * x, q = x * x, r = []; if (x > 0.02) r.push(...SOL(L, G, t => 2 * t, 0, x, 0, k)); r.push(G.axes(), G.f(t => 2 * t, L.BLUE, { a: 0, b: 2.2, w: 2.6 }), G.f(t => t * t, L.GREEN, { a: 0, b: 2.15, w: 2.6 })); if (x > 0.05) r.push(ELL(L, G, x, 0, R, k, '#fbe3cd', 1, L.ORANGE), ELL(L, G, x, 0, q, k, '#ffffff', 1, L.ORANGE), G.seg([x, q], [x, R], L.ORANGE, 5)); r.push(L.t(432, L.Y0 + 70, 'R = 2x = ' + L.num(R, 2), { size: 19, c: L.BLUE }), L.t(432, L.Y0 + 100, 'r = x² = ' + L.num(q, 2), { size: 19, c: L.GREEN }), L.t(432, L.Y0 + 130, 'area ' + L.num(R * R - q * q, 2) + ' π', { size: 19, c: L.ORANGE }), L.t(432, L.Y0 + 170, 'volume ' + L.num(V(x), 2), { size: 21, b: 1 })); return r; }; });
// ---------- 8.12 washers around other axes ----------
A('uc8l12_run', 410, [
  'The ring starts at x = 0. Both curves are 4 below the axis: R = r = 4.',
  'At x = 1: R = 4 − 1 = 3, r = 4 − 2 = 2. Area 5π.',
  'At x = 1.6: R = 1.44, r = 0.8.',
  'At x = 2 both curves reach the axis. Volume 32π/5 ≈ 20.1.',
], L => { const G = L.graph({ x: [-0.5, 2.8], y: [-0.4, 8.6], at: [36, 6, 350, 312], sx: 1, sy: 2 }), T = [0, 1, 1.6, 2], k = 0.075, V = x => Math.PI * (Math.pow(x, 5) / 5 - 4 * x * x * x + 8 * x * x);
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), R = 4 - x * x, q = 4 - 2 * x, r = []; if (x > 0.02) r.push(...SOL(L, G, t => 4 - t * t, 0, x, 4, k)); r.push(G.axes(), G.f(t => 2 * t, L.BLUE, { a: 0, b: 2.2, w: 2.6 }), G.f(t => t * t, L.GREEN, { a: 0, b: 2.15, w: 2.6 }), G.seg([-0.4, 4], [2.7, 4], L.RED, 2.4)); if (R > 0.04) r.push(ELL(L, G, x, 4, R, k, '#fbe3cd', 1, L.ORANGE), q > 0.03 ? ELL(L, G, x, 4, q, k, '#ffffff', 1, L.ORANGE) : null, G.seg([x, x * x], [x, 2 * x], L.ORANGE, 5)); r.push(L.t(420, L.Y0 + 66, 'R = 4 − x² = ' + L.num(R, 2), { size: 18, c: L.GREEN }), L.t(420, L.Y0 + 96, 'r = 4 − 2x = ' + L.num(q, 2), { size: 18, c: L.BLUE }), L.t(420, L.Y0 + 126, 'area ' + L.num(R * R - q * q, 2) + ' π', { size: 18, c: L.ORANGE }), L.t(420, L.Y0 + 206, 'volume ' + L.num(V(x), 2), { size: 21, b: 1 })); return r; }; });
A('uc8l12_axis', 390, [
  'Axis y = −1, at x = 1. The line y = 2x is far: R = 3. The parabola is near: r = 2.',
  'Axis y = 0. The line is still far: R = 2, r = 1.',
  'Axis y = 4. Now the parabola is far: R = 3. The line is near: r = 2.',
], L => { const G = L.graph({ x: [0, 2.8], y: [-1.6, 4.8], at: [36, 6, 330, 292], sx: 1, sy: 1 });
  return p => { const k = p <= 1 ? -1 + p : 4 * (p - 1), a = Math.abs(2 - k), b = Math.abs(1 - k), up = a >= b, inside = k > 1 && k < 2; return [G.axes(), G.area(t => 2 * t, 0, 2, L.BLUE, 0.16, t => t * t), G.f(t => 2 * t, L.BLUE, { a: 0, b: 2.3, w: 3 }), G.f(t => t * t, L.GREEN, { a: 0, b: 2.15, w: 3 }), G.seg([0, k], [2.7, k], L.RED, 3), a > 0.12 ? G.arr([0.95, k], [0.95, 2], up ? L.ORANGE : L.PURPLE, up ? 4 : 3) : null, b > 0.12 ? G.arr([1.05, k], [1.05, 1], up ? L.PURPLE : L.ORANGE, up ? 3 : 4) : null, L.t(410, L.Y0 + 70, 'axis y = ' + L.num(k, 1), { size: 19, c: L.RED }), inside ? L.t(410, L.Y0 + 110, 'the axis cuts the region', { size: 17, c: L.T2 }) : L.t(410, L.Y0 + 110, 'far: ' + (up ? 'line' : 'parabola') + ', R = ' + L.num(Math.max(a, b), 1), { size: 19, b: 1, c: L.ORANGE }), inside ? null : L.t(410, L.Y0 + 142, 'near: ' + (up ? 'parabola' : 'line') + ', r = ' + L.num(Math.min(a, b), 1), { size: 19, b: 1, c: L.PURPLE })]; }; });
// ---------- 8.13 with the calculator ----------
const Q813 = H('Q813', (f, a, b) => { const n = 60, w = (b - a) / n; let s = f(a) + f(b); for (let i = 1; i < n; i++) s += f(a + i * w) * (i % 2 ? 4 : 2); return s * w / 3; });
A('uc8l13_back', 420, [
  'Known: f(0) = 2. Above the derivative cos(x²), below the function f.',
  'Up to x = 1.25 the area is positive. f has grown to 2.98.',
  'After 1.2533 the derivative is negative. At x = 2: f(2) ≈ 2.461.',
], L => { const G = L.graph({ x: [0, 2.3], y: [-1.2, 1.3], at: [36, 6, 330, 150], sx: 1, sy: 1, yl: "f'" }), F = L.graph({ x: [0, 2.3], y: [0, 3.4], at: [36, 186, 330, 140], sx: 1, sy: 1, yl: 'f' }), d = x => Math.cos(x * x), T = [0, 1.2533, 2], v = x => 2 + Q813(d, 0, x);
  return p => { const i = Math.min(1, Math.floor(p)), x = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), r = [G.axes()]; if (x > 0.02) r.push(G.area(d, 0, Math.min(x, T[1]), L.GREEN, 0.3)); if (x > T[1] + 0.02) r.push(G.area(d, T[1], x, L.RED, 0.3)); r.push(G.f(d, L.BLUE, { a: 0, b: 2.1, w: 3 }), F.axes(), F.pt(0, 2, L.RED, null, { r: 6 })); if (x > 0.02) r.push(F.f(v, L.ORANGE, { a: 0, b: x, w: 3.4, n: 60 })); r.push(F.pt(x, v(x), L.ORANGE, null, { r: 6 }), L.t(410, L.Y0 + 60, 'area so far', { size: 18 }), L.t(410, L.Y0 + 88, L.num(v(x) - 2, 3), { size: 22, b: 1, c: L.GREEN }), L.t(410, L.Y0 + 230, 'f(x) = 2 + area', { size: 18 }), L.t(410, L.Y0 + 260, '= ' + L.num(v(x), 3), { size: 22, b: 1, c: L.ORANGE })); return r; }; });
A('uc8l13_dist', 360, [
  'Time starts at 0. Both counters show 0.',
  'At t = 1.772 the velocity is 0. Both counters show the same number.',
  'At t = 3: displacement 1.729, distance 6.564.',
], L => { const v = t => 3 * Math.cos(t * t / 2), G = L.graph({ x: [0, 3.3], y: [-3.5, 3.6], at: [36, 6, 350, 262], sx: 1, sy: 1, xl: 't', yl: 'v' }), z = Math.sqrt(Math.PI), T = [0, z, 3];
  return p => { const i = Math.min(1, Math.floor(p)), t = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), a = Q813(v, 0, Math.min(t, z)), b = t > z ? Q813(v, z, t) : 0, r = [G.axes()]; if (t > 0.02) r.push(G.area(v, 0, Math.min(t, z), L.GREEN, 0.3)); if (t > z + 0.02) r.push(G.area(v, z, t, L.RED, 0.3)); r.push(G.f(v, L.BLUE, { a: 0, b: 3, w: 3 }), G.pt(t, v(t), L.ORANGE, null, { r: 6 }), L.t(420, L.Y0 + 70, 'displacement', { size: 18 }), L.t(420, L.Y0 + 98, L.num(a + b, 3), { size: 23, b: 1, c: L.ORANGE }), L.t(420, L.Y0 + 170, 'distance', { size: 18 }), L.t(420, L.Y0 + 198, L.num(a - b, 3), { size: 23, b: 1, c: L.GREEN })); return r; }; });
A('uc8l1_run', 354, [
  'The interval begins at 0. The average starts at 0 too.',
  'Up to $\\frac{\\pi}{2}$: the average is $0.64$.',
  'At about $2.33$ the average is highest: $0.72$. There the curve and the average have the same height.',
  'Up to $\\pi$: again $0.64$. The low heights pull it down.',
  'Up to $2\\pi$: the valley takes back everything. Average 0.',
], L => { const G = L.graph({ x: [0, 6.9], y: [-1.25, 1.35], at: [44, L.Y0 + 6, 390, 256], sx: 1, sy: 1 }), av = b => b < 0.02 ? b / 2 : (1 - Math.cos(b)) / b, W = [0.01, Math.PI / 2, 2.3311, Math.PI, 2 * Math.PI];
  return p => { const q = Math.max(p, 0), n = Math.min(3, Math.floor(q)), b = q >= 4 ? W[4] : L.lerp(W[n], W[n + 1], q - n), m = av(b); return [G.axes(), G.area(Math.sin, 0, Math.min(b, Math.PI), L.BLUE, 0.3), b > Math.PI + 0.01 ? G.area(Math.sin, Math.PI, b, L.RED, 0.3) : null, G.f(Math.sin, L.BLUE, { a: 0, b: 6.283, w: 2.6 }), G.seg([0, m], [b, m], L.GREEN, 4), G.pt(b, Math.sin(b), L.RED, null, { r: 6 }), G.seg([b, -1.1], [b, 1.2], L.T2, 1.2, 1), L.t(456, L.Y0 + 70, 'up to ' + L.num(b, 2), { size: 19, b: 1 }), L.t(456, L.Y0 + 104, 'average ' + L.num(Math.abs(m) < 0.005 ? 0 : m, 2), { size: 20, b: 1, c: L.GREEN })]; }; });
A('uc8l2_twin', 460, [
  'Above: the velocity. Below: the position. Both start at $t=0$.',
  'At $t=1$ the area is 5, so the position is 5.',
  'At $t=3$ the area is 9. $v$ is 0, and $s$ has its top.',
  'At $t=5$ a negative area of 4 has come in. $s$ is back at 5.',
  'At $t=6$ both areas are 9. The position is 0 again.',
], L => { const v = t => 6 - 2 * t, s = t => 6 * t - t * t, a = L.graph({ x: [0, 6.8], y: [-7, 7.6], at: [44, L.Y0 + 6, 380, 180], sx: 1, sy: 3, xl: 't', yl: 'v' }), b = L.graph({ x: [0, 6.8], y: [-1, 10.6], at: [44, L.Y0 + 206, 380, 160], sx: 1, sy: 3, xl: 't', yl: 's' }), W = [0, 1, 3, 5, 6];
  return p => { const q = Math.max(p, 0), n = Math.min(3, Math.floor(q)), t = q >= 4 ? 6 : L.lerp(W[n], W[n + 1], q - n), z = s(t); return [a.axes(), b.axes(), t > 0.03 ? a.area(v, 0, Math.min(3, t), L.GREEN, 0.3) : null, t > 3.03 ? a.area(v, 3, t, L.RED, 0.3) : null, a.f(v, L.BLUE, { a: 0, b: 6, w: 3 }), a.pt(t, v(t), L.ORANGE, null, { r: 6 }), b.f(s, L.T2, { a: 0, b: 6, w: 1.3 }), t > 0.03 ? b.f(s, L.PURPLE, { a: 0, b: t, w: 4 }) : null, b.pt(t, z, L.ORANGE, null, { r: 6 }), L.t(446, L.Y0 + 60, 't = ' + L.num(t, 1), { size: 19, b: 1 }), L.t(446, L.Y0 + 90, 'v = ' + L.num(v(t), 1), { size: 19, b: 1, c: L.BLUE }), L.t(446, L.Y0 + 280, 's = ' + L.num(z, 1), { size: 21, b: 1, c: L.PURPLE })]; }; });
A('uc8l2_ball', 400, [
  'The ball is on the roof, 20 meters high. It is thrown upward with 15.',
  'After 1.5 seconds: 31.25 meters. The velocity is 0. It turns.',
  'After 3 seconds it is back at 20 meters. Displacement 0, distance 22.5.',
  'After 4 seconds it is on the ground. Displacement $-20$, distance 42.5.',
], L => { const s = t => 20 + 15 * t - 5 * t * t, G = L.graph({ x: [0, 4.6], y: [0, 34], at: [150, L.Y0 + 6, 280, 296], sx: 1, sy: 10, xl: 't', yl: 's' }), W = [0, 1.5, 3, 4];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), t = q >= 3 ? 4 : L.lerp(W[n], W[n + 1], q - n), z = s(t), v = 15 - 10 * t, d = t <= 1.5 ? z - 20 : 11.25 + 31.25 - z; return [L.poly([[20, G.Y(20)], [70, G.Y(20)], [70, G.Y(0)], [20, G.Y(0)]], L.GRAY, 0.35, L.T2), L.ln([14, G.Y(0)], [136, G.Y(0)], L.TX, 2.4), L.ln([95, G.Y(z)], [G.X(t), G.Y(z)], L.T2, 1), L.dot([95, G.Y(z)], L.RED, 9), G.axes(), G.f(s, L.T2, { a: 0, b: 4, w: 1.3 }), t > 0.02 ? G.f(s, L.PURPLE, { a: 0, b: t, w: 4 }) : null, G.pt(t, z, L.RED, null, { r: 6 }), L.t(446, L.Y0 + 50, 't = ' + L.num(t, 1), { size: 18, b: 1 }), L.t(446, L.Y0 + 78, 'height ' + L.num(z, 1), { size: 18, b: 1, c: L.PURPLE }), L.t(446, L.Y0 + 106, 'velocity ' + L.num(Math.abs(v) < 0.05 ? 0 : v, 0), { size: 18, b: 1, c: L.BLUE }), L.t(446, L.Y0 + 150, 'displacement', { size: 15, c: L.ORANGE }), L.t(446, L.Y0 + 172, L.num(Math.abs(z - 20) < 0.05 ? 0 : z - 20, 1), { size: 19, b: 1, c: L.ORANGE }), L.t(446, L.Y0 + 204, 'distance', { size: 15, c: L.GREEN }), L.t(446, L.Y0 + 226, L.num(d, 1), { size: 19, b: 1, c: L.GREEN })]; }; });
A('uc8l3_net', 372, [
  'In: 8 liters per minute. Out: $2t$. At the start the tank holds 10 liters.',
  'After 2 minutes: 12 more. The net rate is now 4.',
  'After 4 minutes: 26 liters. In and out are equal. The tank is fullest.',
  'After 6 minutes: more flows out than in. 22 liters.',
  'After 8 minutes: both areas are 16. Again 10 liters.',
], L => { const v = t => 8 - 2 * t, G = L.graph({ x: [0, 8.8], y: [-9, 10], at: [44, L.Y0 + 6, 350, 276], sx: 2, sy: 4, xl: 't', yl: 'net rate' }), y0 = L.Y0 + 272;
  return p => { const t = 2 * Math.max(0, Math.min(4, p)), a = 10 + 8 * t - t * t, H = 8.2 * a; return [G.axes(), t > 0.03 ? G.area(v, 0, Math.min(4, t), L.GREEN, 0.3) : null, t > 4.03 ? G.area(v, 4, t, L.RED, 0.3) : null, G.f(v, L.BLUE, { a: 0, b: 8, w: 3 }), G.pt(t, v(t), L.ORANGE, null, { r: 6 }), h('rect', { key: 'w', x: 452, y: y0 - H, width: 100, height: H, fill: L.BLUE, fillOpacity: 0.35 }), L.ln([452, y0], [552, y0], L.TX, 3), L.ln([452, y0], [452, y0 - 236], L.TX, 3), L.ln([552, y0], [552, y0 - 236], L.TX, 3), L.t(502, y0 - H - 10, L.num(a, 1) + ' liters', { a: 'middle', size: 17, b: 1, c: L.BLUE }), L.t(502, y0 + 24, 't = ' + L.num(t, 1), { a: 'middle', size: 17, b: 1 })]; }; });
A('uc8l3_tea', 460, [
  'At the start the water has 15 degrees. The rate is 36 degrees per minute.',
  'After 1 minute: 27 degrees more. The rate is only 20 now.',
  'After 2 minutes: 57 degrees. The rate is 11.',
  'After 5 minutes: area 57, temperature 72.',
  'After 8 minutes: hardly any strip is left. The temperature stays below 75.',
], L => { const r = t => 36 * Math.exp(-0.6 * t), T = t => 75 - 60 * Math.exp(-0.6 * t), a = L.graph({ x: [0, 8.8], y: [0, 40], at: [44, L.Y0 + 6, 380, 170], sx: 1, sy: 10, xl: 't', yl: 'rate' }), b = L.graph({ x: [0, 8.8], y: [0, 84], at: [44, L.Y0 + 206, 380, 164], sx: 1, sy: 20, xl: 't', yl: 'T' }), W = [0, 1, 2, 5, 8];
  return p => { const q = Math.max(p, 0), n = Math.min(3, Math.floor(q)), t = q >= 4 ? 8 : L.lerp(W[n], W[n + 1], q - n); return [a.axes(), b.axes(), t > 0.03 ? a.area(r, 0, t, L.ORANGE, 0.35) : null, a.f(r, L.BLUE, { a: 0, b: 8, w: 2.6 }), a.pt(t, r(t), L.BLUE, null, { r: 6 }), b.seg([0, 75], [8.4, 75], L.T2, 1.4, 1), b.f(T, L.T2, { a: 0, b: 8, w: 1.2 }), t > 0.03 ? b.f(T, L.RED, { a: 0, b: t, w: 4 }) : null, b.pt(t, T(t), L.RED, null, { r: 6 }), L.t(446, L.Y0 + 60, 'rate ' + L.num(r(t), 1), { size: 19, b: 1, c: L.BLUE }), L.t(446, L.Y0 + 92, 'area ' + L.num(T(t) - 15, 1), { size: 19, b: 1, c: L.ORANGE }), L.t(446, L.Y0 + 260, L.num(T(t), 1) + ' degrees', { size: 19, b: 1, c: L.RED })]; }; });
A('uc8l4_net', 372, [
  'The strip starts at 0. Both counters show 0.',
  'At $\\pi$: the first hill is complete. Net 2, area 2.',
  'At $\\frac{3\\pi}{2}$: below the axis. Net $2-1=1$, area $2+1=3$.',
  'At $2\\pi$: net 0, area 4.',
], L => { const G = L.graph({ x: [0, 6.9], y: [-1.3, 1.4], at: [44, L.Y0 + 6, 390, 260], sx: 1, sy: 1 }), W = [0, Math.PI, 1.5 * Math.PI, 2 * Math.PI];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), b = q >= 3 ? W[3] : L.lerp(W[n], W[n + 1], q - n), N = 1 - Math.cos(b), S = b <= Math.PI ? N : 4 - N; return [G.axes(), b > 0.03 ? G.area(Math.sin, 0, Math.min(b, Math.PI), L.GREEN, 0.3) : null, b > Math.PI + 0.02 ? G.area(Math.sin, Math.PI, b, L.RED, 0.3) : null, G.f(Math.sin, L.BLUE, { a: 0, b: 6.283, w: 2.8 }), G.seg([b, 0], [b, Math.sin(b)], L.ORANGE, 7), G.pt(b, Math.sin(b), L.ORANGE, null, { r: 5 }), L.t(456, L.Y0 + 70, 'net ' + L.num(Math.abs(N) < 0.005 ? 0 : N, 2), { size: 20, b: 1, c: L.BLUE }), L.t(456, L.Y0 + 108, 'area ' + L.num(S, 2), { size: 20, b: 1, c: L.GREEN })]; }; });
A('uc8l4_split', 372, [
  'The strip starts in the corner. Its top is on the line $2x$.',
  'At $x=1$ the strip is at the tip. The first integral ends: $\\frac34$.',
  'From here the top is on $3-x$. A new integral begins.',
  'At $x=2$ everything is counted: $\\frac34+\\frac34=\\frac32$.',
], L => { const G = L.graph({ x: [0, 2.6], y: [0, 2.5], at: [50, L.Y0 + 6, 380, 260], sx: 1, sy: 1 }), W = [0, 1, 1.5, 2], T = x => x <= 1 ? 2 * x : 3 - x, B = x => x / 2, S = x => x <= 1 ? 0.75 * x * x : 0.75 + 3 * x - 0.75 * x * x - 2.25;
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), x = q >= 3 ? 2 : L.lerp(W[n], W[n + 1], q - n), c = x <= 1 ? L.BLUE : L.ORANGE; return [G.axes(), x > 0.02 ? G.area(t => 2 * t, 0, Math.min(1, x), L.BLUE, 0.3, B) : null, x > 1.01 ? G.area(t => 3 - t, 1, x, L.ORANGE, 0.35, B) : null, G.f(t => 2 * t, L.BLUE, { a: 0, b: 1.2, w: 3 }), G.f(t => 3 - t, L.ORANGE, { a: 0.7, b: 2.5, w: 3 }), G.f(B, L.GREEN, { a: 0, b: 2.5, w: 3 }), G.seg([x, B(x)], [x, T(x)], c, 8), L.t(452, L.Y0 + 60, 'top: ' + (x <= 1 ? '2x' : '3 − x'), { size: 19, b: 1, c }), L.t(452, L.Y0 + 92, 'bottom: x/2', { size: 19, c: L.GREEN }), L.t(452, L.Y0 + 134, 'height ' + L.num(T(x) - B(x), 2), { size: 19 }), L.t(452, L.Y0 + 172, 'area ' + L.num(S(x), 2), { size: 21, b: 1 })]; }; });
A('uc8l5_mean', 372, [
  'One patient lives 9 years. The bar is 9 long and $\\frac14$ thick.',
  'The second one lives 5 years.',
  'The third one lives 4 years.',
  'The fourth one lives 2 years. The ends of the bars form the survival curve.',
  'All four bars together: $\\frac14(9+5+4+2)=5$, the mean.',
], L => { const G = L.graph({ x: [0, 10], y: [0, 1.15], at: [56, L.Y0 + 6, 370, 256], sx: 1, sy: 0.25, xl: 'years', yl: 'share' }), D = [9, 5, 4, 2], C = [L.PURPLE, L.ORANGE, L.GREEN, L.BLUE];
  return p => { const r = [G.axes()]; let s = 0; D.forEach((d, i) => { const e = d * Math.max(0, Math.min(1, i === 0 ? 1 : p - i + 1)); s += e / 4; if (e > 0.02) r.push(L.poly([[G.X(0), G.Y(i * 0.25)], [G.X(e), G.Y(i * 0.25)], [G.X(e), G.Y(i * 0.25 + 0.25)], [G.X(0), G.Y(i * 0.25 + 0.25)]], C[i], 0.32, C[i])); }); const m = Math.max(0, Math.min(1, p - 3)); if (m > 0.02) { const S = [[0, 1], [2, 1], [2, 0.75], [4, 0.75], [4, 0.5], [5, 0.5], [5, 0.25], [9, 0.25], [9, 0]]; for (let i = 0; i < 8; i++) if (i < 8 * m) r.push(G.seg(S[i], S[i + 1], L.TX, 4)); } r.push(L.t(448, L.Y0 + 80, 'area ' + L.num(s, 2), { size: 21, b: 1 })); if (p > 3.9) r.push(L.t(448, L.Y0 + 114, 'mean 5 years', { size: 17, b: 1, c: L.GREEN })); return r; }; });
A('uc8l6_ends', 372, [
  'The interval begins at $-1$. That is not a crossing.',
  'At 0 the curves cross. First piece: $1.75$.',
  'At 2 they cross again. Second piece: 4. Together $5.75$.',
  'The interval goes to 3. Third piece: $6.25$. Together 12.',
], L => { const f = x => x * x * x - x, g = x => 3 * x, H = x => x * x * x * x / 4 - 2 * x * x, G = L.graph({ x: [-1.5, 3.6], y: [-5, 25], at: [44, L.Y0 + 6, 390, 266], sx: 1, sy: 5 }), W = [-1, 0, 2, 3], C = [L.BLUE, L.GREEN, L.ORANGE];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), x = q >= 3 ? 3 : L.lerp(W[n], W[n + 1], q - n), S = x <= 0 ? H(x) + 1.75 : x <= 2 ? 1.75 - H(x) : 5.75 + H(x) + 4, k = x <= 0 ? 0 : x <= 2 ? 1 : 2, r = [G.axes()]; for (let i = 0; i <= k; i++) { const e = Math.min(x, W[i + 1]); if (e > W[i] + 0.02) r.push(i === 1 ? G.area(g, W[i], e, C[i], 0.32, f) : G.area(f, W[i], e, C[i], 0.32, g)); } r.push(G.f(f, L.BLUE, { a: -1.4, b: 3.05, w: 3 }), G.f(g, L.GREEN, { a: -1.5, b: 3.4, w: 3 }), G.seg([x, f(x)], [x, g(x)], C[k], 7), L.t(450, L.Y0 + 80, 'x = ' + L.num(x, 1), { size: 18 }), L.t(450, L.Y0 + 108, 'top: ' + (k === 1 ? '3x' : 'x³ − x'), { size: 18, b: 1, c: k === 1 ? L.GREEN : L.BLUE }), L.t(450, L.Y0 + 150, 'area ' + L.num(S, 2), { size: 21, b: 1 })); return r; }; });
A('uc8l6_hunt', 372, [
  '$h(1.7)$ is negative, $h(1.8)$ is positive. So there is a zero in between.',
  'Middle $1.75$: negative. Keep the right half.',
  'Middle $1.775$: negative. Keep the right half again.',
  'Middle $1.7875$: still negative. The zero is between $1.7875$ and $1.8$.',
], L => { const f = x => x * x * x - 4 * x + 1 - 2 * Math.cos(x), G = L.graph({ x: [1.68, 1.815], y: [-0.75, 0.25], at: [56, L.Y0 + 6, 380, 262], sx: 0.05, sy: 0.25 }), W = [1.7, 1.75, 1.775, 1.7875];
  return p => { const q = Math.max(p, 0), n = Math.min(2, Math.floor(q)), a = q >= 3 ? W[3] : L.lerp(W[n], W[n + 1], q - n); return [G.axes(), L.poly([[G.X(a), G.Y(-0.75)], [G.X(1.8), G.Y(-0.75)], [G.X(1.8), G.Y(0.25)], [G.X(a), G.Y(0.25)]], L.ORANGE, 0.22), G.f(f, L.BLUE, { a: 1.69, b: 1.812, w: 3 }), G.seg([1.68, 0], [1.812, 0], L.T2, 1.5), G.pt(a, f(a), L.RED, null, { r: 6 }), G.pt(1.8, f(1.8), L.GREEN, null, { r: 6 }), L.t(450, L.Y0 + 80, 'left ' + L.num(a, 4), { size: 18, b: 1, c: L.RED }), L.t(450, L.Y0 + 108, 'right 1.8', { size: 18, b: 1, c: L.GREEN }), L.t(450, L.Y0 + 186, 'width ' + L.num(1.8 - a, 4), { size: 18, c: L.ORANGE })]; }; });
A('uc8l7_thin', 400, [
  '3 slices, each 1 thick. Sum $8.19$. You see large steps.',
  '6 slices, each $0.5$ thick. Sum $8.105$.',
  '12 slices. Sum $8.100$. The steps are small.',
  '24 slices. You hardly see any steps. The integral gives exactly $8.1$.',
], L => { const S = SP(L, { at: [26, 236], k: 62 }), f = x => 4 * x - x * x, g = x => x, N = [3, 6, 12, 24];
  return p => { const n = N[Math.max(0, Math.min(3, Math.round(p)))], d = 3 / n, r = [...S.axes(4, 3)], B = []; for (let j = 0; j <= 30; j++) B.push([3 * j / 30, f(3 * j / 30), 0]); B.push([0, 0, 0]); r.push(S.poly(B, '#dfe5ea', 1)); let v = 0; for (let i = 0; i < n; i++) { const q = d * (i + 0.5), s = f(q) - g(q); v += s * s * d; r.push(...SLX(S, q, g(q), OUTL('sq', s), d * 0.96, '#cfe2f5', L.BLUE)); }
    r.push(L.t(440, L.Y0 + 90, n + ' slices', { size: 21, b: 1, c: L.BLUE }), L.t(440, L.Y0 + 128, 'sum ' + L.num(v, 3), { size: 21, b: 1 })); return r; }; });
A('uc8l8_cone', 380, [
  'The first slice: diameter 3, radius $1.5$. No volume yet.',
  'Up to $x=2$: the diameter is 2 now. Most of the volume is already there.',
  'Up to $x=4$: diameter 1.',
  'Up to the tip at $x=6$: volume $\\frac{9\\pi}{4}\\approx7.07$.',
], L => { const S = SP(L, { at: [26, 160], k: 50 }), f = x => 3 - x / 2, V = x => Math.PI / 8 * (9 * x - 1.5 * x * x + x * x * x / 12);
  return p => { const x = 2 * Math.max(0, Math.min(3, p)), s = f(x), r = [...S.axes(7, 3.6), S.poly([[0, 0, 0], [6, 0, 0], [0, 3, 0]], '#dfe5ea', 1)]; for (let q = 0.12; q <= Math.max(x, 0.13) + 0.001 && q < 6; q += 0.25) r.push(...SLX(S, q, 0, OUTL('semi', f(q)), 0.14, '#f9dcd8', L.RED));
    r.push(L.t(452, L.Y0 + 60, 'diameter ' + L.num(s, 2), { size: 18, c: L.GREEN }), L.t(452, L.Y0 + 88, 'radius ' + L.num(s / 2, 2), { size: 18 }), L.t(452, L.Y0 + 116, 'area ' + L.num(Math.PI / 8 * s * s, 2), { size: 18, c: L.RED }), L.t(452, L.Y0 + 156, 'volume ' + L.num(V(x), 2), { size: 20, b: 1 })); return r; }; });
A('uc8l8_hill', 330, [
  'Squares: volume $\\frac{16}{15}\\approx1.07$.',
  'A leg on the base: half of it, $0.53$.',
  'Equilateral triangles: $0.46$.',
  'Half circles: $\\frac{2\\pi}{15}\\approx0.42$.',
  'The hypotenuse on the base: a quarter, $0.27$.',
], L => { const S = SP(L, { at: [40, 190], k: 150 }), f = x => 2 * x - x * x, T = [['sq', 1, 'squares', '#cfe2f5', L.BLUE], ['leg', 0.5, 'leg below', '#dcefdc', L.GREEN], ['eq', Math.sqrt(3) / 4, 'equilateral', '#fbe3cd', L.ORANGE], ['semi', Math.PI / 8, 'half circles', '#f9dcd8', L.RED], ['hyp', 0.25, 'hypotenuse below', '#e6d8f0', L.PURPLE]];
  return p => { const t = T[Math.max(0, Math.min(4, Math.round(p)))], r = [...S.axes(2.5, 1.4)], B = []; for (let j = 0; j <= 40; j++) B.push([j / 20, f(j / 20), 0]); r.push(S.poly(B, '#dfe5ea', 1)); for (let i = 0; i < 16; i++) { const q = (i + 0.5) / 8; r.push(...SLX(S, q, 0, t[0] === 'leg' ? [[0, 0], [f(q), 0], [0, f(q)]] : OUTL(t[0], f(q)), 0.07, t[3], t[4])); }
    r.push(L.t(430, L.Y0 + 70, t[2], { size: 19, b: 1, c: t[4] }), L.t(430, L.Y0 + 104, 'number ' + L.num(t[1], 3), { size: 18 }), L.t(430, L.Y0 + 140, 'volume ' + L.num(t[1] * 16 / 15, 2), { size: 21, b: 1 })); return r; }; });
A('uc8l9_coins', 372, [
  'Three coins. Each takes its radius in its middle: volume $34.7$.',
  'Six coins: $37.3$.',
  'Twelve coins: $37.9$.',
  'Thirty coins: $38.1$. The integral gives $\\frac{243\\pi}{20}\\approx38.2$.',
], L => { const G = L.graph({ x: [0, 3.6], y: [-5.4, 5.4], at: [44, 6, 374, 290], sx: 1, sy: 2 }), f = x => x * x / 2, N = [3, 6, 12, 30], k = 0.1;
  return p => { const n = N[Math.max(0, Math.min(3, Math.round(p)))], d = 3 / n, r = [G.axes()]; let V = 0; for (let i = 0; i < n; i++) { const u = (i + 0.5) * d, R = f(u); V += Math.PI * R * R * d; if (R < 0.01) continue; r.push(ELL(L, G, u - d / 2, 0, R, k, '#fbe3cd', 1, L.ORANGE), L.poly([G.P(u - d / 2, R), G.P(u + d / 2, R), G.P(u + d / 2, -R), G.P(u - d / 2, -R)], '#fbe3cd', 1), G.seg([u - d / 2, R], [u + d / 2, R], L.ORANGE, 1.6), G.seg([u - d / 2, -R], [u + d / 2, -R], L.ORANGE, 1.6), ELL(L, G, u + d / 2, 0, R, k, '#fbe3cd', 1, L.ORANGE)); }
    r.push(G.f(f, L.BLUE, { a: 0, b: 3, w: 3 }), L.t(462, L.Y0 + 80, n + ' coins', { size: 20, b: 1, c: L.ORANGE }), L.t(462, L.Y0 + 112, 'thickness ' + L.num(d, 2), { size: 17 }), L.t(462, L.Y0 + 152, 'sum ' + L.num(V, 1), { size: 21, b: 1 })); return r; }; });
A('uc8l9_bowl', 384, [
  'The disc starts at the bottom, $y=0$. Radius 0.',
  'At $y=1$: radius 1, area $\\pi$. The volume so far is $\\frac\\pi2$.',
  'At $y=4$: radius 2, area $4\\pi$. The volume so far is $8\\pi$.',
  'At $y=9$: radius 3. The whole bowl has the volume $\\frac{81\\pi}{2}\\approx127.2$.',
], L => { const G = L.graph({ x: [-3.8, 3.8], y: [-0.6, 10.4], at: [36, 6, 370, 300], sx: 1, sy: 3 }), T = [0, 1, 4, 9], f = y => Math.sqrt(Math.max(0, y));
  return p => { const i = Math.max(0, Math.min(2, Math.floor(p))), y = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), R = f(y), r = [G.f(x => x * x, L.GRAY, { a: -3, b: 3, w: 2 })]; if (y > 0.02) r.push(...SOL(L, G, f, 0, y, 0, 0.32, true)); r.push(G.axes()); if (R > 0.04) r.push(ELL(L, G, y, 0, R, 0.32, '#fbe3cd', 1, L.ORANGE, true), G.seg([0, y], [R, y], L.TX, 2.6));
    r.push(L.t(440, L.Y0 + 70, 'height y = ' + L.num(y, 1), { size: 18 }), L.t(440, L.Y0 + 100, 'radius ' + L.num(R, 2), { size: 18, c: L.ORANGE }), L.t(440, L.Y0 + 130, 'area ' + L.num(Math.PI * y, 1), { size: 18 }), L.t(440, L.Y0 + 170, 'volume ' + L.num(Math.PI * y * y / 2, 1), { size: 21, b: 1 })); return r; }; });
A('uc8l10_gum', 372, [
  'At the bottom, $y=-4$: the curve is one step away from the axis. Radius 1.',
  'At $y=-3$: radius $\\sqrt1+1=2$.',
  'At $y=0$: radius $\\sqrt4+1=3$. The whole volume is $\\frac{68\\pi}{3}\\approx71.2$.',
], L => { const G = L.graph({ x: [-4.8, 3.2], y: [-4.8, 1.4], at: [36, 6, 380, 286], sx: 1, sy: 1 }), T = [-4, -3, 0], f = y => Math.sqrt(Math.max(0, y + 4)) + 1, F = y => y * y / 2 + 5 * y + 4 / 3 * Math.pow(Math.max(0, y + 4), 1.5);
  return p => { const i = Math.max(0, Math.min(1, Math.floor(p))), y = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), R = f(y), r = []; if (y > -3.98) r.push(...SOL(L, G, f, -4, y, -1, 0.16, true)); r.push(G.axes(), G.f(x => x * x - 4, L.BLUE, { a: 0, b: 2.2, w: 3 }), G.seg([-1, -4.7], [-1, 1.2], L.RED, 2.4), ELL(L, G, y, -1, R, 0.16, '#fbe3cd', 0.9, L.ORANGE, true), G.seg([-1, y], [-1 + R, y], L.TX, 2.8));
    r.push(L.t(446, L.Y0 + 60, 'axis x = −1', { size: 18, c: L.RED }), L.t(446, L.Y0 + 92, 'height y = ' + L.num(y, 1), { size: 18 }), L.t(446, L.Y0 + 124, 'radius ' + L.num(R, 2), { size: 19, c: L.ORANGE }), L.t(446, L.Y0 + 164, 'volume ' + L.num(Math.PI * (F(y) + 12), 1), { size: 21, b: 1 })); return r; }; });
A('uc8l10_mean', 372, [
  'Axis $y=0$: one big cone, volume $9\\pi\\approx28.3$.',
  'Axis $y=1$: a small and a big cone, together $3\\pi\\approx9.4$.',
  'Axis $y=1.5$, the mean: two equal cones, $2.25\\pi\\approx7.1$. Smaller is not possible.',
  'Axis $y=3$: again one big cone, $9\\pi$.',
], L => { const G = L.graph({ x: [0, 3.8], y: [-3.4, 6.4], at: [40, 6, 380, 290], sx: 1, sy: 1 }), T = [0, 1, 1.5, 3];
  return p => { const i = Math.max(0, Math.min(2, Math.floor(p))), k = L.lerp(T[i], T[i + 1], Math.min(1, p - i)); return [...SOL(L, G, x => Math.abs(x - k), 0, 3, k, 0.1), G.axes(), G.f(x => x, L.GREEN, { a: 0, b: 3.3, w: 3 }), G.seg([0, k], [3.6, k], L.RED, 2.4), L.t(450, L.Y0 + 70, 'axis y = ' + L.num(k, 2), { size: 19, c: L.RED }), L.t(450, L.Y0 + 110, 'volume ' + L.num(Math.PI * (9 - 9 * k + 3 * k * k), 1), { size: 21, b: 1 })]; }; });
A('uc8l11_minus', 384, [
  'The solid under $3\\sqrt x$, without a hole: $\\frac{729\\pi}{2}\\approx1145$.',
  'Inside it the cone under $y=x$: $243\\pi\\approx763$.',
  'The cone is taken out. A shell is left: $\\frac{243\\pi}{2}\\approx382$.',
], L => { const G = L.graph({ x: [0, 10.6], y: [-10, 11], at: [44, 6, 370, 300], sx: 3, sy: 3 }), f = x => 3 * Math.sqrt(x), g = x => x, k = 0.1;
  return p => { const c = Math.max(0, Math.min(1, p)), o = Math.max(0, Math.min(1, p - 1)), T = [], r = [...SOL(L, G, f, 0, 9, 0, k)]; for (let j = 0; j <= 30; j++) T.push([0.3 * j, 0.3 * j]); const sh = 0, P = [...T.map(q => G.P(q[0] + sh, q[1])), ...T.slice().reverse().map(q => G.P(q[0] + sh, -q[1]))];
    if (p > 0.02) r.push(L.poly(P, o > 0.02 ? '#ffffff' : '#f9dcd8', o > 0.02 ? Math.max(0.15, o) : c, L.RED), ELL(L, G, 9, 0, 9, k, o > 0.02 ? '#ffffff' : '#f9dcd8', o > 0.02 ? 1 : c, L.RED));
    r.push(G.axes(), G.f(f, L.BLUE, { a: 0, b: 9, w: 3 })); if (p > 0.02) r.push(G.f(g, L.RED, { a: 0, b: 9, w: 2.6 }));
    const V = p <= 1 ? [['outer', 1145, L.BLUE], ['cone', 763 * c, L.RED]] : [['outer', 1145, L.BLUE], ['cone', 763, L.RED]]; V.forEach((q, i) => r.push(L.t(454, L.Y0 + 70 + 32 * i, q[0] + ' ' + L.num(q[1], 0), { size: 19, c: q[2] }))); r.push(L.t(454, L.Y0 + 148, 'left: ' + L.num(1145 - 763 * o, 0), { size: 21, b: 1 })); return r; }; });
A('uc8l11_yring', 384, [
  'At $y=0$ both curves are on the axis. No ring yet.',
  'At $y=1$: $R=1$, $r=0.5$. Area $0.75\\pi$.',
  'At $y=2$: $R\\approx1.41$, $r=1$. Area $\\pi$, the largest ring.',
  'At $y=4$ both radii are 2. The ring is gone. Volume $\\frac{8\\pi}{3}\\approx8.4$.',
], L => { const G = L.graph({ x: [-2.6, 2.8], y: [-0.4, 4.8], at: [36, 6, 370, 300], sx: 1, sy: 1 }), T = [0, 1, 2, 4], R = y => Math.sqrt(Math.max(0, y)), k = 0.22;
  return p => { const i = Math.max(0, Math.min(2, Math.floor(p))), y = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), a = R(y), b = y / 2, r = []; if (y > 0.02) r.push(...SOL(L, G, R, 0, y, 0, k, true)); r.push(G.axes(), G.f(x => x * x, L.GREEN, { a: 0, b: 2.1, w: 3 }), G.f(x => 2 * x, L.BLUE, { a: 0, b: 2.2, w: 3 })); if (y > 0.05) r.push(ELL(L, G, y, 0, a, k, '#fbe3cd', 1, L.ORANGE, true), ELL(L, G, y, 0, b, k, '#ffffff', 1, L.ORANGE, true), G.seg([0, y], [a, y], L.RED, 3), G.seg([0, y], [-b, y], L.PURPLE, 3));
    r.push(L.t(440, L.Y0 + 60, 'height y = ' + L.num(y, 1), { size: 18 }), L.t(440, L.Y0 + 90, 'R = ' + L.num(a, 2), { size: 19, c: L.RED }), L.t(440, L.Y0 + 118, 'r = ' + L.num(b, 2), { size: 19, c: L.PURPLE }), L.t(440, L.Y0 + 146, 'ring ' + L.num(Math.PI * (y - y * y / 4), 2), { size: 18, c: L.ORANGE }), L.t(440, L.Y0 + 184, 'volume ' + L.num(Math.PI * (y * y / 2 - y * y * y / 12), 2), { size: 21, b: 1 })); return r; }; });
A('uc8l12_right', 340, [
  'At $y=0$ both curves are 5 away from the axis. The ring has no width.',
  'At $y=1$: $R=5-1=4$, $r=5-2=3$. Area $7\\pi$.',
  'At $y=1.5$: $R=2.75$, $r=2$.',
  'At $y=2$ both radii are 1. Volume $\\frac{136\\pi}{15}\\approx28.5$.',
], L => { const G = L.graph({ x: [-0.5, 10.8], y: [-0.5, 2.6], at: [36, 6, 392, 252], sx: 5, sy: 1 }), T = [0, 1, 1.5, 2], k = 0.05, F = y => Math.PI * (Math.pow(y, 5) / 5 - 14 * y * y * y / 3 + 10 * y * y);
  return p => { const i = Math.max(0, Math.min(2, Math.floor(p))), y = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), a = 5 - y * y, b = 5 - 2 * y, r = []; if (y > 0.02) r.push(...SOL(L, G, t => 5 - t * t, 0, y, 5, k, true)); r.push(G.axes(), G.f(x => Math.sqrt(Math.max(0, x)), L.BLUE, { a: 0, b: 4.4, w: 3 }), G.f(x => x / 2, L.GREEN, { a: 0, b: 4.4, w: 3 }), G.seg([5, -0.4], [5, 2.5], L.RED, 2.4), ELL(L, G, y, 5, a, k, '#fbe3cd', 1, L.ORANGE, true), ELL(L, G, y, 5, b, k, '#ffffff', 1, L.ORANGE, true), G.seg([5, y], [5 - a, y], L.RED, 3), G.seg([5, y], [5 + b, y], L.PURPLE, 3));
    r.push(L.t(450, L.Y0 + 60, 'height y = ' + L.num(y, 1), { size: 18 }), L.t(450, L.Y0 + 90, 'R = ' + L.num(a, 2), { size: 19, c: L.RED }), L.t(450, L.Y0 + 118, 'r = ' + L.num(b, 2), { size: 19, c: L.PURPLE }), L.t(450, L.Y0 + 158, 'volume ' + L.num(F(y), 1), { size: 21, b: 1 })); return r; }; });
A('uc8l12_away', 372, [
  'Axis $y=4$: the balance point is $2.4$ away. Volume $20.1$.',
  'Axis $y=5$: distance $3.4$. Volume $28.5$.',
  'Axis $y=8$: distance $6.4$. Volume $53.6$. The region is still the same.',
], L => { const G = L.graph({ x: [-0.4, 3.4], y: [-0.4, 8.8], at: [44, 6, 360, 290], sx: 1, sy: 2 }), T = [4, 5, 8];
  return p => { const i = Math.max(0, Math.min(1, Math.floor(p))), k = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), d = k - 1.6; return [G.axes(), G.area(x => 2 * x, 0, 2, L.BLUE, 0.25, x => x * x), G.f(x => 2 * x, L.BLUE, { a: 0, b: 2.1, w: 3 }), G.f(x => x * x, L.GREEN, { a: 0, b: 2.1, w: 3 }), G.seg([-0.3, k], [3.2, k], L.RED, 2.8), G.seg([1, 1.6], [1, k], L.ORANGE, 2.8, true), G.pt(1, 1.6, L.TX, null, { r: 5 }), L.t(440, L.Y0 + 60, 'axis y = ' + L.num(k, 1), { size: 18, c: L.RED }), L.t(440, L.Y0 + 92, 'distance ' + L.num(d, 1), { size: 19, c: L.ORANGE }), L.t(440, L.Y0 + 124, 'way ' + L.num(2 * Math.PI * d, 1), { size: 18 }), L.t(440, L.Y0 + 166, 'volume ' + L.num(8 * Math.PI / 3 * d, 1), { size: 21, b: 1 })]; }; });
A('uc8l13_strips', 340, [
  'Two strips: $0.88420$.',
  'Four strips: $0.88279$.',
  'Ten strips: $0.88220$. The first three decimals are right now.',
  'Forty strips: $0.88209$. The exact area is $0.88208\\ldots$',
], L => { const G = L.graph({ x: [0, 2.4], y: [0, 1.2], at: [44, 6, 390, 250], sx: 1, sy: 0.5 }), f = x => Math.exp(-x * x), N = [2, 4, 10, 40];
  return p => { const n = N[Math.max(0, Math.min(3, Math.round(p)))], d = 2 / n, r = [G.axes()]; let S = 0; for (let i = 0; i < n; i++) { const H = f((i + 0.5) * d); S += H * d; r.push(L.poly([G.P(i * d, 0), G.P(i * d, H), G.P((i + 1) * d, H), G.P((i + 1) * d, 0)], '#fbe3cd', 1, L.ORANGE)); }
    r.push(G.f(f, L.BLUE, { a: 0, b: 2.3, w: 3 }), L.t(456, L.Y0 + 80, n + ' strips', { size: 20, b: 1, c: L.ORANGE }), L.t(456, L.Y0 + 124, 'sum ' + L.num(S, 5), { size: 21, b: 1 })); return r; }; });
A('uc8l13_tank', 420, [
  'At the start: 20 liters. More flows in (blue) than out (red).',
  'At $t=5.662$ both rates are the same. The tank is fullest: $44.2$ liters.',
  'At $t=8$: more flows out. $37.5$ liters are left.',
], L => { const E = t => 8 + 4 * Math.sin(t * t / 10), O = t => 3 * Math.sqrt(t + 1), W = t => 20 + Q813(u => E(u) - O(u), 0, t), G = L.graph({ x: [0, 8.8], y: [0, 13], at: [44, 6, 350, 150], sx: 2, sy: 4, xl: 't' }), F = L.graph({ x: [0, 8.8], y: [0, 50], at: [44, 186, 350, 140], sx: 2, sy: 20, xl: 't', yl: 'W' }), T = [0, 5.662, 8];
  return p => { const i = Math.max(0, Math.min(1, Math.floor(p))), t = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), r = [G.axes()]; if (t > 0.05) r.push(G.area(E, 0, Math.min(t, T[1]), L.GREEN, 0.3, O)); if (t > T[1] + 0.05) r.push(G.area(E, T[1], t, L.RED, 0.3, O)); r.push(G.f(E, L.BLUE, { a: 0, b: 8, w: 3 }), G.f(O, L.RED, { a: 0, b: 8, w: 3 }), F.axes()); if (t > 0.05) r.push(F.f(W, L.GREEN, { a: 0, b: t, w: 3.4, n: 60 })); r.push(F.pt(t, W(t), L.GREEN, null, { r: 6 }));
    r.push(L.t(424, L.Y0 + 50, 'time ' + L.num(t, 2), { size: 18 }), L.t(424, L.Y0 + 80, 'in ' + L.num(E(t), 1), { size: 18, c: L.BLUE }), L.t(424, L.Y0 + 108, 'out ' + L.num(O(t), 1), { size: 18, c: L.RED }), L.t(424, L.Y0 + 240, 'liters ' + L.num(W(t), 1), { size: 21, b: 1, c: L.GREEN })); return r; }; });
