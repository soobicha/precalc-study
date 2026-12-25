// ---------- 2.1 average and instantaneous rate ----------
A('uc2l1_slide', 310, [
  'A cyclist has gone $s = 0.5t^2$ meters after $t$ seconds. How fast is the cyclist at $t = 6$? One point has no slope.',
  'Take a second point at $t = 2$. The slope of the line through both is $16/4 = 4$: the average speed from $2$ to $6$.',
  'Slide the second point up to $t = 4$, then $5$. The line turns, and the slope grows to $5.5$.',
  'Closer still. At $t = 5.99$ the slope is $5.995$. The slopes head for $6$.',
  'The line they head for is the tangent line at $(6, 18)$. Its slope, $6$ meters per second, is the speed at that moment.',
], L => { const G = L.graph({ x: [0, 8], y: [-4, 30], at: [36, 14, 360, 280], sx: 1, sy: 10, xl: 't', yl: 's' }), f = t => t * t / 2;
  return p => { const a = p <= 2 ? L.lerp(2, 5, L.seg(p, 2)) : L.lerp(5, 5.99, L.seg(p, 3)), m = (18 - f(a)) / (6 - a);
    return [G.axes(), G.f(f, L.TX, { a: 0, b: 7.6 }), p < 4 ? null : G.line(6, 18, 6, L.BLUE, 3), L.show(p, 1, p < 4 ? G.line(6, 18, m, L.RED, 2.6) : null, G.pt(a, f(a), L.RED, '', { r: 6 }),
      L.t(440, L.Y0 + 60, `second point:  $t$ = ${L.num(a, 2)}`, { size: 18 }), L.t(440, L.Y0 + 92, `$18 − s$ = ${L.num(18 - f(a), 3)}`, { size: 18 }), L.t(440, L.Y0 + 122, `$6 − t$ = ${L.num(6 - a, 2)}`, { size: 18 }), L.t(440, L.Y0 + 158, `slope = ${L.num(m, 3)}`, { size: 21, b: 1, c: L.RED })),
      G.pt(6, 18, L.TX, '$(6, 18)$', { a: 'end', dx: -12 }), L.show(p, 4, L.t(440, L.Y0 + 206, 'tangent: slope $6$', { size: 20, b: 1, c: L.BLUE }))]; }; });
A('uc2l1_read', 300, [
  'Lay a pencil along the curve. Its slope is the derivative at that place. At $x = 0$ the curve rises: slope $2$.',
  'Move right. The curve still rises, but it gets flatter. At the top, $x = 2$, the slope is $0$.',
  'After the top the curve falls, and the slope is negative. It is steepest at $x = 4$: slope $−2$.',
  'Flatter again. In the valley, $x = 6$, the slope is $0$ once more.',
  'Rising: positive. Level: $0$. Falling: negative. The height of the curve plays no part.',
], L => { const G = L.graph({ x: [-1.2, 7.4], y: [0, 7.6], at: [30, 14, 390, 270], sx: 1, sy: 1, grid: 1 }), f = x => 4 + 8 / Math.PI * Math.sin(Math.PI * x / 4), d = x => 2 * Math.cos(Math.PI * x / 4);
  return p => { const x = Math.min(p, 3) <= 0 ? 0 : p <= 3 ? L.lerp(0, 6, p / 3) : 6, m = d(x), c = Math.abs(m) < 0.02 ? L.GREEN : m > 0 ? L.RED : L.BLUE, k = 1.15 / Math.sqrt(1 + m * m / 2);
    return [G.axes(), G.f(f, L.TX, { a: -1, b: 7.2 }), G.seg([x - k, f(x) - m * k], [x + k, f(x) + m * k], c, 5), G.pt(x, f(x), L.TX), L.t(450, L.Y0 + 70, `$x$ = ${L.num(x, 2)}`, { size: 19 }), L.t(450, L.Y0 + 104, `slope = ${L.num(m, 2)}`, { size: 22, b: 1, c }), L.t(450, L.Y0 + 136, Math.abs(m) < 0.02 ? 'level' : m > 0 ? 'rising' : 'falling', { c })]; }; });
// ---------- 2.2 secants with letters ----------
A('uc2l2_expand', 300, [
  'Find the slope between $2$ and $2 + h$ for $f(x) = 3x^2 − 1$. Start value: $f(2) = 11$.',
  'Put $2 + h$ into the brackets and multiply out: $3(4 + 4h + h^2) − 1 = 11 + 12h + 3h^2$.',
  'Subtract the start value. The $11$ cancels. It always does, because at $h = 0$ both outputs are equal.',
  'Now every term on top has a factor $h$. Take it out and cancel it.',
  'What is left is the slope of every secant through $(2, 11)$: $12 + 3h$.',
], L => p => [L.frac(140, L.Y0 + 44, '$f(2 + h) − f(2)$', '$h$', { w: 170 }), L.show(p, 1, L.t(262, L.Y0 + 50, '=', { size: 20 }), L.frac(430, L.Y0 + 44, '$(11 + 12h + 3h^2) − 11$', '$h$', { w: 230 })), L.show(p, 2, L.ln([359, L.Y0 + 41], [380, L.Y0 + 23], L.RED, 2.5), L.ln([449, L.Y0 + 41], [470, L.Y0 + 23], L.RED, 2.5), L.t(34, L.Y0 + 130, '=', { size: 20 }), L.frac(130, L.Y0 + 124, '$12h + 3h^2$', '$h$', { w: 120 })), L.show(p, 3, L.t(214, L.Y0 + 130, '=', { size: 20 }), L.frac(310, L.Y0 + 124, '$h(12 + 3h)$', '$h$', { w: 120 }), L.ln([264, L.Y0 + 121], [282, L.Y0 + 103], L.RED, 2.5), L.ln([301, L.Y0 + 150], [319, L.Y0 + 132], L.RED, 2.5)), L.show(p, 4, L.t(34, L.Y0 + 208, '= $12 + 3h$', { size: 24, b: 1, c: L.GREEN }))]);
A('uc2l2_h', 320, [
  'The curve $y = 3x^2 − 1$ and the fixed point $(2, 11)$. The second point sits at $2 + h$.',
  'For $h = 1$ the second point is $(3, 26)$. Slope: $12 + 3 · 1 = 15$.',
  'Shrink $h$ to $0.1$. The slope is $12.3$.',
  'Let $h$ become negative. The second point is now on the left, at $x = 1$ for $h = −1$. The same formula gives $9$.',
  'Between the two sides, at $h = 0$, there is no secant. But the slopes head for $12$ from both sides.',
], L => { const f = x => 3 * x * x - 1, G = L.graph({ x: [0, 3.6], y: [-6, 32], at: [40, 14, 340, 290], sx: 1, sy: 10 });
  return p => { const H = p <= 1 ? 1 : p <= 2 ? L.lerp(1, 0.1, L.seg(p, 2)) : p <= 3 ? L.lerp(0.1, -1, L.seg(p, 3)) : L.lerp(-1, -0.01, L.seg(p, 4)), hh = Math.abs(H) < 0.01 ? 0.01 : H, m = 12 + 3 * hh;
    return [G.axes(), G.f(f, L.TX, { a: 0, b: 3.4 }), L.show(p, 1, G.line(2, 11, m, L.RED, 2.6), G.pt(2 + hh, f(2 + hh), L.RED), L.t(430, L.Y0 + 70, `$h$ = ${L.num(hh, 2)}`, { size: 20 }), L.t(430, L.Y0 + 102, `second point at $x$ = ${L.num(2 + hh, 2)}`, { size: 18 }), L.t(430, L.Y0 + 142, `slope = $12 + 3h$ = ${L.num(m, 2)}`, { size: 19, b: 1, c: L.RED })), G.pt(2, 11, L.TX, '$(2, 11)$', { a: 'end', dx: -12 }), L.show(p, 4, L.t(430, L.Y0 + 190, 'heads for $12$', { size: 20, b: 1, c: L.GREEN }))]; }; });
// ---------- 2.3 the definition ----------
A('uc2l3_two', 330, [
  'Find the slope of $f(x) = x^2 + 2x$ at $x = 1$, twice. On the left the moving point is $1 + h$, on the right it is $x$. The start value is $f(1) = 3$ for both.',
  'Put in the function. Left: multiply out $(1 + h)^2 + 2(1 + h)$. Right: just $x^2 + 2x$.',
  'Left: the $3$ cancels, and $h$ comes out. Right: factor out $(x − 1)$, which must be there.',
  'Cancel. Nothing divides by $0$ any more.',
  'Let the point arrive: $h$ goes to $0$, and $x$ goes to $1$. Both give $4$, so $f′(1) = 4$.',
], L => p => { const a = 170, b = 505, y = i => L.Y0 + 40 + i * 62; const col = (c, col1, r) => [L.frac(c, y(0), r[0][0], r[0][1], { w: 210, c: col1, k: 'z' }), L.show(p, 1, L.t(c - 140, y(1) + 6, '=', { size: 19 }), L.frac(c, y(1), r[1][0], r[1][1], { w: 210 })), L.show(p, 2, L.t(c - 140, y(2) + 6, '=', { size: 19 }), L.frac(c, y(2), r[2][0], r[2][1], { w: 160 })), L.show(p, 3, L.t(c - 140, y(3) + 2, '= ' + r[3], { size: 20 })), L.show(p, 4, L.t(c - 20, y(3) + 2, 'goes to $4$', { size: 20, b: 1, c: L.GREEN }))];
  return [L.ln([338, L.Y0 + 6], [338, L.Y0 + 250], L.AX, 1), h('g', { key: 'l' }, col(a, L.RED, [['$f(1 + h) − f(1)$', '$h$'], ['$3 + 4h + h^2 − 3$', '$h$'], ['$h(4 + h)$', '$h$'], '$4 + h$'])), h('g', { key: 'r' }, col(b, L.BLUE, [['$f(x) − f(1)$', '$x − 1$'], ['$x^2 + 2x − 3$', '$x − 1$'], ['$(x − 1)(x + 3)$', '$x − 1$'], '$x + 3$']))]; });
A('uc2l3_func', 330, [
  'Left: $f(x) = x^2$ with its tangent line at $x = −2$. The slope is $−4$. Right: plot that slope as a height.',
  'Move to $x = −1$. The slope is $−2$. The point on the right follows.',
  'At $x = 0$ the tangent is level. The height on the right is $0$.',
  'At $x = 1$ the slope is $2$, at $x = 2$ it is $4$.',
  'The slopes have drawn a straight line: $f′(x) = 2x$. The derivative of a function is a function again.',
], L => { const F = L.graph({ x: [-2.6, 2.6], y: [-1, 5.4], at: [24, 34, 290, 270], sx: 1, sy: 1, yl: ' ' }), D = L.graph({ x: [-2.6, 2.6], y: [-4.8, 4.8], at: [370, 34, 270, 270], sx: 1, sy: 2, yl: ' ' });
  return p => { const x = p >= 4 ? 2 : p <= 3 ? -2 + (p <= 2 ? p : p <= 3 ? 2 + (p - 2) * 1 : 0) : 1 + L.seg(p, 4), m = 2 * x, k = 1 / Math.sqrt(1 + m * m / 3);
    return [L.t(170, L.Y0 + 18, 'height: $f(x) = x^2$', { a: 'middle', size: 16 }), L.t(505, L.Y0 + 18, 'slope: $f′(x)$', { a: 'middle', size: 16, c: L.RED }), h('g', { key: 'F' }, F.axes(), F.f(q => q * q, L.TX, { a: -2.3, b: 2.3 }), F.seg([x - k, x * x - m * k], [x + k, x * x + m * k], L.RED, 4), F.pt(x, x * x, L.TX)), h('g', { key: 'D' }, D.axes(), D.f(q => 2 * q, L.RED, { a: -2, b: Math.max(x, -1.999), w: 3 }), D.pt(x, m, L.RED, '', { r: 6 }), L.show(p, 4, D.f(q => 2 * q, L.RED, { a: -2.35, b: 2.35 }))), L.t(330, L.Y0 + 60, `slope`, { size: 15, c: L.RED, a: 'middle' }), L.t(330, L.Y0 + 82, L.num(m, 1), { size: 21, b: 1, c: L.RED, a: 'middle' })]; }; });
// ---------- 2.4 estimates ----------
A('uc2l4_step', 310, [
  'The curve $y = x^3$. At $x = 2$ the true slope is $12$ (blue). Estimate it with two points, one on each side.',
  'Points at $1$ and $3$: slope $(27 − 1)/2 = 13$. Not bad.',
  'Points at $1.5$ and $2.5$: slope $12.25$.',
  'Points at $1.9$ and $2.1$: slope $12.01$. Points at $1.99$ and $2.01$: $12.0001$.',
  'Closer points give a better estimate. With measured data you must take the closest points you have.',
], L => { const f = x => x ** 3, G = L.graph({ x: [0, 3.6], y: [-6, 32], at: [40, 14, 340, 280], sx: 1, sy: 10 });
  return p => { const H = p <= 1 ? 1 : p <= 2 ? L.lerp(1, 0.5, L.seg(p, 2)) : 0.5 * Math.pow(0.02, L.seg(p, 3)), m = (f(2 + H) - f(2 - H)) / (2 * H);
    return [G.axes(), G.f(f, L.TX, { a: 0, b: 3.15 }), G.line(2, 8, 12, L.BLUE, 1.8), L.show(p, 1, G.line(2 - H, f(2 - H), m, L.RED, 2.6), G.pt(2 - H, f(2 - H), L.RED), G.pt(2 + H, f(2 + H), L.RED), L.t(430, L.Y0 + 70, `points at ${L.num(2 - H, 2)} and ${L.num(2 + H, 2)}`, { size: 18 }), L.t(430, L.Y0 + 110, `slope = ${L.num(m, 4)}`, { size: 21, b: 1, c: L.RED })), L.t(430, L.Y0 + 150, 'true slope: $12$', { size: 18, c: L.BLUE })]; }; });
// ---------- 2.5 differentiability ----------
A('uc2l5_zoom', 310, [
  'Two graphs at the point $(1, 1)$. Left: $y = x^2$. Right: $y = |x − 1| + 1$. The windows are $4$ wide.',
  'Zoom in. The windows are $0.4$ wide. The left curve is almost straight. The right graph has not changed.',
  'Windows $0.04$ wide. Left: a straight line with slope $2$. That is what $f′(1) = 2$ means.',
  'Right: still a corner, with slope $−1$ on the left and $1$ on the right. No single line fits, so there is no derivative at $1$.',
], L => p => { const w = 2 * Math.pow(0.1, Math.min(p, 2)), W = (x0, fn, c, ttl, key) => { const G = L.graph({ x: [1 - w, 1 + w], y: [1 - w, 1 + w], at: [x0, 40, 270, 240], nox: 1, noy: 1 }); return h('g', { key }, L.t(x0 + 135, L.Y0 + 22, ttl, { a: 'middle', size: 17 }), h('rect', { x: x0, y: L.Y0 + 34, width: 270, height: 240, fill: 'none', stroke: L.AX }), G.f(fn, c, { w: 3, n: 400 }), G.pt(1, 1, L.TX, '', { r: 6 })); };
  return [W(20, x => x * x, L.GREEN, '$y = x^2$', 'a'), W(350, x => Math.abs(x - 1) + 1, L.RED, '$y = |x − 1| + 1$', 'b'), L.t(320, L.Y0 + 160, `width`, { a: 'middle', size: 13, c: L.T2 }), L.t(320, L.Y0 + 178, L.num(2 * w, 2), { a: 'middle', size: 15 }), L.show(p, 2, L.t(30, L.Y0 + 62, 'slope $2$', { b: 1, c: L.GREEN })), L.show(p, 3, L.t(362, L.Y0 + 150, 'slope $−1$', { b: 1, c: L.RED }), L.t(612, L.Y0 + 150, 'slope $1$', { a: 'end', b: 1, c: L.RED }))]; });
A('uc2l5_sides', 310, [
  'Two rules meet at $(1, 0)$: $x^2 − 1$ on the left and $3x − 3$ on the right. No break, so $g$ is continuous. Same slope?',
  'From the left: secants through $(1, 0)$ and a point at $x < 1$. Their slopes are $x + 1$ and head for $2$.',
  'From the right: every secant lies on the line. The slope is $3$ all the way.',
  '$2$ is not $3$. The two sides do not agree, so $g′(1)$ does not exist. The graph has a corner.',
], L => { const G = L.graph({ x: [-0.8, 2.6], y: [-1.6, 4.6], at: [30, 14, 360, 280], sx: 1, sy: 1 });
  return p => { const a = L.lerp(-0.5, 0.99, L.seg(p, 1)), b = L.lerp(2.3, 1.01, L.seg(p, 2)), fa = a * a - 1;
    return [G.axes(), G.f(x => x * x - 1, L.TX, { a: -0.7, b: 1, w: 3 }), G.f(x => 3 * x - 3, L.TX, { a: 1, b: 2.5, w: 3 }), L.show(p, 1, G.line(1, 0, a + 1, L.BLUE, 2.4), G.pt(a, fa, L.BLUE), L.t(430, L.Y0 + 70, `from the left: $x$ = ${L.num(a, 2)}`, { c: L.BLUE }), L.t(430, L.Y0 + 98, `slope = ${L.num(a + 1, 2)}`, { size: 20, b: 1, c: L.BLUE })), L.show(p, 2, G.line(1, 0, 3, L.RED, 2.4), G.pt(b, 3 * b - 3, L.RED), L.t(430, L.Y0 + 145, `from the right: $x$ = ${L.num(b, 2)}`, { c: L.RED }), L.t(430, L.Y0 + 173, 'slope = $3.00$', { size: 20, b: 1, c: L.RED })), G.pt(1, 0, L.TX, '', { r: 6 }), L.show(p, 3, L.t(430, L.Y0 + 225, 'no derivative at $1$', { b: 1 }))]; }; });
// ---------- 2.6 power rule ----------
A('uc2l6_square', 320, [
  'A square with side $x = 5$ has area $25$.',
  'Make the side longer by $h = 1$. Added: two strips of area $5 · 1$ and a corner of area $1$. Per unit of $h$ that is $11$.',
  'Take $h = 0.5$. The strips are $2.5$ each, the corner only $0.25$. Per unit of $h$: $10.5$.',
  'With $h$ near $0$ the corner no longer counts. Per unit of $h$ you get $10 = 2 · 5$: two strips, so the derivative of $x^2$ is $2x$.',
], L => p => { const H = p <= 1 ? L.seg(p, 1) : p <= 2 ? L.lerp(1, 0.5, L.seg(p, 2)) : L.lerp(0.5, 0.05, L.seg(p, 3)), k = 38, x0 = 50, y0 = L.Y0 + 275, S = 5 * k, w = H * k, R = (x, y, a, b, f, s) => h('rect', { x, y, width: Math.max(a, 0.01), height: Math.max(b, 0.01), fill: f, stroke: s, strokeWidth: 1.4 });
  return [R(x0, y0 - S, S, S, '#88888822', L.TX), L.t(x0 + S / 2, y0 - S / 2, '$x^2 = 25$', { a: 'middle', size: 20 }), L.t(x0 + S / 2, y0 + 22, '$5$', { a: 'middle' }), L.show(p, 0.01, R(x0 + S, y0 - S, w, S, L.BLUE + '44', L.BLUE), R(x0, y0 - S - w, S, w, L.BLUE + '44', L.BLUE), R(x0 + S, y0 - S - w, w, w, L.RED + '66', L.RED), L.t(x0 + S + w / 2, y0 + 22, '$h$', { a: 'middle', c: L.BLUE })),
    L.show(p, 1, L.t(340, L.Y0 + 60, `$h$ = ${L.num(H, 2)}`, { size: 20 }), L.t(340, L.Y0 + 96, `two strips: $2 · 5 · h$ = ${L.num(10 * H, 3)}`, { c: L.BLUE, size: 18 }), L.t(340, L.Y0 + 126, `corner: $h^2$ = ${L.num(H * H, 4)}`, { c: L.RED, size: 18 }), L.t(340, L.Y0 + 170, `added area / $h$ = ${L.num(10 + H, 2)}`, { size: 20, b: 1 })), L.show(p, 3, L.t(340, L.Y0 + 210, 'heads for $10 = 2x$', { size: 20, b: 1, c: L.GREEN }))]; });
A('uc2l6_moves', 270, [
  'Three functions. None of them looks like $x^n$ yet.',
  'Rewrite. A denominator gives a minus sign. For a root: power on top, root below.',
  'Bring the exponent to the front.',
  'Lower the exponent by $1$: $−3 − 1 = −4$, $1/2 − 1 = −1/2$, $2/3 − 1 = −1/3$.',
], L => { const T = [['$1/x^3$', '$x^(−3)$', '$−3 · $', '$x^(−4)$'], ['$√(x)$', '$x^(1/2)$', '$1/2 · $', '$x^(−1/2)$'], ['cube root of $x^2$', '$x^(2/3)$', '$2/3 · $', '$x^(−1/3)$']], pw = (s, x, y, o) => { const m = s.match(/^\$x\^\((.*)\)\$$/); return h('g', { key: s + x }, L.t(x, y, '$x$', { size: 24, ...o }), L.t(x + 14, y - 11, m[1], { size: 16, ...o })); };
  return p => [L.t(200, L.Y0 + 26, 'as a power', { c: L.T2, size: 15 }), L.t(400, L.Y0 + 26, 'derivative', { c: L.T2, size: 15 }), ...T.map((r, i) => { const y = L.Y0 + 76 + i * 62; return h('g', { key: i }, L.t(30, y, r[0], { size: i === 2 ? 18 : 22 }), L.show(p, 1, L.t(166, y, '=', { size: 20 }), pw(r[1], 200, y, { c: L.BLUE })), L.show(p, 2, L.t(400, y, r[2], { size: 22, c: L.RED }), p < 2.5 ? pw(r[1], 462, y, {}) : null), p >= 2.5 ? L.show(p, 3, pw(r[3], 462, y, { c: L.GREEN })) : null); })]; });
// ---------- 2.7 basic rules ----------
A('uc2l7_term', 250, [
  'Four terms. Go through them from left to right.',
  '$2x^3$: the factor $2$ waits, the power rule gives $3x^2$. Together $6x^2$.',
  '$−7x^2$: the minus and the $7$ stay, $x^2$ gives $2x$. Together $−14x$.',
  '$+3x$: a line with slope $3$.',
  '$−100$: a constant on its own. It gives $0$ and disappears.',
], L => { const T = [['$2x^3$', '$2 · 3x^2$', '$6x^2$'], ['$− 7x^2$', '$− 7 · 2x$', '$− 14x$'], ['$+ 3x$', '$+ 3 · 1$', '$+ 3$'], ['$− 100$', '$+ 0$', '']];
  return p => [L.t(20, L.Y0 + 56, '$f(x)$ =', { size: 20 }), L.t(20, L.Y0 + 196, '$f′(x)$ =', { size: 20 }), ...T.map((r, i) => { const x = 165 + i * 125, on = p > i && p <= i + 1.001; return h('g', { key: i }, L.t(x, L.Y0 + 56, r[0], { size: 24, a: 'middle', c: on ? L.RED : L.TX, b: on }), L.show(p, i + 1, L.arr([x, L.Y0 + 70], [x, L.Y0 + 98], L.T2, 1.6), L.t(x, L.Y0 + 122, r[1], { size: 18, a: 'middle', c: L.BLUE }), L.t(x, L.Y0 + 196, r[2], { size: 24, a: 'middle', c: L.GREEN, b: 1 }))); })]; });
A('uc2l7_sum', 310, [
  'Blue $f$, orange $g$, and on top their sum. At $x = 0.5$ each has its own slope.',
  'Move to $x = 2$. The slopes are $1$ and $0.5$. The sum has slope $1.5$.',
  'Move on to $x = 3$: $1.5$ and $0.5$ give $2$.',
  'At every $x$: the slope of the sum is the sum of the slopes.',
], L => { const f = x => x * x / 4 + 0.4, g = x => x / 2 + 0.6, G = L.graph({ x: [0, 4], y: [0, 6.4], at: [36, 14, 350, 280], sx: 1, sy: 1 });
  return p => { const x = p <= 1 ? L.lerp(0.5, 2, L.seg(p, 1)) : L.lerp(2, 3, L.seg(p, 2)), T = (F, m, c, k) => { const d = 0.6 / Math.sqrt(1 + m * m / 3); return h('g', { key: k }, G.f(F, c, { a: 0, b: 3.7 }), G.seg([x - d, F(x) - m * d], [x + d, F(x) + m * d], L.RED, 4), G.pt(x, F(x), L.TX)); };
    return [G.axes(), G.seg([x, 0], [x, f(x) + g(x)], L.AX, 1, 1), T(f, x / 2, L.BLUE, 'f'), T(g, 0.5, L.ORANGE, 'g'), T(q => f(q) + g(q), x / 2 + 0.5, L.GREEN, 's'), L.t(430, L.Y0 + 60, `$x$ = ${L.num(x, 2)}`, { size: 19 }), L.t(430, L.Y0 + 100, `slope of $f$:  ${L.num(x / 2, 2)}`, { size: 19, c: L.BLUE }), L.t(430, L.Y0 + 130, 'slope of $g$:  $0.50$', { size: 19, c: L.ORANGE }), L.ln([430, L.Y0 + 144], [600, L.Y0 + 144], L.AX, 1.2), L.t(430, L.Y0 + 170, `slope of $f + g$:  ${L.num(x / 2 + 0.5, 2)}`, { size: 19, b: 1, c: L.GREEN })]; }; });
// ---------- 2.8 polynomials ----------
A('uc2l8_poly', 240, [
  'Each term is a number times a power of $x$. The rule: number times exponent, then exponent minus $1$.',
  '$x^5$: the number is $1$. $1 · 5 = 5$ and $5 − 1 = 4$.',
  '$4x^3$: $4 · 3 = 12$ and $3 − 1 = 2$.',
  '$−x^2$: $−1 · 2 = −2$ and $2 − 1 = 1$.',
  '$6$: no $x$, so nothing is left.',
], L => { const T = [['$x^5$', '$1 · 5$', '$5x^4$'], ['$+ 4x^3$', '$4 · 3$', '$+ 12x^2$'], ['$− x^2$', '$−1 · 2$', '$− 2x$'], ['$+ 6$', '$0$', '']];
  return p => [L.t(20, L.Y0 + 56, '$f(x)$ =', { size: 20 }), L.t(20, L.Y0 + 186, '$f′(x)$ =', { size: 20 }), ...T.map((r, i) => { const x = 165 + i * 125, on = p > i && p <= i + 1.001; return h('g', { key: i }, L.t(x, L.Y0 + 56, r[0], { size: 24, a: 'middle', c: on ? L.RED : L.TX, b: on }), L.show(p, i + 1, L.arr([x, L.Y0 + 70], [x, L.Y0 + 96], L.T2, 1.6), L.t(x, L.Y0 + 120, r[1], { size: 18, a: 'middle', c: L.BLUE }), L.t(x, L.Y0 + 186, r[2], { size: 24, a: 'middle', c: L.GREEN, b: 1 }))); })]; });
A('uc2l8_tangent', 330, [
  'The curve $f(x) = x^3 − 6x^2 + 9x + 1$. Find its tangent line at $x = 2$.',
  'The height comes from $f$: $f(2) = 8 − 24 + 18 + 1 = 3$. That is the point $(2, 3)$.',
  'The slope comes from $f′(x) = 3x^2 − 12x + 9$: $f′(2) = 12 − 24 + 9 = −3$.',
  'Draw the line with slope $−3$ through $(2, 3)$. Two steps to the left it is $6$ higher: it meets the $y$-axis at $9$.',
  'So the tangent line is $y = −3x + 9$.',
], L => { const f = x => x ** 3 - 6 * x * x + 9 * x + 1, G = L.graph({ x: [-0.6, 4.6], y: [-1.6, 10], at: [30, 14, 350, 300], sx: 1, sy: 2 });
  return p => { const k = L.lerp(0.35, 2.5, L.seg(p, 3)), r = Math.min(k, 1.5); return [G.axes(), G.f(f, L.BLUE, { a: -0.15, b: 4.4 }), L.show(p, 1, G.seg([2, 0], [2, 3], L.T2, 1.4, 1), L.t(420, L.Y0 + 70, 'height: $f(2) = 3$', { size: 19, c: L.BLUE })), L.show(p, 2, G.seg([2 - k, 3 + 3 * k], [2 + r, 3 - 3 * r], L.RED, 3), L.t(420, L.Y0 + 110, 'slope: $f′(2) = −3$', { size: 19, c: L.RED })), L.show(p, 1, G.pt(2, 3, L.TX, '', { r: 6 })), L.show(p, 3, G.pt(0, 9, L.RED), L.t(420, L.Y0 + 150, '$b = 3 + 2 · 3 = 9$', { size: 19 })), L.show(p, 4, L.t(420, L.Y0 + 200, '$y = −3x + 9$', { size: 23, b: 1, c: L.GREEN }))]; }; });
// ---------- 2.9 sin, cos, exp, ln ----------
A('uc2l9_sin', 380, [
  'Top: $y = sin x$. At $x = 0$ it climbs with slope $1$. Bottom: plot that slope as a height.',
  'Up to $x = π/2$ the curve gets flatter. The slope drops to $0$.',
  'From $π/2$ to $π$ the curve falls, steeper and steeper. The slope goes to $−1$.',
  'On to $3π/2$: level again. The slope is back at $0$.',
  'At $2π$ the slope is $1$, and everything starts again. The slopes have drawn the cosine curve.',
], L => { const F = L.graph({ x: [-0.3, 6.9], y: [-1.3, 1.45], at: [40, 26, 430, 150], sx: 10, sy: 1, yl: ' ' }), D = L.graph({ x: [-0.3, 6.9], y: [-1.3, 1.45], at: [40, 206, 430, 150], sx: 10, sy: 1, yl: ' ' }), q = [['π/2', 0.5], ['π', 1], ['3π/2', 1.5], ['2π', 2]];
  return p => { const x = Math.min(p, 4) * Math.PI / 2, m = Math.cos(x), k = 0.6 / Math.sqrt(1 + m * m * 0.7);
    return [L.t(500, L.Y0 + 60, '$y = sin x$', { c: L.BLUE, size: 19 }), L.t(500, L.Y0 + 240, 'its slope: cos $x$', { c: L.RED, size: 19 }), h('g', { key: 'F' }, F.axes(), ...q.map((r, i) => L.t(F.X(r[1] * Math.PI), F.Y(0) + 17, r[0], { a: 'middle', size: 13, c: L.T2, k: i })), F.f(Math.sin, L.BLUE, { a: 0, b: 6.7 }), F.seg([x - k, Math.sin(x) - m * k], [x + k, Math.sin(x) + m * k], L.RED, 4.5), F.pt(x, Math.sin(x), L.TX)), h('g', { key: 'D' }, D.axes(), ...q.map((r, i) => L.t(D.X(r[1] * Math.PI), D.Y(0) + 17, r[0], { a: 'middle', size: 13, c: L.T2, k: i })), D.f(Math.cos, L.RED, { a: 0, b: Math.max(x, 0.001), w: 3 }), D.pt(x, m, L.RED, '', { r: 6 })), L.t(500, L.Y0 + 120, `$x$ = ${L.num(x, 2)}`, { size: 18 }), L.t(500, L.Y0 + 150, `slope = ${L.num(m, 2)}`, { size: 20, b: 1, c: L.RED })]; }; });
A('uc2l9_exp', 320, [
  'The curve $y = e^x$. At $x = −1$ it is $0.37$ high. How steep is it?',
  'At $x = 0$ the height is $1$, and the tangent line has slope $1$.',
  'At $x = 1$ the height is $2.72$, and so is the slope.',
  'At $x = 1.6$: height $4.95$, slope $4.95$. Height and slope are always the same number.',
], L => { const G = L.graph({ x: [-2.2, 2.2], y: [-0.5, 6.4], at: [30, 14, 340, 290], sx: 1, sy: 1 });
  return p => { const x = p <= 1 ? L.lerp(-1, 0, L.seg(p, 1)) : p <= 2 ? L.lerp(0, 1, L.seg(p, 2)) : L.lerp(1, 1.6, L.seg(p, 3)), y = Math.exp(x), k = 0.8 / Math.sqrt(1 + y * y / 2), y0 = L.Y0 + 260, u = 40, R = (x0, c) => h('rect', { x: x0, y: y0 - y * u, width: 54, height: y * u, fill: c, fillOpacity: 0.35, stroke: c, strokeWidth: 1.6 });
    return [G.axes(), G.f(Math.exp, L.TX, { a: -2.1, b: 1.85 }), G.seg([x, 0], [x, y], L.BLUE, 3), G.seg([x - k, y - y * k], [x + k, y + y * k], L.RED, 4), G.pt(x, y, L.TX), L.ln([440, y0], [640, y0], L.AX, 1.4), R(460, L.BLUE), R(560, L.RED), L.t(487, y0 + 22, 'height', { a: 'middle', c: L.BLUE }), L.t(587, y0 + 22, 'slope', { a: 'middle', c: L.RED }), L.t(487, y0 - y * u - 8, L.num(y, 2), { a: 'middle', b: 1, c: L.BLUE }), L.t(587, y0 - y * u - 8, L.num(y, 2), { a: 'middle', b: 1, c: L.RED })]; }; });
// ---------- 2.10 product rule ----------
A('uc2l10_rect', 320, [
  'A rectangle: width $f = 4$, height $g = 3$. The width grows at rate $f′ = 1$, the height at rate $g′ = 2$.',
  'After a time $h = 0.6$ the width has grown by $0.6$ and the height by $1.2$. Added: a blue strip, a green strip and a corner.',
  'Make $h$ small. The corner shrinks much faster than the strips.',
  'Per unit of time: $f′g = 1 · 3$ from the blue strip and $fg′ = 4 · 2$ from the green one. Together $11$. That is the product rule.',
], L => p => { const H = p <= 1 ? 0.6 * L.seg(p, 1) : p <= 2 ? L.lerp(0.6, 0.05, L.seg(p, 2)) : 0.05, k = 52, x0 = 46, y0 = L.Y0 + 262, W = 4 * k, T = 3 * k, a = H * k, b = 2 * H * k, R = (x, y, w, t, f, s) => h('rect', { x, y, width: Math.max(w, 0.01), height: Math.max(t, 0.01), fill: f, stroke: s, strokeWidth: 1.4 });
  return [R(x0, y0 - T, W, T, '#88888822', L.TX), L.t(x0 + W / 2, y0 - T / 2, '$f · g = 12$', { a: 'middle', size: 19 }), L.t(x0 + W / 2, y0 + 22, '$f = 4$', { a: 'middle' }), L.t(x0 - 8, y0 - T / 2, '$3$', { a: 'end' }), L.show(p, 0.01, R(x0 + W, y0 - T, a, T, L.BLUE + '44', L.BLUE), R(x0, y0 - T - b, W, b, L.GREEN + '44', L.GREEN), R(x0 + W, y0 - T - b, a, b, L.RED + '66', L.RED)),
    L.show(p, 1, L.t(370, L.Y0 + 56, `$h$ = ${L.num(H, 2)}`, { size: 19 }), L.t(370, L.Y0 + 90, `blue: $3 · h$ = ${L.num(3 * H, 3)}`, { c: L.BLUE, size: 18 }), L.t(370, L.Y0 + 118, `green: $4 · 2h$ = ${L.num(8 * H, 3)}`, { c: L.GREEN, size: 18 }), L.t(370, L.Y0 + 146, `corner: $2h^2$ = ${L.num(2 * H * H, 3)}`, { c: L.RED, size: 18 }), L.t(370, L.Y0 + 186, `added area / $h$ = ${L.num(11 + 2 * H, 2)}`, { size: 19, b: 1 })), L.show(p, 3, L.t(370, L.Y0 + 226, '$f′g + fg′ = 3 + 8 = 11$', { size: 20, b: 1, c: L.GREEN }))]; });
A('uc2l10_table', 280, [
  'At $x = 4$: $f = −3$, $g = 5$, $f′ = 2$, $g′ = 6$. Find the derivative of $f · g$ at $4$.',
  'First term: the derivative of the first, $2$, goes with the second itself, $5$.',
  'Second term: the first itself, $−3$, goes with the derivative of the second, $6$.',
  'Add: $10 − 18 = −8$.',
], L => { const C = [['$f$', '−3', 90, L.GREEN], ['$g$', '5', 190, L.BLUE], ['$f′$', '2', 290, L.BLUE], ['$g′$', '6', 390, L.GREEN]], y1 = L.Y0 + 86, y2 = L.Y0 + 200, D = [[2, 60, 1], [1, 150, 1], [0, 270, 2], [3, 370, 2]];
  return p => [...C.map((c, i) => h('g', { key: i }, L.t(c[2], L.Y0 + 44, c[0], { a: 'middle', size: 20 }), L.t(c[2], y1, `$${c[1]}$`, { a: 'middle', size: 24 }))), L.ln([50, L.Y0 + 56], [430, L.Y0 + 56], L.AX, 1.2), L.t(40, L.Y0 + 150, '$(fg)′ = f′ · g + f · g′$', { size: 19, c: L.T2 }), ...D.map(([i, x, s], j) => { const q = L.seg(p, s); return q <= 0 ? null : h('g', { key: 'm' + j }, L.t(L.lerp(C[i][2], x, q), L.lerp(y1, y2, q), i === 0 ? '($−3$)' : `$${C[i][1]}$`, { a: 'middle', size: 25, b: 1, c: C[i][3] })); }), L.show(p, 1, L.t(105, y2, '·', { size: 24, a: 'middle' })), L.show(p, 2, L.t(210, y2, '+', { size: 24, a: 'middle' }), L.t(322, y2, '·', { size: 24, a: 'middle' })), L.show(p, 3, L.t(420, y2, '= $10 − 18 = −8$', { size: 23, b: 1 }))]; });
// ---------- 2.11 quotient rule ----------
A('uc2l11_build', 310, [
  'Find the derivative of sin $x$ over $x^2$. First write down both functions and their derivatives.',
  'Derivative of the top times the bottom: cos $x$ times $x^2$. It comes first, with a plus.',
  'Minus the top times the derivative of the bottom: sin $x$ times $2x$.',
  'All of it over the bottom squared: $x^4$.',
  'Each term on top has a factor $x$. Cancel one.',
], L => { const y0 = L.Y0 + 34, Q = [['sin $x$', 150, y0, L.RED], ['cos $x$', 300, y0, L.BLUE], ['$x^2$', 150, y0 + 44, L.BLUE], ['$2x$', 300, y0 + 44, L.RED]], yT = L.Y0 + 172, yB = L.Y0 + 214, M = [[1, 96, 1], [2, 160, 1], [0, 250, 2], [3, 310, 2]];
  return p => [L.t(20, y0, 'top', { c: L.T2 }), L.t(20, y0 + 44, 'bottom', { c: L.T2 }), L.t(150, y0 - 26, 'function', { a: 'middle', size: 14, c: L.T2 }), L.t(300, y0 - 26, 'derivative', { a: 'middle', size: 14, c: L.T2 }), ...Q.map((q, i) => h('g', { key: i }, L.t(q[1], q[2], q[0], { a: 'middle', size: 22, c: q[3] }))),
    ...M.map(([i, x, s], j) => { const u = L.seg(p, s); return u <= 0 ? null : h('g', { key: 'm' + j }, L.t(L.lerp(Q[i][1], x, u), L.lerp(Q[i][2], yT, u), Q[i][0], { a: 'middle', size: 23, b: 1, c: Q[i][3] })); }), L.show(p, 1, L.t(134, yT, '·', { a: 'middle', size: 22 })), L.show(p, 2, L.t(202, yT, '−', { a: 'middle', size: 24 }), L.t(282, yT, '·', { a: 'middle', size: 22 })), L.show(p, 3, L.ln([60, yT + 14], [340, yT + 14], L.TX, 2), L.t(200, yB, '$(x^2)^2 = x^4$', { a: 'middle', size: 22 })), L.show(p, 4, L.t(385, yT + 20, '=', { size: 24 }), L.t(510, yT, '$x$ cos $x$ − $2$ sin $x$', { a: 'middle', size: 23, b: 1 }), L.ln([415, yT + 14], [605, yT + 14], L.TX, 2), L.t(510, yB, '$x^3$', { a: 'middle', size: 23, b: 1 }))]; });
A('uc2l11_normal', 350, [
  'The curve $y = 3x/(x^2 + 1)$ at $x = 0$: the tangent line (red) has slope $3$. The normal line (green) has slope $−1/3$.',
  'Move to $x = 0.5$. Both lines turn together. The angle between them stays $90°$.',
  'At $x = 1$ the tangent line is level. The normal line is vertical and has no slope.',
  'At $x = 2$ the tangent falls, so the normal climbs. The two slopes always multiply to $−1$.',
], L => { const G = L.graph({ x: [-1.5, 4.1], y: [-1.1, 2.9], at: [30, 14, 440, 314], sx: 1, sy: 1 }), f = x => 3 * x / (x * x + 1), d = x => (3 - 3 * x * x) / (x * x + 1) ** 2;
  return p => { const x = p <= 1 ? 0.5 * L.seg(p, 1) : p <= 2 ? L.lerp(0.5, 1, L.seg(p, 2)) : L.lerp(1, 2, L.seg(p, 3)), y = f(x), m = d(x), k = 1.2 / Math.sqrt(1 + m * m), flat = Math.abs(m) < 0.02;
    return [G.axes(), G.f(f, L.BLUE, { a: -1.4, b: 4 }), G.seg([x - k, y - m * k], [x + k, y + m * k], L.RED, 3.6), G.seg([x + m * k, y - k], [x - m * k, y + k], L.GREEN, 3.6), G.pt(x, y, L.TX), L.t(490, L.Y0 + 70, `$x$ = ${L.num(x, 2)}`, { size: 18 }), L.t(490, L.Y0 + 106, `tangent slope: ${L.num(flat ? 0 : m, 2)}`, { size: 17, c: L.RED }), L.t(490, L.Y0 + 138, flat ? 'normal: vertical' : `normal slope: ${L.num(-1 / m, 2)}`, { size: 17, c: L.GREEN })]; }; });
// ---------- 2.12 tan, cot, sec, csc ----------
A('uc2l12_tan', 320, [
  'Write the tangent as a fraction: tan $x$ = sin $x$ over cos $x$.',
  'Quotient rule. Top: derivative of the top times the bottom, minus the top times the derivative of the bottom.',
  'Two minus signs make a plus: cos² $x$ + sin² $x$.',
  'And cos² $x$ + sin² $x$ is $1$.',
  'One over cos² $x$ is also written sec² $x$.',
], L => { const F = (x, y, a, b, w, c, k) => h('g', { key: k }, L.t(x, y - 12, a, { a: 'middle', size: 21, c }), L.ln([x - w, y], [x + w, y], L.TX, 1.8), L.t(x, y + 25, b, { a: 'middle', size: 21 })), y1 = L.Y0 + 50, y2 = L.Y0 + 138, y3 = L.Y0 + 226;
  return p => [L.t(20, y1 + 6, '(tan $x$)$′$ =', { size: 20 }), F(200, y1, '(sin $x$)', '(cos $x$)', 46, L.TX, 'a'), L.t(256, y1 - 10, '$′$', { size: 24 }), L.show(p, 1, L.t(20, y2 + 6, '=', { size: 22 }), L.t(110, y2 - 12, 'cos $x$ · cos $x$', { a: 'middle', size: 20, c: L.BLUE }), L.t(192, y2 - 12, '−', { a: 'middle', size: 22 }), L.t(284, y2 - 12, 'sin $x$ · ($−$sin $x$)', { a: 'middle', size: 20, c: L.RED }), L.ln([44, y2], [368, y2], L.TX, 1.8), L.t(206, y2 + 25, 'cos² $x$', { a: 'middle', size: 21 })), L.show(p, 2, L.t(388, y2 + 6, '=', { size: 22 }), F(500, y2, 'cos² $x$ + sin² $x$', 'cos² $x$', 88, L.GREEN, 'b')), L.show(p, 3, L.t(20, y3 + 6, '=', { size: 22 }), F(100, y3, '$1$', 'cos² $x$', 46, L.GREEN, 'c')), L.show(p, 4, L.t(170, y3 + 6, '= sec² $x$', { size: 23, b: 1 }))]; });
A('uc2l12_slope', 340, [
  'At $x = 0$: cos $x$ = $1$, so the slope is $1/1 = 1$.',
  'At $x = π/4$: cos² $x$ = $1/2$, so the slope is $2$.',
  'At $x = π/3$: cos² $x$ = $1/4$, so the slope is $4$. The curve gets steeper and steeper.',
  'Close to $π/2$ the cosine goes to $0$ and the slope grows without bound. At $x = 1.25$ it is already about $10$.',
], L => { const G = L.graph({ x: [-0.5, 1.9], y: [-0.8, 3.6], at: [30, 14, 300, 304], sx: 5, sy: 1 });
  return p => { const q = Math.PI, x = p <= 1 ? q / 4 * L.seg(p, 1) : p <= 2 ? L.lerp(q / 4, q / 3, L.seg(p, 2)) : L.lerp(q / 3, 1.25, L.seg(p, 3)), c = Math.cos(x), m = 1 / c / c, k = 0.5 / Math.sqrt(1 + m * m / 4), y = Math.tan(x);
    return [G.axes(), L.ln([G.X(q / 2), G.Y(-0.7)], [G.X(q / 2), G.Y(3.5)], L.T2, 1.4, '6 5'), ...[['π/4', q / 4], ['π/3', q / 3], ['π/2', q / 2]].map((r, i) => L.t(G.X(r[1]), G.Y(0) + 18, r[0], { a: 'middle', size: 13, c: L.T2, k: 'x' + i })), G.f(Math.tan, L.BLUE, { a: -0.5, b: 1.297 }), G.seg([x - k, y - m * k], [x + k, y + m * k], L.RED, 4), G.pt(x, y, L.TX), L.t(380, L.Y0 + 70, `$x$ = ${L.num(x, 2)}`, { size: 19 }), L.t(380, L.Y0 + 106, `cos $x$ = ${L.num(c, 2)}`, { size: 19, c: L.BLUE }), L.t(380, L.Y0 + 142, `cos² $x$ = ${L.num(c * c, 2)}`, { size: 19, c: L.BLUE }), L.t(380, L.Y0 + 182, `slope $1$/cos² $x$ = ${L.num(m, 2)}`, { size: 20, b: 1, c: L.RED })]; }; });
// ---------- 2.13 proofs ----------
A('uc2l13_power', 320, [
  'Multiply out $(x + h)^3$. From each bracket you choose either $x$ or $h$.',
  'Choose $x$ from all three: that gives $x^3$. There is only one way.',
  'Exactly one $h$: take it from the first bracket, and $x$ from the others. Then from the second. Then from the third.',
  'Three ways, so $3x^2h$. All other terms have two or three factors $h$.',
  'Subtract $x^3$ and divide by $h$: $3x^2$ is left, and terms that still have an $h$. For $h → 0$ they vanish.',
], L => { const X = [90, 220, 350], y = L.Y0 + 44, R = [L.RED, L.GREEN, L.BLUE];
  return p => { const pick = p <= 1 ? [0, 0, 0] : p < 2 ? [0, 1, 2].map(i => Math.floor(L.seg(p, 2) * 2.999) === i ? 1 : 0) : p < 2.02 ? [0, 0, 1] : [0, 0, 0], on = p > 0.05 && p <= 2.02;
    return [...X.map((x, i) => h('g', { key: i }, on ? h('rect', { x: x + (pick[i] ? 12 : -46), y: y - 23, width: 32, height: 32, rx: 6, fill: (pick[i] ? L.RED : L.BLUE) + '33' }) : null, L.t(x, y, '($x$  +  $h$)', { a: 'middle', size: 26 }))), L.show(p, 1, L.t(40, L.Y0 + 104, '$x · x · x = x^3$', { size: 20 })), ...['$h · x · x = x^2h$', '$x · h · x = x^2h$', '$x · x · h = x^2h$'].map((s, i) => p >= 1 + (i + 0.6) / 3 ? h('g', { key: 'r' + i }, L.t(40 + i * 180, L.Y0 + 146, s, { size: 20, c: L.RED })) : null), L.show(p, 3, L.t(40, L.Y0 + 194, '$(x + h)^3 = x^3 + 3x^2h + 3x h^2 + h^3$', { size: 22, b: 1 })), L.show(p, 4, L.t(40, L.Y0 + 240, '$((x + h)^3 − x^3)/h = 3x^2 + 3x h + h^2 → 3x^2$', { size: 22, b: 1, c: L.GREEN }))]; }; });
A('uc2l13_squeeze', 330, [
  'Angle $h = 1$: the sector (green) is larger than the blue triangle and smaller than the big one.',
  'Close the angle to $h = 0.5$. The three areas come closer.',
  '$h = 0.2$: sin $h$/$h$ is between $0.980$ and $1$.',
  '$h = 0.05$: between $0.9988$ and $1$. It has no choice but to go to $1$.',
], L => { const k = 300, x0 = 26, y0 = L.Y0 + 262, H = [1, 0.5, 0.2, 0.05];
  return p => { const i = Math.min(Math.floor(p), 2), a = L.lerp(H[i], H[i + 1], L.seg(p, i + 1)), c = Math.cos(a), s = Math.sin(a), T = Math.min(Math.tan(a), 0.86), q = Math.min(1, 0.86 / Math.tan(a)), pt = (x, y) => [x0 + k * x, y0 - k * y], arc = Array.from({ length: 31 }, (_, j) => pt(Math.cos(a * j / 30), Math.sin(a * j / 30))), P = (z, f, o) => h('polygon', { points: z.map(r => r.join(',')).join(' '), fill: f, fillOpacity: o, stroke: f, strokeWidth: 1.6 }), bar = (y, v, t, col) => h('g', { key: t }, L.t(400, y, t, { size: 18, c: col }), L.t(620, y, L.num(v, 4), { size: 19, b: 1, c: col, a: 'end' }));
    return [P([pt(0, 0), pt(1, 0), pt(q, T * (q < 1 ? 1 : 1)), ...(q < 1 ? [] : [])], L.ORANGE, 0.18), q < 1 ? P([pt(1, 0), pt(1, 0.86), pt(q, 0.86)], L.ORANGE, 0.18) : null, P([pt(0, 0), ...arc], L.GREEN, 0.35), P([pt(0, 0), pt(1, 0), pt(c, s)], L.BLUE, 0.35), L.dot(pt(c, s), L.TX, 4), L.t(400, L.Y0 + 50, `$h$ = ${L.num(a, 2)}`, { size: 20, b: 1 }), bar(L.Y0 + 100, 1, 'upper bound', L.T2), bar(L.Y0 + 134, s / a, 'sin $h$/$h$', L.GREEN), bar(L.Y0 + 168, c, 'cos $h$ (lower)', L.BLUE)]; }; });
A('uc2l1_pairs', 320, [
  'Left the line $y = 2x + 1$, right the curve $y = x^2$. Two points on each.',
  'Move one point. On the line the slope stays $2$. On the curve it changes from $2$ to $4$.',
  'Move the other one too. The line does not care. On the curve the slope is now $6$.',
], L => p => { const G = L.graph({ x: [0, 4.4], y: [0, 17], at: [40, 40, 270, 220], sx: 1, sy: 4 }), H = L.graph({ x: [0, 4.4], y: [0, 17], at: [380, 40, 270, 220], sx: 1, sy: 4 }), b = L.lerp(2, 4, L.seg(p, 1)), a = L.lerp(0.0001, 2, L.seg(p, 2)), f = x => 2 * x + 1, g = x => x * x, m = (g(b) - g(a)) / (b - a), ln = (P, F, c, s) => { const t = x => F(a) + s * (x - a), lo = Math.max(0, s > 0 ? a - F(a) / s : 0), hi = Math.min(4.4, a + (17 - F(a)) / s); return P.f(t, c, { a: lo, b: hi, w: 2 }); };
    return [G.axes(), H.axes(), G.f(f, L.BLUE, { a: 0, b: 4.2 }), H.f(g, L.BLUE, { a: 0, b: 4.1 }), ln(H, g, L.RED, m), G.pt(a, f(a), L.RED), G.pt(b, f(b), L.RED), H.pt(a, g(a), L.RED), H.pt(b, g(b), L.RED), L.t(175, L.Y0 + 18, 'slope 2.00', { a: 'middle', b: 1, size: 19, c: L.BLUE }), L.t(515, L.Y0 + 18, `slope ${L.num(m, 2)}`, { a: 'middle', b: 1, size: 19, c: L.RED })]; });
A('uc2l1_zoom', 320, [
  'The curve $s = 0.5t^2$ and its tangent line at $(6, 18)$. The window reaches $4$ to each side.',
  'A window of $±1$. The gap between curve and line is much smaller.',
  'A window of $±0.1$. Curve and line cannot be told apart. That is why the curve has a slope at this point.',
], L => p => { const w = p <= 1 ? 4 * Math.pow(0.25, L.seg(p, 1)) : Math.pow(0.1, L.seg(p, 2)), G = L.graph({ x: [6 - w, 6 + w], y: [18 - 8 * w, 18 + 8 * w], at: [60, 14, 340, 250], sx: 1e9, sy: 1e9 }), f = t => 0.5 * t * t, k = t => 18 + 6 * (t - 6), d = w < 0.5 ? 2 : 1;
    return [L.box(60, L.Y0 + 14, 340, 250, { c: L.GRAY }), G.f(k, L.RED, { a: 6 - w, b: 6 + w, w: 2 }), G.f(f, L.BLUE, { a: 6 - w, b: 6 + w, n: 200, w: 4, op: 0.7 }), G.pt(6, 18, L.TX), L.t(60, L.Y0 + 284, `t = ${L.num(6 - w, d)}`, { size: 15 }), L.t(400, L.Y0 + 284, `t = ${L.num(6 + w, d)}`, { a: 'end', size: 15 }), L.t(430, L.Y0 + 80, `window: 6 ± ${L.num(w, w < 1 ? 2 : 1)}`, { size: 18, b: 1 }), L.t(430, L.Y0 + 116, `largest gap: ${L.num(w * w / 2, 3)}`, { size: 18, b: 1, c: L.RED }), L.t(430, L.Y0 + 152, 'slope of the line: 6', { size: 18, b: 1 })]; });
A('uc2l2_names', 320, [
  'The curve $y = √x$, a fixed point $(4, 2)$ and a second point at $9$.',
  'Its input can be called $t$, here $t = 9$. Or it can be called $4 + h$, with $h = 5$. Slide it to $6$: both names change.',
  'Slide it past $4$ to the left. $t$ gets smaller than $4$, and $h$ gets negative. The slope is always (change in height) over (change in input).',
], L => p => { const t = p <= 1 ? L.lerp(9, 6, L.seg(p, 1)) : L.lerp(6, 1, L.seg(p, 2)), u = Math.abs(t - 4) < 0.02 ? 4.02 : t, f = Math.sqrt, G = L.graph({ x: [0, 10.4], y: [-0.9, 3.8], at: [30, 16, 410, 250], sx: 1, sy: 1 }), m = (f(u) - 2) / (u - 4);
    return [G.axes(), G.f(f, L.BLUE, { a: 0, b: 10.2, n: 300 }), G.f(x => 2 + m * (x - 4), L.RED, { a: 0, b: 10.2, w: 2 }), G.seg([4, 0], [4, 2], L.GRAY, 1.5, 1), G.seg([u, 0], [u, f(u)], L.GRAY, 1.5, 1), G.arr([4, -0.55], [u, -0.55], L.ORANGE, 2.5), L.t(G.X((4 + u) / 2), G.Y(-0.8) + 4, `$h$ = ${L.num(u - 4, 2)}`, { a: 'middle', c: L.ORANGE, b: 1, size: 15 }), G.pt(4, 2, L.TX), G.pt(u, f(u), L.RED), L.t(470, L.Y0 + 60, `$t$ = ${L.num(u, 2)}`, { b: 1, size: 19, c: L.GREEN }), L.t(470, L.Y0 + 92, `$h = t − 4$ = ${L.num(u - 4, 2)}`, { b: 1, size: 19, c: L.ORANGE }), L.t(470, L.Y0 + 130, `up: ${L.num(f(u) - 2, 3)}`, { size: 18 }), L.t(470, L.Y0 + 158, `across: ${L.num(u - 4, 2)}`, { size: 18 }), L.t(470, L.Y0 + 194, `slope: ${L.num(m, 3)}`, { b: 1, size: 19, c: L.RED })]; });
A('uc2l2_rank', 320, [
  'One end of the line stays at $A(0, 6)$. The first partner is $B$: slope $−1.5$.',
  'Partner $C$: slope $−0.55$. Less steep.',
  'Partner $D$: slope $−0.1$. Almost level.',
  'Partner $E$: slope $−0.4$. Steeper again.',
  'All slopes are negative. The greatest is the one closest to $0$: $−0.1$, to the point $D$.',
], L => { const X = [0, 2, 4, 6, 8, 8.8], Y = [6, 3, 3.8, 5.4, 2.8, 1.1], K = [-2.6, 0, 0.72, 0, -1.9, -2.2], N = ['B', 'C', 'D', 'E'];
  const g = x => { let i = 0; while (i < X.length - 2 && x > X[i + 1]) i++; const w = X[i + 1] - X[i], t = (x - X[i]) / w, a = Y[i], b = Y[i + 1]; return (2 * t * t * t - 3 * t * t + 1) * a + (t * t * t - 2 * t * t + t) * K[i] * w + (3 * t * t - 2 * t * t * t) * b + (t * t * t - t * t) * K[i + 1] * w; };
  return p => { const q = Math.min(p, 3), k = Math.floor(q), x = 2 + 2 * k + 2 * (q - k), m = (g(x) - 6) / x, G = L.graph({ x: [0, 9.6], y: [0, 7], at: [36, 14, 390, 250], sx: 2, sy: 1 }), out = [G.axes(), G.f(g, L.BLUE, { a: 0, b: 8.7, n: 200 }), G.f(t => 6 + m * t, L.RED, { a: 0, b: Math.min(9.4, m < 0 ? -6 / m : 9.4), w: 2.5 }), G.pt(0, 6, L.TX, 'A', { dx: 8, dy: -8 })];
    N.forEach((n, i) => out.push(G.pt(2 + 2 * i, g(2 + 2 * i), L.TX, n, { dx: -4, dy: i == 2 ? -12 : 22 }))); out.push(G.pt(x, g(x), L.RED));
    N.forEach((n, i) => { if (p >= i - 0.02) { const s = (g(2 + 2 * i) - 6) / (2 + 2 * i), y = L.Y0 + 60 + 44 * i, best = p > 3.5 && i == 2; out.push(L.t(456, y + 5, n, { b: 1, size: 17, c: best ? L.GREEN : L.TX }), L.box(480, y - 9, Math.max(2, -s * 90), 18, { f: best ? L.GREEN : L.RED, op: best ? 0.8 : 0.35 }), L.t(486 - s * 90, y + 5, L.num(s, 2), { size: 16, b: best ? 1 : 0, c: best ? L.GREEN : L.TX })); } });
    out.push(L.t(456, L.Y0 + 26, 'slope of the line from A', { size: 16, c: L.T2 })); return out; }; });
A('uc2l3_close', 310, [
  'Fixed point $(1, 1)$ on $y = x^2$. The second point is $h = 2$ to the right. The secant has the slope $4$.',
  'Halve the step: $h = 1$, slope $3$.',
  'Smaller: $h = 0.1$, slope $2.1$.',
  '$h = 0.001$: slope $2.001$. The second point can no longer be told apart from the first.',
  'The slopes head for $2$. The line they head for is the tangent.',
], L => p => { const H = [2, 1, 0.1, 0.001, 0.001], k = Math.min(3, Math.floor(p)), h1 = k >= 3 ? 0.001 : H[k] * Math.pow(H[k + 1] / H[k], L.seg(p, k + 1)), m = 2 + h1, G = L.graph({ x: [-0.6, 3.6], y: [-1, 10], at: [30, 14, 380, 270], sx: 1, sy: 2 }), t = L.seg(p, 4);
    return [G.axes(), G.f(x => x * x, L.BLUE, { a: -0.6, b: 3.15 }), G.f(x => 1 + m * (x - 1), t > 0.5 ? L.GREEN : L.RED, { a: 0.1, b: Math.min(3.5, 1 + 9 / m), w: 2.5 }), h1 > 0.15 && G.seg([1, 1], [1 + h1, 1], L.ORANGE, 2, 1), h1 > 0.15 && G.seg([1 + h1, 1], [1 + h1, (1 + h1) * (1 + h1)], L.ORANGE, 2, 1), G.pt(1 + h1, (1 + h1) * (1 + h1), L.RED), G.pt(1, 1, L.TX, '(1, 1)', { dx: -46, dy: -8 }), L.t(440, L.Y0 + 70, `$h$ = ${L.num(h1, h1 < 0.02 ? 3 : 2)}`, { size: 20, b: 1, c: L.ORANGE }), L.t(440, L.Y0 + 106, `slope = 2 + $h$ = ${L.num(m, h1 < 0.02 ? 3 : 2)}`, { size: 20, b: 1, c: L.RED }), t > 0 && L.t(440, L.Y0 + 146, 'tangent: slope 2', { size: 20, b: 1, c: L.GREEN, op: t })]; });
A('uc2l3_match', 290, [
  'Above the definition, below a limit from a test. Which $f$ and which $a$?',
  'The end value: $f(a + h)$ is $√(16 + h)$. So the rule takes a root, and $16 + h$ was put in.',
  'So $f(x) = √x$ and $a = 16$.',
  'Check the start value: $f(a) = √16 = 4$. It fits.',
  'The limit is $f ′(16)$ for $f(x) = √x$. (Its value is $1/8$.)',
], L => p => { const y = L.Y0 + 62, z = L.Y0 + 172, s1 = L.seg(p, 1), s2 = L.seg(p, 2), s3 = L.seg(p, 3), s4 = L.seg(p, 4), out = [], T = (x, yy, t, c, a) => L.t(x, yy, t, { size: 23, a: a || 'middle', c: c || L.TX });
    const row = (y0, A1, B1, c1, c2) => { out.push(T(62, y0 + 8, 'lim'), L.t(62, y0 + 28, '$h$ → 0', { size: 14, a: 'middle' }), T(170, y0 - 8, A1, c1), T(246, y0 - 8, '−'), T(300, y0 - 8, B1, c2), L.ln([110, y0 + 2], [345, y0 + 2], L.TX, 2), T(226, y0 + 28, '$h$')); };
    const u = s1 > 0 ? L.BLUE : L.TX, v = s3 > 0 ? L.GREEN : L.TX; row(y, '$f(a + h)$', '$f(a)$', u, v); row(z, '√(16 + $h$)', '4', u, v);
    if (s1 > 0) out.push(L.box(112, y - 36, 118, 36, { c: L.BLUE, op: s1 * 0.18, f: L.BLUE }), L.box(112, z - 36, 118, 36, { c: L.BLUE, op: s1 * 0.18, f: L.BLUE }), L.arr([170, y + 8], [170, y + 8 + (z - y - 48) * s1], L.BLUE, 2));
    if (s3 > 0) out.push(L.box(266, y - 36, 70, 36, { c: L.GREEN, op: s3 * 0.18, f: L.GREEN }), L.box(266, z - 36, 70, 36, { c: L.GREEN, op: s3 * 0.18, f: L.GREEN }), L.arr([300, y + 8], [300, y + 8 + (z - y - 48) * s3], L.GREEN, 2));
    if (s2 > 0) out.push(L.t(400, L.Y0 + 60, '$f(x)$ = √$x$', { size: 21, b: 1, c: L.BLUE, op: s2 }), L.t(400, L.Y0 + 94, '$a$ = 16', { size: 21, b: 1, c: L.BLUE, op: s2 }));
    if (s3 > 0) out.push(L.t(400, L.Y0 + 132, '$f(a)$ = √16 = 4', { size: 21, b: 1, c: L.GREEN, op: s3 }));
    if (s4 > 0) out.push(L.t(400, L.Y0 + 184, 'limit = $f ′(16)$', { size: 22, b: 1, c: L.RED, op: s4 })); return out; });
A('uc2l4_pick', 300, [
  'The place is $5$. The columns around it are $4$ and $7$: $(43 − 31)/3 = 4$.',
  'The place is $8$. Now $7$ and $9$ are the neighbors: $(40 − 43)/2 = −1.5$.',
  'The place is $10$, between $9$ and $14$: $(25 − 40)/5 = −3$.',
  'The place is $2$, between $0$ and $4$: $(31 − 20)/4 = 2.75$.',
], L => { const X = [0, 4, 7, 9, 14], Y = [20, 31, 43, 40, 25], Q = [5, 8, 10, 2], I = [1, 2, 3, 0]; return p => { const k = Math.round(p), a = Math.floor(Math.min(p, 3)), q = a >= 3 ? Q[3] : L.lerp(Q[a], Q[a + 1], p - a); let i = 0; while (i < 3 && q > X[i + 1]) i++; const G = L.graph({ x: [0, 15], y: [0, 50], at: [40, 116, 400, 156], sx: 1, sy: 10 }), out = [G.axes()], cx = j => 130 + 92 * j, y0 = L.Y0 + 10, s = (Y[i + 1] - Y[i]) / (X[i + 1] - X[i]);
    X.forEach((v, j) => { const on = j == i || j == i + 1; out.push(L.box(cx(j) - 40, y0, 80, 32, { f: on ? L.GREEN : L.GRAY, op: on ? 0.3 : 0.08, c: L.GRAY }), L.box(cx(j) - 40, y0 + 34, 80, 32, { f: on ? L.GREEN : L.GRAY, op: on ? 0.3 : 0.08, c: L.GRAY }), L.t(cx(j), y0 + 22, String(v), { a: 'middle', size: 17, b: on ? 1 : 0 }), L.t(cx(j), y0 + 56, String(Y[j]), { a: 'middle', size: 17, b: on ? 1 : 0 }), G.pt(v, Y[j], on ? L.GREEN : L.GRAY)); });
    out.push(L.t(46, y0 + 22, '$x$', { size: 17 }), L.t(46, y0 + 56, '$f(x)$', { size: 17 }), G.seg([X[i], Y[i]], [X[i + 1], Y[i + 1]], L.RED, 3), G.vl(q, L.ORANGE, { w: 2 }), L.t(470, L.Y0 + 160, `place: ${L.num(q, 1)}`, { size: 19, b: 1, c: L.ORANGE }), L.t(470, L.Y0 + 192, `between ${X[i]} and ${X[i + 1]}`, { size: 18, c: L.GREEN, b: 1 }), L.t(470, L.Y0 + 226, `slope: ${L.num(s, 2)}`, { size: 19, b: 1, c: L.RED })); return out; }; });
A('uc2l4_three', 300, [
  'Estimate the slope of $y = x^3$ at $2$. The true value is $12$. Step $1$: left $7$, right $19$, both sides $13$.',
  'Step $0.5$: left $9.25$, right $15.25$, both sides $12.25$.',
  'Step $0.1$: left $11.41$, right $12.61$, both sides $12.01$.',
  'The left one is too small, the right one too large. Together the errors almost cancel.',
], L => p => { const H = [1, 0.5, 0.1, 0.1], k = Math.min(2, Math.floor(p)), h1 = L.lerp(H[k], H[k + 1], Math.min(1, p - k)), f = x => x * x * x, V = [['left', (f(2) - f(2 - h1)) / h1, L.ORANGE], ['right', (f(2 + h1) - f(2)) / h1, L.RED], ['both', (f(2 + h1) - f(2 - h1)) / (2 * h1), L.GREEN]], x0 = 110, s = 24, out = [];
    V.forEach(([n, v, c], i) => { const y = L.Y0 + 40 + 62 * i; out.push(L.t(100, y + 23, n, { a: 'end', size: 19, b: 1, c }), L.box(x0, y, v * s, 34, { f: c, op: 0.35, c }), L.t(x0 + Math.max(v, 12) * s + 14, y + 23, L.num(v, 2), { size: 19, b: 1, c })); });
    out.push(L.ln([x0 + 12 * s, L.Y0 + 26], [x0 + 12 * s, L.Y0 + 214], L.TX, 2, { d: '6 5' }), L.t(x0 + 12 * s, L.Y0 + 234, 'true slope 12', { a: 'middle', size: 16, b: 1 }), L.t(x0, L.Y0 + 14, `step ${L.num(h1, 2)}`, { size: 18, b: 1 })); return out; });
A('uc2l5_jump', 310, [
  'The function jumps down from $3$ to $1$ at $x = 2$. The fixed point is $(2, 3)$. Moving point at $3$: slope $−2$.',
  'Moving point at $2.5$: the drop is still $2$, the width only $0.5$. Slope $−4$.',
  'At $2.1$: slope $−20$.',
  'At $2.01$: slope $−200$. The drop stays $2$, the width goes to $0$. No number to settle on.',
], L => p => { const W = [1, 0.5, 0.1, 0.01], k = Math.min(2, Math.floor(p)), w = p >= 3 ? 0.01 : W[k] * Math.pow(W[k + 1] / W[k], p - k), G = L.graph({ x: [0, 5], y: [0, 4], at: [36, 14, 390, 256], sx: 1, sy: 1 }), m = -2 / w;
    return [G.axes(), G.seg([0, 3], [2, 3], L.BLUE, 3.5), G.seg([2, 1], [4.7, 1], L.BLUE, 3.5), G.pt(2, 1, L.BLUE, '', { hole: 1 }), G.seg([2 - 0.9 / Math.max(1, -m), 3 + 0.9 * Math.min(1, -m)], [2 + 2.9 / -m, 0.1], L.RED, 2.5), G.seg([2, 0.55], [2 + w, 0.55], L.ORANGE, 3), G.pt(2, 3, L.TX), G.pt(2 + w, 1, L.RED), L.t(450, L.Y0 + 70, `width: ${L.num(w, 2)}`, { size: 19, b: 1, c: L.ORANGE }), L.t(450, L.Y0 + 104, 'drop: −2', { size: 19, b: 1, c: L.BLUE }), L.t(450, L.Y0 + 144, `slope: ${L.num(m, m > -10 ? 1 : 0)}`, { size: 21, b: 1, c: L.RED })]; });
A('uc2l5_tour', 330, [
  'Walk along the graph from left to right and stop at every candidate. At $−5$: a hole, the dot is elsewhere. No.',
  'At $−3$: the top is level. The derivative is $0$. Yes.',
  'At $−1$: a sharp turn. No.',
  'At $1$: level for a moment, then up again. Yes, derivative $0$.',
  'At $3$: the curve goes straight up. No.',
  'At $6$: a jump. No. Four places in all: $−5$, $−1$, $3$, $6$.',
], L => { const H = (X, Y, K) => x => { let i = 0; while (i < X.length - 2 && x > X[i + 1]) i++; const w = X[i + 1] - X[i], t = (x - X[i]) / w; return (2 * t * t * t - 3 * t * t + 1) * Y[i] + (t * t * t - 2 * t * t + t) * K[i] * w + (3 * t * t - 2 * t * t * t) * Y[i + 1] + (t * t * t - t * t) * K[i + 1] * w; }, a = H([-7, -5, -3, -1], [1.4, 3.4, 4.6, 0.8], [0.9, 1.1, 0, -2.9]), b = H([-1, 1, 2], [0.8, 2.35, 2.75], [2.2, 0, 0.75]), c = x => 4.1 + 1.35 * Math.sign(x - 3) * Math.pow(Math.abs(x - 3), 1 / 3), d = x => 1.5 + 0.5 * (x - 6), g = x => x < -1 ? a(x) : x < 2 ? b(x) : x <= 6 ? c(x) : d(x), S = [-5, -3, -1, 1, 3, 6], N = ['hole', 'level', 'corner', 'level', 'vertical', 'jump'], O = [0, 1, 0, 1, 0, 0];
  return p => { const k = Math.min(4, Math.floor(p)), x = p >= 5 ? 6 : L.lerp(S[k], S[k + 1], p - k), G = L.graph({ x: [-7.6, 8.8], y: [0, 6.4], at: [30, 12, 620, 250], sx: 1, sy: 1 }), at = Math.abs(p - Math.round(p)) < 0.06 ? Math.round(p) : -1, out = [G.axes(), G.f(a, L.BLUE, { a: -7, b: -1, n: 200 }), G.f(b, L.BLUE, { a: -1, b: 2 }), G.f(c, L.BLUE, { a: 2, b: 3, n: 600 }), G.f(c, L.BLUE, { a: 3, b: 6, n: 600 }), G.f(d, L.BLUE, { a: 6, b: 8 }), G.pt(6, c(6), L.BLUE), G.pt(6, 1.5, L.BLUE, '', { hole: 1 }), G.pt(-5, 3.4, L.BLUE, '', { hole: 1 }), G.pt(-5, 1.3, L.BLUE)];
    S.forEach((s, i) => { if (p >= i - 0.02) { const col = O[i] ? L.GREEN : L.RED; out.push(L.t(G.X(s), G.Y(0) + 38, N[i], { a: 'middle', size: 15, b: 1, c: col }), L.t(G.X(s), G.Y(0) + 56, O[i] ? 'yes' : 'no', { a: 'middle', size: 15, b: 1, c: col })); } });
    out.push(G.vl(x, L.ORANGE, { w: 1.5 }), G.pt(x, x == 6 ? c(6) : g(x), L.ORANGE, '', { r: 6 })); return out; }; });
A('uc2l6_terms', 320, [
  'The slope of $x^4$ at $1$ has four parts. With $h = 0.5$ all of them count: together $8.125$.',
  'With $h = 0.2$ the total is $5.368$.',
  'With $h = 0.05$ it is $4.3101$. The three small parts melt away.',
  'With $h = 0.01$ it is $4.0604$. Only $4x^3$ has no $h$, so only $4x^3$ stays.',
], L => p => { const W = [0.5, 0.2, 0.05, 0.01], k = Math.min(2, Math.floor(p)), w = p >= 3 ? 0.01 : W[k] * Math.pow(W[k + 1] / W[k], p - k), V = [['4x³', 4, L.GREEN], ['6x²h', 6 * w, L.ORANGE], ['4xh²', 4 * w * w, L.RED], ['h³', w * w * w, L.PURPLE]], b0 = L.Y0 + 225, s = 48, out = [L.ln([40, b0], [430, b0], L.AX, 1.5)];
    V.forEach(([n, v, c], i) => { const X = 60 + 95 * i, H = Math.max(1, v * s); out.push(h('rect', { x: X, y: b0 - H, width: 62, height: H, fill: c, 'fill-opacity': 0.45, stroke: c }), L.t(X + 31, b0 + 24, n, { a: 'middle', size: 18, b: 1, c }), L.t(X + 31, b0 - H - 9, L.num(v, v < 0.1 ? 4 : 2), { a: 'middle', size: 15, c })); });
    out.push(L.t(470, L.Y0 + 80, `h = ${L.num(w, 2)}`, { size: 20, b: 1 }), L.t(470, L.Y0 + 120, `slope = ${L.num(4 + 6 * w + 4 * w * w + w * w * w, 4)}`, { size: 20, b: 1, c: L.BLUE })); return out; });
A('uc2l6_slide', 330, [
  'Left: $y = x^3$ with a tangent line at $−1.3$. Right: its slope as a height, $5.07$.',
  'At $−0.7$ the slope is $1.47$.',
  'At $0$ the tangent is level. The green curve touches the axis.',
  'At $0.7$ the slope is $1.47$ again.',
  'At $1.3$ it is $5.07$. The slopes have drawn the parabola $3x^2$.',
], L => p => { const S = [-1.3, -0.7, 0, 0.7, 1.3], k = Math.min(3, Math.floor(p)), a = p >= 4 ? 1.3 : L.lerp(S[k], S[k + 1], p - k), m = 3 * a * a, G = L.graph({ x: [-1.7, 1.8], y: [-3, 3.2], at: [30, 14, 290, 270], sx: 1, sy: 1 }), H = L.graph({ x: [-1.7, 1.8], y: [-0.6, 6], at: [370, 14, 290, 270], sx: 1, sy: 1 }), d = 0.75 / Math.sqrt(1 + m * m / 4);
    return [G.axes(), H.axes(), G.f(x => x * x * x, L.BLUE, { a: -1.42, b: 1.45 }), G.seg([a - d, a * a * a - m * d], [a + d, a * a * a + m * d], L.RED, 3), G.pt(a, a * a * a, L.TX), H.f(x => 3 * x * x, L.GREEN, { a: -1.3, b: Math.max(a, -1.29) }), H.seg([a, 0], [a, m], L.RED, 2.5), H.pt(a, m, L.RED), L.t(500, L.Y0 + 312 - 14, `slope at ${L.num(a, 2)}: ${L.num(m, 2)}`, { size: 18, b: 1, c: L.RED, a: 'middle' })]; });
A('uc2l7_scale', 320, [
  '$f(x) = 0.4x^2 + 0.6$. At $1$: height $1$, slope $0.8$. The factor is $k = 1$.',
  '$k = 2$: height $2$, slope $1.6$. Every rise is twice as large.',
  '$k = 3$: height $3$, slope $2.4$.',
  '$k = −1$: turned over. Height $−1$, slope $−0.8$.',
], L => p => { const K = [1, 2, 3, -1], i = Math.min(2, Math.floor(p)), k = p >= 3 ? -1 : L.lerp(K[i], K[i + 1], p - i), f = x => 0.4 * x * x + 0.6, G = L.graph({ x: [-0.4, 3], y: [-3, 6], at: [36, 12, 390, 280], sx: 1, sy: 1 }), m = 0.8 * k;
    return [G.axes(), G.f(f, L.GRAY, { a: 0, b: 2.8, w: 1.5, d: '5 5' }), G.f(x => k * f(x), L.BLUE, { a: 0, b: 2.8, n: 120 }), G.seg([0.2, k - 0.8 * m], [1.9, k + 0.9 * m], L.RED, 2.6), G.pt(1, k, L.TX), L.t(450, L.Y0 + 80, `k = ${L.num(k, 2)}`, { size: 20, b: 1 }), L.t(450, L.Y0 + 118, `height = ${L.num(k, 2)}`, { size: 19, b: 1, c: L.BLUE }), L.t(450, L.Y0 + 152, `slope = ${L.num(m, 2)}`, { size: 19, b: 1, c: L.RED })]; });
A('uc2l7_table', 290, [
  'Find $H\'(2)$ for $H(x) = 2f(x) − 4g(x) + 10$. The table row for $x = 2$.',
  'The formula with primes. The $10$ is gone. Only the green columns are needed.',
  '$f\'(2) = 5$ goes into the first place.',
  '$g\'(2) = −3$ goes into the second place, with brackets.',
  '$10 + 12 = 22$.',
], L => p => { const N = ['f(2)', 'g(2)', 'f′(2)', 'g′(2)'], V = ['9', '−4', '5', '−3'], cx = i => 120 + 135 * i, y0 = L.Y0 + 14, yf = L.Y0 + 190, a1 = L.seg(p, 1), a2 = L.seg(p, 2), a3 = L.seg(p, 3), a4 = L.seg(p, 4), out = [];
    N.forEach((n, i) => { const g = i > 1, dim = !g ? 1 - 0.65 * a1 : 1; out.push(L.box(cx(i) - 60, y0, 120, 36, { f: g ? L.GREEN : L.GRAY, op: g ? 0.12 + 0.2 * a1 : 0.12, c: L.GRAY }), L.box(cx(i) - 60, y0 + 38, 120, 36, { f: g ? L.GREEN : L.GRAY, op: g ? 0.08 + 0.14 * a1 : 0.06, c: L.GRAY }), L.t(cx(i), y0 + 24, n, { a: 'middle', size: 17, b: 1, op: dim }), L.t(cx(i), y0 + 62, V[i], { a: 'middle', size: 18, op: dim })); });
    if (p > 0.02) out.push(L.t(60, yf, 'H′(2) = 2 ·', { size: 22, op: a1 }), L.box(190, yf - 28, 60, 40, { c: L.GREEN, f: L.GREEN, op: 0.1 * a1 }), L.t(262, yf, '−  4 ·', { size: 22, op: a1 }), L.box(330, yf - 28, 70, 40, { c: L.GREEN, f: L.GREEN, op: 0.1 * a1 }));
    if (a2 > 0) out.push(L.t(L.lerp(cx(2), 220, a2), L.lerp(y0 + 62, yf, a2), '5', { a: 'middle', size: 21, b: 1, c: L.GREEN }));
    if (a3 > 0) out.push(L.t(L.lerp(cx(3), 365, a3), L.lerp(y0 + 62, yf, a3), a3 > 0.9 ? '(−3)' : '−3', { a: 'middle', size: 21, b: 1, c: L.GREEN }));
    if (a4 > 0) out.push(L.t(415, yf, '= 10 + 12 = 22', { size: 22, b: 1, c: L.RED, op: a4 })); return out; });
A('uc2l8_walk', 330, [
  'At $0.5$: height $4.125$, slope $3.75$. The line climbs.',
  'At $1$: height $5$, slope $0$. Level line $y = 5$.',
  'At $2$: height $3$, slope $−3$. The line $y = −3x + 9$.',
  'At $3$: height $1$, slope $0$. Level line $y = 1$.',
  'At $3.5$: height $1.875$, slope $3.75$. The same slope as at $0.5$.',
], L => p => { const S = [0.5, 1, 2, 3, 3.5], k = Math.min(3, Math.floor(p)), a = p >= 4 ? 3.5 : L.lerp(S[k], S[k + 1], p - k), f = x => x * x * x - 6 * x * x + 9 * x + 1, y = f(a), m = 3 * a * a - 12 * a + 9, G = L.graph({ x: [-0.4, 4.6], y: [-1, 7], at: [36, 12, 390, 288], sx: 1, sy: 1 }), d = 1.1 / Math.sqrt(1 + m * m / 3);
    return [G.axes(), G.f(f, L.BLUE, { a: -0.18, b: 4.2, n: 160 }), G.seg([a - d, y - m * d], [a + d, y + m * d], L.RED, 3), G.pt(a, y, L.TX), L.t(450, L.Y0 + 60, `place: ${L.num(a, 2)}`, { size: 19, b: 1, c: L.ORANGE }), L.t(450, L.Y0 + 94, `height f: ${L.num(y, 2)}`, { size: 19, b: 1, c: L.BLUE }), L.t(450, L.Y0 + 128, `slope f′: ${L.num(m, 2)}`, { size: 19, b: 1, c: L.RED }), L.t(450, L.Y0 + 162, `b: ${L.num(y - m * a, 2)}`, { size: 19, b: 1 })]; });
A('uc2l8_level', 320, [
  'The slopes of the cubic: $y = 3x^2 − 12x + 9$. Slope $9$: two places, $0$ and $4$.',
  'Slope $0$: two places, $1$ and $3$.',
  'Slope $−3$: only one place, $2$.',
  'Slope $−4$: no place at all. No tangent line of the curve falls so steeply.',
], L => p => { const S = [9, 0, -3, -4], k = Math.min(2, Math.floor(p)), s = p >= 3 ? -4 : L.lerp(S[k], S[k + 1], p - k), f = x => 3 * x * x - 12 * x + 9, G = L.graph({ x: [-0.8, 5], y: [-5, 11], at: [36, 12, 390, 280], sx: 1, sy: 3 }), D = (s + 3) / 3, n = D > 0.004 ? 2 : D > -0.004 ? 1 : 0, out = [G.axes(), G.f(f, L.BLUE, { a: -0.15, b: 4.15, n: 140 }), G.seg([-0.7, s], [4.8, s], L.ORANGE, 2.5)];
    if (n) { const r = Math.sqrt(Math.max(0, D)); out.push(G.pt(2 - r, s, L.RED)); if (n > 1) out.push(G.pt(2 + r, s, L.RED)); }
    out.push(L.t(450, L.Y0 + 90, `slope ${L.num(s, 1)}`, { size: 20, b: 1, c: L.ORANGE }), L.t(450, L.Y0 + 126, n === 2 ? 'two places' : n ? 'one place' : 'no place', { size: 20, b: 1, c: L.RED })); return out; });
A('uc2l9_wheel', 340, [
  'The point starts on the right and moves straight up. Up speed $1$, sideways speed $0$.',
  'At $40°$ (about $0.70$ radians): up speed cos $x = 0.77$, sideways $−0.64$.',
  'At the top it moves only to the left. Up speed $0$, sideways $−1$.',
  'At $150°$ it moves down and to the left. Up speed $−0.87$, sideways $−0.50$.',
], L => p => { const W = [0, 40, 90, 150], k = Math.min(2, Math.floor(p)), d = p >= 3 ? 150 : L.lerp(W[k], W[k + 1], p - k), t = d * Math.PI / 180, G = L.graph({ x: [-1.9, 2], y: [-1.25, 2.05], at: [30, 10, 360, 304], sx: 1, sy: 1 }), c = Math.cos(t), s = Math.sin(t), q = 0.85;
    return [G.axes(), G.f(x => Math.sqrt(Math.max(0, 1 - x * x)), L.GRAY, { a: -1, b: 1, n: 300, w: 1.6 }), G.f(x => -Math.sqrt(Math.max(0, 1 - x * x)), L.GRAY, { a: -1, b: 1, n: 300, w: 1.6 }), G.seg([0, 0], [c, s], L.TX, 2.5), G.seg([c, s], [c, s + q * c], L.BLUE, 3.5), G.seg([c, s + q * c], [c - q * s, s + q * c], L.ORANGE, 3.5), G.arr([c, s], [c - q * s, s + q * c], L.RED, 3), G.pt(c, s, L.TX), L.t(430, L.Y0 + 70, `angle x = ${L.num(t, 2)}`, { size: 19, b: 1 }), L.t(430, L.Y0 + 110, `up: cos x = ${L.num(c, 2)}`, { size: 19, b: 1, c: L.BLUE }), L.t(430, L.Y0 + 145, `sideways: −sin x = ${L.num(-s, 2)}`, { size: 19, b: 1, c: L.ORANGE }), L.t(430, L.Y0 + 180, 'red arrow: speed 1', { size: 17, c: L.RED })]; });
A('uc2l9_base', 320, [
  'The curve $y = a^x$ with $a = 2$. All these curves go through $(0, 1)$. The slope there is about $0.69$.',
  '$a = 2.5$: slope about $0.92$.',
  '$a = 2.718$: the slope is $1$. This base is called $e$.',
  '$a = 3$: slope about $1.10$. Too much.',
], L => p => { const W = [2, 2.5, Math.E, 3], k = Math.min(2, Math.floor(p)), a = p >= 3 ? 3 : L.lerp(W[k], W[k + 1], p - k), m = Math.log(a), G = L.graph({ x: [-1.6, 1.6], y: [-0.4, 4], at: [36, 12, 390, 280], sx: 1, sy: 1 });
    return [G.axes(), G.f(x => Math.pow(a, x), L.BLUE, { a: -1.5, b: Math.min(1.5, Math.log(3.9) / m), n: 120 }), G.f(x => 1 + x, L.GRAY, { a: -1.2, b: 1.4, w: 1.5, d: '5 5' }), G.seg([-1.2, 1 - 1.2 * m], [1.4, 1 + 1.4 * m], L.RED, 2.6), G.pt(0, 1, L.TX), L.t(450, L.Y0 + 90, `a = ${L.num(a, 3)}`, { size: 20, b: 1, c: L.BLUE }), L.t(450, L.Y0 + 126, `slope at 0: ${L.num(m, 2)}`, { size: 20, b: 1, c: L.RED }), L.t(450, L.Y0 + 162, 'gray: slope 1', { size: 17, c: L.GRAY })]; });
A('uc2l10_terms', 320, [
  'At $−2$: first term $e^x = 0.14$, second term $x·e^x = −0.27$. Slope $−0.14$: falling.',
  'At $−1$: $0.37$ and $−0.37$. The two terms cancel. Level.',
  'At $0$: $1$ and $0$. Slope $1$.',
  'At $0.8$: $2.23$ and $1.78$. Slope $4.01$.',
], L => p => { const W = [-2, -1, 0, 0.8], k = Math.min(2, Math.floor(p)), a = p >= 3 ? 0.8 : L.lerp(W[k], W[k + 1], p - k), e = Math.exp(a), t1 = e, t2 = a * e, m = t1 + t2, G = L.graph({ x: [-3.2, 1.5], y: [-1, 3], at: [30, 12, 330, 280], sx: 1, sy: 1 }), d = 0.8 / Math.sqrt(1 + m * m), z = L.Y0 + 205, s = 42, out = [G.axes(), G.f(x => x * Math.exp(x), L.BLUE, { a: -3.1, b: 1.04, n: 160 }), G.seg([a - d, t2 - m * d], [a + d, t2 + m * d], L.RED, 3), G.pt(a, t2, L.TX), L.ln([395, z], [660, z], L.AX, 1.5)];
    [['eˣ', t1, L.GREEN], ['x·eˣ', t2, L.ORANGE], ['slope', m, L.RED]].forEach(([n, v, c], i) => { const X = 410 + 86 * i, H = Math.max(1.5, Math.abs(v) * s); out.push(h('rect', { x: X, y: v >= 0 ? z - H : z, width: 56, height: H, fill: c, 'fill-opacity': 0.45, stroke: c }), L.t(X + 28, z + 52, n, { a: 'middle', size: 16, b: 1, c }), L.t(X + 28, z + 74, L.num(v, 2), { a: 'middle', size: 16, c })); });
    return out; });
A('uc2l11_share', 300, [
  '$60$ pieces for $20$ people: $3$ pieces each.',
  'The top grows to $80$: $80/20 = 4$. The share rises.',
  'Back to $60$, but now $30$ people: $60/30 = 2$. The share falls.',
  '$60$ people: only $1$ piece each.',
], L => p => { const F = [60, 80, 60, 60], N = [20, 20, 30, 60], k = Math.min(2, Math.floor(p)), t = p >= 3 ? 1 : p - k, f = L.lerp(F[k], F[k + 1], t), g = L.lerp(N[k], N[k + 1], t), q = f / g, x0 = 190, s = 4.6;
    return [L.t(180, L.Y0 + 46, 'pieces (top)', { a: 'end', size: 18, b: 1, c: L.BLUE }), L.box(x0, L.Y0 + 24, f * s, 34, { f: L.BLUE, op: 0.35, c: L.BLUE }), L.t(x0 + f * s + 12, L.Y0 + 47, L.num(f, 0), { size: 19, b: 1, c: L.BLUE }), L.t(180, L.Y0 + 110, 'people (bottom)', { a: 'end', size: 18, b: 1, c: L.ORANGE }), L.box(x0, L.Y0 + 88, g * s, 34, { f: L.ORANGE, op: 0.35, c: L.ORANGE }), L.t(x0 + g * s + 12, L.Y0 + 111, L.num(g, 0), { size: 19, b: 1, c: L.ORANGE }), L.t(180, L.Y0 + 184, 'share', { a: 'end', size: 18, b: 1, c: L.GREEN }), L.box(x0, L.Y0 + 162, q * 80, 34, { f: L.GREEN, op: 0.4, c: L.GREEN }), L.t(x0 + q * 80 + 12, L.Y0 + 185, `${L.num(q, 2)} each`, { size: 19, b: 1, c: L.GREEN })]; });
A('uc2l11_top', 330, [
  'At $−0.6$: top $−0.84$, bottom $0.16$. Slope $−5.25$. The curve falls.',
  'At $0$: top $0$. Level.',
  'At $1$: top $3$, bottom $4$. Slope $0.75$.',
  'At $3$: top $15$, bottom $16$. Slope $0.94$. The bottom is a square and never negative.',
], L => p => { const W = [-0.6, 0, 1, 3], k = Math.min(2, Math.floor(p)), a = p >= 3 ? 3 : L.lerp(W[k], W[k + 1], p - k), f = x => x * x / (x + 1), T = a * a + 2 * a, B = (a + 1) * (a + 1), m = T / B, G = L.graph({ x: [-1.2, 4], y: [-1, 3.6], at: [36, 12, 380, 290], sx: 1, sy: 1 }), d = 0.8 / Math.sqrt(1 + m * m);
    return [G.axes(), G.seg([-1, -0.9], [-1, 3.5], L.GRAY, 1.4, 1), G.f(f, L.BLUE, { a: -0.8, b: 3.9, n: 200 }), G.seg([a - d, f(a) - m * d], [a + d, f(a) + m * d], L.RED, 3), G.pt(a, f(a), L.TX), L.t(440, L.Y0 + 70, `x = ${L.num(a, 2)}`, { size: 19, b: 1 }), L.t(440, L.Y0 + 106, `top x² + 2x = ${L.num(T, 2)}`, { size: 18, b: 1, c: L.GREEN }), L.t(440, L.Y0 + 140, `bottom (x + 1)² = ${L.num(B, 2)}`, { size: 18, b: 1, c: L.ORANGE }), L.t(440, L.Y0 + 178, `slope = ${L.num(m, 2)}`, { size: 20, b: 1, c: L.RED })]; });
A('uc2l12_sec', 330, [
  'Blue: $sec x$, one over the cosine (gray). At $−1$ it falls: slope $−2.88$.',
  'At $0$ both curves have height $1$ and are level.',
  'At $0.8$: slope $1.48$.',
  'At $1.1$: slope $4.33$. The cosine is small, so its reciprocal climbs fast.',
], L => p => { const W = [-1, 0, 0.8, 1.1], k = Math.min(2, Math.floor(p)), a = p >= 3 ? 1.1 : L.lerp(W[k], W[k + 1], p - k), f = x => 1 / Math.cos(x), m = Math.sin(a) / (Math.cos(a) * Math.cos(a)), G = L.graph({ x: [-1.7, 1.8], y: [-0.4, 3.8], at: [36, 12, 380, 290], sx: 1, sy: 1 }), d = 0.55 / Math.sqrt(1 + m * m / 2);
    return [G.axes(), G.seg([Math.PI / 2, 0], [Math.PI / 2, 3.7], L.GRAY, 1.2, 1), G.seg([-Math.PI / 2, 0], [-Math.PI / 2, 3.7], L.GRAY, 1.2, 1), G.f(Math.cos, L.GRAY, { a: -1.57, b: 1.57, w: 2 }), G.f(f, L.BLUE, { a: -1.29, b: 1.29, n: 200 }), G.seg([a - d, f(a) - m * d], [a + d, f(a) + m * d], L.RED, 3), G.pt(a, f(a), L.TX), L.t(440, L.Y0 + 80, `x = ${L.num(a, 2)}`, { size: 19, b: 1 }), L.t(440, L.Y0 + 116, `cos x = ${L.num(Math.cos(a), 2)}`, { size: 19, b: 1, c: L.GRAY }), L.t(440, L.Y0 + 150, `sec x = ${L.num(f(a), 2)}`, { size: 19, b: 1, c: L.BLUE }), L.t(440, L.Y0 + 186, `slope = ${L.num(m, 2)}`, { size: 20, b: 1, c: L.RED })]; });
A('uc2l13_gap', 330, [
  'The curve $y = x^2$ near $c = 1$. At $x = 2$: run $1$, slope $3$, gap $3$.',
  'At $x = 1.5$: run $0.5$, slope $2.5$, gap $1.25$.',
  'At $x = 1.1$: run $0.1$, slope $2.1$, gap $0.21$.',
  'At $x = 1.01$: run $0.01$, slope $2.01$, gap $0.0201$. The slope settles near $2$, so the gap must close.',
], L => p => { const W = [1, 0.5, 0.1, 0.01], k = Math.min(2, Math.floor(p)), w = p >= 3 ? 0.01 : W[k] * Math.pow(W[k + 1] / W[k], p - k), a = 1 + w, m = 2 + w, G = L.graph({ x: [-0.3, 2.5], y: [-0.4, 4.6], at: [36, 12, 380, 290], sx: 1, sy: 1 });
    return [G.axes(), G.f(x => x * x, L.BLUE, { a: -0.3, b: 2.13 }), G.seg([0.5, 1 - 0.5 * m], [2.4, 1 + 1.4 * m > 4.6 ? 4.6 : 1 + 1.4 * m], L.GRAY, 1.6), G.seg([1, 1], [a, 1], L.ORANGE, 3.5), G.seg([a, 1], [a, a * a], L.RED, 3.5), G.pt(1, 1, L.TX), G.pt(a, a * a, L.TX), L.t(440, L.Y0 + 80, `run = ${L.num(w, 2)}`, { size: 20, b: 1, c: L.ORANGE }), L.t(440, L.Y0 + 118, `slope = ${L.num(m, 2)}`, { size: 20, b: 1, c: L.GRAY }), L.t(440, L.Y0 + 156, `gap = ${L.num(w * m, 4)}`, { size: 20, b: 1, c: L.RED })]; });
A('uc2l13_shift', 360, [
  'Above: $sin x$. Below: its slopes, $cos x$.',
  'Both curves slide to the left together. The lower one still shows the slopes of the upper one.',
  'After a quarter turn the upper curve is $cos x$. The lower one starts at $0$ and goes down: $−sin x$.',
], L => p => { const s = Math.min(1, p / 2) * Math.PI / 2, G = L.graph({ x: [-0.4, 6.8], y: [-1.3, 1.5], at: [30, 8, 420, 155], sx: 1, sy: 1 }), H = L.graph({ x: [-0.4, 6.8], y: [-1.3, 1.5], at: [30, 170, 420, 155], sx: 1, sy: 1 }), a = Math.PI - s, m = Math.cos(a + s);
    return [G.axes(), H.axes(), G.f(x => Math.sin(x + s), L.RED, { a: -0.3, b: 6.5, n: 200 }), H.f(x => Math.cos(x + s), L.BLUE, { a: -0.3, b: 6.5, n: 200 }), G.seg([a - 0.5, Math.sin(a + s) - 0.5 * m], [a + 0.5, Math.sin(a + s) + 0.5 * m], L.TX, 3), G.pt(a, Math.sin(a + s), L.TX), H.pt(a, m, L.TX), G.vl(a, L.GRAY, { w: 1 }), H.vl(a, L.GRAY, { w: 1 }), L.t(470, L.Y0 + 70, p > 1.9 ? 'cos x' : p < 0.1 ? 'sin x' : 'sliding', { size: 20, b: 1, c: L.RED }), L.t(470, L.Y0 + 235, p > 1.9 ? '−sin x' : p < 0.1 ? 'cos x' : 'sliding', { size: 20, b: 1, c: L.BLUE }), L.t(470, L.Y0 + 150, `shift ${L.num(s, 2)}`, { size: 18, b: 1 })]; });
