// Calculus 2, unit 6: step animations. at: [left, top (below the caption), width, height]
H('WP', (L, W, p) => { const i = Math.min(W.length - 2, Math.floor(p)); return L.lerp(W[i], W[i + 1], Math.min(1, p - i)); });
H('PSUM', (a, N, s) => { const r = [s || 0]; for (let n = 1; n <= N; n++) r.push(r[n - 1] + a(n)); return r; }); // r[n] = a(1) + ... + a(n)
H('DOTS', (L, G, v, m, c, r, line) => { const o = [], N = Math.min(v.length - 1, Math.floor(m + 1e-6)); for (let n = 1; n <= N; n++) { if (line && n > 1) o.push(h('g', { key: 'l' + n }, G.seg([n - 1, v[n - 1]], [n, v[n]], L.GRAY, 1.3))); o.push(h('g', { key: 'd' + n }, G.pt(n, v[n], c, null, { r: r || 5 }))); } return h('g', {}, ...o); });
H('BAR', (G, L, x, w, y, c, op) => L.poly([G.P(x, 0), G.P(x, y), G.P(x + w, y), G.P(x + w, 0)], c, op === undefined ? .3 : op, c));
H('FAC', n => { let f = 1; for (let i = 2; i <= n; i++) f *= i; return f; });
H('HAR', n => n < 60 ? Array.from({ length: Math.max(0, Math.floor(n)) }, (_, i) => 1 / (i + 1)).reduce((a, b) => a + b, 0) : Math.log(n) + .5772157 + 1 / (2 * n));

A('ud6l1_race', 360, [
  '$n$ from 1 to 4: the top wins. The values grow from 0.5 to 4.',
  'From $n=5$ on the bottom $2^n$ grows faster than $n^3$. The values fall.',
  '$n=16$: only 0.06 is left. The limit is 0.',
], L => { const G = L.graph({ x: [0, 17], y: [0, 4.6], at: [50, 6, 380, 260], sx: 2, sy: 1, xl: 'n', yl: 'a' }), f = n => n ** 3 / 2 ** n, W = [4, 9, 16], v = [0, ...Array.from({ length: 16 }, (_, i) => f(i + 1))];
  return p => { const m = Math.floor(WP(L, W, p) + 1e-6); return [G.axes(), DOTS(L, G, v, m, L.BLUE, 6), G.pt(m, f(m), L.RED, null, { r: 8 }), L.t(460, L.Y0 + 60, '$n=' + m + '$', { size: 21 }), L.t(460, L.Y0 + 100, '$n^3=' + m ** 3 + '$', { size: 19, b: 1, c: L.ORANGE }), L.t(460, L.Y0 + 134, '$2^n=' + 2 ** m + '$', { size: 19, b: 1, c: L.GREEN }), L.t(460, L.Y0 + 174, 'value ' + L.num(f(m), 2), { size: 20, b: 1, c: L.RED })]; }; });

A('ud6l1_stack', 390, [
  'The first term is 1. So $S_1=1$.',
  'The second term 0.5 goes on top: $S_2=1.5$.',
  'Then 0.3: $S_3=1.8$.',
  'Then 0.2: $S_4=2$.',
  'After 8 terms the tower is 2.4 high. The pieces get thin.',
  'After 30 terms: 2.81. The line at 3 is never passed.',
], L => { const a = n => 6 / ((n + 1) * (n + 2)), G = L.graph({ x: [0, 9], y: [0, 3.3], at: [50, 6, 300, 290], sx: 1, sy: 1, xl: 'n', yl: 'a' }), T = L.graph({ x: [0, 2], y: [0, 3.3], at: [430, 6, 120, 290], nox: 1, sy: 1, xl: ' ', yl: 'S' }), W = [1, 2, 3, 4, 8, 30], C = [L.BLUE, L.ORANGE, L.GREEN, L.PURPLE], S = n => 3 * n / (n + 2);
  return p => { const q = WP(L, W, p), m = Math.floor(q + 1e-6), u = q - m, o = [G.axes(), T.axes(), T.hl(3, L.RED, { w: 2 })]; for (let n = 1; n <= 8; n++) o.push(h('g', { key: 'b' + n }, BAR(G, L, n - .4, .8, a(n), C[n % 4], n <= m ? .18 : .5)));
    for (let n = 1; n <= m; n++) o.push(h('g', { key: 's' + n }, L.poly([T.P(.5, S(n - 1)), T.P(.5, S(n)), T.P(1.5, S(n)), T.P(1.5, S(n - 1))], C[n % 4], .5, C[n % 4])));
    if (u > .01 && m < 8) { const e = L.ease(u), n = m + 1, x = L.lerp(G.X(n - .4), T.X(.5), e), w = L.lerp(G.X(.8) - G.X(0), T.X(1) - T.X(0), e), y = L.lerp(G.Y(0), T.Y(S(m)), e), k = G.Y(0) - G.Y(a(n)); o.push(L.poly([[x, y], [x, y - k], [x + w, y - k], [x + w, y]], C[n % 4], .7, C[n % 4])); }
    return [...o, L.t(T.X(1), T.Y(0) + 24, 'sum ' + L.num(S(m), 2), { a: 'middle', size: 18, b: 1, c: L.RED })]; }; });

A('ud6l2_square', 370, [
  'Half of the square: 0.5.',
  'Half of the rest: 0.75.',
  'Again half of the rest: 0.875.',
  'And again: 0.9375.',
  'After 8 pieces 0.996 is full. The rest is always as large as the last piece.',
], L => { const z = 270, x0 = 60, C = [L.BLUE, L.ORANGE, L.GREEN, L.PURPLE], R = [], W = [1, 2, 3, 4, 8]; let x = 0, y = 0, w = 1, hh = 1; for (let i = 0; i < 8; i++) { if (i % 2) { R.push([x, y + hh / 2, w, hh / 2]); hh /= 2; } else { R.push([x, y, w / 2, hh]); x += w / 2; w /= 2; } }
  return p => { const m = WP(L, W, p), Y = L.Y0 + 10, B = R.map((r, i) => i < m - 1e-6 ? h('g', { key: i, opacity: Math.min(1, m - i) }, L.poly([[x0 + r[0] * z, Y + z - r[1] * z], [x0 + (r[0] + r[2]) * z, Y + z - r[1] * z], [x0 + (r[0] + r[2]) * z, Y + z - (r[1] + r[3]) * z], [x0 + r[0] * z, Y + z - (r[1] + r[3]) * z]], C[i % 4], .4, L.TX), i < 4 ? L.t(x0 + (r[0] + r[2] / 2) * z, Y + z - (r[1] + r[3] / 2) * z + 6, '1/' + 2 ** (i + 1), { a: 'middle', size: 21 - 2 * i, b: 1 }) : null) : null), k = Math.floor(m + 1e-6);
    return [L.box(x0, Y, z, z, { r: 0, op: 0, w: 2.5, c: L.TX }), ...B, L.t(380, Y + 100, 'pieces: ' + k, { size: 20 }), L.t(380, Y + 140, 'full: ' + L.num(1 - .5 ** k, 4), { size: 20, b: 1, c: L.RED }), L.t(380, Y + 180, 'rest: ' + L.num(.5 ** k, 4), { size: 20 })]; }; });

A('ud6l2_dose', 380, [
  'Day 0: the first dose, 100 mg.',
  'After one day 60 mg are left. The new dose brings it to 160.',
  'Again 60%, again plus 100: 196.',
  'After 6 days the peak is 243.',
  'After 12 days the peak is 249.7. The body removes 100 mg a day, just as much as comes in.',
], L => { const G = L.graph({ x: [0, 13], y: [0, 290], at: [55, 6, 530, 280], sx: 1, sy: 50, xl: 'days', yl: 'mg' }), W = [0, 1, 2, 6, 12], pk = n => 250 * (1 - .6 ** (n + 1));
  return p => { const t = WP(L, W, p), q = [], N = Math.floor(t + 1e-6); for (let n = 0; n <= N; n++) { q.push(G.P(n, n ? pk(n) - 100 : 0)); const e = Math.min(t, n + 1); for (let i = 0; i <= 12; i++) { const x = n + (e - n) * i / 12; q.push(G.P(x, pk(n) * .6 ** (x - n))); } }
    return [G.axes(), G.hl(250, L.RED, { w: 2 }), G.t(12.9, 258, '250', { size: 16, a: 'end', b: 1, c: L.RED }), h('polyline', { points: q.map(a => a.join(',')).join(' '), fill: 'none', stroke: L.BLUE, strokeWidth: 2.8, strokeLinejoin: 'round' }), ...Array.from({ length: N + 1 }, (_, n) => h('g', { key: n }, G.pt(n, pk(n), L.ORANGE, n < 3 ? L.num(pk(n), 0) : null, { r: 5, dx: 6, dy: -7 }))), G.t(5, 28, 'peak ' + L.num(pk(N), 1) + ' mg', { size: 20, b: 1, c: L.ORANGE })]; }; });

A('ud6l3_towers', 390, [
  'Two series. Left the terms go to 0.4, right they go to 0.',
  '10 terms: 4.59 and 2.93.',
  '20 terms: left it goes on evenly, right it gets slower.',
  '40 terms: 16.86 and 4.28. Both keep growing. Only for the left one the terms tell you so.',
], L => { const G = L.graph({ x: [0, 43], y: [0, 18], at: [50, 6, 380, 290], sx: 10, sy: 5, xl: 'n', yl: 'S' }), W = [1, 10, 20, 40], a = PSUM(n => (2 * n + 1) / (5 * n), 40), b = PSUM(n => 1 / n, 40);
  return p => { const m = Math.floor(WP(L, W, p) + 1e-6); return [G.axes(), DOTS(L, G, a, m, L.ORANGE, 3.6), DOTS(L, G, b, m, L.BLUE, 3.6), L.t(455, L.Y0 + 50, '$n=' + m + '$', { size: 21 }), L.t(455, L.Y0 + 96, 'term ' + L.num((2 * m + 1) / (5 * m), 3), { size: 17, c: L.ORANGE }), L.t(455, L.Y0 + 122, 'sum ' + L.num(a[m], 2), { size: 20, b: 1, c: L.ORANGE }), L.t(455, L.Y0 + 172, 'term ' + L.num(1 / m, 3), { size: 17, c: L.BLUE }), L.t(455, L.Y0 + 198, 'sum ' + L.num(b[m], 2), { size: 20, b: 1, c: L.BLUE })]; }; });

A('ud6l3_cos', 360, [
  '$n=1$: the input is 1. cos 1 = 0.54, sin 1 = 0.84.',
  '$n=2$: the input is 0.5. The cosine rises, the sine falls.',
  '$n=5$: the input is 0.2. cos: 0.98, sin: 0.20.',
  '$n=50$: the input is almost 0. The cosine value is almost 1: the series diverges. The sine value is almost 0: no answer.',
], L => { const G = L.graph({ x: [0, 1.35], y: [0, 1.15], at: [50, 6, 380, 260], sx: .5, sy: .5, yl: 'a', xl: '1/n' }), W = [1, 2, 5, 50];
  return p => { const n = WP(L, W, p), x = 1 / n; return [G.axes(), G.f(Math.cos, L.GREEN), G.f(Math.sin, L.PURPLE), G.vl(x, L.T2), G.pt(x, 0, L.TX, null, { r: 5 }), G.pt(x, Math.cos(x), L.GREEN, null, { r: 7 }), G.pt(x, Math.sin(x), L.PURPLE, null, { r: 7 }), L.t(455, L.Y0 + 60, '$n=' + L.num(n, 0) + '$', { size: 21 }), L.t(455, L.Y0 + 96, 'input ' + L.num(x, 2), { size: 18 }), L.t(455, L.Y0 + 140, 'cosine ' + L.num(Math.cos(x), 3), { size: 19, b: 1, c: L.GREEN }), L.t(455, L.Y0 + 176, 'sine ' + L.num(Math.sin(x), 3), { size: 19, b: 1, c: L.PURPLE })]; }; });

A('ud6l4_shift', 390, [
  'Each bar touches the curve with its left corner. The bars are above the curve: sum > area.',
  'Now every bar moves one step to the left.',
  'Each bar touches with its right corner. All bars lie below the curve, only the first one has no place: sum < first term + area.',
], L => { const f = x => 1 / (x * x + 1), G = L.graph({ x: [0, 7.4], y: [0, .72], at: [50, 6, 520, 290], sx: 1, sy: .25 });
  return p => { const d = p < 1 ? L.ease(p) * .55 : L.lerp(.55, 1, L.ease(p - 1)); return [G.axes(), G.area(f, 1, 7, L.BLUE, .16), ...[1, 2, 3, 4, 5, 6].map(n => h('g', { key: n }, BAR(G, L, n - d, 1, f(n), n === 1 ? L.RED : L.ORANGE, .28))), G.f(f, L.BLUE, { a: .6, w: 3 }), G.t(3.2, .52, 'area from 1: 0.785', { size: 18, b: 1, c: L.BLUE }), G.t(3.2, .44, 'first bar: 0.5', { size: 18, b: 1, c: L.RED })]; }; });

A('ud6l4_area', 390, [
  'The end is at $b=1$. No area yet.',
  '$b=10$: left 0.83, right 0.303.',
  '$b=50$: left 2.08, right still 0.303.',
  '$b=1000$: left 4.97. It never stops. Right the area is finished.',
], L => { const G = L.graph({ x: [1, 21], y: [0, .4], at: [60, 6, 500, 130], sx: 5, sy: .2, yl: 'y' }), K = L.graph({ x: [1, 21], y: [0, .4], at: [60, 180, 500, 130], sx: 5, sy: .2, yl: 'y' }), W = [0, 1, Math.log10(50), 3], f = x => 1 / (x + 6), g = x => 3 ** -x, A1 = b => Math.log((b + 6) / 7), A2 = b => (1 / 3 - 3 ** -b) / Math.log(3);
  return p => { const b = 10 ** WP(L, W, p), e = Math.min(b, 20.8); return [G.axes(), G.area(f, 1, e, L.ORANGE, .35), G.f(f, L.ORANGE, { w: 2.8 }), K.axes(), K.area(g, 1, e, L.GREEN, .35), K.f(g, L.GREEN, { w: 2.8 }), L.t(330, L.Y0 + 26, 'under $1/(x+6)$: ' + L.num(A1(b), 3), { size: 19, b: 1, c: L.ORANGE }), L.t(330, L.Y0 + 200, 'under $3^{-x}$: ' + L.num(A2(b), 3), { size: 19, b: 1, c: L.GREEN }), L.t(330, L.Y0 + 238, '$b=' + L.num(b, 0) + '$', { size: 20 })]; }; });

A('ud6l5_ten', 390, [
  'One term each: 1, 1, 1.',
  '10 terms: 5.02, 2.93, 1.55.',
  '100 terms: 18.6, 5.19, 1.63.',
  '1000 terms: 61.8, 7.49, 1.64. The orange bar has left the picture.',
  '10 000 terms: 198.5, 9.79, 1.64. Blue has gained 2.3 again. Green stands still.',
], L => { const T = { o: [1, 5.02, 18.59, 61.80, 198.54], b: [1, 2.93, 5.19, 7.49, 9.79], g: [1, 1.55, 1.63, 1.64, 1.64] }, G = L.graph({ x: [0, 6], y: [0, 11.5], at: [60, 14, 480, 280], nox: 1, sy: 2, xl: ' ', yl: 'S' });
  return p => { const bar = (k, x, c, t) => { const v = WP(L, T[k], p), y = Math.min(v, 11.4); return h('g', { key: k }, BAR(G, L, x, 1, y, c, .45), G.t(x + .5, Math.min(y + .3, 10.6), L.num(v, 2), { a: 'middle', size: 19, b: 1, c: v > 10.4 ? L.TX : c }), G.t(x + .5, -.95, t, { a: 'middle', size: 18, c })); }; return [G.axes(), bar('o', .6, L.ORANGE, '$p=1/2$'), bar('b', 2.5, L.BLUE, '$p=1$'), bar('g', 4.4, L.GREEN, '$p=2$')]; }; });

A('ud6l5_p', 380, [
  '$p=0.5$: the curve falls slowly. The area up to infinity is infinite.',
  '$p=1$: still infinite. This is the border.',
  '$p=1.5$: now it is finite: 2.',
  '$p=3$: only 0.5.',
], L => { const G = L.graph({ x: [0, 9], y: [0, 1.25], at: [50, 6, 380, 280], sx: 1, sy: .5 }), W = [.5, 1, 1.5, 3];
  return p => { const q = WP(L, W, p), f = x => x ** -q, c = q > 1.001 ? L.GREEN : L.RED; return [G.axes(), G.area(f, 1, 9, c, .3), G.f(f, c, { a: .7, w: 3 }), L.t(452, L.Y0 + 80, '$p=' + L.num(q, 2) + '$', { size: 23 }), L.t(452, L.Y0 + 130, 'area', { size: 18 }), L.t(452, L.Y0 + 160, q > 1.001 ? L.num(1 / (q - 1), 2) : 'infinite', { size: 24, b: 1, c })]; }; });

A('ud6l6_ratio', 370, [
  '$n=1$: 2.5 and 1. The ratio is 2.5.',
  '$n=2$: 1.167 and 0.5. The ratio is 2.33.',
  '$n=5$: ratio 2.17.',
  '$n=40$: ratio 2.02. It goes to 2: positive and finite, so both share their fate.',
], L => { const a = n => (2 * n + 3) / (n * n + n), G = L.graph({ x: [0, 41], y: [0, 2.8], at: [50, 6, 380, 265], sx: 10, sy: 1, xl: 'n', yl: 'a' }), W = [1, 2, 5, 40], v = [0, ...Array.from({ length: 40 }, (_, i) => a(i + 1))], b = [0, ...Array.from({ length: 40 }, (_, i) => 1 / (i + 1))], r = [0, ...Array.from({ length: 40 }, (_, i) => a(i + 1) * (i + 1))];
  return p => { const m = Math.floor(WP(L, W, p) + 1e-6); return [G.axes(), G.hl(2, L.RED), DOTS(L, G, r, m, L.RED, 3.4), DOTS(L, G, v, m, L.ORANGE, 3.8), DOTS(L, G, b, m, L.BLUE, 3.8), L.t(455, L.Y0 + 50, '$n=' + m + '$', { size: 21 }), L.t(455, L.Y0 + 92, 'yours ' + L.num(v[m], 3), { size: 18, b: 1, c: L.ORANGE }), L.t(455, L.Y0 + 122, '$1/n$: ' + L.num(b[m], 3), { size: 18, b: 1, c: L.BLUE }), L.t(455, L.Y0 + 166, 'ratio ' + L.num(r[m], 3), { size: 20, b: 1, c: L.RED })]; }; });

A('ud6l6_oresme', 390, [
  'The first bar is 1, the second 1/2.',
  '1/3 and 1/4: cut both to 1/4. Together 1/2.',
  '1/5 to 1/8: cut all four to 1/8. Together 1/2.',
  '1/9 to 1/16: eight times 1/16. Again 1/2. It never ends: the sum has no limit.',
], L => { const G = L.graph({ x: [0, 17.5], y: [0, 1.12], at: [50, 6, 510, 285], sx: 1, sy: .5, xl: 'n', yl: 'a' }), C = [L.GRAY, L.BLUE, L.ORANGE, L.GREEN, L.PURPLE];
  return p => [G.axes(), ...Array.from({ length: 16 }, (_, i) => { const n = i + 1, g = Math.ceil(Math.log2(n) - 1e-9), m = g - 1, op = m < 0 ? 1 : Math.max(0, Math.min(1, p - m + 1)); return h('g', { key: n }, L.poly([G.P(n - .5, 0), G.P(n - .5, 1 / n), G.P(n + .5, 1 / n), G.P(n + .5, 0)], '#fff', 0, L.TX), h('g', { opacity: op }, BAR(G, L, n - .5, 1, 2 ** -g, C[g], .5))); }), ...[[2, .58, 1], [3.5, .4, 2], [6.5, .26, 3], [12.5, .17, 4]].map(([x, y, g]) => L.show(p, g - 1, G.t(x, y, '1/2', { a: 'middle', size: 20, b: 1, c: C[g] }))), L.t(400, L.Y0 + 60, 'at least ' + L.num(1.5 + .5 * Math.floor(p + 1e-6), 1), { size: 22, b: 1, c: L.RED })]; });

A('ud6l7_walk', 330, [
  'One step to the right: 1.',
  'Half a step back: 0.5. You are now to the left of the goal.',
  'A third forward: 0.833. Every step is shorter than the last one.',
  'After 8 steps: 0.635.',
  'After 30 steps: 0.677. The walk closes in on 0.693.',
], L => { const S = PSUM(n => (-1) ** (n + 1) / n, 30), W = [1, 2, 3, 8, 30], X = v => 60 + v * 500, C = [L.ORANGE, L.BLUE];
  return p => { const q = WP(L, W, p), m = Math.floor(q + 1e-6), u = q - m, y = L.Y0 + 245, pos = m < 30 ? S[m] + (S[m + 1] - S[m]) * u : S[30], o = []; for (let n = 1; n <= m; n++) { const v = L.Y0 + 14 + (n - 1) * 24; if (n <= 8) o.push(h('g', { key: n }, L.arr([X(S[n - 1]), v], [X(S[n]), v], C[n % 2], 3))); }
    if (u > .02 && m < 8) o.push(L.arr([X(S[m]), L.Y0 + 14 + m * 24], [X(pos), L.Y0 + 14 + m * 24], C[(m + 1) % 2], 3));
    return [L.ln([X(0), y], [X(1.05), y], L.TX, 1.8), ...[0, .5, 1].map(v => h('g', { key: 't' + v }, L.ln([X(v), y - 5], [X(v), y + 5], L.TX, 1.8), L.t(X(v), y + 24, String(v), { a: 'middle', size: 16 }))), L.ln([X(Math.LN2), L.Y0 + 2], [X(Math.LN2), y], L.RED, 1.8, { d: 1 }), L.t(X(Math.LN2), y + 24, '0.693', { a: 'middle', size: 16, b: 1, c: L.RED }), ...o, L.dot([X(pos), y], L.GREEN, 8), L.t(X(.02), L.Y0 + 214, 'steps: ' + m + ',  at ' + L.num(pos, 3), { size: 19, b: 1, c: L.GREEN })]; }; });

A('ud6l7_base', 370, [
  '$p=3$: the factor is 0.6. The sums settle at 0.375.',
  '$p=4.5$: the factor is 0.9. They settle, but slowly.',
  '$p=5$: the size stays 1. The sums jump between 1 and 0 forever.',
  '$p=5.5$: the size grows. The sums run away.',
], L => { const G = L.graph({ x: [0, 21], y: [-3.4, 4], at: [50, 6, 400, 270], sx: 5, sy: 1, xl: 'n', yl: 'S' }), W = [3, 4.5, 5, 5.5];
  return p => { const q = WP(L, W, p), v = PSUM(n => (-1) ** (n + 1) * (q / 5) ** n, 20), c = q < 4.995 ? L.GREEN : L.RED; return [G.axes(), DOTS(L, G, v, 20, c, 4.4, 1), L.t(478, L.Y0 + 70, '$p=' + L.num(q, 2) + '$', { size: 22 }), L.t(478, L.Y0 + 110, 'factor ' + L.num(q / 5, 2), { size: 18 }), L.t(478, L.Y0 + 150, q < 4.995 ? 'converges' : 'diverges', { size: 21, b: 1, c })]; }; });

A('ud6l8_settle', 390, [
  '$n=1$: from 0.5 to 2, a factor of 4. The bars grow.',
  '$n=3$: the factor is 1.19. They still grow a little.',
  '$n=5$: the factor is 0.86, below 1. From here on they shrink.',
  '$n=11$: the factor is 0.65. It goes to 0.5, almost geometric.',
], L => { const f = n => n ** 3 / 2 ** n, G = L.graph({ x: [0, 13], y: [0, 4.5], at: [50, 6, 400, 285], sx: 1, sy: 1, xl: 'n', yl: 'a' }), W = [1, 3, 5, 11];
  return p => { const m = Math.floor(WP(L, W, p) + 1e-6), r = f(m + 1) / f(m), c = r > 1 ? L.RED : L.GREEN; return [G.axes(), ...Array.from({ length: 12 }, (_, i) => h('g', { key: i }, BAR(G, L, i + .6, .8, f(i + 1), i + 1 === m ? L.ORANGE : i === m ? c : L.BLUE, i + 1 === m || i === m ? .65 : .16))), L.t(478, L.Y0 + 60, '$n=' + m + '$', { size: 21 }), L.t(478, L.Y0 + 98, 'this ' + L.num(f(m), 2), { size: 18, b: 1, c: L.ORANGE }), L.t(478, L.Y0 + 128, 'next ' + L.num(f(m + 1), 2), { size: 18, b: 1, c }), L.t(478, L.Y0 + 172, 'ratio ' + L.num(r, 2), { size: 21, b: 1, c })]; }; });

A('ud6l8_three', 380, [
  '5 terms. All three still look alike.',
  '12 terms: orange runs away.',
  '30 terms: green has settled at 4. Blue ($L=1$) still grows. The ratio test alone could not tell you.',
], L => { const G = L.graph({ x: [0, 31], y: [0, 12], at: [50, 6, 400, 285], sx: 5, sy: 2, xl: 'n', yl: 'S' }), W = [5, 12, 30], a = PSUM(n => .8 ** n, 30), b = PSUM(n => 1 / n, 30), c = PSUM(n => .5 * 1.2 ** (n - 1), 30).map(v => Math.min(v, 99));
  return p => { const m = WP(L, W, p), k = Math.max(...c.map((v, i) => v < 12 ? i : 0)); return [G.axes(), G.hl(4, L.GREEN), DOTS(L, G, a, m, L.GREEN, 4), DOTS(L, G, b, m, L.BLUE, 4), DOTS(L, G, c, Math.min(m, k), L.ORANGE, 4), L.t(478, L.Y0 + 70, '$L=1.2$', { size: 20, b: 1, c: L.ORANGE }), L.t(478, L.Y0 + 190, '$L=0.8$', { size: 20, b: 1, c: L.GREEN }), L.t(478, L.Y0 + 218, '$L=1$', { size: 20, b: 1, c: L.BLUE })]; }; });

A('ud6l9_two', 380, [
  'The same sizes, once with and once without signs.',
  '10 terms: 0.03 and 1.65.',
  '40 terms: with signs the sum has settled near 0.07 (now 0.06). Without signs it keeps growing: conditional.',
], L => { const f = n => n / (n * n + 4), G = L.graph({ x: [0, 42], y: [-.4, 3.9], at: [50, 6, 400, 285], sx: 10, sy: 1, xl: 'n', yl: 'S' }), W = [1, 10, 40], a = PSUM(n => (-1) ** (n + 1) * f(n), 40), b = PSUM(f, 40);
  return p => { const m = Math.floor(WP(L, W, p) + 1e-6); return [G.axes(), DOTS(L, G, b, m, L.ORANGE, 4), DOTS(L, G, a, m, L.BLUE, 4, 1), L.t(478, L.Y0 + 60, '$n=' + m + '$', { size: 21 }), L.t(478, L.Y0 + 110, 'without', { size: 17, c: L.ORANGE }), L.t(478, L.Y0 + 134, L.num(b[m], 2), { size: 21, b: 1, c: L.ORANGE }), L.t(478, L.Y0 + 184, 'with signs', { size: 17, c: L.BLUE }), L.t(478, L.Y0 + 208, L.num(a[m], 2), { size: 21, b: 1, c: L.BLUE })]; }; });

A('ud6l9_order', 380, [
  'Blue adds 1, then −1/2, 1/3, −1/4: one plus, one minus.',
  'Orange uses the same numbers, but after each plus it takes two minus: 1, −1/2, −1/4, 1/3, −1/6, −1/8.',
  'Every number is used once in both walks. Still blue ends at 0.693 and orange at 0.347.',
], L => { const G = L.graph({ x: [0, 62], y: [0, 1.12], at: [50, 6, 400, 285], sx: 10, sy: .5, xl: 'n', yl: 'S' }), W = [6, 15, 60], a = PSUM(n => (-1) ** (n + 1) / n, 60), b = PSUM(n => { const k = Math.ceil(n / 3), r = (n - 1) % 3; return r === 0 ? 1 / (2 * k - 1) : r === 1 ? -1 / (4 * k - 2) : -1 / (4 * k); }, 60);
  return p => { const m = WP(L, W, p); return [G.axes(), G.hl(Math.LN2, L.BLUE), G.hl(Math.LN2 / 2, L.ORANGE), DOTS(L, G, a, m, L.BLUE, 3.8, 1), DOTS(L, G, b, m, L.ORANGE, 3.8, 1), L.t(478, L.Y0 + 60, 'steps ' + Math.floor(m + 1e-6), { size: 19 }), L.t(478, L.Y0 + 118, '0.693', { size: 21, b: 1, c: L.BLUE }), L.t(478, L.Y0 + 206, '0.347', { size: 21, b: 1, c: L.ORANGE })]; }; });

A('ud6l10_trap', 380, [
  'After 2 terms: the sum lies between 0.75 and 1.',
  'After 3 terms: between 0.75 and 0.861.',
  'After 5 terms: between 0.7986 and 0.8386.',
  'After 10 terms the band is only 0.01 wide.',
], L => { const G = L.graph({ x: [0, 11], y: [.68, 1.04], at: [60, 6, 390, 285], sx: 1, sy: .1, xl: 'n', yl: 'S' }), W = [2, 3, 5, 10], S = PSUM(n => (-1) ** (n + 1) / (n * n), 10);
  return p => { const m = Math.floor(WP(L, W, p) + 1e-6), lo = Math.min(S[m], S[m - 1]), hi = Math.max(S[m], S[m - 1]); return [G.axes(), L.poly([G.P(0, lo), G.P(11, lo), G.P(11, hi), G.P(0, hi)], L.GREEN, .25, L.GREEN), G.hl(Math.PI ** 2 / 12, L.RED, { w: 2 }), DOTS(L, G, S, m, L.BLUE, 5.5, 1), L.t(478, L.Y0 + 70, 'up to ' + L.num(hi, 4), { size: 18, b: 1, c: L.GREEN }), L.t(478, L.Y0 + 104, 'from ' + L.num(lo, 4), { size: 18, b: 1, c: L.GREEN }), L.t(478, L.Y0 + 150, 'true 0.8225', { size: 18, b: 1, c: L.RED })]; }; });

A('ud6l10_need', 380, [
  'The sizes $1/n^2$. The red line is the allowed error 0.02.',
  '$n=5$: 0.04. Still too large.',
  '$n=7$: 0.0204. Just too large.',
  '$n=8$: 0.0156. If this is the first missing term, the error is small enough. So 7 terms are enough.',
], L => { const G = L.graph({ x: [0, 10.6], y: [0, .13], at: [60, 6, 390, 285], sx: 1, sy: .02, xl: 'n', yl: 'b' }), W = [3, 5, 7, 8];
  return p => { const m = Math.floor(WP(L, W, p) + 1e-6); return [G.axes(), ...Array.from({ length: 10 }, (_, i) => { const n = i + 1, v = 1 / (n * n), c = v > .02 ? L.ORANGE : L.GREEN; return h('g', { key: n }, BAR(G, L, n - .4, .8, Math.min(v, .135), c, n === m ? .75 : .18)); }), G.hl(.02, L.RED, { w: 2.2 }), L.t(478, L.Y0 + 80, '$n=' + m + '$', { size: 21 }), L.t(478, L.Y0 + 118, L.num(1 / (m * m), 4), { size: 21, b: 1, c: m > 7 ? L.GREEN : L.ORANGE })]; }; });

A('ud6l11_match', 390, [
  'Degree 0: only the height is right.',
  'Degree 2: height, slope and bend are right. The parabola $1-x^2/2$.',
  'Degree 4: two more derivatives are right. It stays close up to about 2.',
  'Degree 6: close up to about 3.',
], L => { const G = L.graph({ x: [-6.6, 6.6], y: [-2.2, 2.2], at: [40, 6, 560, 290], sx: 1, sy: 1 }), q = (x, m) => { let s = 0; for (let k = 0; k <= 3; k++) s += Math.max(0, Math.min(1, m - k + 1)) * (-1) ** k * x ** (2 * k) / FAC(2 * k); return s; };
  return p => { const u = L.ease(p % 1) + Math.floor(p); return [G.axes(), G.f(Math.cos, L.TX, { w: 3.4 }), G.f(x => q(x, u), L.BLUE, { w: 2.8 }), G.pt(0, 1, L.RED, null, { r: 6 }), G.t(-6.4, 1.7, 'degree ' + 2 * Math.floor(p + 1e-6), { size: 21, b: 1, c: L.BLUE }), G.t(5.2, 1.15, 'cos $x$', { size: 18 })]; }; });

A('ud6l11_ln', 390, [
  'Degree 1: the tangent at 1.',
  'Degree 3: better between 0 and 2.',
  'Degree 6: better still inside, but it shoots away beyond 2.',
  'Degree 12: very good up to nearly 2. Beyond it worse than ever.',
], L => { const G = L.graph({ x: [0, 3.4], y: [-2.6, 2.6], at: [50, 6, 540, 290], sx: 1, sy: 1 }), N = [1, 3, 6, 12], t = (x, n) => { let s = 0; for (let k = 1; k <= n; k++) s += (-1) ** (k + 1) * (x - 1) ** k / k; return s; };
  return p => { const i = Math.round(p), a = 1 - 2 * Math.abs(p - i); return [G.axes(), G.vl(2, L.RED, { w: 2 }), G.f(x => x > 0 ? Math.log(x) : NaN, L.TX, { w: 3.4, a: .02 }), h('g', { opacity: Math.max(.15, a) }, G.f(x => t(x, N[i]), L.BLUE, { w: 2.8 })), G.pt(1, 0, L.RED, null, { r: 6 }), G.t(.35, 2.1, 'degree ' + N[i], { size: 21, b: 1, c: L.BLUE }), G.t(3.0, .8, 'ln $x$', { size: 18 }), G.t(2.05, -2.2, 'the wall at 2', { size: 16, c: L.RED })]; }; });

A('ud6l12_bound', 390, [
  'At the center the error is 0, and the guarantee too.',
  '$x=0.5$: error 0.003, guarantee 0.021.',
  '$x=1$: error 0.040, guarantee 0.167.',
  '$x=1.6$: error 0.251, guarantee 0.683. The true error always stays inside the band.',
], L => { const G = L.graph({ x: [-.2, 2], y: [-1.1, 1.3], at: [50, 6, 390, 290], sx: .5, sy: .5 }), f = x => 1 - x * x / 2, b = x => Math.abs(x) ** 3 / 6, W = [0, .5, 1, 1.6];
  return p => { const x = WP(L, W, p); return [G.axes(), G.area(q => f(q) + b(q), 0, 1.75, L.ORANGE, .28, q => f(q) - b(q)), G.f(Math.cos, L.TX, { w: 3.2 }), G.f(f, L.BLUE, { w: 2.6, b: 1.95 }), G.seg([x, f(x)], [x, Math.cos(x)], L.RED, 5), G.pt(x, f(x), L.BLUE, null, { r: 5 }), G.pt(x, Math.cos(x), L.TX, null, { r: 5 }), L.t(462, L.Y0 + 60, '$x=' + L.num(x, 2) + '$', { size: 20 }), L.t(462, L.Y0 + 104, 'error ' + L.num(Math.cos(x) - f(x), 3), { size: 19, b: 1, c: L.RED }), L.t(462, L.Y0 + 140, 'at most ' + L.num(b(x), 3), { size: 19, b: 1, c: L.ORANGE })]; }; });

A('ud6l12_ladder', 390, [
  'Degree 1: the bound is 0.08.',
  'Degree 2: 0.021. Degree 3 will bring 0.0064.',
  'Degree 4: 0.0020. Still above the line.',
  'Degree 5: 0.0007. Under the line: enough.',
], L => { const b = n => .4 ** (n + 1) / (n + 1), y = v => L.Y0 + 14 + (-1 - Math.log10(v)) * 78, W = [1, 2, 4, 5];
  return p => { const m = Math.floor(WP(L, W, p) + 1e-6), base = y(1e-4) + 6, o = []; for (let n = 1; n <= 6; n++) { const x = 90 + n * 68, c = b(n) > .001 ? L.ORANGE : L.GREEN; o.push(h('g', { key: n, opacity: n <= m ? 1 : .22 }, L.box(x, y(b(n)), 44, base - y(b(n)), { f: c, op: .5, c, r: 0 }), L.t(x + 22, y(b(n)) + (n === 5 ? 20 : -7), n < 3 ? L.num(b(n), 3) : L.num(b(n), 4), { a: 'middle', size: 15, b: 1, c }), L.t(x + 22, base + 22, '$n=' + n + '$', { a: 'middle', size: 16 }))); }
    return [L.ln([110, base], [570, base], L.TX, 1.8), ...[-1, -2, -3, -4].map(k => h('g', { key: 'y' + k }, L.t(98, y(10 ** k) + 5, L.num(10 ** k, -k), { a: 'end', size: 14, c: L.T2 }), L.ln([106, y(10 ** k)], [114, y(10 ** k)], L.T2, 1.5))), ...o, L.ln([110, y(.001)], [570, y(.001)], L.RED, 2.4, { d: 1 }), L.t(574, y(.001) + 5, 'limit', { size: 15, c: L.RED })]; }; });

A('ud6l13_walk', 390, [
  '$x=1$, the center: every term is 0.',
  '$x=2.5$, factor 0.5: the sums settle quickly at 0.69.',
  '$x=3.9$, factor 0.97: they settle, but only after a long time, at 3.4.',
  '$x=4$, the end: the harmonic series. It climbs forever.',
  '$x=4.6$, outside: it runs away.',
], L => { const G = L.graph({ x: [0, 41], y: [0, 7], at: [50, 72, 520, 225], sx: 10, sy: 2, xl: 'n', yl: 'S' }), W = [1, 2.5, 3.9, 4, 4.6], X = v => 80 + (v + 3) * 62;
  return p => { const x = WP(L, W, p), v = PSUM(n => ((x - 1) / 3) ** n / n, 40).map(q => Math.min(q, 99)), k = Math.max(...v.map((q, i) => q < 7.1 ? i : 0)), c = x < 3.999 ? L.GREEN : L.RED, y = L.Y0 + 26; return [L.ln([X(-3), y], [X(5.6), y], L.T2, 1.6), L.ln([X(-2), y], [X(4), y], L.GREEN, 5), L.dot([X(-2), y], L.GREEN, 7), h('circle', { cx: X(4), cy: y, r: 6.5, fill: 'var(--cds-surface,#fff)', stroke: L.GREEN, strokeWidth: 2.5 }), ...[-2, 1, 4].map(q => L.t(X(q), y + 26, L.num(q, 0), { k: 'q' + q, a: 'middle', size: 15 })), L.dot([X(x), y], L.RED, 8), L.t(X(x), y - 14, '$x=' + L.num(x, 1) + '$', { a: 'middle', size: 16, b: 1, c: L.RED }), G.axes(), DOTS(L, G, v, Math.min(k, 40), c, 4)]; }; });

A('ud6l13_ends', 370, [
  'At the end $x=4$ the power cancels. If nothing with $n$ is left, you add 1 every time.',
  'With $1/n$ you add less and less, and it still grows.',
  'With $1/n^2$ it levels off at 1.64. Only now the end belongs to the interval.',
], L => { const G = L.graph({ x: [0, 31], y: [0, 10], at: [50, 6, 400, 275], sx: 5, sy: 2, xl: 'n', yl: 'S' }), V = [PSUM(() => 1, 30), PSUM(n => 1 / n, 30), PSUM(n => 1 / (n * n), 30)], C = [L.RED, L.ORANGE, L.GREEN];
  return p => [G.axes(), ...V.map((v, i) => p >= i - 1 + 1e-6 || i === 0 ? h('g', { key: i, opacity: Math.min(1, i === 0 ? 1 : p - i + 1) }, DOTS(L, G, v, i ? 30 : 10, C[i], 4)) : null), L.t(478, L.Y0 + 60, '1: out', { size: 20, b: 1, c: C[0] }), L.show(p, 1, L.t(478, L.Y0 + 164, '$1/n$: out', { size: 20, b: 1, c: C[1] })), L.show(p, 2, L.t(478, L.Y0 + 234, '$1/n^2$: in', { size: 20, b: 1, c: C[2] }))]; });

A('ud6l14_poly', 390, [
  'Only the first term: 2.',
  'Two terms: $2-x^2/2$.',
  'Three terms, degree 4.',
  'Degree 8: good up to about 1.7.',
  'Degree 16: good nearly up to 2, and nowhere beyond. The wall is where $x^2/4=1$.',
], L => { const G = L.graph({ x: [-3.6, 3.6], y: [-1, 3.4], at: [40, 6, 560, 290], sx: 1, sy: 1 }), N = [1, 2, 3, 5, 9], s = (x, n) => { let r = 0; for (let k = 0; k < n; k++) r += 2 * (-x * x / 4) ** k; return r; };
  return p => { const i = Math.round(p), a = 1 - 2 * Math.abs(p - i); return [G.axes(), L.poly([G.P(-2, -1), G.P(2, -1), G.P(2, 3.4), G.P(-2, 3.4)], L.GREEN, .1), G.vl(-2, L.GREEN), G.vl(2, L.GREEN), G.f(x => 8 / (4 + x * x), L.TX, { w: 3.4 }), h('g', { opacity: Math.max(.15, a) }, G.f(x => s(x, N[i]), L.BLUE, { w: 2.8 })), G.t(-3.6, 3.15, 'degree ' + 2 * (N[i] - 1), { size: 18, b: 1, c: L.BLUE }), G.t(2.5, 1.15, '$8/(4+x^2)$', { size: 17 })]; }; });

A('ud6l14_pi', 380, [
  'The first term: 4 · 1 = 4.',
  '4 · (1 − 1/3) = 2.667.',
  'After 6 terms: 2.976.',
  'After 40 terms: 3.117. Only 3.1 is right. The series converges, but slowly.',
], L => { const G = L.graph({ x: [0, 42], y: [2.4, 4.2], at: [50, 6, 400, 285], sx: 10, sy: .5, xl: 'n', yl: 'S' }), S = PSUM(n => 4 * (-1) ** (n + 1) / (2 * n - 1), 40), W = [1, 2, 6, 40];
  return p => { const m = Math.floor(WP(L, W, p) + 1e-6); return [G.axes(), G.hl(Math.PI, L.RED, { w: 2 }), DOTS(L, G, S, m, L.BLUE, 4.5, 1), L.t(478, L.Y0 + 70, 'terms ' + m, { size: 19 }), L.t(478, L.Y0 + 108, L.num(S[m], 4), { size: 22, b: 1, c: L.BLUE }), L.t(478, L.Y0 + 170, 'π = 3.1416', { size: 18, b: 1, c: L.RED })]; }; });

A('ud6l15_wave', 390, [
  'Degree 1: the line $y=x$. Good only near 0.',
  'Degree 3: the first bend.',
  'Degree 5: good up to about 3.',
  'Degree 9: good up to about 5.',
  'Degree 13: a whole wave on each side.',
], L => { const G = L.graph({ x: [-8.4, 8.4], y: [-2.6, 2.6], at: [40, 6, 560, 290], sx: 2, sy: 1 }), N = [1, 2, 3, 5, 7], s = (x, n) => { let r = 0; for (let k = 0; k < n; k++) r += (-1) ** k * x ** (2 * k + 1) / FAC(2 * k + 1); return r; };
  return p => { const i = Math.round(p), a = 1 - 2 * Math.abs(p - i); return [G.axes(), G.f(Math.sin, L.TX, { w: 3.4 }), h('g', { opacity: Math.max(.15, a) }, G.f(x => s(x, N[i]), L.BLUE, { w: 2.8 })), G.t(-8.2, 2.1, 'degree ' + (2 * N[i] - 1), { size: 21, b: 1, c: L.BLUE })]; }; });

A('ud6l15_sum', 390, [
  'The first term: 1.',
  'Plus 2: 3.',
  'Plus $2^2/2!=2$: 5.',
  'Plus $2^3/3!=1.33$: 6.33.',
  'After 10 terms: 7.3887. The factorials below make the pieces tiny.',
], L => { const T = L.graph({ x: [0, 2], y: [0, 8], at: [70, 6, 130, 290], nox: 1, sy: 1, xl: ' ', yl: 'S' }), W = [1, 2, 3, 4, 10], S = PSUM(n => 2 ** (n - 1) / FAC(n - 1), 10), C = [L.BLUE, L.ORANGE, L.GREEN, L.PURPLE];
  return p => { const q = WP(L, W, p), m = Math.floor(q + 1e-6), o = []; for (let n = 1; n <= Math.min(10, m + 1); n++) { const t = n <= m ? 1 : q - m; if (t < .02) continue; const a = S[n - 1], b = a + (S[n] - a) * t, c = C[n % 4]; o.push(h('g', { key: n }, L.poly([T.P(.4, a), T.P(.4, b), T.P(1.6, b), T.P(1.6, a)], c, .5, c), n <= 7 ? L.t(300, L.Y0 + 296 - n * 32, (n === 1 ? '1' : '$2^' + (n - 1) + '/' + (n - 1) + '!$') + ' = ' + L.num(S[n] - S[n - 1], 3), { size: 18, c }) : null)); }
    return [T.axes(), T.hl(Math.E ** 2, L.RED, { w: 2 }), ...o, L.t(440, L.Y0 + 60, 'sum ' + L.num(S[m], 4), { size: 21, b: 1 }), L.t(440, L.Y0 + 94, '$e^2$ = 7.3891', { size: 19, b: 1, c: L.RED })]; }; });

A('ud6l15_euler', 400, [
  'The first arrow: 1, to the right.',
  'The second: $iπ$, straight up, 3.14 long.',
  'The third: to the left, 4.93 long. Every new arrow turns by 90°.',
  'After 5 arrows. They now get shorter.',
  'All together: you end exactly at −1.',
], L => { const G = L.graph({ x: [-6.4, 6.4], y: [-3, 4.2], at: [60, 6, 520, 300], sx: 1, sy: 1, xl: 'x', yl: 'i' }), P = [[0, 0]], W = [1, 2, 3, 5, 14], C = [L.BLUE, L.ORANGE, L.GREEN, L.PURPLE]; for (let n = 0; n < 14; n++) { const r = Math.PI ** n / FAC(n), q = P[n], d = [[1, 0], [0, 1], [-1, 0], [0, -1]][n % 4]; P.push([q[0] + r * d[0], q[1] + r * d[1]]); }
  return p => { const q = WP(L, W, p), m = Math.floor(q + 1e-6), u = q - m, o = []; for (let n = 0; n < m; n++) o.push(h('g', { key: n }, G.arr(P[n], P[n + 1], C[n % 4], 3))); if (u > .02 && m < 14) o.push(G.arr(P[m], [L.lerp(P[m][0], P[m + 1][0], u), L.lerp(P[m][1], P[m + 1][1], u)], C[m % 4], 3)); return [G.axes(), h('ellipse', { cx: G.X(0), cy: G.Y(0), rx: G.X(1) - G.X(0), ry: G.Y(0) - G.Y(1), fill: 'none', stroke: L.GRAY, strokeWidth: 1.8 }), ...o, p > 3.6 ? G.pt(-1, 0, L.RED, '−1', { r: 7, dx: -14, dy: 26, size: 18 }) : null]; }; });

A('ud6l16_diff', 340, [
  'The function: every power has its number.',
  'First derivative: each exponent comes to the front and goes down by one.',
  'Second derivative: the same again. Only odd powers are left.',
  'Third derivative: −3 has no $x$. At $x=0$ everything else disappears: the answer is −3.',
], L => { const R = [['$f$', '$x$', '$-x^3/2$', '$+x^5/3$', '$-x^7/4$'], ["$f'$", '$1$', '$-3x^2/2$', '$+5x^4/3$', '$-7x^6/4$'], ["$f''$", '', '$-3x$', '$+20x^3/3$', '$-21x^5/2$'], ["$f'''$", '', '$-3$', '$+20x^2$', '$-105x^4/2$']], C = [L.TX, L.BLUE, L.RED, L.GREEN, L.ORANGE];
  return p => R.map((r, i) => L.show(p, i, h('g', { key: i }, ...r.map((t, j) => t ? L.t([40, 130, 215, 340, 470][j], L.Y0 + 40 + i * 58, t, { k: 'c' + j, size: i === 3 && j === 2 ? 25 : 21, b: j === 0 || (i === 3 && j === 2), c: C[j] }) : null), L.ln([30, L.Y0 + 58 + i * 58], [600, L.Y0 + 58 + i * 58], L.GRAY, 1)))); });

A('ud6l16_bell', 390, [
  'Degree 0: the area up to 0.5 is 0.5. Too large.',
  'Degree 2: 0.4583. Too small.',
  'Degree 4: 0.4615.',
  'Degree 6: 0.46127. The true value is 0.46128.',
], L => { const G = L.graph({ x: [-1.7, 1.7], y: [-.5, 1.4], at: [40, 6, 400, 290], sx: .5, sy: .5 }), s = (x, n) => { let r = 0; for (let k = 0; k <= n; k++) r += (-x * x) ** k / FAC(k); return r; }, V = ['0.5000', '0.4583', '0.4615', '0.46127'];
  return p => { const i = Math.round(p), a = 1 - 2 * Math.abs(p - i); return [G.axes(), h('g', { opacity: Math.max(.15, a) }, G.area(x => s(x, i), 0, .5, L.ORANGE, .4), G.f(x => s(x, i), L.BLUE, { w: 2.8 })), G.f(x => Math.exp(-x * x), L.TX, { w: 3 }), L.t(465, L.Y0 + 80, 'degree ' + 2 * i, { size: 20, b: 1, c: L.BLUE }), L.t(465, L.Y0 + 126, 'area', { size: 18 }), L.t(465, L.Y0 + 156, V[i], { size: 23, b: 1, c: L.ORANGE })]; }; });

A('ud6l17_fold', 330, [
  'Four terms, each split into a difference.',
  'The −1/2 of the first pair meets the +1/2 of the second. Together 0.',
  'The same with 1/3 and with 1/4. The middle disappears.',
  'Only the first and the last number stay: 1 − 1/5 = 0.8.',
], L => { const X = i => 90 + i * 135, C = [L.BLUE, L.ORANGE, L.GREEN, L.PURPLE], y = 90;
  return p => { const Y = L.Y0 + y, cut = [Math.min(1, Math.max(0, p)), Math.min(1, Math.max(0, p - 1)), Math.min(1, Math.max(0, p - 1))], o = []; for (let i = 0; i < 4; i++) { const x = X(i), pl = i > 0 ? cut[i - 1] : 0, mi = i < 3 ? cut[i] : 0; o.push(h('g', { key: i }, L.t(x - 40, Y, i ? '1/' + (i + 1) : '1', { a: 'middle', size: 23, b: 1, c: C[i], op: 1 - .75 * pl }), L.t(x - 8, Y, '−', { a: 'middle', size: 22, op: 1 - .75 * mi }), L.t(x + 24, Y, '1/' + (i + 2), { a: 'middle', size: 23, b: 1, c: C[i], op: 1 - .75 * mi }), i < 3 ? L.t(x + 62, Y, '+', { a: 'middle', size: 22, op: 1 - .75 * mi }) : null, i < 3 && mi > .02 ? L.ln([x + 4, Y + 16], [x + 4 + 116 * mi, Y + 16], L.RED, 3) : null, i < 3 ? L.t(x + 64, Y + 42, '0', { a: 'middle', size: 21, b: 1, c: L.RED, op: mi }) : null)); }
    return [...o, L.show(p, 3, L.box(170, Y + 70, 300, 56, { f: L.GREEN, c: L.GREEN, t: '1 − 1/5 = 0.8', size: 22, b: 1 }))]; }; });

A('ud6l17_jump', 370, [
  'Both start. Orange adds 1, −1, 1, −1. Blue adds 1/2, 1/6, 1/12.',
  '6 terms: orange jumps between 1 and 0. Blue is at 0.857.',
  '20 terms: orange is always between 0 and 1, but goes nowhere. Blue goes to 1.',
], L => { const G = L.graph({ x: [0, 21], y: [-.2, 1.3], at: [50, 6, 400, 270], sx: 5, sy: .5, xl: 'n', yl: 'S' }), W = [1, 6, 20], a = PSUM(n => (-1) ** (n + 1), 20), b = PSUM(n => 1 / (n * (n + 1)), 20);
  return p => { const m = WP(L, W, p); return [G.axes(), G.hl(1, L.T2), DOTS(L, G, a, m, L.ORANGE, 5, 1), DOTS(L, G, b, m, L.BLUE, 5), L.t(478, L.Y0 + 80, '$n=' + Math.floor(m + 1e-6) + '$', { size: 21 }), L.t(478, L.Y0 + 126, 'orange ' + a[Math.floor(m + 1e-6)], { size: 18, b: 1, c: L.ORANGE }), L.t(478, L.Y0 + 160, 'blue ' + L.num(b[Math.floor(m + 1e-6)], 3), { size: 18, b: 1, c: L.BLUE })]; }; });

A('ud6l18_band', 390, [
  'ε = 1: the band from 2 to 4. After $M=4$ all dots are inside.',
  'ε = 0.5: a narrower band. Now $M=10$.',
  'ε = 0.25: $M=22$. For every band there is an $M$. That is what “limit 3” means.',
], L => { const G = L.graph({ x: [0, 31], y: [0, 4.3], at: [50, 6, 410, 290], sx: 5, sy: 1, xl: 'n', yl: 'a' }), W = [1, .5, .25];
  return p => { const e = WP(L, W, p), M = 6 / e - 2; return [G.axes(), L.poly([G.P(0, 3 - e), G.P(31, 3 - e), G.P(31, 3 + e), G.P(0, 3 + e)], L.GREEN, .2, L.GREEN), G.hl(3, L.RED, { w: 2 }), G.vl(M, L.PURPLE, { w: 2 }), ...Array.from({ length: 30 }, (_, i) => h('g', { key: i }, G.pt(i + 1, 3 * (i + 1) / (i + 3), i + 1 > M + 1e-6 ? L.GREEN : L.ORANGE, null, { r: 4 }))), L.t(485, L.Y0 + 80, 'ε = ' + L.num(e, 2), { size: 20, b: 1, c: L.GREEN }), L.t(485, L.Y0 + 120, '$M=' + L.num(M, 0) + '$', { size: 20, b: 1, c: L.PURPLE })]; }; });

A('ud6l18_squeeze', 390, [
  'The bars from 1 on lie above the curve. The sum is larger than the area, 2.',
  'Without the first bar, moved to the left, the rest lies below the curve.',
  'So the sum lies between 2 and 1 + 2 = 3. For $p=1.5$ it is about 2.612.',
], L => { const f = x => x ** -1.5, G = L.graph({ x: [0, 8.4], y: [0, 1.3], at: [50, 6, 400, 290], sx: 1, sy: .5 });
  return p => { const d = L.ease(Math.min(1, p)); return [G.axes(), G.area(f, 1, 8.4, L.BLUE, .16), ...[1, 2, 3, 4, 5, 6, 7].map(n => h('g', { key: n }, BAR(G, L, n - d, 1, f(n), n === 1 ? L.RED : L.ORANGE, .3))), G.f(f, L.BLUE, { a: .85, w: 3 }), L.t(478, L.Y0 + 70, 'area 2', { size: 19, b: 1, c: L.BLUE }), L.t(478, L.Y0 + 106, 'first bar 1', { size: 19, b: 1, c: L.RED }), L.show(p, 2, L.t(478, L.Y0 + 150, 'sum 2.612', { size: 20, b: 1, c: L.ORANGE }))]; }; });
A('ud6l1_band', 370, [
  'A band from −0.2 to 0.2. From $n=3$ on all dots are inside.',
  'Thinner: ±0.1. Inside from $n=8$ on.',
  'Thinner still: ±0.06. Inside from $n=15$ on. It works for every width.',
], L => { const G = L.graph({ x: [0, 25], y: [-.4, .4], at: [50, 6, 540, 280], sx: 5, sy: .2, xl: 'n', yl: 'a' }), W = [.2, .1, .06];
  return p => { const w = WP(L, W, p), o = [L.poly([G.P(0, w), G.P(25, w), G.P(25, -w), G.P(0, -w)], L.GREEN, .18), G.axes(), G.seg([0, w], [25, w], L.GREEN, 1.6), G.seg([0, -w], [25, -w], L.GREEN, 1.6)]; for (let n = 1; n <= 24; n++) { const v = Math.pow(-1, n) / (n + 2); o.push(G.pt(n, v, Math.abs(v) <= w + 1e-9 ? L.BLUE : L.RED, null, { r: 5 })); } return o; }; });
A('ud6l3_mark', 380, [
  'Mark 2: the sum of $\\frac{1}{n}$ passes it at $n=4$.',
  'Mark 3: at $n=11$.',
  'Mark 4: at $n=31$.',
  'Mark 5: at $n=83$. About $e$ times as many terms for each new mark, but it always gets there.',
], L => { const G = L.graph({ x: [0, 90], y: [0, 5.6], at: [50, 6, 520, 290], sx: 20, sy: 1, xl: 'n', yl: 'S' }), W = [4, 11, 31, 83], v = PSUM(n => 1 / n, 90);
  return p => { const m = Math.round(WP(L, W, p)), k = Math.min(3, Math.floor(p + 1e-6)), o = [G.axes()]; for (let i = 0; i <= k; i++) o.push(G.seg([0, i + 2], [90, i + 2], L.RED, 1.2)); o.push(DOTS(L, G, v, m, L.BLUE, 3.4), G.pt(m, v[m], L.RED, null, { r: 7 }), L.t(420, L.Y0 + 230, '$n$ = ' + m, { size: 18 }), L.t(420, L.Y0 + 258, '$S_n$ = ' + L.num(v[m], 3), { size: 18, c: L.BLUE })); return o; }; });
A('ud6l4_lid', 380, [
  'One bar of 1. The area under the curve is $\\frac{1}{2}$: the lid is at 1.5.',
  'The bar for $\\frac{1}{8}$: 1.125.',
  '5 bars: 1.186.',
  '12 bars: 1.199. The sums rise with every bar, but they stay under the lid.',
], L => { const g = x => 1 / x ** 3, G = L.graph({ x: [0, 12.6], y: [0, 1.1], at: [50, 6, 360, 270], sx: 2, sy: .5, yl: 'y' }), H = L.graph({ x: [0, 1], y: [0, 1.7], at: [500, 6, 70, 270], sx: 1, sy: .5, nox: 1 }), W = [1, 2, 5, 12], v = PSUM(g, 12);
  return p => { const m = Math.floor(WP(L, W, p) + 1e-6), o = [G.axes(), H.axes(), G.f(g, L.BLUE, { a: .97, b: 12.5 })]; for (let n = 1; n <= m; n++) o.push(BAR(G, L, n - 1, 1, g(n), n > 1 ? L.ORANGE : L.RED)); o.push(BAR(H, L, .2, .6, v[m], L.ORANGE), H.seg([0, 1.5], [1, 1.5], L.RED, 2.4), L.t(200, L.Y0 + 60, '$S$ = ' + L.num(v[m], 3), { size: 19, c: L.ORANGE })); return o; }; });
A('ud6l5_two', 380, [
  '10 terms: 2.00, 1.55 and 1.20.',
  '30 terms: 2.25, 1.61 and 1.20. Green has nearly arrived.',
  '80 terms: 2.39 and 1.63.',
  '200 terms: 2.47 and 1.64. The smaller $p$, the longer the way.',
], L => { const G = L.graph({ x: [0, 210], y: [0, 3], at: [50, 6, 520, 290], sx: 50, sy: 1, xl: 'n', yl: 'S' }), W = [10, 30, 80, 200], Q = [[1.5, L.ORANGE, 2.612], [2, L.BLUE, 1.645], [3, L.GREEN, 1.202]], V = Q.map(q => PSUM(n => Math.pow(n, -q[0]), 200));
  return p => { const m = Math.round(WP(L, W, p)), o = [G.axes()]; Q.forEach((q, i) => { o.push(G.seg([0, q[2]], [210, q[2]], q[1], 1)); const P0 = []; for (let n = 1; n <= m; n++) P0.push([n, V[i][n]]); for (let n = 1; n < m; n++) o.push(G.seg(P0[n - 1], P0[n], q[1], 2.6)); o.push(G.pt(m, V[i][m], q[1], null, { r: 6 }), L.t(420, L.Y0 + 225 + i * 24, '$p$ = ' + q[0] + ':  ' + L.num(V[i][m], 3), { size: 16, c: q[1] })); }); return o; }; });
A('ud6l6_partner', 370, [
  '$n=1$: all three ratios are 0.5.',
  '$n=2$: they separate: 0.53, 0.76 and 1.51.',
  '$n=4$: red leaves the picture soon.',
  '$n=40$: orange 0.16, green 0.999. Only green settles at a positive number.',
], L => { const G = L.graph({ x: [0, 41], y: [0, 3.4], at: [50, 6, 380, 270], sx: 10, sy: 1, xl: 'n', yl: 'ratio' }), W = [1, 2, 4, 40], F = [[n => Math.sqrt(n) / Math.sqrt(n * n + 3), L.ORANGE, 'with $\\frac{1}{\\sqrt{n}}$: '], [n => n / Math.sqrt(n * n + 3), L.GREEN, 'with $\\frac{1}{n}$: '], [n => n * n / Math.sqrt(n * n + 3), L.RED, 'with $\\frac{1}{n^2}$: ']];
  return p => { const m = Math.floor(WP(L, W, p) + 1e-6), o = [G.axes(), G.seg([0, 1], [41, 1], L.GRAY, 1)]; F.forEach((q, i) => { for (let n = 1; n <= m; n++) if (q[0](n) < 3.4) o.push(G.pt(n, q[0](n), q[1], null, { r: 4.4 })); o.push(L.t(445, L.Y0 + 60 + i * 44, q[2] + L.num(q[0](m), 2), { size: 16, c: q[1] })); }); return o; }; });
A('ud6l7_two', 370, [
  'Odd partial sums (blue) lie above, even ones (orange) below.',
  'Blue comes down, orange goes up.',
  'The gap between neighbors is the last step: $\\frac{1}{8}$, then $\\frac{1}{20}$. It closes at 0.693.',
], L => { const G = L.graph({ x: [0, 21], y: [.4, 1.08], at: [50, 6, 400, 270], sx: 5, sy: .2, xl: 'n', yl: 'S' }), W = [2, 8, 20], v = PSUM(n => Math.pow(-1, n + 1) / n, 20);
  return p => { const m = Math.floor(WP(L, W, p) + 1e-6), o = [G.axes(), G.seg([0, Math.LN2], [21, Math.LN2], L.RED, 1.4)]; for (let n = 1; n <= m; n++) { if (n > 2) o.push(G.seg([n - 2, v[n - 2]], [n, v[n]], n % 2 ? L.BLUE : L.ORANGE, 1.8)); o.push(G.pt(n, v[n], n % 2 ? L.BLUE : L.ORANGE, null, { r: 6 })); } o.push(L.t(470, L.Y0 + 80, 'gap: ' + L.num(1 / m, 3), { size: 18 })); return o; }; });
A('ud6l8_grow', 380, [
  '$n=1$: 6. The next ratio is 3.',
  '$n=3$: 36. The ratio is 1.5.',
  '$n=6$: 64.8. The ratio is 0.86: the top of the hill.',
  '$n=16$: 0.13. Every step cuts more off.',
], L => { const G = L.graph({ x: [0, 17], y: [0, 70], at: [50, 6, 400, 280], sx: 5, sy: 20, xl: 'n', yl: 'a' }), W = [1, 3, 6, 16], f = n => { let v = 1; for (let i = 1; i <= n; i++) v *= 6 / i; return v; };
  return p => { const m = Math.floor(WP(L, W, p) + 1e-6), o = [G.axes()]; for (let n = 1; n <= m; n++) o.push(BAR(G, L, n - .4, .8, f(n), n === m ? L.ORANGE : L.BLUE)); o.push(L.t(470, L.Y0 + 60, '$n$ = ' + m, { size: 18 }), L.t(470, L.Y0 + 92, 'ratio ' + L.num(6 / (m + 1), 2), { size: 18, c: 6 / (m + 1) < 1 ? L.GREEN : L.RED })); return o; }; });
A('ud6l9_two2', 380, [
  'Plus: 1, then 1/3. Now the sum is 1.33, above the goal.',
  'One minus: 0.83, below. Plus again until it is above.',
  'After 20 terms it swings closely around 1.2.',
  'After 60 terms: the steps are tiny. Every goal can be reached like this.',
], L => { const G = L.graph({ x: [0, 62], y: [0, 1.5], at: [50, 6, 520, 285], sx: 10, sy: .5, xl: 'terms used', yl: 'S' }), W = [2, 5, 20, 60], v = [0]; let a = 1, b = 2, s = 0; for (let n = 1; n <= 60; n++) { if (s <= 1.2) { s += 1 / a; a += 2; } else { s -= 1 / b; b += 2; } v.push(s); }
  return p => { const m = WP(L, W, p), k = Math.floor(m + 1e-6); return [G.axes(), G.seg([0, 1.2], [62, 1.2], L.RED, 1.8), DOTS(L, G, v, m, L.BLUE, 4, 1), L.t(400, L.Y0 + 230, 'sum ' + L.num(v[k], 3), { size: 18, c: L.BLUE })]; }; });
A('ud6l10_mean', 370, [
  '$S_1=1$ and $S_2=0.5$: the mean is 0.75.',
  '$S_4$ and $S_5$: the mean is 0.683.',
  '$S_{11}$ and $S_{12}$: 0.695. The blue dots are still 0.04 away.',
], L => { const G = L.graph({ x: [0, 13], y: [.45, 1.05], at: [50, 6, 400, 270], sx: 2, sy: .1, xl: 'n', yl: 'S' }), W = [2, 5, 12], v = PSUM(n => Math.pow(-1, n + 1) / n, 12);
  return p => { const m = Math.floor(WP(L, W, p) + 1e-6), o = [G.axes(), G.seg([0, Math.LN2], [13, Math.LN2], L.RED, 1.6), G.seg([m - 1, v[m - 1]], [m, v[m]], L.GRAY, 1.6)]; for (let n = 1; n <= m; n++) { o.push(G.pt(n, v[n], L.BLUE, null, { r: 5 })); if (n > 1) o.push(G.pt(n - .5, (v[n] + v[n - 1]) / 2, L.ORANGE, null, { r: 5 })); } o.push(L.t(465, L.Y0 + 80, 'mean ' + L.num((v[m] + v[m - 1]) / 2, 3), { size: 18, c: L.ORANGE })); return o; }; });
A('ud6l11_sqrt', 370, [
  'At the center 4 all three have the height 2.',
  'At 6: the root is 2.449, degree 1 gives 2.5, degree 2 gives 2.438.',
  'At 9: the root is 3, degree 1 gives 3.25, degree 2 gives 2.859.',
], L => { const f = Math.sqrt, a = x => 2 + (x - 4) / 4, b = x => 2 + (x - 4) / 4 - (x - 4) * (x - 4) / 64, G = L.graph({ x: [0, 10.4], y: [0, 3.7], at: [50, 6, 390, 270], sx: 2, sy: 1 }), W = [4, 6, 9];
  return p => { const q = WP(L, W, p); return [G.axes(), G.f(f, L.TX, { a: .001, b: 10.3, w: 3 }), G.f(a, L.ORANGE, { a: 0, b: 10.3 }), G.f(b, L.BLUE, { a: 0, b: 10.3 }), G.pt(4, 2, L.RED, null, { r: 6 }), G.seg([q, 0], [q, 3.6], L.GRAY, 1.2), L.t(460, L.Y0 + 60, '$x$ = ' + L.num(q, 1), { size: 18 }), L.t(460, L.Y0 + 92, 'root ' + L.num(f(q), 3), { size: 17 }), L.t(460, L.Y0 + 120, 'degree 1: ' + L.num(a(q), 3), { size: 17, c: L.ORANGE }), L.t(460, L.Y0 + 148, 'degree 2: ' + L.num(b(q), 3), { size: 17, c: L.BLUE })]; }; });
A('ud6l12_steps', 380, [
  'The top rate is at most $M=1$: a flat line.',
  'Integrate once from the center: $x$.',
  'Integrate again: $\\frac{x^2}{2}$.',
  'And again: $\\frac{x^3}{6}$. Each time it starts at 0 and hugs the axis longer.',
], L => { const G = L.graph({ x: [0, 2.2], y: [0, 2.4], at: [50, 6, 390, 280], sx: .5, sy: .5 }), F = [x => 1, x => x, x => x * x / 2, x => x ** 3 / 6], C = [L.RED, L.ORANGE, L.PURPLE, L.GREEN], T = ['$M$', '$Mx$', '$M\\frac{x^2}{2}$', '$M\\frac{x^3}{6}$'];
  return p => { const k = Math.min(3, Math.floor(p + 1e-6)), o = [G.axes()]; for (let i = 0; i <= k; i++) { o.push(G.f(F[i], C[i], { a: 0, b: 2.1, w: i === k ? 3.4 : 1.8 }), L.t(465, L.Y0 + 50 + i * 46, T[i], { size: 18, c: C[i] })); } o.push(G.area(F[k], 0, 1.5, C[k], .16)); return o; }; });
A('ud6l15_exp', 390, [
  'Degree 1: the tangent $y=1+x$.',
  'Degree 2: a parabola. Better on both sides.',
  'Degree 3: on the left it dives, on the right it still lacks a little.',
  'Degree 6: from −2 to 2.5 you see no difference.',
], L => { const G = L.graph({ x: [-3.2, 2.7], y: [-1.6, 9.5], at: [40, 6, 440, 300], sx: 1, sy: 2 }), D = [1, 2, 3, 6], C = [L.ORANGE, L.GREEN, L.PURPLE, L.RED];
  const f = m => x => { let s = 0; for (let k = 0; k <= m; k++) s += x ** k / FAC(k); return s; };
  return p => { const k = Math.min(3, Math.floor(p + 1e-6)); return [G.axes(), G.f(Math.exp, L.TX, { a: -3.2, b: 2.22, w: 3.4 }), G.f(f(D[k]), C[k], { a: k == 2 ? -3 : k == 1 || k == 3 ? -3.2 : -2.55, b: k ? 2.22 : 2.7, w: 2.4 }), L.t(500, L.Y0 + 60, 'degree ' + D[k], { size: 19, c: C[k] }), L.t(500, L.Y0 + 96, 'at 2: ' + L.num(f(D[k])(2), 3), { size: 17, c: C[k] }), L.t(500, L.Y0 + 126, 'e² = 7.389', { size: 17 })]; }; });
A('ud6l18_geo', 400, [
  '$r=0.75$: $r^n$ goes to 0, the sums settle at 4.',
  '$r=-0.75$: they jump, but less and less. They settle at 0.571.',
  '$r=1.05$: every term is larger than the last. No sum.',
  '$r=-1$: 1, 0, 1, 0, … forever. No sum.',
], L => { const G = L.graph({ x: [0, 21], y: [-.6, 5.4], at: [50, 6, 420, 310], sx: 5, sy: 1, xl: 'n', yl: 'S' }), R = [.75, -.75, 1.05, -1], C = [L.GREEN, L.GREEN, L.RED, L.ORANGE];
  return p => { const k = Math.min(3, Math.floor(p + 1e-6)), r = R[k], o = []; let s = 0; for (let n = 1; n <= 20; n++) { s += r ** (n - 1); if (s < 5.4) o.push(G.pt(n, s, C[k], '', { r: 4.5 })); }
    return [G.axes(), k < 2 ? G.hl(1 / (1 - r), L.T2) : null, ...o, L.t(490, L.Y0 + 60, 'r = ' + String(r).replace('-', '−'), { size: 20, c: C[k] }), L.t(490, L.Y0 + 95, k < 2 ? 'limit ' + L.num(1 / (1 - r), 3) : 'no limit', { size: 17, c: C[k] })]; }; });
A('ud6l13_grow', 380, [
  '2 terms: a straight line.',
  '5 terms: good between −0.6 and 0.6.',
  '10 terms: good between −0.8 and 0.8.',
  '20 terms: the walls at −1 and 1 are never crossed.',
], L => { const G = L.graph({ x: [-1.6, 1.6], y: [-3, 6], at: [50, 6, 520, 290], sx: .5, sy: 2 }), W = [2, 5, 10, 20];
  return p => { const N = Math.round(WP(L, W, p)), f = x => { let s = 0; for (let k = 0; k < N; k++) s += Math.pow(x, k); return s; }; return [G.axes(), G.seg([-1, -3], [-1, 6], L.RED, 1.4), G.seg([1, -3], [1, 6], L.RED, 1.4), G.f(x => 1 / (1 - x), L.TX, { a: -1.55, b: .83, w: 3.4 }), G.f(f, L.BLUE, { a: -1.55, b: 1.55, n: 240, w: 2.4 }), L.t(60, L.Y0 + 30, N + ' terms', { size: 18, c: L.BLUE })]; }; });
A('ud6l2_slide', 390, [
  '$r=0.5$: the sums settle at 2 after a few steps.',
  '$r=0.8$: slower, and higher: 5.',
  '$r=0.95$: the limit is 20. Twelve terms are far from it.',
  '$r=1.1$: every step is larger than the last. No limit.',
], L => { const G = L.graph({ x: [0, 13], y: [0, 22], at: [50, 6, 400, 310], sx: 2, sy: 5, xl: 'n', yl: 'S' }), W = [.5, .8, .95, 1.1];
  return p => { const r = WP(L, W, p), o = [G.axes()]; if (r < .999) { const m = 1 / (1 - r); if (m < 22) o.push(G.seg([0, m], [13, m], L.RED, 1.8)); } let s = 0; for (let n = 0; n < 12; n++) { s += Math.pow(r, n); o.push(G.pt(n + 1, s, L.BLUE, null, { r: 6 })); } o.push(L.t(480, L.Y0 + 70, '$r$ = ' + L.num(r, 2), { size: 20, b: 1 }), L.t(480, L.Y0 + 105, r < .999 ? 'sum ' + L.num(1 / (1 - r), 1) : 'no sum', { size: 19, c: r < .999 ? L.RED : L.GRAY })); return o; }; });
A('ud6l2_race', 300, [
  'The start. The turtle has a lead of 90 meters.',
  'After 9 s Achilles is where the turtle was. It is 9 meters ahead.',
  '0.9 s later: the lead is 0.9 meters.',
  '0.09 s later: 9 centimeters.',
  'At exactly 10 seconds and 100 meters they are level.',
], L => { const T = [0, 9, 9.9, 9.99, 10], X = m => 40 + 5.2 * m, Z = [0, 0, 90, 99, 99.9];
  return p => { const i = Math.min(3, Math.floor(p)), t = L.lerp(T[i], T[i + 1], Math.min(1, p - i)), a = 10 * t, b = 90 + t, k = p < 1.5 ? 0 : 1, l = k ? 88 : 0, s = k ? 38 : 5.2, x = m => 40 + s * (m - l), y = L.Y0 + 120, out = [L.ln([30, y], [620, y], { stroke: L.GRAY, w: 3 })];
    for (const m of k ? [88, 90, 92, 94, 96, 98, 100, 102] : [0, 20, 40, 60, 80, 100]) out.push(L.ln([x(m), y - 7], [x(m), y + 7], { stroke: L.GRAY, w: 2 }), L.t(x(m), y + 30, String(m), { size: 15 }));
    if (a >= l) out.push(L.dot(x(a), y - 22, 11, L.BLUE), L.t(x(a), y - 48, 'Achilles', { size: 17, c: L.BLUE, b: 1 }));
    out.push(L.dot(x(b), y - 4, 9, L.GREEN), L.t(x(b), y + 58, 'turtle', { size: 17, c: L.GREEN, b: 1 }), L.t(320, y + 105, 'time ' + L.num(t, 2) + ' s,  lead ' + L.num(b - a, 2) + ' m', { size: 20, b: 1 })); return out; }; });
A('ud6l14_int', 380, [
  'Term 1: 0.5 (the area under 1).',
  'Term 2 takes away the area under $x^5$: only 0.0026.',
  'Term 3 gives back 0.00004. The rest is invisible: 0.49744.',
], L => { const G = L.graph({ x: [0, 1.15], y: [0, 1.2], at: [50, 6, 390, 270], sx: .5, sy: .5 }), F = [x => 1, x => 1 - x ** 5, x => 1 - x ** 5 + x ** 10], S = [.5, .5 - .5 ** 6 / 6, .5 - .5 ** 6 / 6 + .5 ** 11 / 11];
  return p => { const k = Math.min(2, Math.floor(p + 1e-6)); return [G.area(F[k], 0, .5, L.BLUE, .22), G.axes(), G.f(x => 1 / (1 + x ** 5), L.TX, { a: 0, b: 1.1, w: 3.2 }), G.f(F[k], L.ORANGE, { a: 0, b: 1.06, w: 2.2 }), L.t(465, L.Y0 + 60, (k + 1) + (k ? ' terms' : ' term'), { size: 18, c: L.ORANGE }), L.t(465, L.Y0 + 95, 'area ' + L.num(S[k], 6), { size: 18, c: L.BLUE })]; }; });
A('ud6l16_ln', 390, [
  'One term: the line $3x$.',
  'Two terms: the curve begins to bend.',
  'Four terms: good up to about 0.2.',
  'Eight terms: good up to about 0.27. The wall is at $\\frac13$.',
], L => { const G = L.graph({ x: [-.38, .4], y: [-1, 2.6], at: [40, 6, 420, 300], sx: .1, sy: .5 }), D = [1, 2, 4, 8], C = [L.ORANGE, L.GREEN, L.PURPLE, L.RED];
  const f = m => x => { let s = 0; for (let k = 1; k <= m; k++) s += (3 * x) ** k / k; return s; };
  return p => { const k = Math.min(3, Math.floor(p + 1e-6)); return [G.axes(), G.seg([1 / 3, -1], [1 / 3, 2.6], L.MU, 1.4), G.f(x => -Math.log(1 - 3 * x), L.TX, { a: -.38, b: .307, w: 3.4 }), G.f(f(D[k]), C[k], { a: k ? -.36 : -.33, b: k == 3 ? .365 : .39, w: 2.4 }), L.t(480, L.Y0 + 60, D[k] + (k ? ' terms' : ' term'), { size: 19, c: C[k] }), L.t(480, L.Y0 + 96, 'at 0.3: ' + L.num(f(D[k])(.3), 3), { size: 17, c: C[k] }), L.t(480, L.Y0 + 126, '−ln 0.1 = 2.303', { size: 17 })]; }; });
A('ud6l17_split', 380, [
  'The pieces $\\frac{2}{5}-\\frac{2}{7}$: one bar from 0.4 down to 0.286.',
  'The next one starts where the first one ends.',
  'Six pieces. No gap, no overlap.',
  'Endlessly many: they fill everything down to 0. The sum is 0.4.',
], L => { const G = L.graph({ x: [0, 21], y: [0, .46], at: [60, 6, 440, 300], sx: 5, sy: .1, xl: 'n' }), W = [1, 2, 6, 18];
  return p => { const m = WP(L, W, p), o = []; for (let i = 0; i < Math.min(18, Math.ceil(m - 1e-6)); i++) { const n = i + 3, u = 2 / (2 * n - 1), v = 2 / (2 * n + 1), q = Math.min(1, m - i); o.push(L.poly([G.P(n - .4, u), G.P(n + .4, u), G.P(n + .4, v), G.P(n - .4, v)], i % 2 ? L.ORANGE : L.BLUE, .75 * q, i % 2 ? L.ORANGE : L.BLUE)); }
    const N = Math.floor(m + 1e-6) + 2; return [G.axes(), G.hl(.4, L.T2), ...o, L.t(520, L.Y0 + 70, 'sum so far', { size: 16 }), L.t(520, L.Y0 + 100, L.num(.4 - 2 / (2 * N + 1), 3), { size: 22, c: L.RED })]; }; });
A('ud6l17_rays', 400, [
  'Start: the ray to $(1,1)$, at $45°$. Nothing added yet.',
  'First term: up to $(1,2)$. $0.3217$.',
  'Second term: up to $(1,3)$. Together $0.4636$.',
  'Third term: up to $(1,4)$. Together $0.5404$.',
  'It goes on toward the vertical line: $\\frac{\\pi}{4}=0.7854$.',
], L => { const G = L.graph({ x: [-.3, 5.9], y: [0, 5.6], at: [30, 6, 400, 361], sx: 1, sy: 1 }), C = [L.BLUE, L.GREEN, L.ORANGE, L.PURPLE];
  return p => { const y = p <= 3 ? 1 + p : 4 + (p - 3) * 40, a = Math.atan(y), out = [G.axes(), G.seg([1, 0], [1, 5.4], L.GRAY, 2, 1)];
    for (let k = 1; k <= 4; k++) { const e = k < 4 ? Math.atan(k + 1) : 1.5464, s = Math.atan(k); if (a > s + .001) { const t = Math.min(a, e), R = 2.2 + .25 * k, q = [[0, 0]]; for (let i = 0; i <= 20; i++) { const u = s + (t - s) * i / 20; q.push([R * Math.cos(u), R * Math.sin(u)]); } out.push(L.poly(q.map(z => G.P(z[0], z[1])), { fill: C[k - 1], op: .45 })); } }
    const l = 5.2 / Math.sin(a), m = Math.min(l, 7); out.push(G.seg([0, 0], [m * Math.cos(a), m * Math.sin(a)], L.RED, 4)); for (let k = 1; k <= 5; k++) out.push(G.pt(1, k, L.GRAY, null, { r: 4 }));
    out.push(L.t(500, L.Y0 + 100, 'angle ' + L.num(a * 180 / Math.PI, 1) + '°', { size: 20 }), L.t(500, L.Y0 + 140, 'sum ' + L.num(a - Math.PI / 4, 4), { size: 21, b: 1, c: L.RED })); return out; }; });
