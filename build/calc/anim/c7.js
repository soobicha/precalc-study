// Calculus 1, unit 7: step animations (c7-1 to c7-7). at: [left, top (below the caption), width, height]
H('fieldOf', (L, G, m, xs, ys, len, skip) => { const r = [], ux = Math.abs(G.X(1) - G.X(0)), uy = Math.abs(G.Y(1) - G.Y(0)); xs.forEach((a, i) => ys.forEach((b, j) => { if (skip && skip(a, b, i, j)) return; const q = m(a, b), t = isFinite(q) ? Math.atan2(q * uy, ux) : Math.PI / 2, dx = len * Math.cos(t), dy = len * Math.sin(t), X = G.X(a), Y = G.Y(b); r.push(L.ln([X - dx, Y + dy], [X + dx, Y - dy], L.T2, 2)); })); return r; });
A('uc7l1_follow', 335, [
  'The rule: slope = half the height. Start at height 1.',
  'Height 1, so the slope is 0.5. Walk one step in this direction. New height: 1.5.',
  'Height 1.5, so the slope is 0.75. New height: 2.25. It gets steeper.',
  'Height 2.25, so the slope is 1.13. New height: 3.38.',
  'With very small steps the corners disappear. This curve is the solution.',
], L => { const G = L.graph({ x: [-0.4, 4], y: [0, 5], at: [40, 8, 380, 260], sx: 1, sy: 1 }), V = [1, 1.5, 2.25, 3.375];
  return p => { const r = [G.axes()]; for (let i = 0; i < 3; i++) { const m = L.seg(p, i + 1); if (m > 0.01) r.push(G.seg([i, V[i]], [i + m, V[i] + m * V[i] / 2], L.ORANGE, 3.4)); } const k = Math.min(3, p), i = Math.min(2, Math.floor(k)), m = k - i, x = k, y = V[i] * (1 + m / 2), e = L.seg(p, 4);
    if (e > 0.01) r.push(G.f(t => Math.exp(t / 2), L.BLUE, { a: 0, b: 3.2 * e, w: 4 })); r.push(...[0, 1, 2, 3].filter(j => j <= k + 0.01).map(j => G.pt(j, V[j], L.RED, null, { r: 6 }))); r.push(G.pt(x, y, L.RED, null, { r: 7 }));
    r.push(L.t(440, L.Y0 + 80, 'height: ' + L.num(y, 2), { size: 20, b: 1, c: L.RED }), L.t(440, L.Y0 + 114, 'slope: ' + L.num(y / 2, 2), { size: 20, b: 1, c: L.ORANGE })); return r; }; });
A('uc7l1_balance', 335, [
  'Every hour: 3% are added, 500 are taken out. Three cultures start.',
  '25,000 cells: 750 are added, 500 are taken out. The number grows, faster and faster.',
  '16,667 cells: 500 are added, 500 are taken out. Nothing changes.',
  '10,000 cells: 300 are added, 500 are taken out. The number falls to 0.',
], L => { const G = L.graph({ x: [0, 34], y: [0, 40], at: [52, 8, 400, 250], sx: 10, sy: 10, xl: 'hours', yl: 'thousand' }), E = 50 / 3, S = [25, E, 10], C = [L.GREEN, L.TX, L.RED], N = ['25,000', '16,667', '10,000'], T = [31, 31, 30.5];
  return p => [G.axes(), G.seg([0, E], [32, E], L.T2, 1.4, 1), ...S.map((s, i) => { const m = L.seg(p, i + 1), f = t => E + (s - E) * Math.exp(0.03 * t), b = Math.max(0.05, T[i] * m); return m > 0.01 ? h('g', { key: i }, G.f(f, C[i], { a: 0, b: b, w: 4 }), G.pt(b, Math.max(0, f(b)), C[i], null, { r: 6 })) : null; }), ...S.map((s, i) => G.pt(0, s, C[i], null, { r: 6 })), ...N.map((n, i) => L.t(476, L.Y0 + 60 + 62 * i, n, { size: 18, b: 1, c: C[i] })), ...['+750 − 500', '+500 − 500', '+300 − 500'].map((n, i) => L.show(p, i + 1, L.t(476, L.Y0 + 82 + 62 * i, n, { size: 15, c: C[i] })))]; });
