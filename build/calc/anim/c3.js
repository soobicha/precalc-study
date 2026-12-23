// ---------- 3.1 chain rule ----------
A('uc3l1_layers', 300, [
  'Find the derivative of $(3x^2 + 1)^5$. The outer layer is "to the fifth power". The inner layer is $3x^2 + 1$.',
  'Cover the inside. The outside is "something to the fifth". Its derivative: $5$ times something to the fourth.',
  'Uncover: the inside is still $3x^2 + 1$. Nothing in it has changed.',
  'Now the derivative of the inside: $6x$. It is a factor.',
  'Tidy up: $5 · 6x = 30x$ goes to the front.',
], L => { const bx = (x, y, w, k, cov) => h('g', { key: k }, h('rect', { x: x - w / 2, y: y - 25, width: w, height: 36, rx: 6, fill: L.BLUE + (cov ? '55' : '22'), stroke: L.BLUE, strokeWidth: 1.4 }), cov ? L.t(x, y, 'inside', { a: 'middle', size: 17, c: L.BLUE }) : L.t(x, y, '$3x^2 + 1$', { a: 'middle', size: 23, c: L.BLUE })), y1 = L.Y0 + 60, y2 = L.Y0 + 150, y3 = L.Y0 + 230;
  return p => { const cov = p > 0.4 && p < 1.6; return [L.t(60, y1, '$y$ =', { size: 23 }), h('g', { key: 'q' }, L.t(132, y1, '(', { size: 28 }), L.t(262, y1, ')', { size: 28 }), L.t(272, y1 - 14, '$5$', { size: 18, c: L.RED, b: 1 })), bx(200, y1, 112, 'a', cov), L.show(p, 1, L.t(56, y2, '$y′$ =', { size: 23 }), L.t(112, y2, '$5$', { size: 25, c: L.RED, b: 1 }), L.t(132, y2, '(', { size: 28 }), L.t(262, y2, ')', { size: 28 }), L.t(272, y2 - 14, '$4$', { size: 18, c: L.RED, b: 1 }), bx(200, y2, 112, 'b', cov)), L.show(p, 3, L.t(300, y2, '·  $6x$', { size: 25, b: 1, c: L.GREEN }), L.t(384, y2, 'derivative of the inside', { size: 16, c: L.GREEN })), L.show(p, 4, L.t(56, y3, '$y′ = 30x (3x^2 + 1)^4$', { size: 25, b: 1 }))]; }; });
A('uc3l1_gears', 310, [
  'Three number lines. $u$ depends on $x$, and $y$ depends on $u$. Here $u$ moves $6$ times as fast as $x$.',
  'Move $x$ by $0.5$. Then $u$ moves by $6 · 0.5 = 3$.',
  '$y$ moves $4$ times as fast as $u$. So $y$ moves by $4 · 3 = 12$.',
  'From $x$ to $y$: a step of $0.5$ became a step of $12$. The rate is $24 = 4 · 6$.',
], L => { const k = 17, x0 = 90, R = [[L.Y0 + 60, '$x$', L.TX], [L.Y0 + 140, '$u$', L.BLUE], [L.Y0 + 220, '$y$', L.GREEN]];
  return p => { const a = L.seg(p, 1), b = L.seg(p, 2), d = [0.5 * a, 3 * a, 12 * b];
    return [...R.map((r, i) => h('g', { key: i }, L.ln([x0 - 20, r[0]], [x0 + k * 15, r[0]], L.AX, 1.4), L.t(40, r[0] + 6, r[1], { size: 22, c: r[2] }), ...Array.from({ length: 15 }, (_, j) => L.ln([x0 + k * j, r[0] - 5], [x0 + k * j, r[0] + 5], L.AX, 1)), L.ln([x0, r[0]], [x0 + k * d[i], r[0]], r[2], 6), L.dot([x0 + k * d[i], r[0]], r[2], 7), L.t(x0 + k * 16, r[0] + 6, `moved ${L.num(d[i], 1)}`, { size: 17, c: r[2] }))), L.show(p, 1, L.t(480, L.Y0 + 104, '× $6$', { size: 22, b: 1, c: L.BLUE })), L.show(p, 2, L.t(480, L.Y0 + 184, '× $4$', { size: 22, b: 1, c: L.GREEN })), L.show(p, 3, L.t(545, L.Y0 + 146, '× $24$', { size: 26, b: 1, c: L.RED }))]; }; });
// ---------- 3.2 any base ----------
A('uc3l2_base', 330, [
  'The curve $y = a^x$ with base $a = 1.5$. All these curves go through $(0, 1)$. The slope there is $0.41$.',
  'Make the base $2$. The curve is steeper, and the slope at $0$ is ln $2$ = $0.69$.',
  'At $a = 2.72$ the slope is $1$. This is the number $e$: slope and height are equal.',
  'At $a = 4$ the slope is ln $4$ = $1.39$. For every base the slope at $0$ is ln $a$.',
], L => { const G = L.graph({ x: [-2.2, 2.2], y: [-0.6, 4.4], at: [30, 14, 340, 296], sx: 1, sy: 1 }), B = [1.5, 2, Math.E, 4];
  return p => { const i = Math.min(Math.floor(p), 2), a = L.lerp(B[i], B[i + 1], L.seg(p, i + 1)), m = Math.log(a), b = Math.min(2.1, Math.log(4.3) / m), k = 1.3 / Math.sqrt(1 + m * m);
    return [G.axes(), G.f(x => Math.pow(a, x), L.BLUE, { a: -2.1, b }), G.seg([-k, 1 - k * m], [k, 1 + k * m], L.RED, 3.6), G.pt(0, 1, L.TX), L.t(420, L.Y0 + 90, `$a$ = ${L.num(a, 2)}`, { size: 22, c: L.BLUE }), L.t(420, L.Y0 + 130, `slope at $0$: ${L.num(m, 2)}`, { size: 20, b: 1, c: L.RED }), L.t(420, L.Y0 + 162, `ln $a$ = ${L.num(m, 2)}`, { size: 20 })]; }; });
A('uc3l2_eval', 290, [
  'Find the slope of $y$ = cos$(4x − π/3)$ at $x = π/6$.',
  'First the derivative: $−$sin of the unchanged inside, times $4$.',
  'Now the inside as one number: $4 · π/6 − π/3 = 2π/3 − π/3 = π/3$.',
  'sin $π/3$ = $√3/2$. So the slope is $−4 · √3/2 = −2√3 ≈ −3.46$.',
], L => p => [L.t(40, L.Y0 + 46, '$y$ = cos($4x − π/3$)', { size: 23 }), L.show(p, 1, L.t(40, L.Y0 + 100, '$y′$ = $−4$ sin($4x − π/3$)', { size: 23, c: L.BLUE })), L.show(p, 2, L.t(40, L.Y0 + 154, 'inside:  $4 · π/6 − π/3 = π/3$', { size: 21, c: L.GREEN }), L.t(370, L.Y0 + 154, '(that is $60°$)', { size: 18, c: L.T2 })), L.show(p, 3, L.t(40, L.Y0 + 208, '$−4$ sin $π/3$ = $−4 · √3/2 = −2√3$', { size: 23, b: 1, c: L.RED }))]);
// ---------- 3.3 implicit differentiation ----------
A('uc3l3_solve', 320, [
  'Both sides of $x^2 + x y + y^3 = 11$ have been differentiated. The terms with $y′$ are green.',
  'Move everything without $y′$ to the right side. The signs change.',
  'Take out the common factor $y′$.',
  'Divide by the bracket. Done.',
], L => { const y1 = L.Y0 + 44, y2 = L.Y0 + 108, y3 = L.Y0 + 172, y4 = L.Y0 + 232, T = [['$2x$', 40, 330, y2, L.RED], ['+ $y$', 90, 385, y2, L.RED]];
  return p => { const m = L.seg(p, 1); return [L.t(40, y1, '$2x$', { size: 23, c: L.RED }), L.t(82, y1, '+ $y$', { size: 23, c: L.RED }), L.t(134, y1, '+ $x y′$', { size: 23, c: L.GREEN }), L.t(212, y1, '+ $3y^2 y′$', { size: 23, c: L.GREEN }), L.t(316, y1, '= $0$', { size: 23 }),
    p > 0 ? h('g', { key: 'm' }, L.t(L.lerp(134, 40, m), L.lerp(y1, y2, m), '$x y′$', { size: 23, c: L.GREEN }), L.t(L.lerp(212, 96, m), L.lerp(y1, y2, m), '+ $3y^2 y′$', { size: 23, c: L.GREEN }), L.t(206, y2, '=', { size: 23, k: 'e' }), L.t(L.lerp(40, 236, m), L.lerp(y1, y2, m), m > 0.5 ? '$−2x$' : '$2x$', { size: 23, c: L.RED }), L.t(L.lerp(82, 294, m), L.lerp(y1, y2, m), m > 0.5 ? '− $y$' : '+ $y$', { size: 23, c: L.RED })) : null,
    L.show(p, 2, L.t(40, y3, '$(x + 3y^2) · y′$', { size: 23, c: L.GREEN }), L.t(206, y3, '=', { size: 23 }), L.t(236, y3, '$−2x − y$', { size: 23, c: L.RED })), L.show(p, 3, L.t(40, y4, '$y′$ =', { size: 24, b: 1 }), L.t(168, y4 - 16, '$−(2x + y)$', { a: 'middle', size: 22, b: 1 }), L.ln([104, y4 - 7], [232, y4 - 7], L.TX, 2), L.t(168, y4 + 18, '$x + 3y^2$', { a: 'middle', size: 22, b: 1 }))]; }; });
A('uc3l3_circle', 350, [
  'The circle $x^2 + y^2 = 25$ at the point $(3, 4)$. The slope is $−3/4$.',
  'At the top, $(0, 5)$, the slope is $−0/5 = 0$: level.',
  'At $(−4, 3)$ the slope is $4/3$. The curve climbs there.',
  'At the left end $y = 0$. You can\'t divide by $0$: the tangent line is vertical.',
  'Below, at $(−3, −4)$, both coordinates are negative: slope $−3/4$, as at $(3, 4)$ on the other side.',
], L => { const G = L.graph({ x: [-7, 7], y: [-7, 7], at: [30, 10, 322, 322], sx: 20, sy: 20 }), T = [Math.atan2(4, 3), Math.PI / 2, Math.atan2(3, -4), Math.PI, Math.PI + Math.atan2(4, 3)];
  return p => { const i = Math.min(Math.floor(p), 3), t = L.lerp(T[i], T[i + 1], L.seg(p, i + 1)), x = 5 * Math.cos(t), y = 5 * Math.sin(t), v = Math.abs(y) < 0.04;
    return [G.axes(), h('circle', { key: 'c', cx: G.X(0), cy: G.Y(0), r: G.X(5) - G.X(0), fill: 'none', stroke: L.BLUE, strokeWidth: 2.4 }), G.seg([0, 0], [x, y], L.T2, 1.6, 1), G.seg([x + 3 * Math.sin(t), y - 3 * Math.cos(t)], [x - 3 * Math.sin(t), y + 3 * Math.cos(t)], L.RED, 4), G.pt(x, y, L.TX), L.t(400, L.Y0 + 90, `$x$ = ${L.num(x, 1)}`, { size: 20 }), L.t(400, L.Y0 + 122, `$y$ = ${L.num(v ? 0 : y, 1)}`, { size: 20 }), L.t(400, L.Y0 + 166, v ? 'slope: none (vertical)' : `slope $−x/y$ = ${L.num(-x / y, 2)}`, { size: 20, b: 1, c: L.RED })]; }; });
// ---------- 3.4 advanced implicit ----------
A('uc3l4_name', 330, [
  'Differentiating $y$ = cos$(5x − 3y)$ gives this line. $y′$ is on both sides.',
  'Give the long piece a short name: $s$ stands for sin$(5x − 3y)$.',
  'Multiply out. Watch the signs: $−s · (−3y′) = +3s y′$.',
  'Collect the green terms and factor: $y′(1 − 3s) = −5s$.',
  'Divide, and put the sine back in.',
], L => p => [L.t(40, L.Y0 + 40, '$y′$', { size: 22, c: L.GREEN, b: 1 }), L.t(66, L.Y0 + 40, '= $−$sin($5x − 3y$) · ($5 − 3$', { size: 22 }), L.t(312, L.Y0 + 40, '$y′$', { size: 22, c: L.GREEN, b: 1 }), L.t(332, L.Y0 + 40, ')', { size: 22 }), L.show(p, 1, L.t(40, L.Y0 + 88, '$y′$', { size: 22, c: L.GREEN, b: 1 }), L.t(66, L.Y0 + 88, '= $−s$ · ($5 − 3$', { size: 22 }), L.t(196, L.Y0 + 88, '$y′$', { size: 22, c: L.GREEN, b: 1 }), L.t(216, L.Y0 + 88, ')', { size: 22 }), L.t(400, L.Y0 + 88, '$s$ = sin($5x − 3y$)', { size: 19, c: L.BLUE })), L.show(p, 2, L.t(40, L.Y0 + 136, '$y′$', { size: 22, c: L.GREEN, b: 1 }), L.t(66, L.Y0 + 136, '= $−5s + 3s$', { size: 22 }), L.t(178, L.Y0 + 136, '$y′$', { size: 22, c: L.GREEN, b: 1 })), L.show(p, 3, L.t(40, L.Y0 + 184, '$y′$', { size: 22, c: L.GREEN, b: 1 }), L.t(66, L.Y0 + 184, '($1 − 3s$) = $−5s$', { size: 22 })), L.show(p, 4, L.t(40, L.Y0 + 240, '$y′$ =', { size: 23, b: 1 }), L.t(190, L.Y0 + 224, '$−5$ sin($5x − 3y$)', { size: 21, a: 'middle', b: 1 }), L.ln([98, L.Y0 + 233], [282, L.Y0 + 233], L.TX, 2), L.t(190, L.Y0 + 256, '$1 − 3$ sin($5x − 3y$)', { size: 21, a: 'middle', b: 1 }))]);
A('uc3l4_ln', 280, [
  'We want the slope of $y$ = ln $x$, and we only know the derivative of $e$ to a power.',
  'Turn the function around: $y$ = ln $x$ says the same as $e^y = x$.',
  'Differentiate both sides. Left: chain rule. Right: $1$.',
  'Divide by $e^y$. And $e^y$ is $x$. So the slope is $1/x$.',
], L => p => [L.t(60, L.Y0 + 44, '$y$ = ln $x$', { size: 25 }), L.show(p, 1, L.t(60, L.Y0 + 94, '$e^y = x$', { size: 25, c: L.BLUE }), L.t(240, L.Y0 + 94, 'the same sentence, turned around', { size: 16, c: L.T2 })), L.show(p, 2, L.t(60, L.Y0 + 144, '$e^y · y′ = 1$', { size: 25, c: L.GREEN })), L.show(p, 3, L.t(60, L.Y0 + 198, '$y′ = 1/e^y = 1/x$', { size: 26, b: 1, c: L.RED }))]);
// ---------- 3.5 inverse functions ----------
A('uc3l5_mirror', 350, [
  'The curve $f(x) = x^3 + x$ at $(1, 2)$. Slope triangle: run $0.4$, rise $1.6$. The slope is $4$.',
  'Fold the picture along the line $y = x$. Every point swaps its two coordinates.',
  'The triangle has flipped: run $1.6$, rise $0.4$.',
  'The slope of the inverse at $(2, 1)$ is $0.4/1.6 = 1/4$. One over the old slope.',
], L => { const G = L.graph({ x: [-1.6, 4.2], y: [-1.6, 4.2], at: [30, 10, 322, 322], sx: 1, sy: 1 }), f = x => x * x * x + x, q = Array.from({ length: 61 }, (_, i) => { const x = -1 + i * 2.38 / 60; return [x, f(x)]; });
  return p => { const m = L.seg(p, 1), M = (x, y) => [L.lerp(x, y, m), L.lerp(y, x, m)], S = z => [G.X(z[0]), G.Y(z[1])], pl = (z, c, w) => h('polyline', { points: z.map(r => S(M(r[0], r[1])).join(',')).join(' '), fill: 'none', stroke: c, strokeWidth: w });
    return [G.axes(), L.ln(S([-1.4, -1.4]), S([4, 4]), L.T2, 1.3, '6 5'), h('g', { opacity: 0.35, key: 'o' }, h('polyline', { points: q.map(r => S(r).join(',')).join(' '), fill: 'none', stroke: L.BLUE, strokeWidth: 2 })), h('g', { key: 'c' }, pl(q, m > 0.5 ? L.GREEN : L.BLUE, 3)), h('g', { key: 'r' }, pl([[1, 2], [1.4, 2]], L.ORANGE, 4)), h('g', { key: 's' }, pl([[1.4, 2], [1.4, 3.6]], L.RED, 4)), L.dot(S(M(1, 2)), L.TX, 5), L.t(400, L.Y0 + 80, m < 0.5 ? '$f$ at $(1, 2)$' : 'inverse at $(2, 1)$', { size: 19, b: 1 }), L.t(400, L.Y0 + 116, 'orange: $0.4$', { size: 18, c: L.ORANGE }), L.t(400, L.Y0 + 144, 'red: $1.6$', { size: 18, c: L.RED }), L.t(400, L.Y0 + 186, m < 0.5 ? 'slope = red/orange = $4$' : '', { size: 19 }), L.show(p, 3, L.t(400, L.Y0 + 186, 'slope = orange/red = $1/4$', { size: 19, b: 1, c: L.GREEN }))]; }; });
A('uc3l5_table', 290, [
  '$f$ and $g$ are inverse functions. Find $g′(6)$, which is one over $f′(g(6))$.',
  'First $g(6)$: row $6$, column $g$. It is $2$.',
  'Now $f′$ needs the input $2$. Go to row $2$.',
  '$f′(2) = 3$. Turn it over: $g′(6) = 1/3$. The $−1/4$ in row $6$ was bait.',
], L => { const X = [80, 180, 280, 380], Y = [L.Y0 + 36, L.Y0 + 86, L.Y0 + 136], T = [['$x$', '$f(x)$', '$g(x)$', '$f′(x)$'], ['$2$', '$6$', '$−1$', '$3$'], ['$6$', '$9$', '$2$', '$−1/4$']];
  return p => { const on = (i, j) => (i === 2 && j === 0) ? L.ORANGE : (i === 2 && j === 2 && p >= 1) ? L.BLUE : (i === 1 && j === 0 && p >= 2) ? L.BLUE : (i === 1 && j === 3 && p >= 3) ? L.RED : null;
    return [...T.flatMap((r, i) => r.map((t, j) => h('g', { key: i + '-' + j }, h('rect', { x: X[j] - 50, y: Y[i] - 28, width: 100, height: 50, fill: on(i, j) ? on(i, j) + '33' : i === 0 ? '#88888822' : 'none', stroke: L.AX, strokeWidth: 1 }), L.t(X[j], Y[i] + 4, t, { a: 'middle', size: 20, c: on(i, j) || L.TX, b: on(i, j) ? 1 : 0 })))), L.t(460, L.Y0 + 60, '$g′(6)$ = 1 over $f′(g(6))$', { size: 17 }), L.show(p, 1, L.t(460, L.Y0 + 96, '$g(6) = 2$', { size: 18, c: L.BLUE })), L.show(p, 3, L.t(460, L.Y0 + 128, '$f′(2) = 3$', { size: 18, c: L.RED }), L.t(80, L.Y0 + 206, '$g′(6) = 1/3$', { size: 25, b: 1, c: L.GREEN }))]; }; });
// ---------- 3.6 inverse trig ----------
A('uc3l6_arcsin', 330, [
  'sin $y = x$: hypotenuse $1$, and the side opposite the angle $y$ has the length $x$. Here $x = 0.2$.',
  'Make $x = 0.6$. The third side is $√(1 − 0.36) = 0.8$, and the slope of arcsin is $1/0.8 = 1.25$.',
  '$x = 0.9$: the third side shrinks to $0.44$. One over it grows to $2.29$.',
  'Close to $x = 1$ the third side goes to $0$, and the slope grows without bound.',
], L => { const X = [0.2, 0.6, 0.9, 0.99], k = 250, x0 = 40, y0 = L.Y0 + 276;
  return p => { const i = Math.min(Math.floor(p), 2), x = L.lerp(X[i], X[i + 1], L.seg(p, i + 1)), c = Math.sqrt(1 - x * x), a = Math.asin(x), P = [x0 + k * c, y0 - k * x];
    return [L.ln([x0, y0], [x0 + k + 12, y0], L.AX, 1), h('path', { key: 'q', d: `M ${x0 + k} ${y0} A ${k} ${k} 0 0 0 ${x0} ${y0 - k}`, fill: 'none', stroke: L.AX, strokeWidth: 1, strokeDasharray: '4 5' }), L.ln([x0, y0], P, L.TX, 2.6), L.ln([P[0], y0], P, L.RED, 5), L.ln([x0, y0], [P[0], y0], L.BLUE, 5), h('path', { key: 'w', d: `M ${x0 + 44} ${y0} A 44 44 0 0 0 ${x0 + 44 * Math.cos(a)} ${y0 - 44 * Math.sin(a)}`, fill: 'none', stroke: L.TX, strokeWidth: 1.6 }), L.t(x0 + 58, y0 - 10, '$y$', { size: 18 }), L.t(360, L.Y0 + 70, `$x$ = ${L.num(x, 2)}`, { size: 20, c: L.RED, b: 1 }), L.t(360, L.Y0 + 106, `$√(1 − x^2)$ = ${L.num(c, 2)}`, { size: 20, c: L.BLUE, b: 1 }), L.t(360, L.Y0 + 150, `slope of arcsin: ${L.num(1 / c, 2)}`, { size: 20, b: 1, c: L.GREEN })]; }; });
A('uc3l6_chain', 290, [
  'Find the slope of $y$ = arctan$(2x)$ at $x = −2$. The derivative is $1/(1 + u^2)$ with $u$ for the inside, times the derivative of the inside.',
  'Inside: $2 · (−2) = −4$.',
  'Square the whole inside: $16$. So the outer part is $1/17$.',
  'Times the derivative of the inside, $2$: the slope is $2/17$.',
], L => p => [L.t(40, L.Y0 + 44, '$y$ = arctan($2x$),   $x = −2$', { size: 23 }), L.show(p, 1, L.t(40, L.Y0 + 96, 'inside:  $−4$', { size: 22, c: L.BLUE })), L.show(p, 2, L.t(40, L.Y0 + 144, 'outer part:  $1/(1 + 16) = 1/17$', { size: 22, c: L.RED })), L.show(p, 3, L.t(40, L.Y0 + 200, '$y′ = 1/17 · 2 = 2/17$', { size: 25, b: 1, c: L.GREEN }))]);
// ---------- 3.7 strategy ----------
A('uc3l7_sort', 330, [
  'Six functions. Where does each one go? Ask what you calculate last.',
  '$x^2$ sin $x$: the last step is "times". And $x^3 + e^x$: the last step is "plus".',
  'sin$(x^2)$: the last step is the sine. $(x + 1)/x^3$: the last step is "divided by".',
  '$(3x − 1)^7$ ends with a power, so it is a chain. $√x$ ln $x$ ends with "times".',
], L => { const B = [['sum', 88, L.ORANGE], ['product', 254, L.BLUE], ['quotient', 420, L.RED], ['chain', 586, L.GREEN]], F = [['$x^2$ sin $x$', 90, 30, 1, 0, 1], ['$x^3 + e^x$', 250, 30, 0, 0, 1], ['sin($x^2$)', 410, 30, 3, 0, 2], ['$(x + 1)/x^3$', 570, 30, 2, 0, 2], ['$(3x − 1)^7$', 170, 72, 3, 1, 3], ['$√x$ ln $x$', 490, 72, 1, 1, 3]];
  return p => [...B.map((b, i) => h('g', { key: 'b' + i }, h('rect', { x: b[1] - 76, y: L.Y0 + 130, width: 152, height: 128, rx: 8, fill: b[2] + '18', stroke: b[2], strokeWidth: 1.6 }), L.t(b[1], L.Y0 + 154, b[0], { a: 'middle', size: 17, b: 1, c: b[2] }))), ...F.map((f, i) => { const m = L.seg(p, f[5]), b = B[f[3]]; return h('g', { key: 'f' + i }, L.t(L.lerp(f[1], b[1], m), L.lerp(L.Y0 + f[2], L.Y0 + 194 + 40 * f[4], m), f[0], { a: 'middle', size: 21, c: m > 0.6 ? b[2] : L.TX })); })]; });
A('uc3l7_short', 300, [
  'Find the derivative of $(x^2 + 2x − 5)/x$. There is only one term below, so no quotient rule is needed.',
  'Divide each term by $x$.',
  'Simplify and write the last one as a power.',
  'Now every term is easy: $1 + 0 + 5x^{−2}$.',
], L => { const y1 = L.Y0 + 46, y2 = L.Y0 + 116, y3 = L.Y0 + 178, y4 = L.Y0 + 232, F = (x, y, a, k) => h('g', { key: k }, L.t(x, y - 12, a, { a: 'middle', size: 21 }), L.ln([x - 20, y - 4], [x + 20, y - 4], L.TX, 1.8), L.t(x, y + 18, '$x$', { a: 'middle', size: 21 }));
  return p => [L.t(140, y1 - 12, '$x^2 + 2x − 5$', { a: 'middle', size: 22 }), L.ln([72, y1 - 3], [208, y1 - 3], L.TX, 2), L.t(140, y1 + 20, '$x$', { a: 'middle', size: 22 }), L.show(p, 1, L.t(40, y2 + 3, '=', { size: 22 }), F(90, y2, '$x^2$', 'a'), L.t(128, y2 + 3, '+', { size: 22 }), F(174, y2, '$2x$', 'b'), L.t(212, y2 + 3, '−', { size: 22 }), F(258, y2, '$5$', 'c')), L.show(p, 2, L.t(40, y3, '=', { size: 22 }), L.t(90, y3, '$x$', { a: 'middle', size: 23 }), L.t(128, y3, '+', { size: 22 }), L.t(174, y3, '$2$', { a: 'middle', size: 23 }), L.t(212, y3, '−', { size: 22 }), L.t(240, y3, '$5x^{−1}$', { size: 23 })), L.show(p, 3, L.t(40, y4, 'derivative:', { size: 18, c: L.GREEN }), L.t(150, y4, '$1 + 0 + 5x^{−2} = 1 + 5/x^2$', { size: 24, b: 1, c: L.GREEN }))]; });
// ---------- 3.8 multiple rules ----------
A('uc3l8_onion', 320, [
  'sin$($ln$(x^2))$ has three layers: outside the sine, then ln, and $x^2$ in the middle.',
  'Outer layer: sine becomes cosine. What is inside stays untouched.',
  'Next layer: ln becomes $1$ over its inside. The inside is $x^2$.',
  'Last layer: $x^2$ becomes $2x$. Multiply all three factors.',
  'Simplify: $2x/x^2 = 2/x$.',
], L => { const cx = 150, cy = () => L.Y0 + 132, C = [[112, L.BLUE, 'sin( )', 92], [74, L.GREEN, 'ln( )', 54], [38, L.RED, '$x^2$', -6]];
  return p => [...C.map((c, i) => { const m = L.seg(p, i + 1); return h('g', { key: i, opacity: 1 - 0.8 * m }, h('circle', { cx, cy: cy(), r: c[0], fill: c[1] + '22', stroke: c[1], strokeWidth: 2 }), L.t(cx, cy() - c[3], c[2], { a: 'middle', size: 18, c: c[1] })); }), L.show(p, 1, L.t(310, L.Y0 + 62, 'cos(ln($x^2$))', { size: 23, c: L.BLUE })), L.show(p, 2, L.t(310, L.Y0 + 112, '·  $1/x^2$', { size: 23, c: L.GREEN })), L.show(p, 3, L.t(310, L.Y0 + 162, '·  $2x$', { size: 23, c: L.RED })), L.show(p, 4, L.t(310, L.Y0 + 222, '= $2/x$ · cos(ln($x^2$))', { size: 23, b: 1 }))]; });
A('uc3l8_plan', 320, [
  'Find the derivative of sin$(x^2)$ over $3x$. The last operation is "divided by": quotient rule.',
  'Write the frame of the rule. Leave boxes for the two derivatives.',
  'Fill the first box with the chain rule: cos$(x^2) · 2x$.',
  'Fill the second box: $3$.',
  'Multiply out and cancel the common factor $3$.',
], L => { const y = L.Y0 + 116, bx = (x, w, on, t, c, k) => h('g', { key: k }, h('rect', { x, y: y - 34, width: w, height: 32, rx: 5, fill: on ? c + '22' : 'none', stroke: c, strokeWidth: 1.6, strokeDasharray: on ? 'none' : '5 4' }), on ? L.t(x + w / 2, y - 11, t, { a: 'middle', size: 19, c }) : null);
  return p => [L.t(100, L.Y0 + 26, 'sin($x^2$)', { a: 'middle', size: 21 }), L.ln([56, L.Y0 + 34], [144, L.Y0 + 34], L.TX, 1.8), L.t(100, L.Y0 + 56, '$3x$', { a: 'middle', size: 21 }), L.show(p, 1, bx(40, 132, p >= 1.95, 'cos($x^2$) · $2x$', L.BLUE, 'a'), L.t(182, y - 11, '· $3x$  −  sin($x^2$) ·', { size: 20 }), bx(374, 46, p >= 2.95, '$3$', L.GREEN, 'b'), L.ln([36, y + 8], [430, y + 8], L.TX, 2), L.t(232, y + 34, '$(3x)^2 = 9x^2$', { a: 'middle', size: 21 })), L.show(p, 4, L.t(40, L.Y0 + 222, '=', { size: 23 }), L.t(190, L.Y0 + 206, '$2x^2$ cos($x^2$) − sin($x^2$)', { a: 'middle', size: 21, b: 1 }), L.ln([66, L.Y0 + 215], [314, L.Y0 + 215], L.TX, 2), L.t(190, L.Y0 + 240, '$3x^2$', { a: 'middle', size: 21, b: 1 }))]; });
// ---------- 3.9 second derivatives ----------
A('uc3l9_slope', 330, [
  'The curve $y = x^3/3 − x$ with a tangent line at $x = −2$. Its slope is $x^2 − 1 = 3$.',
  'Walk to $x = 0$. The slope falls from 3 to −1. The second derivative $2x$ is negative here.',
  'Walk on to $x = 2$. The slope rises again to 3. The second derivative is positive.',
], L => { const G = L.graph({ x: [-2.6, 2.6], y: [-2.4, 2.4], at: [20, L.Y0 + 6, 330, 240], sx: 1, sy: 1 }), f = x => x * x * x / 3 - x;
  return p => { const a = -2 + 2 * L.seg(p, 1) + 2 * L.seg(p, 2), m = a * a - 1, k = 2 * a, d = 1.1 / Math.sqrt(1 + m * m); return [G.axes(), G.f(f, L.BLUE, { w: 3 }), G.seg([a - d, f(a) - m * d], [a + d, f(a) + m * d], L.RED, 3), G.pt(a, f(a), L.RED), L.t(400, L.Y0 + 50, '$x$ = ' + L.num(a, 2), { size: 20 }), L.t(400, L.Y0 + 100, 'slope: ' + L.num(m, 2), { size: 20, c: L.RED, b: 1 }), L.t(400, L.Y0 + 150, 'second derivative: ' + L.num(k, 2), { size: 20, c: k < -0.005 ? L.PURPLE : L.GREEN, b: 1 }), L.t(400, L.Y0 + 190, k < -0.005 ? 'the slope is falling' : k > 0.005 ? 'the slope is rising' : 'turning point of the slope', { size: 17, c: L.T2 })]; }; });
A('uc3l9_implicit', 330, [
  'Known: $y^2 − x^2 = 9$ and its first derivative.',
  'Differentiate $x/y$ with the quotient rule. $y$ depends on $x$, so $dy/dx$ appears.',
  'Replace $dy/dx$ by $x/y$.',
  'Multiply the top and the bottom by $y$. Then use $y^2 − x^2 = 9$.',
], L => { const y = i => L.Y0 + 32 + i * 66, F = (x, yy, a, b, w, c) => L.frac(x, yy, a, b, { w, c, size: 21 });
  return p => [L.frac(66, y(0), '$dy$', '$dx$', { w: 34, c: L.RED, size: 21 }), L.t(98, y(0) + 6, '=', { size: 22 }), L.frac(136, y(0), '$x$', '$y$', { w: 26, c: L.RED, size: 21 }), L.show(p, 1, L.frac(66, y(1), '$d^2y$', '$dx^2$', { w: 44, size: 21 }), L.t(102, y(1) + 6, '=', { size: 22 }), F(236, y(1), p < 1.95 || p >= 1 ? '$y − x$ · $dy/dx$' : '', '$y^2$', 170), L.t(340, y(1) + 6, 'quotient rule', { size: 16, c: L.T2 })), L.show(p, 2, L.t(102, y(2) + 6, '=', { size: 22 }), F(236, y(2), '$y − x$ · $x/y$', '$y^2$', 170, L.RED), L.t(340, y(2) + 6, '$dy/dx$ replaced', { size: 16, c: L.RED })), L.show(p, 3, L.t(102, y(3) + 6, '=', { size: 22 }), F(196, y(3), '$y^2 − x^2$', '$y^3$', 100), L.t(268, y(3) + 6, '=', { size: 22 }), F(316, y(3), '$9$', '$y^3$', 40, L.GREEN))]; });
// ---------- 3.10 disguised derivatives ----------
A('uc3l10_unmask', 330, [
  'Below is a limit. Above is the definition of the derivative. Compare them piece by piece.',
  '$f(a + h)$ stands where $(2 + h)^4$ is. So $a = 2$ and $f(x) = x^4$.',
  'Test: $f(a)$ must be 16. And $2^4 = 16$. It fits.',
  'So the limit is $f′(2)$. With the power rule: $4 · 2^3 = 32$.',
], L => { const X = 200, y1 = L.Y0 + 50, y2 = L.Y0 + 140, hi = (x, y, w, c, on, k) => on ? h('rect', { key: k, x, y, width: w, height: 32, rx: 6, fill: c + '2a', stroke: c, strokeWidth: 1.6 }) : null;
  return p => [hi(108, y1 - 40, 84, L.BLUE, p >= 0.95, 'a'), hi(108, y2 - 40, 84, L.BLUE, p >= 0.95, 'b'), hi(218, y1 - 40, 56, L.ORANGE, p >= 1.95, 'c'), hi(218, y2 - 40, 56, L.ORANGE, p >= 1.95, 'd'), L.t(30, y1 + 6, 'lim', { size: 20 }), L.t(150, y1 - 17, '$f(a + h)$', { a: 'middle', size: 21 }), L.t(204, y1 - 17, '−', { a: 'middle', size: 21 }), L.t(246, y1 - 17, '$f(a)$', { a: 'middle', size: 21 }), L.ln([100, y1], [282, y1], L.TX, 2), L.t(191, y1 + 24, '$h$', { a: 'middle', size: 21 }), L.t(30, y2 + 6, 'lim', { size: 20 }), L.t(150, y2 - 17, '$(2 + h)^4$', { a: 'middle', size: 21 }), L.t(204, y2 - 17, '−', { a: 'middle', size: 21 }), L.t(246, y2 - 17, '$16$', { a: 'middle', size: 21 }), L.ln([100, y2], [282, y2], L.TX, 2), L.t(191, y2 + 24, '$h$', { a: 'middle', size: 21 }), L.show(p, 1, L.t(360, L.Y0 + 60, '$a = 2$,  $f(x) = x^4$', { size: 21, c: L.BLUE, b: 1 })), L.show(p, 2, L.t(360, L.Y0 + 100, '$f(2) = 16$  ✓', { size: 21, c: L.ORANGE, b: 1 })), L.show(p, 3, L.t(30, L.Y0 + 226, 'limit = $f′(2) = 4 · 2^3 = 32$', { size: 23, c: L.GREEN, b: 1 }))]; });
A('uc3l10_zoom', 330, [
  'The limit of $(3^h − 1)/h$ is the slope of $y = 3^x$ at 0. Start with $h = 1$.',
  '$h = 0.1$: the secant is almost the tangent line. Slope 1.1612.',
  '$h = 0.01$ gives 1.1047 and $h = 0.001$ gives 1.0992.',
  'The rule says: $f′(0) = 3^0 · $ ln $3$ = 1.0986. The table agrees.',
], L => { const G = L.graph({ x: [-1.4, 1.5], y: [-0.4, 3.6], at: [20, L.Y0 + 6, 300, 240], sx: 1, sy: 1 }), f = x => Math.pow(3, x);
  return p => { const q = p <= 1 ? 1 - 0.9 * Math.max(p, 0) : Math.max(0.001, 0.1 - 0.09 * Math.min(p - 1, 1)), m = (f(q) - 1) / q; return [G.axes(), G.f(f, L.BLUE, { w: 3 }), G.line(0, 1, m, L.ORANGE, 2.4), G.pt(0, 1, L.RED), q > 0.05 ? G.pt(q, f(q), L.ORANGE) : null, L.t(370, L.Y0 + 36, '$h$', { size: 18, c: L.T2 }), L.t(450, L.Y0 + 36, 'slope of the secant', { size: 18, c: L.T2 }), L.t(370, L.Y0 + 72, '1', { size: 20 }), L.t(450, L.Y0 + 72, '2.0000', { size: 20 }), L.show(p, 1, L.t(370, L.Y0 + 106, '0.1', { size: 20 }), L.t(450, L.Y0 + 106, '1.1612', { size: 20 })), L.show(p, 2, L.t(370, L.Y0 + 140, '0.01', { size: 20 }), L.t(450, L.Y0 + 140, '1.1047', { size: 20 }), L.t(370, L.Y0 + 174, '0.001', { size: 20 }), L.t(450, L.Y0 + 174, '1.0992', { size: 20 })), L.show(p, 3, L.t(370, L.Y0 + 222, 'ln 3 = 1.0986', { size: 22, b: 1, c: L.GREEN }))]; }; });
// ---------- 3.11 logarithmic differentiation ----------
A('uc3l11_method', 330, [
  '$y = x^x$ has the variable below and above. No rule fits.',
  'Take ln of both sides. The exponent $x$ comes down and becomes a factor.',
  'Differentiate both sides. Left: chain rule. Right: product rule.',
  'Multiply both sides by $y$.',
  'Put $x^x$ back in for $y$.',
], L => { const y = i => L.Y0 + 34 + i * 54, X = 230;
  return p => [L.t(X - 20, y(0), '$y$', { a: 'end', size: 24 }), L.t(X, y(0), '=', { a: 'middle', size: 22 }), L.t(X + 22, y(0), '$x^x$', { size: 26, b: 1, c: L.BLUE }), L.show(p, 1, L.t(X - 20, y(1), 'ln $y$', { a: 'end', size: 24 }), L.t(X, y(1), '=', { a: 'middle', size: 22 }), L.t(X + 22, y(1), '$x$ ln $x$', { size: 24, c: L.BLUE }), L.t(420, y(1), 'the exponent is a factor now', { size: 16, c: L.T2 })), L.show(p, 2, L.t(X - 20, y(2), '$1/y$ · $dy/dx$', { a: 'end', size: 24, c: L.RED }), L.t(X, y(2), '=', { a: 'middle', size: 22 }), L.t(X + 22, y(2), 'ln $x$ + 1', { size: 24, c: L.RED })), L.show(p, 3, L.t(X - 20, y(3), '$dy/dx$', { a: 'end', size: 24 }), L.t(X, y(3), '=', { a: 'middle', size: 22 }), L.t(X + 22, y(3), '$y$ (ln $x$ + 1)', { size: 24 })), L.show(p, 4, L.t(X, y(4), '=', { a: 'middle', size: 22 }), L.t(X + 22, y(4), '$x^x$ (ln $x$ + 1)', { size: 26, b: 1, c: L.GREEN }))]; });
A('uc3l11_sort', 330, [
  'Five powers. Where is the variable: below, above, or in both places?',
  '$x^7$: only below. Power rule.',
  '$7^x$ and $e^{5x}$: only above. Exponential rule.',
  '$x^{5x}$ and (sin $x$)$^x$: in both places. Take ln first.',
], L => { const B = [['only below', 'power rule', 110, L.BLUE], ['only above', 'exponential rule', 330, L.GREEN], ['both', 'ln first', 550, L.RED]], F = [['$x^7$', 80, 0, 0, 1], ['$x^{5x}$', 200, 2, 0, 3], ['$7^x$', 320, 1, 0, 2], ['(sin $x$)$^x$', 450, 2, 1, 3], ['$e^{5x}$', 570, 1, 1, 2]];
  return p => [...B.map((b, i) => h('g', { key: 'b' + i }, h('rect', { x: b[2] - 100, y: L.Y0 + 92, width: 200, height: 170, rx: 8, fill: b[3] + '18', stroke: b[3], strokeWidth: 1.6 }), L.t(b[2], L.Y0 + 116, b[0], { a: 'middle', size: 17, b: 1, c: b[3] }), L.t(b[2], L.Y0 + 138, b[1], { a: 'middle', size: 15, c: L.T2 }))), ...F.map((f, i) => { const m = L.seg(p, f[4]), b = B[f[2]]; return h('g', { key: 'f' + i }, L.t(L.lerp(f[1], b[2], m), L.lerp(L.Y0 + 46, L.Y0 + 184 + 48 * f[3], m), f[0], { a: 'middle', size: 25, c: m > 0.6 ? b[3] : L.TX })); })]; });
// ---------- 3.12 proofs ----------
A('uc3l12_cont', 330, [
  'The parabola $y = x^2$ at $c = 1$. The point $x = 2$ is one step away. Height difference: slope 3 times step 1.',
  'Come closer: $x = 1.5$. Slope 2.5 times step 0.5.',
  'Closer still: $x = 1.1$. The slope is 2.1, close to $f′(1) = 2$. The step is 0.1.',
  'The slope stays near 2 and the step goes to 0. So the product, the height difference, goes to 0.',
], L => { const G = L.graph({ x: [-0.3, 2.3], y: [-0.4, 4.6], at: [20, L.Y0 + 6, 300, 240], sx: 1, sy: 1 }), f = x => x * x;
  return p => { const s = p <= 1 ? 1 - 0.5 * p : p <= 2 ? 0.5 - 0.4 * (p - 1) : 0.1 - 0.09 * Math.min(p - 2, 1), a = 1 + s, m = 2 + s; return [G.axes(), G.f(f, L.BLUE, { a: 0, w: 3 }), G.seg([1, 1], [a, 1], L.ORANGE, 3), G.seg([a, 1], [a, f(a)], L.GREEN, 4), G.line(1, 1, m, L.RED, 1.8), G.pt(1, 1, L.TX), G.pt(a, f(a), L.TX), L.t(370, L.Y0 + 50, 'slope: ' + L.num(m, 2), { size: 21, c: L.RED }), L.t(370, L.Y0 + 92, 'step: ' + L.num(s, 2), { size: 21, c: L.ORANGE }), L.ln([370, L.Y0 + 108], [620, L.Y0 + 108], L.T2, 1.4), L.t(370, L.Y0 + 138, 'height difference: ' + L.num(m * s, 2), { size: 21, c: L.GREEN, b: 1 })]; }; });
A('uc3l12_chain', 330, [
  '$u = x^2$ and $y = u^3$ at $x = 1$. The chain rule predicts 2 · 3 = 6.',
  'Step $Δx = 0.1$: two quotients. Their product is the quotient for the whole function.',
  'Step 0.01: all three come closer.',
  'Step 0.001: nearly 2, nearly 3, nearly 6.',
], L => { const X = [100, 260, 420, 580], R = [['0.1', '2.1000', '3.6741', '7.7156'], ['0.01', '2.0100', '3.0607', '6.1520'], ['0.001', '2.0010', '3.0060', '6.0150']], C = [L.TX, L.BLUE, L.GREEN, L.RED], y = i => L.Y0 + 104 + i * 44;
  return p => [L.t(X[0], L.Y0 + 42, '$Δx$', { a: 'middle', size: 21 }), L.frac(X[1], L.Y0 + 36, '$Δu$', '$Δx$', { w: 40, c: L.BLUE, size: 20 }), L.t((X[1] + X[2]) / 2, L.Y0 + 42, '·', { a: 'middle', size: 24 }), L.frac(X[2], L.Y0 + 36, '$Δy$', '$Δu$', { w: 40, c: L.GREEN, size: 20 }), L.t((X[2] + X[3]) / 2, L.Y0 + 42, '=', { a: 'middle', size: 22 }), L.frac(X[3], L.Y0 + 36, '$Δy$', '$Δx$', { w: 40, c: L.RED, size: 20 }), L.ln([40, L.Y0 + 72], [640, L.Y0 + 72], L.T2, 1.4), ...R.map((r, i) => L.show(p, i + 1, ...r.map((v, j) => L.t(X[j], y(i), v, { a: 'middle', size: 21, c: C[j] })))), L.show(p, 3, L.t(X[0], y(3) + 4, 'limit', { a: 'middle', size: 20, b: 1 }), L.t(X[1], y(3) + 4, '2', { a: 'middle', size: 22, b: 1, c: L.BLUE }), L.t(X[2], y(3) + 4, '3', { a: 'middle', size: 22, b: 1, c: L.GREEN }), L.t(X[3], y(3) + 4, '6', { a: 'middle', size: 22, b: 1, c: L.RED }))]; });
