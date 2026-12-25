// ---------- 4.4 one copy or two; 4.5 evaporation; 4.6 three forbidden values; 4.7 reduce at the end ----------
A('u4l4_copies', 350, [
  'Two functions with the zero $x = 2$ and the vertical asymptote $x = -1$. On the left one copy of each factor, on the right two.',
  'Far left, at $x = -4$. Both factors are negative. Left: minus over minus is plus. Right: two squares, plus.',
  'Now past the asymptote, $x = 0$. Only $x + 1$ has changed its sign. The left graph jumps to the other side. The right graph stays above.',
  'Now past the zero, $x = 5$. Now $x - 2$ changes its sign too. The left graph crosses the axis. The right graph only touched it.',
  'One copy: the sign changes. Two copies: the sign stays, because a square is never negative.',
], L => { const g = (x0) => L.graph({ x: [-6, 7], y: [-5, 6], at: [x0, 34, 330, 210], sx: 2, sy: 2 }), G = g(24), H = g(406), f = x => (x - 2) / (x + 1), q = x => f(x) ** 2, S = v => v > 0 ? '+' : '−', C = v => v > 0 ? L.GREEN : L.RED, y0 = L.Y0;
  return p => { const x = p <= 1 ? -4 : p <= 2 ? L.lerp(-4, 0, L.seg(p, 2)) : p <= 3 ? L.lerp(0, 5, L.seg(p, 3)) : 5, near = Math.abs(x + 1) < .02;
    const cell = (cx, k, s, v) => h('g', { key: k }, L.t(cx, y0 + 290, s, { a: 'middle', size: 16 }), near && k !== 'a' ? null : L.t(cx, y0 + 316, Math.abs(v) < .02 ? '0' : S(v), { a: 'middle', size: 24, b: 1, c: Math.abs(v) < .02 ? L.T2 : C(v) }));
    const side = (K, F, x0, sq) => h('g', {}, K.axes(), L.ln(K.P(-1, -5), K.P(-1, 6), L.ORANGE, 1.6, { d: 1 }), K.f(F, L.BLUE, { a: -6, b: -1.05, w: 2.6 }), K.f(F, L.BLUE, { a: -.95, b: 7, w: 2.6 }), K.pt(2, 0, L.TX, '', { r: 5 }),
      p > 0 ? h('g', {}, L.ln([K.X(x), K.Y(-5)], [K.X(x), K.Y(6)], L.GRAY, 1.2), Math.abs(F(x)) < 6 && F(x) > -5 ? K.pt(x, F(x), C(F(x) || 1), '', { r: 8 }) : null) : null,
      p > 0 ? h('g', {}, cell(x0 + 60, 'a', '$x - 2$', x - 2), cell(x0 + 150, 'b', '$x + 1$', x + 1), cell(x0 + 262, 'c', 'the fraction', F(x))) : null);
    return [L.t(189, y0 + 18, '$(x - 2)/(x + 1)$', { a: 'middle', size: 18, b: 1 }), L.t(571, y0 + 18, '$(x - 2)^2/(x + 1)^2$', { a: 'middle', size: 18, b: 1 }), side(G, f, 24), side(H, q, 406, 1),
      L.t(380, y0 + 262, p > 0 ? `$x$ = ${L.num(x, 1)}` : '', { a: 'middle', size: 17, b: 1 }), L.show(p, 4, L.t(189, y0 + 344, 'the sign changes', { a: 'middle', c: L.RED, b: 1, size: 17 }), L.t(571, y0 + 344, 'the sign stays', { a: 'middle', c: L.GREEN, b: 1, size: 17 }))]; }; });
A('u4l5_salt', 300, [
  '$40$ kg of salt water, $6$% salt. That is $0.06 · 40 = 2.4$ kg of salt and $37.6$ kg of water.',
  'The sun takes $5$ kg of water away. The salt is still $2.4$ kg, but the total is $35$ kg: now $6.9$% salt.',
  'After $10$ kg the total is $30$ kg, and $2.4/30 = 0.08$. That is the $8$% we want.',
  'What if you wait longer? After $20$ kg the total is half, so the concentration has doubled to $12$%.',
  'So the unknown stands only on the bottom: $2.4/(40 - w) = 0.08$ gives $w = 10$.',
], L => { const x0 = 60, k = 16, y = L.Y0 + 70, H = 62;
  return p => { const w = p <= 1 ? 5 * L.seg(p, 1) : p <= 2 ? L.lerp(5, 10, L.seg(p, 2)) : p <= 3 ? L.lerp(10, 20, L.seg(p, 3)) : L.lerp(20, 10, L.seg(p, 4)), tot = 40 - w, c = 2.4 / tot;
    return [L.t(x0, y - 16, 'salt $2.4$ kg', { c: L.RED, size: 16, b: 1 }), L.t(x0 + tot * k, y - 16, 'total ' + L.num(tot, 1) + ' kg', { a: 'end', size: 16, b: 1 }),
      h('rect', { x: x0, y, width: 40 * k, height: H, fill: 'none', stroke: L.GRAY, strokeDasharray: '5 5' }), h('rect', { x: x0, y, width: tot * k, height: H, fill: L.BLUE, fillOpacity: .22, stroke: L.BLUE }), h('rect', { x: x0, y, width: 2.4 * k, height: H, fill: L.RED, fillOpacity: .75 }),
      L.t(x0 + (2.4 + tot) / 2 * k, y + H / 2 + 6, 'water ' + L.num(tot - 2.4, 1) + ' kg', { a: 'middle', size: 16, c: L.BLUE }), w > 3 ? L.t(x0 + (tot + w / 2) * k, y + H / 2 + 6, '$w$ = ' + L.num(w, 1), { a: 'middle', size: 15, c: L.T2 }) : null,
      L.t(x0, y + 122, 'concentration', { size: 16 }), h('rect', { x: x0, y: y + 134, width: 480, height: 22, fill: 'none', stroke: L.AX }), h('rect', { x: x0, y: y + 134, width: 480 * c / .15, height: 22, fill: L.ORANGE, fillOpacity: .8 }), L.ln([x0 + 480 * .08 / .15, y + 126], [x0 + 480 * .08 / .15, y + 164], L.GREEN, 2.5), L.t(x0 + 480 * .08 / .15, y + 182, '$8$%', { a: 'middle', c: L.GREEN, size: 16, b: 1 }),
      L.t(x0 + 496, y + 152, L.num(100 * c, 1) + '%', { size: 22, b: 1, c: L.ORANGE }), L.show(p, 4, L.t(380, y + 216, '$2.4/(40 - w) = 0.08$    so    $40 - w = 30$    and    $w = 10$', { a: 'middle', size: 19, b: 1 }))]; }; });
A('u4l6_three', 340, [
  'A fraction over a fraction. The long bar in the middle means “divided by”. Which values of $x$ are not allowed?',
  'The bottom of the upper fraction: $x + 5 = 0$ at $-5$. The upper fraction would have no value.',
  'The bottom of the lower fraction: $x - 1 = 0$ at $1$. The lower fraction would have no value.',
  'The top of the lower fraction: $x + 2 = 0$ at $-2$. The whole lower fraction would be $0$, and you cannot divide by $0$.',
  'Only now flip and cancel $x + 2$. In the answer you still see $-5$. The values $1$ and $-2$ have to be written next to it.',
], L => { const X = 170, y = L.Y0, F = (yy, t, b, ct, cb) => h('g', {}, L.t(X, yy - 10, t, { a: 'middle', size: 21, c: ct }), L.ln([X - 74, yy], [X + 74, yy], L.TX, 1.5), L.t(X, yy + 25, b, { a: 'middle', size: 21, c: cb }));
  return p => { const on = i => p > i - .98 && p < i + .02, box = (yy, i, c) => p > i - 1 ? h('rect', { x: X - 58, y: yy, width: 116, height: 30, rx: 6, fill: c, fillOpacity: .16 * L.seg(p, i), stroke: c, strokeWidth: 2, opacity: L.seg(p, i) }) : null;
    return [box(y + 57, 1, L.RED), box(y + 161, 2, L.ORANGE), box(y + 125, 3, L.PURPLE || L.BLUE), F(y + 52, '$x^2 - 4$', '$x + 5$'), L.ln([X - 112, y + 104], [X + 112, y + 104], L.TX, 4), F(y + 158, '$x + 2$', '$x - 1$'),
      L.t(400, y + 30, 'not allowed', { size: 17, b: 1 }), h('rect', { x: 386, y: y + 42, width: 340, height: 132, rx: 8, fill: 'none', stroke: L.AX }),
      L.show(p, 1, L.t(402, y + 72, '$x + 5 = 0$ at $x = -5$', { size: 19, c: L.RED })), L.show(p, 2, L.t(402, y + 112, '$x - 1 = 0$ at $x = 1$', { size: 19, c: L.ORANGE })), L.show(p, 3, L.t(402, y + 152, '$x + 2 = 0$ at $x = -2$', { size: 19, c: L.PURPLE || L.BLUE })),
      L.show(p, 4, L.frac(170, y + 262, '$(x + 2)(x - 2)$', '$x + 5$', { size: 19 }), L.t(262, y + 268, '·', { size: 22, a: 'middle' }), L.frac(320, y + 262, '$x - 1$', '$x + 2$', { size: 19 }), L.ln([104, y + 256], [164, y + 240], L.RED, 2.2), L.ln([290, y + 288], [350, y + 272], L.RED, 2.2), L.t(390, y + 268, '=', { size: 20, a: 'middle' }), L.frac(480, y + 262, '$(x - 2)(x - 1)$', '$x + 5$', { size: 19 }), L.t(568, y + 268, ',  $x ≠ 1, -2$', { size: 19, b: 1 }))]; }; });
A('u4l7_reduce', 330, [
  'Factor both bottoms first. They share $x + 5$. The LCD is $2x(x + 5)(x + 3)$.',
  'The first fraction is missing $x + 3$. The second one is missing $2x$. Each gets it on top and on the bottom.',
  'Same bottoms now, so combine the tops: $5(x + 3) - 2x = 5x + 15 - 2x = 3x + 15$.',
  'Do not stop yet. Factor the top once more: $3x + 15 = 3(x + 5)$.',
  '$x + 5$ is on the top and on the bottom, so it cancels. Write $x ≠ -5$, because the answer no longer shows it.',
], L => { const y = L.Y0;
  return p => [L.frac(150, y + 40, '$5$', '$2x(x + 5)$', { size: 20 }), L.t(262, y + 46, '−', { size: 24, a: 'middle' }), L.frac(390, y + 40, '$1$', '$(x + 5)(x + 3)$', { size: 20 }), L.t(600, y + 46, 'LCD: $2x(x + 5)(x + 3)$', { size: 17, c: L.T2, a: 'middle' }),
    L.show(p, 1, L.t(30, y + 126, '=', { size: 20 }), L.frac(150, y + 120, '$5(x + 3)$', '$2x(x + 5)(x + 3)$', { size: 20, c: L.BLUE }), L.t(262, y + 126, '−', { size: 24, a: 'middle' }), L.frac(390, y + 120, '$1 · 2x$', '$2x(x + 5)(x + 3)$', { size: 20, c: L.RED })),
    L.show(p, 2, L.t(30, y + 206, '=', { size: 20 }), L.frac(150, y + 200, '$3x + 15$', '$2x(x + 5)(x + 3)$', { size: 20 })),
    L.show(p, 3, L.t(262, y + 206, '=', { size: 20, a: 'middle' }), L.frac(390, y + 200, '$3(x + 5)$', '$2x(x + 5)(x + 3)$', { size: 20, c: p > 3 ? L.TX : L.GREEN })),
    L.show(p, 4, L.ln([378, y + 194], [434, y + 178], L.RED, 2.4), L.ln([350, y + 226], [406, y + 210], L.RED, 2.4), L.t(30, y + 286, '=', { size: 20 }), L.frac(150, y + 280, '$3$', '$2x(x + 3)$', { size: 20, c: L.GREEN }), L.t(232, y + 286, ',   $x ≠ -5$', { size: 20, b: 1, c: L.GREEN }), L.t(400, y + 286, 'test at $x = 1$: $5/12 - 1/24 = 3/8$, and $3/8$', { size: 16, a: 'start', c: L.T2 }))]; });
