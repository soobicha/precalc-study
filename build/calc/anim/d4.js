// Calculus 2, unit 4: step animations. at: [left, top (below the caption), width, height]
H('SP', (L, o) => { const X = o.ex || [0.95, 0.18], Y = o.ey || [0.62, -0.4], k = o.k, P = (x, y, z) => [o.at[0] + k * (x * X[0] + y * Y[0]), L.Y0 + o.at[1] + k * (x * X[1] + y * Y[1] - (z || 0))]; return { P, poly: (ps, c, op, st) => L.poly(ps.map(q => P(...q)), c, op === undefined ? 1 : op, st), curve: (fn, a, b, c, w) => { const r = []; let q = P(...fn(a)); for (let i = 1; i <= 40; i++) { const n = P(...fn(a + (b - a) * i / 40)); r.push(L.ln(q, n, c, w || 3)); q = n; } return r; }, axes: (xm, ym) => { const a = P(0, 0, 0), b = P(xm, 0, 0), d = P(0, ym, 0); return [L.arr(a, b, L.TX, 1.5), L.arr(a, d, L.TX, 1.5), L.t(b[0] + 8, b[1] + 8, 'x', { size: 15 }), L.t(d[0] + 6, d[1] - 4, 'y', { size: 15 })]; } }; });
H('OUTL', (shape, w, h) => shape === 'semi' ? Array.from({ length: 25 }, (_, i) => [w / 2 - w / 2 * Math.cos(Math.PI * i / 24), w / 2 * Math.sin(Math.PI * i / 24)]) : shape === 'eq' ? [[0, 0], [w, 0], [w / 2, w * Math.sqrt(3) / 2]] : shape === 'hyp' ? [[0, 0], [w, 0], [w / 2, w / 2]] : shape === 'leg' ? [[0, 0], [w, 0], [0, w]] : [[0, 0], [w, 0], [w, h === undefined ? w : h], [0, h === undefined ? w : h]]);
H('SLX', (S, x, lo, out, d, fill, st) => { const A = out.map(([u, z]) => [x - d / 2, lo + u, z]), C = out.map(([u, z]) => [x + d / 2, lo + u, z]), n = out.length, r = [S.poly(A, fill, 1, st)]; for (let i = 0; i < n; i++) { const j = (i + 1) % n; r.push(S.poly([A[i], A[j], C[j], C[i]], fill, 1, n > 8 ? fill : st)); } r.push(S.poly(C, fill, 1, st)); return r; });
H('ELL', (L, G, c, axis, r, k, col, op, st, vert) => { const q = []; for (let i = 0; i < 48; i++) { const w = Math.PI * i / 24, u = c + k * r * Math.cos(w), v = axis + r * Math.sin(w); q.push(vert ? G.P(v, u) : G.P(u, v)); } return L.poly(q, col, op, st); });
H('SOL', (L, G, r, a, b, axis, k, vert) => { const top = [], bot = [], n = 50, P = (u, v) => vert ? G.P(v, u) : G.P(u, v); for (let i = 0; i <= n; i++) { const u = a + (b - a) * i / n; top.push(P(u, axis + r(u))); bot.unshift(P(u, axis - r(u))); } return [L.poly([...top, ...bot], '#cfe2f5', 1), ...(r(a) > 0.01 ? [ELL(L, G, a, axis, r(a), k, '#cfe2f5', 1, L.BLUE, vert)] : []), L.poly([...top, ...bot], '#cfe2f5', 1, L.BLUE), r(b) > 0.01 ? ELL(L, G, b, axis, r(b), k, '#e4effa', 1, L.BLUE, vert) : null]; });
A('ud4l1_mvt', 385, [
  'The area under $3x^2-2x$ from 1 to 3 is 18. Which rectangle fits?',
  'Height 5: area 10. Too small.',
  'Height 14: area 28. Too large.',
  'Height 9: area 18. This is the average value. The line meets the curve at $x=2.10$.',
], L => { const f = x => 3 * x * x - 2 * x, G = L.graph({ x: [0, 3.5], y: [0, 24], at: [44, 6, 380, 290], sx: 1, sy: 3 }), W = [1, 5, 14, 9];
  return p => { const i = Math.min(2, Math.floor(p)), H = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), c = (2 + Math.sqrt(4 + 12 * H)) / 6; return [G.axes(), G.area(f, 1, 3, L.BLUE, .22), L.poly([G.P(1, 0), G.P(1, H), G.P(3, H), G.P(3, 0)], L.ORANGE, .2, L.ORANGE), G.f(f, L.BLUE, { a: .7, b: 3.15, w: 3 }), G.seg([1, H], [3, H], L.RED, 3), G.pt(c, H, L.RED, null, { r: 6 }), p > 2.98 ? G.seg([c, 0], [c, H], L.RED, 1.6, 1) : null, L.t(470, L.Y0 + 70, 'height ' + L.num(H, 1), { size: 20, b: 1, c: L.RED }), L.t(470, L.Y0 + 104, 'rectangle ' + L.num(2 * H, 1), { size: 19, c: L.ORANGE }), L.t(470, L.Y0 + 138, 'curve 18', { size: 19, c: L.BLUE })]; }; });
A('ud4l1_join', 350, [
  'Two hours with the average 5: area 10. Six hours with the average 9: area 54.',
  'Together 64 on a width of 8.',
  '64 / 8 = 8. The middle of 5 and 9 would be 7, but the longer part counts more.',
], L => { const G = L.graph({ x: [0, 9], y: [0, 10.5], at: [44, 6, 430, 260], sx: 1, sy: 2, xl: 't' });
  return p => { const m = L.seg(p, 2), a = L.lerp(5, 8, m), b = L.lerp(9, 8, m); return [G.axes(), L.poly([G.P(0, 0), G.P(0, a), G.P(2, a), G.P(2, 0)], L.GREEN, .35, L.GREEN), L.poly([G.P(2, 0), G.P(2, b), G.P(8, b), G.P(8, 0)], L.BLUE, .25, L.BLUE), G.t(1, a / 2, L.num(2 * a, 0), { a: 'middle', size: 19, b: 1, c: L.GREEN }), G.t(5, b / 2, L.num(6 * b, 0), { a: 'middle', size: 19, b: 1, c: L.BLUE }), L.show(p, 1, L.t(505, L.Y0 + 100, '10 + 54 = 64', { size: 20 })), L.show(p, 2, G.seg([0, 8], [8, 8], L.RED, 3), G.seg([0, 7], [8, 7], L.GRAY, 1.6, 1), L.t(505, L.Y0 + 136, 'average 8', { size: 20, b: 1, c: L.RED }), G.t(8.1, 6.7, '7', { size: 15, c: L.T2 }))]; }; });
A('ud4l2_walk', 400, [
  '$t=0$. The particle stands at 2, the velocity is 3.',
  '$t=1$: 4/3 forward. The velocity is 0, it turns.',
  '$t=3$: 4/3 back. It is at 2 again. Displacement 0, distance 8/3.',
  '$t=4$: forward again. Displacement 4/3, distance 4.',
], L => { const v = t => t * t - 4 * t + 3, F = t => t * t * t / 3 - 2 * t * t + 3 * t, G = L.graph({ x: [0, 4.6], y: [-1.4, 3.6], at: [44, 6, 400, 210], sx: 1, sy: 1, xl: 't', yl: 'v' }), W = [0, 1, 3, 4], X = s => 60 + (s - 1.6) * 190;
  return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), s = F(t), d = t < 1 ? s : t < 3 ? 8 / 3 - s : 8 / 3 + s, y = L.Y0 + 285; return [G.axes(), G.area(v, 0, Math.min(t, 1), L.BLUE, .3), t > 1 ? G.area(v, 1, Math.min(t, 3), L.RED, .3) : null, t > 3 ? G.area(v, 3, t, L.BLUE, .3) : null, G.f(v, L.BLUE, { a: 0, b: 4.1, w: 2.8 }), G.seg([t, 0], [t, v(t)], L.RED, 2.4), G.pt(t, v(t), L.RED, null, { r: 5 }), L.arr([40, y], [480, y], L.AX, 1.6), ...[2, 3].map(q => h('g', { key: 'k' + q }, L.ln([X(q), y - 5], [X(q), y + 5], L.TX, 1.6), L.t(X(q), y + 24, String(q), { a: 'middle', size: 15 }))), h('circle', { cx: X(2 + s), cy: y, r: 9, fill: L.RED }), L.t(505, L.Y0 + 70, '$t=' + L.num(t, 1) + '$', { size: 20 }), L.t(505, L.Y0 + 108, 'displacement ' + L.num(s, 2), { size: 18, b: 1, c: L.BLUE }), L.t(505, L.Y0 + 142, 'distance ' + L.num(d, 2), { size: 18, b: 1, c: L.GREEN })]; }; });
A('ud4l2_speed', 320, [
  '0 to 1: $v$ to the right, $a$ to the left. The car gets slower.',
  '1 to 2: both to the left. It drives backward and gets faster.',
  '2 to 3: $v$ to the left, $a$ to the right. Slower.',
  '3 to 4: both to the right. Faster.',
], L => { const V = [[90, -80], [-60, -50], [-60, 50], [90, 80]], T = ['slower', 'faster', 'slower', 'faster'];
  return p => { const i = Math.round(p), e = Math.min(1, p), k = Math.min(2, Math.floor(p)), m = Math.min(1, p - k), v = L.lerp(V[k][0], V[k + 1][0], m), a = L.lerp(V[k][1], V[k + 1][1], m), y = L.Y0 + 110; return [L.ln([80, y + 34], [560, y + 34], L.AX, 2), L.box(270, y - 14, 100, 34, { f: L.GRAY, op: .4, c: L.TX, r: 8 }), h('circle', { cx: 292, cy: y + 26, r: 9, fill: L.TX }), h('circle', { cx: 348, cy: y + 26, r: 9, fill: L.TX }), L.arr([320, y - 34], [320 + v * 1.7, y - 34], L.BLUE, 5), L.t(320 + v * 1.7 + (v > 0 ? 12 : -22), y - 28, '$v$', { size: 22, b: 1, c: L.BLUE }), L.arr([320, y + 66], [320 + a * 1.7, y + 66], L.RED, 5), L.t(320 + a * 1.7 + (a > 0 ? 12 : -22), y + 72, '$a$', { size: 22, b: 1, c: L.RED }), L.t(320, y + 120, T[i], { a: 'middle', size: 23, b: 1, c: T[i] === 'faster' ? L.GREEN : L.ORANGE })]; }; });
A('ud4l3_words', 385, [
  '$r(5)=32$: a height. 32 new cases per day at this moment.',
  'The integral of $r$ from 3 to 8: an area. 170 new cases.',
  '140 + 170 = 310: the number of cases at $t=8$.',
  'The integral of $r′$: the difference of two heights, 44 − 24 = 20 cases per day.',
], L => { const r = t => 12 + 4 * t, G = L.graph({ x: [0, 9.5], y: [0, 52], at: [44, 6, 400, 290], sx: 1, sy: 10, xl: 't', yl: 'r' });
  return p => [G.axes(), G.f(r, L.BLUE, { a: 0, b: 9.2, w: 3 }), L.till(p, 1, G.seg([5, 0], [5, 32], L.RED, 4), G.pt(5, 32, L.RED, '32', { r: 7, dx: -28, size: 18 })), p > .02 && p < 2.98 ? h('g', { opacity: p <= 2 ? L.seg(p, 1) : 1 - L.seg(p, 3) }, G.area(r, 3, 8, L.BLUE, .3), G.t(5.5, 14, '170', { a: 'middle', size: 22, b: 1, c: L.BLUE })) : null, L.only(p, 2, L.box(490, L.Y0 + 50, 150, 34, { t: 'start 140', f: L.GREEN, c: L.GREEN }), L.box(490, L.Y0 + 94, 150, 34, { t: '+ 170', f: L.BLUE, c: L.BLUE }), L.t(565, L.Y0 + 160, '= 310', { a: 'middle', size: 22, b: 1 })), L.show(p, 3, G.seg([3, 24], [8, 24], L.GRAY, 1.6, 1), G.pt(3, 24, L.ORANGE, '24', { r: 6, dx: -30 }), G.pt(8, 44, L.ORANGE, '44', { r: 6, dx: -28 }), G.arr([8, 24], [8, 44], L.ORANGE, 4), G.t(8.2, 33, '20', { size: 21, b: 1, c: L.ORANGE }))]; });
A('ud4l3_inout', 380, [
  'Start: 30 liters. 10 flow in, nothing flows out yet.',
  '$t=2.5$: 10 in, 5 out. The level rises, but slower.',
  '$t=5$: 10 in, 10 out. For a moment the level stands still at 55.',
  '$t=10$: 10 in, 20 out. The level has fallen back to 30.',
], L => { const A0 = t => 30 + 10 * t - t * t, W = [0, 2.5, 5, 10];
  return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), a = A0(t), y = L.Y0 + 30, hh = a * 4; return [L.arr([60, y], [150, y], L.GREEN, 6), L.t(60, y - 14, 'in 10', { size: 18, b: 1, c: L.GREEN }), L.ln([130, y + 20], [130, y + 260], L.TX, 3), L.ln([130, y + 260], [330, y + 260], L.TX, 3), L.ln([330, y + 20], [330, y + 260], L.TX, 3), L.box(132, y + 258 - hh, 196, hh, { f: L.BLUE, op: .35, c: L.BLUE, r: 0, w: 1 }), L.t(230, y + 262 - hh / 2, L.num(a, 0) + ' L', { a: 'middle', size: 23, b: 1 }), L.ln([132, y + 258 - 220], [328, y + 258 - 220], L.RED, 1.6, { d: 1 }), t > .1 ? L.arr([332, y + 245], [340 + 5 * 2 * t, y + 245], L.RED, 2 + t * .8) : null, L.t(360, y + 225, 'out ' + L.num(2 * t, 0), { size: 18, b: 1, c: L.RED }), L.t(480, y + 60, '$t=' + L.num(t, 1) + '$', { size: 21, b: 1 }), L.t(480, y + 98, 'in − out = ' + L.num(10 - 2 * t, 0), { size: 19 })]; }; });
A('ud4l4_split', 350, [
  'The strip starts at 0. Its lower end stands on the axis.',
  '$x=2$: here the line leaves the axis. The area so far is 1.89.',
  'Now the lower end is on the line. The strip gets shorter.',
  '$x=4$: length 0. The whole area is 10/3.',
], L => { const f = Math.sqrt, g = x => Math.max(0, x - 2), G = L.graph({ x: [0, 5], y: [0, 2.7], at: [40, 6, 430, 250], sx: 1, sy: 1 }), W = [.05, 2, 3, 4], A1 = x => 2 / 3 * Math.pow(x, 1.5) - (x > 2 ? (x - 2) * (x - 2) / 2 : 0);
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)); return [G.axes(), G.area(f, 0, Math.min(2, x), L.GREEN, .35), x > 2 ? G.area(f, 2, x, L.BLUE, .28, g) : null, G.f(f, L.BLUE, { a: 0, b: 4.8, w: 2.8, n: 400 }), G.f(x => x - 2, L.ORANGE, { a: 2, b: 4.6, w: 2.8 }), G.seg([x, g(x)], [x, f(x)], L.RED, 6), L.t(500, L.Y0 + 90, '$x=' + L.num(x, 1) + '$', { size: 19 }), L.t(500, L.Y0 + 124, 'area ' + L.num(A1(x), 2), { size: 20, b: 1 })]; }; });
A('ud4l4_k', 365, [
  '$k=1$: the area is 2.',
  '$k=2$: 5.66.',
  '$k=3$: 10.39.',
  '$k=4$: 16. This is the area we want.',
], L => { const f = x => 3 * Math.sqrt(x), G = L.graph({ x: [0, 5.2], y: [0, 7], at: [40, 6, 400, 270], sx: 1, sy: 1 });
  return p => { const k = 1 + p; return [G.axes(), G.area(f, 0, k, L.BLUE, .28), G.f(f, L.BLUE, { a: 0, b: 5, w: 3, n: 400 }), G.seg([k, 0], [k, f(k)], L.RED, 4), L.t(480, L.Y0 + 90, '$k=' + L.num(k, 1) + '$', { size: 21, b: 1, c: L.RED }), L.t(480, L.Y0 + 126, 'area ' + L.num(2 * Math.pow(k, 1.5), 2), { size: 20, b: 1, c: L.BLUE })]; }; });
A('ud4l5_log', 350, [
  'At the height 0 the strip reaches from 0 to 1.',
  'At the height 1 its length is $e$ = 2.72. The area so far is 1.72.',
  'At the height 2 its length is 7.39. The area is 6.39.',
], L => { const G = L.graph({ x: [0, 8.6], y: [0, 2.6], at: [40, 6, 480, 240], sx: 1, sy: 1 });
  return p => { const y = p, E = Math.exp, q = [G.P(0, 0)]; for (let i = 0; i <= 50; i++) q.push(G.P(E(y * i / 50), y * i / 50)); q.push(G.P(0, y)); return [G.axes(), y > .02 ? L.poly(q, L.BLUE, .25) : null, G.f(Math.log, L.BLUE, { a: 1, b: 8.4, w: 3 }), G.seg([0, 2], [8.4, 2], L.GRAY, 1.6), G.seg([0, y], [E(y), y], L.RED, 6), L.t(545, L.Y0 + 80, '$y=' + L.num(y, 1) + '$', { size: 19 }), L.t(545, L.Y0 + 114, 'length ' + L.num(E(y), 2), { size: 19, b: 1, c: L.RED }), L.t(545, L.Y0 + 148, 'area ' + L.num(E(y) - 1, 2), { size: 19, b: 1, c: L.BLUE })]; }; });
A('ud4l5_choose', 370, [
  'The region between $x=y^2-4$ and $x=2-y$.',
  'Upright strips: up to $x=0$ they reach from the parabola to the parabola.',
  'After $x=0$ they reach from the parabola to the line. Two rules, two integrals.',
  'Lying strips: always from the parabola to the line. One rule, one integral.',
], L => { const G = L.graph({ x: [-4.6, 6], y: [-3.6, 2.9], at: [30, 6, 470, 290], sx: 1, sy: 1 }), q = []; for (let i = 0; i <= 60; i++) { const y = -3 + 5 * i / 60; q.push(G.P(y * y - 4, y)); } q.push(G.P(5, -3)); const par = []; for (let i = 0; i <= 60; i++) { const y = -3.15 + 5.75 * i / 60; par.push(G.P(y * y - 4, y).join(',')); }
  return p => { const m1 = L.seg(p, 1), m2 = L.seg(p, 2), m3 = L.seg(p, 3), r = [G.axes(), L.poly(q, L.BLUE, .12), h('polyline', { points: par.join(' '), fill: 'none', stroke: L.ORANGE, strokeWidth: 3 }), G.seg([-.8, 2.8], [5.5, -3.5], L.BLUE, 3)], o = 1 - m3; if (o > .02) { for (let x = -3.75; x < 0; x += .5) if ((x + 4) / 4 < m1) r.push(h('g', { opacity: o, key: 'a' + x }, G.seg([x, -Math.sqrt(x + 4)], [x, Math.sqrt(x + 4)], L.GREEN, 5))); for (let x = .25; x < 5; x += .5) if (x / 5 < m2) r.push(h('g', { opacity: o, key: 'b' + x }, G.seg([x, -Math.sqrt(x + 4)], [x, 2 - x], L.PURPLE, 5))); } for (let y = -2.75; y < 2; y += .5) if ((y + 3) / 5 < m3) r.push(G.seg([y * y - 4, y], [2 - y, y], L.RED, 5)); return r; }; });
A('ud4l6_abs', 380, [
  'From −1 to 0 the cubic is on top. The integral and the area both grow to 0.58.',
  'After 0 the line is on top. The integral gets smaller, the area keeps growing.',
  'At 3: the integral is −10.67, the area 11.83.',
], L => { const f = x => x * x * x - 2 * x * x, g = x => 3 * x, H = x => x * x * x * x / 4 - 2 * x * x * x / 3 - 1.5 * x * x, G = L.graph({ x: [-1.8, 3.7], y: [-5, 11.5], at: [40, 6, 380, 290], sx: 1, sy: 3 }), W = [0, 1.5, 3];
  return p => { const i = Math.min(1, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), I0 = H(x) + 7 / 12, A1 = 7 / 12 - H(x); return [G.axes(), G.area(f, -1, 0, L.GREEN, .45, g), x > .01 ? G.area(g, 0, x, L.BLUE, .3, f) : null, G.f(f, L.BLUE, { a: -1.3, b: 3.3, w: 2.8 }), G.f(g, L.ORANGE, { a: -1.6, b: 3.6, w: 2.8 }), G.seg([x, f(x)], [x, g(x)], L.RED, 5), L.t(460, L.Y0 + 80, 'integral ' + L.num(I0, 2), { size: 20, b: 1, c: L.RED }), L.t(460, L.Y0 + 118, 'area ' + L.num(A1, 2), { size: 20, b: 1, c: L.BLUE })]; }; });
A('ud4l6_find', 350, [
  'Where is $2 sin x - x/2$ equal to 0? At 2 it is 0.82, at 3 it is −1.22. The zero lies between.',
  'In the middle, at 2.5, it is −0.05. So the zero is between 2 and 2.5.',
  'At 2.4 it is 0.15. Between 2.4 and 2.5.',
  'After some more steps: 2.4746.',
], L => { const f = x => 2 * Math.sin(x) - x / 2, G = L.graph({ x: [1.6, 3.4], y: [-1.7, 1.4], at: [44, 6, 440, 240], sx: .2, sy: .5 }), I0 = [[2, 3], [2, 2.5], [2.4, 2.5], [2.4746, 2.4746]];
  return p => { const i = Math.min(2, Math.floor(p)), m = Math.min(1, p - i), a = L.lerp(I0[i][0], I0[i + 1][0], m), b = L.lerp(I0[i][1], I0[i + 1][1], m); return [L.poly([G.P(a, -1.7), G.P(a, 1.4), G.P(b, 1.4), G.P(b, -1.7)], L.ORANGE, .25), G.axes(), G.f(f, L.BLUE, { a: 1.65, b: 3.35, w: 3 }), G.pt(a, f(a), L.GREEN, null, { r: 6 }), G.pt(b, f(b), L.RED, null, { r: 6 }), L.t(510, L.Y0 + 90, L.num(a, p > 2.98 ? 4 : 2), { size: 20, b: 1, c: L.GREEN }), L.t(510, L.Y0 + 124, L.num(b, p > 2.98 ? 4 : 2), { size: 20, b: 1, c: L.RED })]; }; });
A('ud4l7_slices', 370, [
  'At $x=0.05$ the strip is still short: $s=0.20$.',
  '$x=1$: the longest strip, $s=0.5$. The slice has the area 0.25.',
  '$x=2.5$: $s=0.33$, area 0.11.',
  '$x=4$: the curves meet, $s=0$. The volume is 0.53.',
], L => { const s = x => Math.sqrt(x) - x / 2, V = x => x * x / 2 - .4 * Math.pow(x, 2.5) + x * x * x / 12, G = L.graph({ x: [0, 4.6], y: [0, 2.5], at: [40, 6, 340, 220], sx: 1, sy: 1 }), W = [.05, 1, 2.5, 4];
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), k = 280 * s(x), y = L.Y0 + 190; return [G.axes(), G.area(Math.sqrt, 0, 4, L.GREEN, .18, x => x / 2), G.f(Math.sqrt, L.GREEN, { a: 0, b: 4.4, w: 2.8, n: 400 }), G.f(x => x / 2, L.ORANGE, { a: 0, b: 4.5, w: 2.8 }), G.seg([x, x / 2], [x, Math.sqrt(x)], L.RED, 6), k > 1 ? L.box(470, y - k, k, k, { f: L.BLUE, op: .35, c: L.BLUE, r: 0, w: 2 }) : null, L.t(470, y + 28, '$s=' + L.num(s(x), 2) + '$', { size: 19, b: 1, c: L.RED }), L.t(470, y + 58, 'area $s^2$ = ' + L.num(s(x) * s(x), 2), { size: 18, c: L.BLUE }), L.t(470, y + 88, 'volume ' + L.num(V(x), 2), { size: 19, b: 1 })]; }; });
A('ud4l7_turn', 390, [
  'The base between $y=x^2$ and $y=2x$.',
  'Perpendicular to the x-axis: upright strips, length $2x-x^2$. Squares give 16/15.',
  'Perpendicular to the y-axis: lying strips, length √y − y/2. Squares give 8/15.',
], L => { const G = L.graph({ x: [0, 3.2], y: [0, 4.6], at: [40, 6, 330, 300], sx: 1, sy: 1 }), f = x => 2 * x, g = x => x * x;
  return p => { const a = L.seg(p, 1), b = L.seg(p, 2), r = [G.axes(), G.area(f, 0, 2, L.GREEN, .16, g)]; if (b < .98) for (let x = .1; x < 2; x += .2) if (x / 2 < a) r.push(h('g', { opacity: 1 - b, key: 'u' + x }, G.seg([x, g(x)], [x, f(x)], L.BLUE, 7))); for (let y = .15; y < 4; y += .3) if (y / 4 < b) r.push(G.seg([y / 2, y], [Math.sqrt(y), y], L.RED, 7)); r.push(G.f(f, L.ORANGE, { a: 0, b: 2.25, w: 2.8 }), G.f(g, L.GREEN, { a: 0, b: 2.12, w: 2.8 })); r.push(L.only(p, 1, L.t(420, L.Y0 + 120, 'longest strip: 1', { size: 19, b: 1, c: L.BLUE })), L.show(p, 2, L.t(420, L.Y0 + 120, 'longest strip: 1/2', { size: 19, b: 1, c: L.RED }))); return r; }; });
A('ud4l8_factor', 330, [
  'A square on the base $s$: area 1 · $s^2$.',
  'Right triangle, leg on the base: half of it, 0.5 · $s^2$.',
  'Equilateral triangle: 0.433 · $s^2$.',
  'Half circle: 0.393 · $s^2$.',
  'Right triangle, hypotenuse on the base: 0.25 · $s^2$.',
], L => { const s = 190, S = ['sq', 'leg', 'eq', 'semi', 'hyp'], N = [1, .5, .4330127, .3926991, .25];
  return p => { const y = L.Y0 + 225, i = Math.min(3, Math.floor(p)), m = Math.min(1, p - i), dr = (sh, o) => L.poly(OUTL(sh, s, s).map(([u, z]) => [90 + u, y - z]), L.BLUE, .3 * o, o > .5 ? L.BLUE : undefined), n = L.lerp(N[i], N[i + 1], m); return [L.poly([[90, y], [90, y - s], [90 + s, y - s], [90 + s, y]], L.GRAY, .08, L.GRAY), m < .98 ? dr(S[i], 1 - m) : null, m > .02 ? dr(S[i + 1], m) : null, L.ln([90, y], [90 + s, y], L.RED, 6), L.t(90 + s / 2, y + 28, '$s$', { a: 'middle', size: 21, c: L.RED }), L.t(360, y - 160, 'number ' + L.num(n, 3), { size: 23, b: 1, c: L.BLUE }), L.box(360, y - 130, 240 * n, 26, { f: L.BLUE, op: .5, c: L.BLUE, r: 2 }), L.box(360, y - 130, 240, 26, { f: L.GRAY, op: .05, c: L.GRAY, r: 2 })]; }; });
A('ud4l8_dome', 350, [
  'The base is a circle with the radius 2.',
  'The first half circles are small. Volume so far 2.6.',
  'In the middle $s=4$, the largest half circle. Half of the volume: 8.4.',
  'All of them together: 16.8, half of a ball.',
], L => { const S = SP(L, { at: [230, 190], k: 72 }), r = x => Math.sqrt(Math.max(0, 4 - x * x)), W = [-2, -1, 0, 2], V = x => Math.PI / 2 * (4 * x - x * x * x / 3 + 16 / 3);
  return p => { const i = Math.min(2, Math.floor(p)), X = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), c = [], o = []; for (let k = 0; k <= 60; k++) { const w = Math.PI * k / 30; c.push([2 * Math.cos(w), 2 * Math.sin(w), 0]); } for (let x = -1.9; x < X - .001; x += .2) o.push(...SLX(S, x, -r(x), OUTL('semi', 2 * r(x)), .12, '#cfe2f5', L.BLUE)); return [S.poly(c, L.GRAY, .3, L.TX), ...o, L.t(460, L.Y0 + 60, '$s$ = ' + L.num(2 * r(X), 2), { size: 20, b: 1, c: L.RED }), L.t(460, L.Y0 + 96, 'volume ' + L.num(V(X), 1), { size: 21, b: 1, c: L.BLUE })]; }; });
A('ud4l9_ball', 370, [
  'At $x=-2$ the disc has the radius 0.',
  '$x=-1$: area π · 3 = 9.4. Volume so far 5.2.',
  '$x=0$: the largest disc, π · 4 = 12.6. Half of the ball: 16.8.',
  '$x=2$: the whole ball, 33.5.',
], L => { const r = x => Math.sqrt(Math.max(0, 4 - x * x)), G = L.graph({ x: [-2.5, 2.6], y: [-2.3, 2.4], at: [30, 6, 320, 295], sx: 1, sy: 1 }), W = [-2, -1, 0, 2], V = x => Math.PI * (4 * x - x * x * x / 3 + 16 / 3);
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), q = []; for (let k = 0; k <= 40; k++) { const u = -2 + (x + 2) * k / 40; q.push(G.P(u, r(u))); q.unshift(G.P(u, -r(u))); } const c = []; for (let k = 0; k < 60; k++) c.push(G.P(2 * Math.cos(k * Math.PI / 30), 2 * Math.sin(k * Math.PI / 30))); return [L.poly(c, L.GRAY, .08, L.GRAY), x > -1.98 ? L.poly(q, '#cfe2f5', 1, L.BLUE) : null, G.axes(), r(x) > .02 ? ELL(L, G, x, 0, r(x), .22, L.ORANGE, .45, L.ORANGE) : null, L.t(400, L.Y0 + 90, '$x=' + L.num(x, 1) + '$', { size: 19 }), L.t(400, L.Y0 + 124, 'disc area ' + L.num(Math.PI * r(x) * r(x), 1), { size: 19, b: 1, c: L.ORANGE }), L.t(400, L.Y0 + 158, 'volume ' + L.num(V(x), 1), { size: 20, b: 1, c: L.BLUE })]; }; });
A('ud4l9_horn', 350, [
  '$b=2$: volume 1.57, flat area 0.69.',
  '$b=5$: volume 2.51, flat area 1.61.',
  '$b=20$: volume 2.98, flat area 3.00. The volume can never pass 3.14. The flat area grows without end.',
], L => { const G = L.graph({ x: [0, 21], y: [-1.2, 1.3], at: [30, 6, 580, 150], sx: 5, sy: 1 }), W = [2, 5, 20], Q = L.Y0 + 200;
  return p => { const i = Math.min(1, Math.floor(p)), b = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), V = Math.PI * (1 - 1 / b), F = Math.log(b); return [...SOL(L, G, x => 1 / x, 1, b, 0, .25), G.axes(), L.t(30, Q + 16, 'volume', { size: 17, c: L.BLUE }), L.box(150, Q, V * 100, 22, { f: L.BLUE, op: .5, c: L.BLUE, r: 2 }), L.t(160 + 330, Q + 17, L.num(V, 2), { size: 18, b: 1, c: L.BLUE }), L.ln([150 + 314.2, Q - 8], [150 + 314.2, Q + 74], L.RED, 2, { d: 1 }), L.t(150 + 314.2, Q + 94, '3.14', { a: 'middle', size: 16, c: L.RED }), L.t(30, Q + 60, 'flat area', { size: 17, c: L.ORANGE }), L.box(150, Q + 44, F * 100, 22, { f: L.ORANGE, op: .5, c: L.ORANGE, r: 2 }), L.t(160 + 330, Q + 61, L.num(F, 2), { size: 18, b: 1, c: L.ORANGE }), L.t(550, Q + 40, '$b=' + L.num(b, 0) + '$', { size: 20, b: 1 })]; }; });
A('ud4l10_disc', 400, [
  '$x=0$: from the line $y=4$ down to the curve it is 4.',
  '$x=1$: the radius is 4 − 1 = 3. Volume so far 42.5.',
  '$x=1.5$: the radius is 4 − 2.25 = 1.75.',
  '$x=2$: the curve meets the axis, radius 0. Volume 53.6.',
], L => { const f = x => x * x, G = L.graph({ x: [-.7, 3], y: [-.4, 8.6], at: [40, 6, 330, 320], sx: 1, sy: 2 }), W = [0, 1, 1.5, 2], V = x => Math.PI * (16 * x - 8 * x * x * x / 3 + Math.pow(x, 5) / 5);
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), r = 4 - f(x); return [x > .02 ? SOL(L, G, u => 4 - u * u, 0, x, 4, .08) : null, G.axes(), G.f(f, L.BLUE, { a: 0, b: 2.7, w: 2.8 }), G.seg([-.6, 4], [2.9, 4], L.RED, 2.6), r > .05 ? ELL(L, G, x, 4, r, .08, L.ORANGE, .35, L.ORANGE) : null, r > .05 ? G.arr([x, 4], [x, f(x)], L.ORANGE, 4) : null, L.t(420, L.Y0 + 90, '$x=' + L.num(x, 1) + '$', { size: 19 }), L.t(420, L.Y0 + 124, 'radius ' + L.num(r, 2), { size: 20, b: 1, c: L.ORANGE }), L.t(420, L.Y0 + 158, 'volume ' + L.num(V(x), 1), { size: 20, b: 1, c: L.BLUE })]; }; });
A('ud4l10_axis', 350, [
  'The curve is x = ln y. Around the y-axis the radius at $y=2$ is 0.69.',
  'Axis $x=-1$: one more, 1.69.',
  'Axis $x=-2$: 2.69. Always ln y minus the axis.',
], L => { const G = L.graph({ x: [-2.8, 1.8], y: [0, 3.3], at: [30, 6, 400, 250], sx: 1, sy: 1 });
  return p => { const k = -p, l = Math.log(2); return [G.axes(), G.f(Math.exp, L.BLUE, { a: -2.7, b: 1.18, w: 3 }), G.seg([k, 0], [k, 3.2], L.RED, 3.4), G.arr([k, 2], [l, 2], L.ORANGE, 4.5), G.pt(l, 2, L.BLUE, null, { r: 6 }), L.t(460, L.Y0 + 90, 'axis x = ' + L.num(k, 1), { size: 19, b: 1, c: L.RED }), L.t(460, L.Y0 + 126, 'r = 0.69 − (' + L.num(k, 1) + ')', { size: 18 }), L.t(460, L.Y0 + 160, 'r = ' + L.num(l - k, 2), { size: 21, b: 1, c: L.ORANGE })]; }; });
A('ud4l11_ring', 380, [
  '$x=0.1$: $R=0.32$, $r=0.01$. The hole is tiny, ring and wrong disc are almost equal.',
  '$x=0.4$: ring 1.18, wrong disc 0.70.',
  '$x=0.7$: ring 1.44, wrong disc 0.38.',
  '$x=0.95$: ring 0.43, wrong disc 0.02.',
], L => { const W = [.1, .4, .7, .95], cx = 170;
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), R = Math.sqrt(x), r = x * x, k = 140, cy = L.Y0 + 155, a = Math.PI * (R * R - r * r), w = Math.PI * (R - r) * (R - r), B = L.Y0 + 270; return [h('circle', { cx, cy, r: R * k, fill: L.BLUE, fillOpacity: .35, stroke: L.BLUE, strokeWidth: 2.5 }), h('circle', { cx, cy, r: r * k, fill: 'var(--cds-surface,#fff)', stroke: L.ORANGE, strokeWidth: 2.5 }), L.arr([cx, cy], [cx, cy - R * k], L.BLUE, 3), L.t(cx + 8, cy - R * k + 24, '$R$', { size: 20, b: 1, c: L.BLUE }), r > .1 ? L.arr([cx, cy], [cx + r * k, cy], L.ORANGE, 3) : null, r > .1 ? L.t(cx + r * k / 2, cy + 22, '$r$', { a: 'middle', size: 20, b: 1, c: L.ORANGE }) : null, L.ln([380, B], [620, B], L.TX, 2), L.box(400, B - a * 130, 80, a * 130, { f: L.GREEN, op: .5, c: L.GREEN, r: 0 }), L.box(520, B - w * 130, 80, w * 130, { f: L.RED, op: .4, c: L.RED, r: 0 }), L.t(440, B - a * 130 - 10, L.num(a, 2), { a: 'middle', size: 19, b: 1, c: L.GREEN }), L.t(560, B - w * 130 - 10, L.num(w, 2), { a: 'middle', size: 19, b: 1, c: L.RED }), L.t(440, B + 26, '$π(R^2-r^2)$', { a: 'middle', size: 17, c: L.GREEN }), L.t(560, B + 26, '$π(R-r)^2$', { a: 'middle', size: 17, c: L.RED })]; }; });
A('ud4l11_bead', 400, [
  'Radius 4: a full ball, the hole has no width. Volume 268.1.',
  'Radius 5: the hole has the radius 3. The rest is still 268.1.',
  'Radius 8: the hole has the radius 6.93. A thin, wide ring, still 268.1.',
], L => { const W = [4, 5, 8], cx = 220, cy = L.Y0 + 175, k = 19;
  return p => { const i = Math.min(1, Math.floor(p)), R = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), r = Math.sqrt(R * R - 16), a = [], b = [], c = []; for (let j = 0; j <= 40; j++) { const v = -4 + 8 * j / 40, u = Math.sqrt(Math.max(0, R * R - v * v)); a.push([cx + u * k, cy - v * k]); b.push([cx - u * k, cy - v * k]); } for (let j = 0; j < 60; j++) c.push([cx + R * k * Math.cos(j * Math.PI / 30), cy + R * k * Math.sin(j * Math.PI / 30)]); return [L.poly(c, L.GRAY, .08, L.GRAY), L.poly([...a, [cx + r * k, cy - 4 * k], [cx + r * k, cy + 4 * k]], L.BLUE, .4, L.BLUE), L.poly([...b, [cx - r * k, cy - 4 * k], [cx - r * k, cy + 4 * k]], L.BLUE, .4, L.BLUE), L.arr([cx, cy + 4 * k], [cx, cy - 4 * k], L.RED, 3, 1), L.t(cx + 8, cy + 6, '8', { size: 21, b: 1, c: L.RED }), L.t(430, L.Y0 + 90, 'ball radius ' + L.num(R, 1), { size: 19 }), L.t(430, L.Y0 + 124, 'hole radius ' + L.num(r, 2), { size: 19 }), L.t(430, L.Y0 + 158, 'rest 268.1', { size: 21, b: 1, c: L.BLUE })]; }; });
A('ud4l12_ring', 390, [
  '$x=0$: both curves are 2 away from the line. No ring yet.',
  '$x=0.25$: $R=1.94$, $r=1.5$. The outer radius belongs to the lower curve.',
  '$x=0.6$: $R=1.64$, $r=1.23$.',
  '$x=1$: both distances are 1. The ring closes. Volume 3.25.',
], L => { const G = L.graph({ x: [-.2, 1.5], y: [-.2, 4.2], at: [40, 6, 330, 310], sx: .5, sy: 1 }), W = [0, .25, .6, 1], f = Math.sqrt, g = x => x * x;
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), R = 2 - g(x), r = 2 - f(x); return [G.axes(), G.area(f, 0, 1, L.BLUE, .25, g), G.f(f, L.BLUE, { a: 0, b: 1.35, w: 2.8, n: 400 }), G.f(g, L.ORANGE, { a: 0, b: 1.2, w: 2.8 }), G.seg([-.2, 2], [1.45, 2], L.RED, 2.6), ELL(L, G, x, 2, R, .05, L.ORANGE, .25, L.ORANGE), ELL(L, G, x, 2, r, .05, L.BG || '#fff', 1, L.BLUE), G.seg([x, g(x)], [x, f(x)], L.GREEN, 7), L.t(420, L.Y0 + 90, '$x=' + L.num(x, 2) + '$', { size: 19 }), L.t(420, L.Y0 + 124, '$R=' + L.num(R, 2) + '$', { size: 20, b: 1, c: L.ORANGE }), L.t(420, L.Y0 + 158, '$r=' + L.num(r, 2) + '$', { size: 20, b: 1, c: L.BLUE })]; }; });
A('ud4l12_side', 330, [
  'Axis $x=-1$: near is the left end of the strip, far the right end.',
  'Now the same strip, but the axis goes to the other side.',
  'Axis $x=3$: now near is the right end, far the left end.',
], L => { const X = u => 150 + u * 120, y0 = L.Y0 + 130, a = .16, b = Math.sqrt(.4);
  return p => { const left = p < 1, m = left ? 0 : p - 1, o = left ? 1 - p : m, k = left ? -1 : 3; const n = left ? a : b, f = left ? b : a; return [L.ln([20, y0 + 90], [600, y0 + 90], L.AX, 1.5), ...[-1, 0, 1, 2, 3].map(q => h('g', { key: 'k' + q }, L.ln([X(q), y0 + 85], [X(q), y0 + 95], L.TX, 1.5), L.t(X(q), y0 + 114, String(q), { a: 'middle', size: 15 }))), L.ln([X(a), y0], [X(b), y0], L.GREEN, 12), L.t(X(a) - 4, y0 - 60, '$y^2$', { a: 'middle', size: 17 }), L.t(X(b) + 8, y0 - 60, '√y', { a: 'middle', size: 17 }), L.ln([X(a), y0 - 50], [X(a), y0 + 84], L.GRAY, 1.3, { d: 1 }), L.ln([X(b), y0 - 50], [X(b), y0 + 84], L.GRAY, 1.3, { d: 1 }), h('g', { opacity: Math.max(.05, o) }, L.ln([X(k), y0 - 80], [X(k), y0 + 88], L.RED, 4), L.arr([X(k), y0 - 25], [X(f), y0 - 25], L.PURPLE, 3), L.t((X(k) + X(n)) / 2, y0 - 34, 'far $R$ = ' + (left ? '√y + 1' : '3 − $y^2$'), { a: 'middle', size: 16, b: 1, c: L.PURPLE }), L.arr([X(k), y0 + 32], [X(n), y0 + 32], L.ORANGE, 3), L.t((X(k) + X(n)) / 2, y0 + 56, 'near $r$ = ' + (left ? '$y^2$ + 1' : '3 − √y'), { a: 'middle', size: 16, b: 1, c: L.ORANGE }))]; }; });
A('ud4l13_pieces', 390, [
  'One piece: the straight way, 1.4142.',
  'Two pieces: 1.4604.',
  'Four pieces: 1.4743.',
  'Eight pieces: 1.4778. The curve itself is 1.4789 long.',
], L => { const f = x => x * x, G = L.graph({ x: [0, 1.25], y: [0, 1.15], at: [44, 6, 340, 300], sx: .5, sy: .5 }), N = [1, 2, 4, 8];
  return p => { const i = Math.min(2, Math.floor(p)), m = Math.min(1, p - i), n = N[i + 1], P = []; for (let j = 0; j <= n; j++) { const x = j / n, y = j % 2 ? L.lerp(((x - 1 / n) ** 2 + (x + 1 / n) ** 2) / 2, x * x, m) : x * x; P.push([x, y]); } let s = 0; for (let j = 0; j < n; j++) s += Math.hypot(P[j + 1][0] - P[j][0], P[j + 1][1] - P[j][1]); return [G.axes(), G.f(f, L.BLUE, { a: 0, b: 1.05, w: 3 }), ...P.slice(1).map((q, j) => G.seg(P[j], q, L.RED, 3)), ...P.map((q, j) => j % 2 && m < .05 ? null : G.pt(q[0], q[1], L.RED, null, { r: 5 })), L.t(420, L.Y0 + 100, 'pieces: ' + (m < .5 ? N[i] : n), { size: 20 }), L.t(420, L.Y0 + 136, 'length ' + L.num(s, 4), { size: 21, b: 1, c: L.RED }), L.t(420, L.Y0 + 172, 'curve 1.4789', { size: 19, c: L.BLUE })]; }; });
A('ud4l13_factor', 380, [
  'Slope 0: over 1 on the axis lies 1 of the curve.',
  'Slope 1: Pythagoras with 1 and 1 gives √2 = 1.41.',
  'Slope 3: √(1 + 9) = 3.16. The same width, three times as much curve.',
], L => { const W = [0, 1, 3], k = 85, x0 = 120, y0 = L.Y0 + 285;
  return p => { const i = Math.min(1, Math.floor(p)), m = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), l = Math.hypot(1, m); return [L.ln([x0, y0], [x0 + k, y0], L.ORANGE, 5), m > .03 ? L.ln([x0 + k, y0], [x0 + k, y0 - m * k], L.GREEN, 5) : null, L.ln([x0, y0], [x0 + k, y0 - m * k], L.RED, 6), L.t(x0 + k / 2, y0 + 26, '1', { a: 'middle', size: 19, b: 1, c: L.ORANGE }), m > .3 ? L.t(x0 + k + 12, y0 - m * k / 2 + 6, 'slope ' + L.num(m, 1), { size: 18, b: 1, c: L.GREEN }) : null, L.t(330, L.Y0 + 60, 'width 1', { size: 18, c: L.ORANGE }), L.box(330, L.Y0 + 72, k, 18, { f: L.ORANGE, op: .6, c: L.ORANGE, r: 2 }), L.t(330, L.Y0 + 130, 'length ' + L.num(l, 2), { size: 19, b: 1, c: L.RED }), L.box(330, L.Y0 + 142, k * l, 18, { f: L.RED, op: .6, c: L.RED, r: 2 })]; }; });
A('ud4l13_sine', 330, [
  'Start at 0.',
  'At the top, x = π/2: 1.57 along the axis, 1.91 along the curve.',
  'At π: 3.14 along the axis, 3.82 along the curve.',
], L => { const G = L.graph({ x: [0, 3.6], y: [0, 1.3], at: [44, 6, 420, 170], sx: 1, sy: .5 }), Q = L.Y0 + 225, len = x => { let s = 0; const n = 200; for (let i = 0; i < n; i++) s += Math.sqrt(1 + Math.cos((i + .5) * x / n) ** 2) * x / n; return s; };
  return p => { const x = p * Math.PI / 2, l = len(x); return [G.axes(), G.f(Math.sin, L.GRAY, { a: 0, b: Math.PI, w: 2 }), x > .02 ? G.f(Math.sin, L.RED, { a: 0, b: x, w: 5 }) : null, G.seg([0, 0], [x, 0], L.ORANGE, 5), G.pt(x, Math.sin(x), L.RED, null, { r: 7 }), L.box(44, Q, x * 110, 20, { f: L.ORANGE, op: .6, c: L.ORANGE, r: 2 }), L.t(490, Q + 16, 'axis ' + L.num(x, 2), { size: 19, b: 1, c: L.ORANGE }), L.box(44, Q + 32, l * 110, 20, { f: L.RED, op: .6, c: L.RED, r: 2 }), L.t(490, Q + 48, 'curve ' + L.num(l, 2), { size: 19, b: 1, c: L.RED })]; }; });
A('ud4l14_motion', 380, [
  '$t=0$: the particle stands at 2.',
  '$t=2.5$: it drives to the right with almost the full 3.',
  '$t=3.545$: the turn. Displacement and distance are both 5.37.',
  '$t=5$: displacement 2.58, distance 8.15.',
], L => { const v = t => 3 * Math.sin(t * t / 4), T = 2 * Math.sqrt(Math.PI), G = L.graph({ x: [0, 5.5], y: [-3.4, 3.6], at: [44, 6, 400, 290], sx: 1, sy: 1, xl: 't', yl: 'v' }), W = [0, 2.5, T, 5], F = (a, b) => { let s = 0; const n = 900; for (let i = 0; i < n; i++) s += v(a + (i + .5) * (b - a) / n) * (b - a) / n; return s; };
  return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), s = F(0, t), d = t <= T ? s : 2 * F(0, T) - s; return [G.axes(), G.area(v, 0, Math.min(t, T), L.BLUE, .3), t > T ? G.area(v, T, t, L.RED, .3) : null, G.f(v, L.BLUE, { a: 0, b: 5.05, w: 3 }), G.pt(t, v(t), L.RED, null, { r: 6 }), L.t(480, L.Y0 + 70, '$t=' + L.num(t, 2) + '$', { size: 19 }), L.t(480, L.Y0 + 106, 'displacement ' + L.num(s, 2), { size: 17, b: 1, c: L.BLUE }), L.t(480, L.Y0 + 140, 'position ' + L.num(2 + s, 2), { size: 17 }), L.t(480, L.Y0 + 174, 'distance ' + L.num(d, 2), { size: 17, b: 1, c: L.ORANGE })]; }; });
A('ud4l14_museum', 420, [
  '$t=0$: 20 people inside. 12 per minute come in, nobody leaves yet.',
  '$t=5$: 20 come in, 9 leave. The number grows fast.',
  '$t=8.3$: in = out. The museum is fullest, 104 people.',
  '$t=12$: more leave than come. 74 people.',
], L => { const I0 = t => 12 + 8 * Math.sin(t / 3), O = t => 1.8 * t, N = t => 20 + 12 * t + 24 * (1 - Math.cos(t / 3)) - .9 * t * t, G = L.graph({ x: [0, 13], y: [0, 24], at: [44, 4, 430, 150], sx: 2, sy: 10, xl: 't' }), K = L.graph({ x: [0, 13], y: [0, 120], at: [44, 180, 430, 150], sx: 2, sy: 40, xl: 't' }), W = [0, 5, 8.2976, 12];
  return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)); return [G.axes(), G.f(I0, L.GREEN, { a: 0, b: 12.4, w: 2.8 }), G.f(O, L.RED, { a: 0, b: 12.4, w: 2.8 }), G.seg([t, O(t)], [t, I0(t)], L.ORANGE, 4), K.axes(), t > .02 ? K.f(N, L.BLUE, { a: 0, b: t, w: 3.4 }) : null, K.pt(t, N(t), L.BLUE, null, { r: 6 }), L.t(500, L.Y0 + 50, 'in ' + L.num(I0(t), 1), { size: 19, b: 1, c: L.GREEN }), L.t(500, L.Y0 + 82, 'out ' + L.num(O(t), 1), { size: 19, b: 1, c: L.RED }), L.t(500, L.Y0 + 240, 'inside ' + L.num(N(t), 0), { size: 20, b: 1, c: L.BLUE })]; }; });
A('ud4l1_two', 385, [
  'Left $F$, right its derivative $f=F\'$. Same interval.',
  'Left: the line between the ends has the slope 2. This is the average slope of $F$.',
  'Right: the average height of $f$ is 2.',
  'At $c$ the tangent of $F$ has the slope 2, and $f$ has the height 2.',
], L => { const G = L.graph({ x: [0, 4.4], y: [0, 9.5], at: [40, 6, 290, 290], sx: 1, sy: 2 }), H = L.graph({ x: [0, 4.4], y: [0, 5], at: [400, 6, 290, 290], sx: 1, sy: 1 }), F = x => x * x / 2, f = x => x;
  return p => [G.axes(), H.axes(), G.f(F, L.BLUE, { a: 0, b: 4, w: 3 }), H.f(f, L.BLUE, { a: 0, b: 4, w: 3 }), p > .5 ? G.seg([0, 0], [4, 8], L.ORANGE, 2.5) : '', p > .5 ? G.t(1.7, 6.2, 'slope 2', { size: 18, c: L.ORANGE, b: 1 }) : '', p > 1.5 ? H.seg([0, 2], [4, 2], L.ORANGE, 2.5) : '', p > 1.5 ? H.t(3.3, 1.5, 'average 2', { size: 18, c: L.ORANGE, b: 1 }) : '', p > 2.4 ? G.line(2, 2, 2, L.RED, 3, { a: .9, b: 3.2 }) : '', p > 2.4 ? G.pt(2, 2, L.RED) : '', p > 2.4 ? H.pt(2, 2, L.RED) : '', p > 2.4 ? G.t(2, -.9, '$c$', { size: 20, c: L.RED }) : '', p > 2.4 ? H.t(2, -.48, '$c$', { size: 20, c: L.RED }) : '']; });
A('ud4l2_which', 385, [
  '$v=3t-9$ from 2 to 6, and $s(2)=5$. The areas: $-1.5$ and $+13.5$.',
  'Displacement: with signs. $-1.5+13.5=12$.',
  'Distance: the lower piece is folded up. $1.5+13.5=15$.',
  'Position at 6: the known place plus the displacement. $5+12=17$.',
], L => { const G = L.graph({ x: [0, 7], y: [-4, 10], at: [40, 6, 330, 300], sx: 1, sy: 2, xl: 't', yl: 'v' }), v = t => 3 * t - 9;
  return p => { const k = Math.round(p), f = p <= 1 ? 0 : p <= 2 ? p - 1 : 3 - p, T = [['areas', '$-1.5$ and $13.5$', L.TX], ['displacement', '$-1.5+13.5=12$', L.BLUE], ['distance', '$1.5+13.5=15$', L.ORANGE], ['position', '$5+12=17$', L.GREEN]][k]; return [G.axes(), G.area(v, 3, 6, L.BLUE), G.area(t => v(t) * (1 - 2 * f), 2, 3, L.RED), G.f(v, L.BLUE, { a: 1.8, b: 6.2, w: 3 }), G.pt(3, 0, L.RED), L.t(540, L.Y0 + 110, T[0], { size: 24, b: 1, c: T[2] }), L.t(540, L.Y0 + 165, T[1], { size: 23, c: T[2] })]; }; });
A('ud4l3_minute', 300, [
  'A clock starts at 0. The marks are moments, not minutes.',
  'The minutes lie between the marks. The first runs from 0 to 1.',
  'Count on: second, third, fourth.',
  'The fourth minute runs from 3 to 4: $\\int_3^4r(t)\\,dt$.',
], L => { const X = i => 60 + i * 95, y = L.Y0 + 130;
  return p => { const n = p < .5 ? 0 : p < 1.5 ? 1 : p < 2.5 ? Math.min(4, 1 + Math.floor((p - 1.5) * 6 + 1e-6)) : 6; return [L.ln([X(0) - 20, y], [X(6) + 30, y], L.TX, 2.5), ...[0, 1, 2, 3, 4, 5, 6].flatMap(i => [L.ln([X(i), y - 10], [X(i), y + 10], L.TX, 2.5), L.t(X(i), y + 36, String(i), { size: 21, a: 'middle' })]), ...[1, 2, 3, 4, 5, 6].filter(i => i <= n).flatMap(i => { const h = i === 4 && p > 1.8; return [L.box(X(i - 1) + 4, y - 60, 87, 46, { f: h ? L.ORANGE : 'none', c: h ? L.ORANGE : L.BLUE, op: .2, r: 6 }), L.t(X(i - 1) + 47, y - 30, i + '.', { size: 21, a: 'middle', b: h, c: h ? L.ORANGE : L.TX })]; })]; }; });
A('ud4l5_stack', 370, [
  'The lowest strip lies at $y=1$ and is 8 long.',
  'Up to $y=e$ the area is 8. The strips get shorter.',
  'Up to $y=e^2$ = 7.39 the area is 16.',
], L => { const G = L.graph({ x: [0, 9.2], y: [0, 8.2], at: [40, 6, 420, 320], sx: 1, sy: 1 });
  return p => { const y = Math.exp(p), r = [G.axes(), G.f(x => 8 / x, L.BLUE, { a: 1, b: 9, w: 3 })]; for (let v = 1.1; v < y; v += .2) r.push(G.seg([0, v], [8 / v, v], L.BLUE, 3)); r.push(G.seg([0, y], [8 / y, y], L.RED, 6), L.t(545, L.Y0 + 90, '$y=' + L.num(y, 2) + '$', { size: 20 }), L.t(545, L.Y0 + 128, 'length ' + L.num(8 / y, 2), { size: 20, b: 1, c: L.RED }), L.t(545, L.Y0 + 166, 'area ' + L.num(8 * p, 2), { size: 20, b: 1, c: L.BLUE })); return r; }; });
A('ud4l6_fold', 370, [
  'The difference $f-g$. The right piece hangs below the axis.',
  'The absolute value turns it up.',
  'Now all pieces count as plus: 15.75 + 5.33 = 21.08.',
], L => { const d = x => x * x * x + x * x - 6 * x, G = L.graph({ x: [-3.6, 2.8], y: [-5, 9], at: [40, 6, 390, 320], sx: 1, sy: 3 });
  return p => { const q = Math.min(1, p), k = 1 - 2 * q, e = x => k * d(x); return [G.axes(), G.area(d, -3, 0, L.GREEN, .35), G.area(e, 0, 2, k < 0 ? L.GREEN : L.RED, .3), G.f(d, L.BLUE, { a: -3.2, b: 0, w: 3.2 }), G.f(e, L.BLUE, { a: 0, b: 2, w: 3.2 }), L.t(545, L.Y0 + 110, 'integral', { size: 20 }), L.t(545, L.Y0 + 146, L.num(15.75 - 5.3333 * k, 2), { size: 23, b: 1, c: L.BLUE })]; }; });
A('ud4l10_bullet', 350, [
  '$x=4$: the curve meets the axis, radius 0.',
  '$x=6$: the radius is 2.45 − 2 = 0.45. Volume so far 0.44.',
  '$x=9$: the radius is 3 − 2 = 1. Volume 5.76.',
], L => { const G = L.graph({ x: [0, 10], y: [0, 3.5], at: [30, 6, 400, 260], sx: 2, sy: 1 }), W = [4, 6, 9], H = x => x * x / 2 - 8 / 3 * Math.pow(x, 1.5) + 4 * x, V = x => Math.PI * (H(x) - 8 / 3);
  return p => { const i = Math.min(1, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), r = Math.sqrt(x) - 2; return [x > 4.05 ? SOL(L, G, u => Math.sqrt(u) - 2, 4, x, 2, .3) : null, G.axes(), G.f(Math.sqrt, L.BLUE, { a: 0, b: 9.8, w: 3, n: 300 }), G.seg([0, 2], [9.8, 2], L.RED, 2.6), r > .02 ? G.seg([x, 2], [x, 2 + r], L.ORANGE, 5) : null, L.t(545, L.Y0 + 90, '$x=' + L.num(x, 1) + '$', { size: 20 }), L.t(545, L.Y0 + 126, 'radius ' + L.num(r, 2), { size: 20, b: 1, c: L.ORANGE }), L.t(545, L.Y0 + 162, 'volume ' + L.num(V(x), 2), { size: 20, b: 1, c: L.BLUE })]; }; });
A('ud4l11_out', 370, [
  'At $x=0$ nothing yet. Orange: the outer radius $2\\sqrt x$, purple: the inner radius $x$.',
  'Up to $x=2$: full solid 25.1, cone 8.4, ring solid 16.8.',
  'Up to $x=4$: 100.5 minus 67.0 is 33.5.',
], L => { const G = L.graph({ x: [-.2, 4.8], y: [-4.4, 4.5], at: [30, 6, 330, 320], sx: 1, sy: 2 }), f = x => 2 * Math.sqrt(Math.max(0, x));
  return p => { const x = 2 * p, R = f(x), o = 2 * Math.PI * x * x, c = Math.PI * x * x * x / 3; return [x > .05 ? SOL(L, G, f, 0, x, 0, .14) : null, G.axes(), G.f(f, L.BLUE, { a: 0, b: 4.6, w: 2.6, n: 300 }), G.f(x => x, L.PURPLE, { a: 0, b: 4.4, w: 2.6 }), x > .05 ? ELL(L, G, x, 0, R, .14, L.ORANGE, .4, L.ORANGE) : null, x > .05 ? ELL(L, G, x, 0, x, .14, '#fff', .9, L.PURPLE) : null, L.t(510, L.Y0 + 80, '$x=' + L.num(x, 1) + '$', { size: 19 }), L.t(510, L.Y0 + 118, 'full: ' + L.num(o, 1), { size: 20, b: 1, c: L.ORANGE }), L.t(510, L.Y0 + 154, 'cone: ' + L.num(c, 1), { size: 20, b: 1, c: L.PURPLE }), L.t(510, L.Y0 + 194, 'left: ' + L.num(o - c, 1), { size: 22, b: 1, c: L.BLUE })]; }; });
A('ud4l12_flat', 360, [
  '$y=0$: both radii are 6. No ring yet.',
  '$y=1$: $R=5$, $r=4$. The ring has the area 9π = 28.3.',
  '$y=2$: both radii are 2. The volume is 36.9.',
], L => { const G = L.graph({ x: [-.4, 12.4], y: [0, 2.6], at: [24, 6, 440, 270], sx: 2, sy: 1 }), E = (y, r, c, o) => { const [cx, cy] = G.P(6, y), R = G.P(6 + r, y)[0] - cx; return h('ellipse', { cx, cy, rx: R, ry: R * .13, fill: c, fillOpacity: o, stroke: c === '#fff' ? L.PURPLE : c, strokeWidth: 2 }); }, V = y => Math.PI * (Math.pow(y, 5) / 5 - 16 * y * y * y / 3 + 12 * y * y);
  return p => { const y = p, o = [G.axes(), G.f(x => Math.sqrt(x), L.BLUE, { a: 0, b: 4, w: 2.6, n: 200 }), G.f(x => x / 2, L.ORANGE, { a: 0, b: 4, w: 2.6 }), E(y, 6 - y * y, L.GREEN, .35), E(y, 6 - 2 * y, '#fff', .92), G.seg([6, 0], [6, 2.5], L.RED, 2.8), L.t(560, L.Y0 + 70, '$y=' + L.num(y, 1) + '$', { size: 19 }), L.t(560, L.Y0 + 106, 'R = ' + L.num(6 - y * y, 2), { size: 20, b: 1, c: L.GREEN }), L.t(560, L.Y0 + 142, 'r = ' + L.num(6 - 2 * y, 2), { size: 20, b: 1, c: L.PURPLE }), L.t(560, L.Y0 + 180, 'volume ' + L.num(V(y), 1), { size: 20, b: 1, c: L.BLUE })]; return o; }; });
A('ud4l14_tank', 410, [
  '$t=2$: 40 liters in the tank.',
  '$t=\\pi$: the rate is 0. The most water, 41.4 liters.',
  '$t=5$: water runs out. 37.0 liters.',
  '$t=7$: 25.1 liters.',
], L => { const r = t => 3 * Math.log(t + 2) * Math.cos(t / 2), G = L.graph({ x: [0, 7.8], y: [-7, 4], at: [44, 4, 430, 170], sx: 1, sy: 2, xl: 't', yl: 'r' }), K = L.graph({ x: [0, 7.8], y: [0, 48], at: [44, 200, 430, 150], sx: 1, sy: 20, xl: 't' }), W = [2, Math.PI, 5, 7], N = t => { let s = 0; const n = 200, d = (t - 2) / n; for (let i = 0; i < n; i++) s += r(2 + (i + .5) * d) * d; return 40 + s; };
  return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)); return [G.axes(), t > 2.02 ? G.area(r, 2, Math.min(t, Math.PI), L.BLUE, .3) : null, t > Math.PI ? G.area(r, Math.PI, t, L.RED, .3) : null, G.f(r, L.BLUE, { a: 0, b: 7.3, w: 3 }), K.axes(), t > 2.02 ? K.f(N, L.GREEN, { a: 2, b: t, w: 3, n: 60 }) : null, K.pt(t, N(t), L.GREEN, null, { r: 6 }), L.t(560, L.Y0 + 90, '$t=' + L.num(t, 2) + '$', { size: 19 }), L.t(560, L.Y0 + 126, 'rate ' + L.num(r(t), 2), { size: 19, b: 1, c: L.BLUE }), L.t(560, L.Y0 + 262, L.num(N(t), 1) + ' liters', { size: 21, b: 1, c: L.GREEN })]; }; });
A('ud4l14_road', 350, [
  'A slope and one value: start value plus integral.',
  'An average: integral divided by the length.',
  'A velocity: with or without the absolute value.',
  'A rate and a known amount: start at the time of the known amount.',
], L => { const T = [['slope and value', '$f(a)+\\int_a^bf^{\\prime}\\,dx$'], ['average value', '$\\frac{1}{b-a}\\int_a^bf\\,dx$'], ['distance', '$\\int_a^b|v|\\,dt$'], ['rate in a story', 'known + $\\int_a^br\\,dt$']];
  return p => { const k = Math.round(p); return T.flatMap((t, i) => { if (i > p + .3) return []; const y = L.Y0 + 12 + 82 * i, c = i === k ? L.RED : L.GRAY; return [L.box(20, y, 235, 66, { c: c, r: 8 }), L.t(137, y + 41, t[0], { size: 19, a: 'middle', b: i === k }), L.arr([262, y + 33], [318, y + 33], c, 3), L.box(325, y, 300, 66, { c: c, r: 8 }), L.t(475, y + 42, t[1], { size: 21, a: 'middle', b: i === k, c: i === k ? L.RED : L.TX })]; }); }; });
A('ud4l13_stairs', 390, [
  '1 step: length $1+1=2$.',
  '2 steps: every corner is folded in. Length $4\\cdot\\frac12=2$.',
  '4 steps: closer to the line, length 2.',
  '8 steps: still 2.',
  '16 steps: hardly any gap, and still 2. The line has 1.414.',
], L => { const G = L.graph({ x: [-.05, 1.2], y: [0, 1.12], at: [40, 6, 370, 345], sx: 1, sy: 1 });
  return p => { const k = Math.min(3, Math.floor(p)), f = Math.min(1, p - k), n = 2 ** k, out = [G.axes(), G.seg([0, 0], [1, 1], L.GRAY, 3)]; let q = [[0, 0]];
    for (let i = 0; i < n; i++) { const a = i / n, h = 1 / n / 2, c = [a + 2 * h, a], m = [a + h, a + h], z = [2 * m[0] - c[0], 2 * m[1] - c[1]]; const w = [c[0] + (m[0] - c[0]) * f, c[1] + (m[1] - c[1]) * f]; q.push([w[0], a], w, [a + 2 * h, w[1]], [a + 2 * h, a + 2 * h]); }
    if (f < .001 || f > .999) { const N = f > .999 ? 2 * n : n; q = [[0, 0]]; for (let i = 0; i < N; i++) q.push([(i + 1) / N, i / N], [(i + 1) / N, (i + 1) / N]); }
    for (let i = 1; i < q.length; i++) out.push(G.seg(q[i - 1], q[i], L.RED, 3.5));
    out.push(L.t(510, L.Y0 + 90, 'stairs: 2', { size: 21, b: 1, c: L.RED }), L.t(510, L.Y0 + 125, 'line: 1.414', { size: 20 }), L.t(510, L.Y0 + 185, 'gap ' + L.num((f > .999 ? .5 : 1 - f / 2) / n * .7071, 3), { size: 19 })); return out; }; });
A('ud4l4_cases', 370, [
  'Both curves above the axis: 6.67 minus 3.',
  'Both go down by the same amount. Now the axis runs between them: 1.67 minus (−2).',
  'Both below: −3.33 minus (−7). The difference is 3.67 every time.',
], L => { const G = L.graph({ x: [-.3, 2.6], y: [-5, 4.6], at: [40, 6, 330, 330], sx: 1, sy: 1 });
  return p => { const s = 2.5 * p, f = x => 4 - .5 * x * x - s, g = x => 1 + .5 * x - s, F = 20 / 3 - 2 * s, H = 3 - 2 * s; return [G.axes(), G.area(f, 0, 2, L.BLUE, .28, g), G.f(f, L.BLUE, { a: 0, b: 2.4, w: 3.2 }), G.f(g, L.ORANGE, { a: 0, b: 2.4, w: 3.2 }), G.seg([1, g(1)], [1, f(1)], L.RED, 5), L.t(500, L.Y0 + 100, 'top: ' + L.num(F, 2), { size: 21, b: 1, c: L.BLUE }), L.t(500, L.Y0 + 140, 'bottom: ' + L.num(H, 2), { size: 21, b: 1, c: L.ORANGE }), L.t(500, L.Y0 + 190, 'top − bottom: 3.67', { size: 21, b: 1, c: L.RED })]; }; });
A('ud4l7_area', 330, [
  'Left: the strip in the base. Right: the area of the square slice on it.',
  'At $x=1$ the slice is largest: 0.25. The volume so far is 0.18.',
  'At $x=4$ the region under the curve is full: 0.53 is the volume.',
], L => { const s = x => Math.sqrt(x) - x / 2, V = x => x * x / 2 - .4 * Math.pow(x, 2.5) + x * x * x / 12, G = L.graph({ x: [0, 4.6], y: [0, 2.5], at: [36, 6, 270, 230], sx: 1, sy: 1 }), H = L.graph({ x: [0, 4.6], y: [0, .3], at: [366, 6, 260, 230], sx: 1, sy: .1 });
  return p => { const x = p < 1 ? Math.max(.02, p) : 1 + 3 * (p - 1); return [G.axes(), G.area(Math.sqrt, 0, 4, L.GREEN, .18, x => x / 2), G.f(Math.sqrt, L.GREEN, { a: 0, b: 4.4, w: 2.8, n: 300 }), G.f(x => x / 2, L.ORANGE, { a: 0, b: 4.4, w: 2.8 }), G.seg([x, x / 2], [x, Math.sqrt(x)], L.RED, 6), H.axes(), H.area(x => s(x) * s(x), 0, x, L.BLUE, .3), H.f(x => s(x) * s(x), L.BLUE, { a: 0, b: 4, w: 3, n: 300 }), H.pt(x, s(x) * s(x), L.RED), L.t(500, L.Y0 + 30, 'volume ' + L.num(V(x), 2), { size: 20, b: 1, c: L.BLUE })]; }; });
A('ud4l8_way', 360, [
  'The strip at $x=1$: $s=2\\sqrt3$ = 3.46.',
  'Squared: $s^2=12$.',
  'Times $\\pi/8$: the half circle has the area 4.71.',
  'All slices from −2 to 2: 16.8.',
], L => { const G = L.graph({ x: [-2.6, 2.6], y: [-2.6, 2.6], at: [30, 6, 310, 310], sx: 1, sy: 1 }), r = x => Math.sqrt(Math.max(0, 4 - x * x)), T = [['strip', '$s$ = 3.46'], ['squared', '$s^2$ = 12'], ['times $\\pi/8$', 'area 4.71'], ['added up', 'volume 16.8']];
  return p => { const k = Math.round(p), q = L.seg(p, 3), a = [G.axes(), G.area(r, -2, 2, L.BLUE, .16, x => -r(x)), G.f(r, L.BLUE, { a: -2, b: 2, w: 3, n: 300 }), G.f(x => -r(x), L.BLUE, { a: -2, b: 2, w: 3, n: 300 })]; for (let x = -1.9; x < 2; x += .2) if ((x + 2) / 4 < q) a.push(G.seg([x, -r(x)], [x, r(x)], L.ORANGE, 5)); a.push(G.seg([1, -r(1)], [1, r(1)], L.RED, 6)); T.forEach((t, i) => { if (i <= k) a.push(L.box(385, L.Y0 + 14 + 76 * i, 235, 62, { c: i === k ? L.RED : L.GRAY, r: 8 }), L.t(502, L.Y0 + 38 + 76 * i, t[0], { size: 17, a: 'middle' }), L.t(502, L.Y0 + 64 + 76 * i, t[1], { size: 20, a: 'middle', b: 1, c: i === k ? L.RED : L.TX })); }); return a; }; });
A('ud4l9_coins', 360, [
  'Four coins, each 0.5 thick: together 4.77.',
  'Eight coins: 4.96. The steps are smaller.',
  'Sixteen coins: 5.01.',
  '32 coins: 5.02. The limit is 8π/5 = 5.03.',
], L => { const f = x => x * x / 2, G = L.graph({ x: [-.2, 2.6], y: [-2.3, 2.3], at: [30, 6, 370, 300], sx: 1, sy: 1 });
  return p => { const n = 4 * Math.pow(2, Math.round(p)), w = 2 / n, r = []; let V = 0; for (let i = 0; i < n; i++) { const m = (i + .5) * w, a = f(m), [x0, y0] = G.P(i * w, a), [x1, y1] = G.P((i + 1) * w, -a); V += Math.PI * a * a * w; r.push(L.box(x0, y0, x1 - x0, y1 - y0, { f: L.BLUE, c: L.BLUE, op: .2, r: 1 })); } r.push(G.axes(), G.f(f, L.ORANGE, { a: 0, b: 2.1, w: 3 }), G.f(x => -f(x), L.ORANGE, { a: 0, b: 2.1, w: 2 }), L.t(535, L.Y0 + 110, n + ' coins', { size: 21, b: 1 }), L.t(535, L.Y0 + 150, 'volume ' + L.num(V, 2), { size: 22, b: 1, c: L.BLUE })); return r; }; });
A('ud4l9_axisy', 350, [
  'The lowest coin, at $y=1$: radius $\\sqrt3$ = 1.73.',
  '$y=2$: radius 2.45. The volume so far is 14.1.',
  '$y=3$: radius 3. The volume is 12π = 37.7.',
], L => { const G = L.graph({ x: [-3.5, 3.5], y: [0, 3.5], at: [30, 6, 400, 260], sx: 1, sy: 1 }), r = y => Math.sqrt(3 * y);
  return p => { const y = 1 + p, o = [G.axes(), G.f(x => x * x / 3, L.BLUE, { a: -3.2, b: 3.2, w: 3 })]; for (let v = 1; v < y + .001; v += .125) { const [cx, cy] = G.P(0, v), R = G.P(r(v), v)[0] - cx; o.push(h('ellipse', { cx, cy, rx: R, ry: R * .12, fill: L.BLUE, fillOpacity: .12, stroke: L.BLUE, strokeWidth: 1 })); } const [cx, cy] = G.P(0, y), R = G.P(r(y), y)[0] - cx; o.push(h('ellipse', { cx, cy, rx: R, ry: R * .12, fill: L.ORANGE, fillOpacity: .45, stroke: L.ORANGE, strokeWidth: 2.5 }), L.t(545, L.Y0 + 90, '$y=' + L.num(y, 1) + '$', { size: 20 }), L.t(545, L.Y0 + 126, 'radius ' + L.num(r(y), 2), { size: 20, b: 1, c: L.ORANGE }), L.t(545, L.Y0 + 162, 'volume ' + L.num(1.5 * Math.PI * (y * y - 1), 1), { size: 20, b: 1, c: L.BLUE })); return o; }; });
