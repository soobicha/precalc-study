// ---------- 3.4 matching signs; 3.6 which number is closest ----------
A('u3l4_signs', 330, [
  'Is $x^2 + 25$ the same as $(x + 5i)(x + 5i)$ or as $(x + 5i)(x - 5i)$? Multiply both back. Four small products each.',
  'First terms: $x · x = x^2$ in both. Last terms: $5i · 5i = -25$ on the left, $5i · (-5i) = +25$ on the right.',
  'Middle terms on the left: $5i$$x$ and $5i$$x$. The signs match, so they add up to $10i$$x$.',
  'Middle terms on the right: $-5i$$x$ and $5i$$x$. The signs are opposite, so they cancel.',
  'Only opposite signs give $x^2 + 25$. On the left an $i$ survives, so that step is a mistake.',
], L => { const W = 104, H = 58, y0 = L.Y0 + 44;
  const G = (x, s, col, last, m1, tot, p, km) => h('g', {}, L.t(x + 150, y0 - 20, s, { a: 'middle', size: 19, b: 1 }), ['$x$', '$5i$'].map((q, i) => L.t(x + 92 + W * (i + .5) - W * .5 + W * .5, y0 + 12, i ? col : q, { k: 'c' + i, a: 'middle', size: 17, c: L.T2 })), ['$x$', '$5i$'].map((q, i) => L.t(x + 76, y0 + 26 + H * (i + .5) + 6, q, { k: 'r' + i, a: 'end', size: 17, c: L.T2 })),
    [0, 1, 2, 3].map(i => h('rect', { key: i, x: x + 92 + W * (i % 2), y: y0 + 24 + H * (i >> 1), width: W, height: H, fill: i === 1 || i === 2 ? L.ORANGE : L.BLUE, fillOpacity: i === 1 || i === 2 ? .12 : .08, stroke: L.AX })),
    L.show(p, 1, L.t(x + 92 + W / 2, y0 + 24 + H / 2 + 6, '$x^2$', { a: 'middle', size: 19, c: L.BLUE }), L.t(x + 92 + W * 1.5, y0 + 24 + H * 1.5 + 6, last, { a: 'middle', size: 19, c: L.BLUE })),
    L.show(p, km, L.t(x + 92 + W * 1.5, y0 + 24 + H / 2 + 6, m1, { a: 'middle', size: 19, c: L.ORANGE }), L.t(x + 92 + W / 2, y0 + 24 + H * 1.5 + 6, '$5i$$x$', { a: 'middle', size: 19, c: L.ORANGE }), L.t(x + 92 + W, y0 + 24 + 2 * H + 30, tot, { a: 'middle', size: 17, c: L.ORANGE })));
  return p => [G(4, '$(x + 5i)(x + 5i)$', '$+5i$', '$-25$', '$5i$$x$', 'middle: $5i$$x + 5i$$x = 10i$$x$', p, 2), G(366, '$(x + 5i)(x - 5i)$', '$-5i$', '$+25$', '$-5i$$x$', 'middle: $-5i$$x + 5i$$x = 0$', p, 3),
    L.show(p, 4, L.t(200, y0 + 226, '$x^2 + 10i$$x - 25$', { a: 'middle', size: 20, c: L.RED, b: 1 }), L.t(200, y0 + 252, 'not $x^2 + 25$', { a: 'middle', size: 16, c: L.RED }), L.t(562, y0 + 226, '$x^2 + 25$', { a: 'middle', size: 20, c: L.GREEN, b: 1 }), L.t(562, y0 + 252, 'correct', { a: 'middle', size: 16, c: L.GREEN }))]; });
A('u3l6_closest', 350, [
  'Which number is closest to $5($cos $160° + i$ sin $160°)$? Four choices, all about $5$ away from $0$. No calculator needed.',
  'Turn $160°$ from the positive real axis. That is between $90°$ and $180°$: quadrant II, left and up.',
  'C is on the right and D is below the real axis. Both are out. A and B are left.',
  '$160°$ is only $20°$ from straight left, but $70°$ from straight up. So the point is much farther left than it is high.',
  'B, $-4.7 + 1.7i$, fits: $4.7$ to the left and only $1.7$ up. A has the two sizes the wrong way round.',
], L => { const C = [250, L.Y0 + 172], U = 30, P = (x, y) => [C[0] + x * U, C[1] - y * U], pol = (r, d) => P(r * Math.cos(d * Math.PI / 180), r * Math.sin(d * Math.PI / 180));
  const Q = [['A', -1.7, 4.7, '$-1.7 + 4.7i$'], ['B', -4.7, 1.7, '$-4.7 + 1.7i$'], ['C', 4.7, -1.7, '$4.7 - 1.7i$'], ['D', -4.7, -1.7, '$-4.7 - 1.7i$']];
  const arc = (r, a, b, c, w) => { const s = []; for (let i = 0; i <= 40; i++) s.push(pol(r, a + (b - a) * i / 40).map(v => v.toFixed(1)).join(' ')); return h('path', { d: 'M' + s.join('L'), fill: 'none', stroke: c, strokeWidth: w || 2.4 }); };
  return p => { const a = 160 * L.seg(p, 1), out = i => i > 1 && p > 1 ? L.seg(p, 2) : i === 0 && p > 3 ? L.seg(p, 4) : 0;
    return [h('circle', { cx: C[0], cy: C[1], r: 5 * U, fill: 'none', stroke: L.GRAY, strokeWidth: 1.4 }), L.arr(P(-5.8, 0), P(5.9, 0), L.AX, 1.4), L.arr(P(0, -5.5), P(0, 5.6), L.AX, 1.4), L.t(P(6, 0)[0], C[1] + 5, 'Re', { size: 14, c: L.T2 }), L.t(C[0] + 9, P(0, 5.35)[1], 'Im', { size: 14, c: L.T2 }),
      L.show(p, 3, arc(3.2, 160, 180, L.GREEN, 4), L.t(P(-4.1, .28)[0], P(-4.1, .28)[1], '$20°$', { c: L.GREEN, size: 15, a: 'middle' }), arc(2.3, 90, 160, L.ORANGE, 4), L.t(P(-1.75, 2.35)[0], P(-1.75, 2.35)[1], '$70°$', { c: L.ORANGE, size: 15, a: 'middle' })),
      p > 0 ? h('g', {}, arc(1, 0, a, L.BLUE), L.arr(C, pol(5, a), L.BLUE, 3)) : null,
      Q.map(([n, x, y], i) => h('g', { key: n, opacity: 1 - .75 * out(i) }, L.dot(P(x, y), i === 1 && p > 3 ? L.GREEN : L.TX, 7), L.t(P(x * 1.13, y)[0] + (i === 0 ? -6 : 0), P(x, y * 1.13)[1] + (y > 0 ? -2 : 14), n, { b: 1, size: 18, a: 'middle' }))),
      Q.map(([n, x, y, s], i) => h('g', { key: 'l' + n, opacity: 1 - .6 * out(i) }, L.t(480, L.Y0 + 80 + i * 44, n + ':  ' + s, { size: 19, c: i === 1 && p > 3 ? L.GREEN : L.TX, b: i === 1 && p > 3 }), out(i) > 0 ? L.ln([474, L.Y0 + 74 + i * 44], [474 + 170 * out(i), L.Y0 + 74 + i * 44], L.RED, 2) : null)),
      L.show(p, 4, h('circle', { cx: P(-4.7, 1.7)[0], cy: P(-4.7, 1.7)[1], r: 13, fill: 'none', stroke: L.GREEN, strokeWidth: 3 }))]; }; });
