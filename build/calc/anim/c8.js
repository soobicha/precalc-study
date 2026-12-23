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
