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
