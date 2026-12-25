// Calculus 2, unit 2: step animations. at: [left, top (below the caption), width, height]
A('ud2l1_strips', 350, [
  'Left: four strips of width 0.5 under $2x · e^{−x²/2}$.',
  'First strip: from 0 to 0.5. For $u=x^2$ it goes from 0 to 0.25.',
  'Second strip: from 0.5 to 1. On the u-axis from 0.25 to 1.',
  'Third strip: from 1 to 2.25.',
  'Fourth strip: from 2.25 to 4. All areas are the same as before. Total 1.73.',
], L => { const f = x => 2 * x * Math.exp(-x * x / 2), g = u => Math.exp(-u / 2), G = L.graph({ x: [0, 2.3], y: [0, 1.45], at: [36, 6, 270, 230], sx: .5, sy: .5 }), Q = L.graph({ x: [0, 4.6], y: [0, 1.45], at: [380, 6, 340, 230], sx: 1, sy: .5, xl: 'u' }), C = [L.BLUE, L.GREEN, L.ORANGE, L.PURPLE];
  return p => [G.axes(), Q.axes(), ...C.map((c, i) => [G.area(f, .5 * i, .5 * i + .5, c, p >= i + 1 ? .12 : .4), L.show(p, i + 1, Q.area(g, (.5 * i) ** 2, (.5 * i + .5) ** 2, c, .4), L.t(400 + 80 * i, L.Y0 + 278, L.num(2 * (g(.25 * i * i) - g(.25 * (i + 1) * (i + 1))), 2), { size: 18, b: 1, c }))]), G.f(f, L.TX, { a: 0, b: 2.2, w: 2.8 }), Q.f(g, L.TX, { a: 0, b: 4.4, w: 2.8 })]; });
A('ud2l1_two', 330, [
  'The function has two layers: sine inside e, and $5x$ inside sine.',
  'First $u=5x$, so $dx=du/5$.',
  'Then $w=$ sin $u$, so $dw=$ cos $u$ $du$. The cosine is used up.',
  'Only $e^{-w}$ is left. Its integral is $-e^{-w}$. Now go back.',
], L => p => { const y = L.Y0 + 34, d = 72; return [L.frac(240, y, 'cos($5x$)', '$e^{sin 5x}$', { size: 22, w: 120 }), L.t(316, y + 7, '$dx$', { size: 22 }), L.show(p, 1, L.arr([90, y + 14], [90, y + d - 14], L.BLUE, 2.4), L.t(104, y + d / 2 + 5, '$u=5x$', { size: 18, b: 1, c: L.BLUE }), L.t(132, y + d + 7, '1/5 ·', { size: 19 }), L.frac(240, y + d, 'cos $u$', '$e^{sin u}$', { size: 22, w: 120, c: L.BLUE }), L.t(316, y + d + 7, '$du$', { size: 22 })), L.show(p, 2, L.arr([90, y + d + 14], [90, y + 2 * d - 14], L.ORANGE, 2.4), L.t(104, y + 1.5 * d + 5, '$w=$ sin $u$', { size: 18, b: 1, c: L.ORANGE }), L.t(196, y + 2 * d + 7, '1/5 · $e^{-w}$ $dw$', { size: 22, c: L.ORANGE })), L.show(p, 3, L.t(420, y + 2 * d + 7, '= −1/5 · $e^{-w}$', { size: 22, c: L.ORANGE, b: 1 }), L.arr([500, y + 2 * d - 20], [500, y + 32], L.GREEN, 2.6), L.t(420, y + 7, '−1/5 · $e^{-sin 5x}$ + $C$', { size: 21, b: 1, c: L.GREEN }))]; });
A('ud2l2_div', 420, [
  'Write $0x$ for the missing term. $x$ into $x^3$ goes $x^2$ times.',
  'Multiply back: $x^3-x^2$. Subtract: $2x^2-(-x^2)=3x^2$. Bring down $0x$.',
  '$x$ into $3x^2$ goes $3x$ times. Subtract $3x^2-3x$: $3x$ is left. Bring down $-4$.',
  '$x$ into $3x$ goes 3 times. Subtract $3x-3$: the rest is $-1$.',
], L => p => { const X = [250, 340, 430, 510], y = L.Y0 + 52, d = 33, r = (row, i, s, c) => L.t(X[i], y + d * row, s, { a: 'middle', size: 21, c }), ul = (row, a, b) => L.ln([X[a] - 38, y + d * row + 8], [X[b] + 34, y + d * row + 8], L.TX, 1.6);
  return [L.t(110, y, '$x-1$', { size: 21, b: 1 }), L.ln([190, y - 24], [190, y + 10], L.TX, 2), L.ln([190, y - 24], [560, y - 24], L.TX, 2), r(0, 0, '$x^3$'), r(0, 1, '$+2x^2$'), r(0, 2, '$+0x$'), r(0, 3, '$-4$'), r(-1.1, 1, '$x^2$', L.BLUE), L.show(p, 1, r(1, 0, '$x^3$', L.BLUE), r(1, 1, '$-x^2$', L.BLUE), ul(1, 0, 1), r(2, 1, '$3x^2$'), r(2, 2, '$+0x$')), L.show(p, 2, r(-1.1, 2, '$+3x$', L.GREEN), r(3, 1, '$3x^2$', L.GREEN), r(3, 2, '$-3x$', L.GREEN), ul(3, 1, 2), r(4, 2, '$3x$'), r(4, 3, '$-4$')), L.show(p, 3, r(-1.1, 3, '$+3$', L.ORANGE), r(5, 2, '$3x$', L.ORANGE), r(5, 3, '$-3$', L.ORANGE), ul(5, 2, 3), r(6, 3, '$-1$', L.RED), L.t(X[3] + 40, y + d * 6, 'rest', { size: 18, c: L.RED }))]; });
A('ud2l2_square', 335, [
  '$x^2+4x$: a square and a long strip of width 4.',
  'Cut the strip in half: two strips of width 2. Put one at the side, one on top.',
  'A corner of $2$ · $2=4$ is missing. Take it from the 13. Then 9 is left: $(x+2)^2+9$.',
], L => p => { const x0 = 60, y0 = L.Y0 + 230, a = 130, b = 40, m = L.ease(L.seg(p, 1)), S = (x, y, w, h, c, t) => L.box(x, y0 - y - h, w, h, { f: c, op: .3, c, r: 0, t, size: 18 });
  return [S(x0, 0, a, a, L.BLUE, '$x^2$'), S(x0 + a, 0, b, a, L.GREEN, m > .6 ? '$2x$' : ''), m < .02 ? S(x0 + a + b, 0, b, a, L.GREEN, '') : L.poly([[x0 + (1 - m) * (a + b), y0 - m * a], [x0 + (1 - m) * (a + b) + (1 - m) * b + m * a, y0 - m * a], [x0 + (1 - m) * (a + b) + (1 - m) * b + m * a, y0 - m * a - (1 - m) * a - m * b], [x0 + (1 - m) * (a + b), y0 - m * a - (1 - m) * a - m * b]], L.GREEN, .3, L.GREEN), m > .9 ? L.t(x0 + a / 2, y0 - a - b / 2 + 6, '$2x$', { a: 'middle', size: 18, b: 1 }) : null, m < .02 ? L.t(x0 + a + b, y0 + 24, '$4x$', { a: 'middle', size: 18 }) : null, L.show(p, 2, S(x0 + a, a, b, b, L.ORANGE, '4')), L.t(330, y0 - 150, '13 =', { size: 21 }), L.till(p, 2, L.box(390, y0 - 176, 270, 38, { f: L.T2, op: .12, t: '13', size: 18 })), L.show(p, 2, L.box(390, y0 - 176, 83, 38, { f: L.ORANGE, op: .35, c: L.ORANGE, t: '4', size: 18 }), L.box(473, y0 - 176, 187, 38, { f: L.PURPLE, op: .25, c: L.PURPLE, t: '9', size: 18 }), L.t(330, y0 - 80, '$x^2+4x+13=(x+2)^2+9$', { size: 22, b: 1 }))]; });
A('ud2l3_split', 300, [
  'Three sines. The power is odd.',
  'One sine steps aside. It will belong to $dx$.',
  'The other two become $1-$ cos² $x$.',
  '$u=$ cos $x$: the lonely sine and $dx$ are $-du$. Only powers of $u$ are left.',
], L => p => { const y = L.Y0 + 40, m = L.ease(L.seg(p, 1)), B = (x, y, w, t, c) => L.box(x, y, w, 44, { t, size: 19, f: c, op: .22, c }); return [B(120, y, 84, 'sin $x$', L.BLUE), B(212, y, 84, 'sin $x$', L.BLUE), B(304 + 120 * m, y, 84, 'sin $x$', L.ORANGE), L.t(404 + 120 * m, y + 29, '$dx$', { size: 21 }), L.show(p, 2, L.arr([208, y + 52], [208, y + 84], L.BLUE, 2.4), B(120, y + 92, 176, '$1-$ cos² $x$', L.BLUE)), L.show(p, 3, L.arr([466, y + 52], [466, y + 84], L.ORANGE, 2.4), B(424, y + 92, 84, '$-du$', L.ORANGE), L.arr([208, y + 144], [208, y + 162], L.BLUE, 2.4), L.t(208, y + 186, '$1-u^2$', { a: 'middle', size: 22, b: 1, c: L.BLUE }))]; });
A('ud2l3_half', 350, [
  'sin² $x$ from 0 to π.',
  'On top of it cos² $x$. Together they always reach the height 1.',
  'Both curves have the same shape, only shifted. So each has half of the area π: that is π/2.',
], L => { const s = x => Math.sin(x) ** 2, G = L.graph({ x: [0, 3.5], y: [0, 1.25], at: [40, 6, 430, 240], sy: .5, nox: 1 });
  return p => [G.axes(), G.area(s, 0, Math.PI, L.BLUE, .35), G.f(s, L.BLUE, { a: 0, b: Math.PI, w: 3 }), L.show(p, 1, G.area(x => 1, 0, Math.PI, L.ORANGE, .3, s), G.seg([0, 1], [Math.PI, 1], L.TX, 2.4), G.t(.12, .72, 'cos²', { size: 18, b: 1, c: L.ORANGE }), G.t(2.85, .72, 'cos²', { size: 18, b: 1, c: L.ORANGE })), G.t(1.57, .4, 'sin²', { a: 'middle', size: 18, b: 1, c: L.BLUE }), L.t(G.X(Math.PI), G.Y(0) + 19, 'π', { a: 'middle', size: 15 }), L.show(p, 2, L.t(500, L.Y0 + 90, 'blue: π/2 = 1.57', { size: 19, b: 1, c: L.BLUE }), L.t(500, L.Y0 + 122, 'orange: π/2 = 1.57', { size: 19, b: 1, c: L.ORANGE }))]; });
A('ud2l4_tri', 340, [
  'Hypotenuse 4, angle 0: $x=0$, and the root is 4.',
  'Angle 30°: $x=4$ sin 30° $=2$. The root is 4 cos 30° = 3.46.',
  'Angle 60°: $x=3.46$. The root is 2.',
  'Angle 90°: $x=4$. The root is 0. Always $x^2+$ root² $=16$.',
], L => { const x0 = 90, y0 = L.Y0 + 236, k = 54;
  return p => { const a = p * Math.PI / 6, x = 4 * Math.sin(a), c = 4 * Math.cos(a), P = [x0 + k * c, y0 - k * x], arc = []; for (let i = 0; i <= 20; i++) { const b = a * i / 20; arc.push((i ? 'L' : 'M') + (x0 + 38 * Math.cos(b)).toFixed(1) + ' ' + (y0 - 38 * Math.sin(b)).toFixed(1)); }
    return [L.poly([[x0, y0], [P[0], y0], P], L.BLUE, .08), L.ln([x0, y0], P, L.TX, 3.4), L.ln([x0, y0], [P[0], y0], L.GREEN, 5), L.ln([P[0], y0], P, L.RED, 5), h('path', { d: arc.join(' '), fill: 'none', stroke: L.ORANGE, strokeWidth: 2.4 }), L.t(x0 + k * c / 2 - 12, y0 - k * x / 2 - 10, '4', { size: 19, b: 1, a: 'end' }), L.t(400, L.Y0 + 60, 'angle ' + L.num(a * 180 / Math.PI, 0) + '°', { size: 20, b: 1, c: L.ORANGE }), L.t(400, L.Y0 + 100, '$x=4$ sin θ = ' + L.num(x, 2), { size: 20, b: 1, c: L.RED }), L.t(400, L.Y0 + 140, 'root = 4 cos θ = ' + L.num(c, 2), { size: 20, b: 1, c: L.GREEN })]; }; });
A('ud2l4_sector', 385, [
  'The quarter circle with radius 4. The edge is at $x=1$.',
  '$x=2$: angle 30°. Sector 4.19, triangle 3.46, together 7.65.',
  '$x=3.2$: the triangle is still 3.84. The sector is larger now.',
  '$x=4$: the triangle is gone. The sector is the quarter circle, 4π = 12.57.',
], L => { const G = L.graph({ x: [0, 4.6], y: [0, 4.4], at: [50, 6, 300, 287], sx: 1, sy: 1 }), W = [1, 2, 3.2, 4];
  return p => { const i = Math.min(2, Math.floor(p)), x = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), y = Math.sqrt(Math.max(0, 16 - x * x)), t = Math.asin(Math.min(1, x / 4)), S = [G.P(0, 0)]; for (let j = 0; j <= 40; j++) { const b = Math.PI / 2 - t * j / 40; S.push(G.P(4 * Math.cos(b), 4 * Math.sin(b))); }
    return [G.axes(), L.poly(S, L.ORANGE, .4, L.ORANGE), L.poly([G.P(0, 0), G.P(x, 0), G.P(x, y)], L.BLUE, .35, L.BLUE), G.f(u => Math.sqrt(Math.max(0, 16 - u * u)), L.TX, { a: 0, b: 4, w: 2.8, n: 400 }), G.pt(x, y, L.RED, null, { r: 6 }), L.t(400, L.Y0 + 70, '$x=' + L.num(x, 1) + '$', { size: 20, b: 1 }), L.t(400, L.Y0 + 106, 'sector 8θ = ' + L.num(8 * t, 2), { size: 19, b: 1, c: L.ORANGE }), L.t(400, L.Y0 + 140, 'triangle = ' + L.num(x * y / 2, 2), { size: 19, b: 1, c: L.BLUE }), L.t(400, L.Y0 + 178, 'together ' + L.num(8 * t + x * y / 2, 2), { size: 20, b: 1 })]; }; });
A('ud2l5_rect', 350, [
  'The rectangle with the sides $u$ and $v$. Its area is $u · v$.',
  'The curve cuts it into two parts.',
  'Take away the lower part, the integral of $v$ $du$.',
  'What is left is the integral of $u$ $dv$: rectangle minus lower part.',
], L => { const f = u => .4 + 2.6 * Math.pow(u / 4, 1.7), G = L.graph({ x: [0, 4.7], y: [0, 3.6], at: [50, 6, 360, 250], xl: 'u', yl: 'v', nox: 1, noy: 1 }), U = [...Array(41)].map((_, i) => i / 10);
  return p => { const k = L.seg(p, 2); return [G.axes(), L.till(p, 1, L.poly([G.P(0, 0), G.P(4, 0), G.P(4, 3), G.P(0, 3)], L.GREEN, .25)), L.show(p, 1, L.poly([...U.map(u => G.P(u, f(u))), G.P(0, 3)], L.BLUE, .35), h('g', { transform: 'translate(' + (k * 60).toFixed(1) + ' ' + (k * 30).toFixed(1) + ')', opacity: 1 - .75 * k }, L.poly([...U.map(u => G.P(u, f(u))), G.P(4, 0), G.P(0, 0)], L.ORANGE, .4), G.t(2.7, .55, '∫ $v$ $du$', { size: 20, b: 1, c: L.ORANGE })), G.f(f, L.TX, { a: 0, b: 4, w: 3 }), G.t(.7, 2.1, '∫ $u$ $dv$', { size: 20, b: 1, c: L.BLUE })), L.poly([G.P(0, 0), G.P(4, 0), G.P(4, 3), G.P(0, 3)], L.BLUE, 0, L.TX), L.t(G.X(4), G.Y(0) + 20, '$u$', { a: 'middle', size: 17 }), L.t(G.X(0) - 10, G.Y(3) + 5, '$v$', { a: 'end', size: 17 }), L.show(p, 3, L.t(450, L.Y0 + 100, '∫ $u$ $dv$ = $uv$ − ∫ $v$ $du$', { size: 21, b: 1 }))]; }; });
A('ud2l5_tab', 365, [
  'Left: differentiate until 0. Right: integrate just as often.',
  'First diagonal, sign +: $x^2$ · sin $x$.',
  'Second diagonal, sign −: $-2x$ · (−cos $x$) $=2x$ cos $x$.',
  'Third diagonal, sign +: 2 · (−sin $x$). Add all three and $C$.',
], L => p => { const y = i => L.Y0 + 34 + 52 * i, a = ['$x^2$', '$2x$', '2', '0'], b = ['cos $x$', 'sin $x$', '−cos $x$', '−sin $x$'], s = ['+', '−', '+'], C = [L.BLUE, L.ORANGE, L.GREEN], T = ['$x^2$ sin $x$', '+ $2x$ cos $x$', '− 2 sin $x$'];
  return [...a.map((t, i) => [L.t(150, y(i) + 6, t, { a: 'middle', size: 22 }), L.t(330, y(i) + 6, b[i], { a: 'middle', size: 22 })]), ...s.map((q, i) => [L.t(82, y(i) + 7, q, { a: 'middle', size: 24, b: 1, c: C[i] }), L.show(p, i + 1, L.arr([180, y(i) + 6], [278, y(i + 1) - 4], C[i], 3), L.t(440, y(i) + 32, T[i], { size: 22, b: 1, c: C[i] }))]), L.show(p, 3, L.t(440, y(3) + 24, '+ $C$', { size: 22, b: 1 }))]; });
A('ud2l6_cover', 330, [
  'We look for $A$ over $x-1$ and $B$ over $x+2$.',
  'Cover $x-1$. Put its zero $x=1$ into the rest: 6/3 = 2. That is $A$.',
  'Cover $x+2$. Put its zero $x=-2$ into the rest: −9/−3 = 3. That is $B$.',
], L => p => { const y = L.Y0 + 60, a = p > .5 && p < 1.5, b = p >= 1.5, cv = (x, w, c) => L.box(x, y + 10, w, 34, { f: c, op: .92, c, r: 5 }); return [L.t(200, y - 12, '$5x+1$', { a: 'middle', size: 25 }), L.ln([90, y], [310, y], L.TX, 2.2), L.t(200, y + 34, '$(x-1)(x+2)$', { a: 'middle', size: 25 }), a ? cv(131, 66, L.ORANGE) : null, b ? cv(203, 68, L.GREEN) : null, L.t(330, y + 8, '=', { size: 25 }), L.frac(420, y, p >= .99 ? '2' : '$A$', '$x-1$', { size: 25, c: L.ORANGE }), L.t(478, y + 8, '+', { size: 25 }), L.frac(550, y, p >= 1.99 ? '3' : '$B$', '$x+2$', { size: 25, c: L.GREEN }), a ? L.t(90, y + 100, '$x=1$:  (5 · 1 + 1) / (1 + 2) = 6/3 = 2', { size: 21, b: 1, c: L.ORANGE }) : null, b ? L.t(90, y + 100, '$x=-2$:  (−10 + 1) / (−2 − 1) = −9/−3 = 3', { size: 21, b: 1, c: L.GREEN }) : null]; });
A('ud2l6_logit', 360, [
  '$p=0.5$: odds 1 to 1. The logit is ln 1 = 0.',
  '$p=0.9$: odds 9 to 1. The logit is ln 9 = 2.20.',
  '$p=0.99$: odds 99 to 1. The logit is ln 99 = 4.60. A small step of $p$, a large step of the logit.',
], L => { const f = q => Math.log(q / (1 - q)), G = L.graph({ x: [0, 1.1], y: [-5, 5.4], at: [50, 6, 400, 250], sx: .5, sy: 2, xl: 'p', yl: 'logit' }), W = [.5, .9, .99];
  return p => { const i = Math.min(1, Math.floor(p)), q = L.lerp(W[i], W[i + 1], Math.min(1, p - i)); return [G.axes(), G.vl(1), G.f(f, L.BLUE, { a: .007, b: .993, w: 3, n: 600 }), G.seg([q, 0], [q, f(q)], L.RED, 2.4), G.pt(q, f(q), L.RED, null, { r: 6 }), L.t(490, L.Y0 + 70, '$p=' + L.num(q, 2) + '$', { size: 20, b: 1 }), L.t(490, L.Y0 + 104, 'odds ' + L.num(q / (1 - q), 1), { size: 19 }), L.t(490, L.Y0 + 140, 'logit ' + L.num(f(q), 2), { size: 20, b: 1, c: L.RED })]; }; });
A('ud2l7_run', 365, [
  '$b=1$: no area yet.',
  '$b=3$: 0.67 on the left, 1.10 on the right.',
  '$b=8$: 0.88 and 2.08.',
  '$b=20$: 0.95 and 3.00. Left: close to 1, never above. Right: it goes on without end.',
], L => { const f = x => 1 / x / x, g = x => 1 / x, G = L.graph({ x: [0, 21], y: [0, 1.3], at: [40, 6, 310, 170], sx: 5, sy: .5 }), Q = L.graph({ x: [0, 21], y: [0, 1.3], at: [410, 6, 310, 170], sx: 5, sy: .5 }), W = [1, 3, 8, 20];
  return p => { const i = Math.min(2, Math.floor(p)), b = L.lerp(W[i], W[i + 1], Math.min(1, p - i)), y = L.Y0 + 222, z = 92; return [G.axes(), G.area(f, 1, b, L.BLUE, .35), G.f(f, L.BLUE, { a: .88, b: 20.6, w: 2.8, n: 400 }), Q.axes(), Q.area(g, 1, b, L.RED, .35), Q.f(g, L.RED, { a: .77, b: 20.6, w: 2.8, n: 400 }), L.t(200, L.Y0 + 26, '$1/x^2$', { size: 19, b: 1, c: L.BLUE }), L.t(570, L.Y0 + 26, '$1/x$', { size: 19, b: 1, c: L.RED }), L.box(40, y, z * (1 - 1 / b) + .1, 26, { f: L.BLUE, op: .5, c: L.BLUE, r: 0 }), L.ln([40 + z, y - 8], [40 + z, y + 34], L.TX, 1.8, { d: 1 }), L.t(40 + z + 8, y + 19, L.num(1 - 1 / b, 2), { size: 18, b: 1, c: L.BLUE }), L.box(410, y, z * Math.log(b) + .1, 26, { f: L.RED, op: .45, c: L.RED, r: 0 }), L.t(418 + z * Math.log(b), y + 19, L.num(Math.log(b), 2), { size: 18, b: 1, c: L.RED })]; }; });
A('ud2l7_mean', 350, [
  'The survival curve starts at 1: everybody is alive.',
  'After 5 years the area is 3.16.',
  'After 10 years: 4.32.',
  'After 25 years: 4.97. The limit is 5: the mean survival time in years.',
], L => { const f = t => Math.exp(-.2 * t), S = t => 5 * (1 - f(t)), G = L.graph({ x: [0, 28], y: [0, 1.2], at: [44, 6, 440, 240], sx: 5, sy: .5, xl: 't', yl: 'S' }), W = [0, 5, 10, 25];
  return p => { const i = Math.min(2, Math.floor(p)), t = L.lerp(W[i], W[i + 1], Math.min(1, p - i)); return [G.axes(), G.area(f, 0, t, L.BLUE, .32), G.f(f, L.BLUE, { a: 0, b: 27, w: 3 }), G.seg([t, 0], [t, f(t)], L.RED, 2.6), L.show(p, 3, L.poly([G.P(0, 0), G.P(0, 1), G.P(5, 1), G.P(5, 0)], L.ORANGE, .12, L.ORANGE), G.t(5.4, .93, 'the same area: 5 · 1', { size: 17, c: L.ORANGE })), L.t(530, L.Y0 + 90, 'to $t=' + L.num(t, 0) + '$', { size: 19 }), L.t(530, L.Y0 + 126, 'area ' + L.num(S(t), 2), { size: 21, b: 1, c: L.BLUE })]; }; });
A('ud2l2_shift', 330, [
  'The table hill $\\frac{1}{1+w^2}$. The area under all of it is $\\pi$.',
  '$\\frac{1}{x^2+9}$: three times as wide, nine times lower. The area is $\\frac{\\pi}{3}$.',
  '$\\frac{1}{(x+2)^2+9}$: moved 2 to the left. The area stays $\\frac{\\pi}{3}$. That is the factor $\\frac13$.',
], L => { const G = L.graph({ x: [-10, 8], y: [0, 1.15], at: [30, 10, 500, 215], sx: 2, sy: .5 });
  return p => { const a = p < 1 ? L.lerp(1, 3, p) : 3, s = p < 1 ? 0 : L.lerp(0, 2, Math.min(1, p - 1)), f = x => 1 / ((x + s) * (x + s) + a * a); return [G.axes(), G.area(f, -10, 8, p < .5 ? L.BLUE : L.ORANGE, .3), G.f(x => 1 / (1 + x * x), L.MU, { a: -10, b: 8, w: 1.8 }), G.f(f, p < .5 ? L.BLUE : L.ORANGE, { a: -10, b: 8, w: 3 }), L.t(400, L.Y0 + 50, '$a=' + L.num(a, 1) + '$', { size: 20, b: 1 }), L.t(400, L.Y0 + 82, 'area $\\pi$/' + L.num(a, 1), { size: 18 })]; }; });
A('ud2l3_four', 330, [
  'Start with the mean: the height $\\frac38$.',
  'Add $-\\frac12\\cos2x$. Now the hills are at the right places, but the valleys go below 0.',
  'Add $\\frac18\\cos4x$. The sum is exactly $\\sin^4x$.',
], L => { const G = L.graph({ x: [0, 6.4], y: [-.3, 1.15], at: [30, 10, 600, 250], sx: 1, sy: .5 });
  return p => { const a = Math.min(1, p), b = Math.max(0, Math.min(1, p - 1)), f = x => .375 - a * .5 * Math.cos(2 * x) + b * .125 * Math.cos(4 * x); return [G.axes(), G.f(x => Math.sin(x) ** 4, L.MU, { a: 0, b: 6.28, w: 6 }), G.f(f, L.BLUE, { a: 0, b: 6.28, w: 3 }), G.hl(.375, L.ORANGE)]; }; });
A('ud2l5_solve', 300, [
  '$I$ is the integral you look for. After two rounds it stands on both sides.',
  'Add $I$ on both sides. On the left there are two of them.',
  'Divide by 2. Done, without a last integral.',
], L => p => { const y = L.Y0 + 90, a = Math.max(0, Math.min(1, p)), b = Math.max(0, Math.min(1, p - 1));
  return [L.box(60, y - 40, 70, 70, { c: L.BLUE, a: .25 }), L.t(95, y, '$I$', { size: 28, c: L.BLUE }), L.t(170, y, '$=$', { size: 26 }), L.t(350, y, '$e^x\\sin x-e^x\\cos x$', { size: 26 }), a < 1 ? L.t(L.lerp(540, 95, a), y + 60 * Math.sin(a * 3.14) + (a > 0 ? 70 * a : 0), a > 0 ? '$+\\,I$' : '$-\\,I$', { size: 28, c: L.RED }) : '', a >= 1 && b < .5 ? L.t(95, y + 70, '$2I=e^x(\\sin x-\\cos x)$', { size: 24, a: 'start' }) : '', b >= .5 ? L.t(95, y + 70, '$I=\\frac{1}{2}e^x(\\sin x-\\cos x)+C$', { size: 24, a: 'start', c: L.GREEN }) : '']; });
A('ud2l6_sum', 330, [
  'The curve $\\frac1p$. It is big when $p$ is close to 0.',
  'Put $\\frac{1}{1-p}$ on top of it. That one is big when $p$ is close to 1.',
  'The sum is $\\frac{1}{p(1-p)}$. Lowest in the middle, at $p=0.5$: the value is 4.',
], L => { const G = L.graph({ x: [0, 1.05], y: [0, 12], at: [30, 10, 560, 250], sx: .5, sy: 4, xl: 'p' });
  return p => { const b = Math.max(0, Math.min(1, p)), f = x => 1 / x, g = x => 1 / x + b / (1 - x); return [G.axes(), G.area(f, .09, .97, L.BLUE, .2), G.f(f, L.BLUE, { a: .085, b: .97, w: 2.4 }), b > 0 ? G.f(g, L.ORANGE, { a: .095, b: .9, w: 3 }) : '', p > 1.5 ? G.pt(.5, 4, L.RED) : '']; }; });
A('ud2l7_spike', 330, [
  'The fence stands at $a=4$. The area from 4 to 9 is $12-4\\sqrt4=4$.',
  '$a=1$: the area is $12-4=8$.',
  '$a=0.01$: the spike is high, but thin. The area is $12-0.4=11.6$. It gets as close to 12 as you like.',
], L => { const G = L.graph({ x: [0, 9.6], y: [0, 6], at: [30, 10, 560, 230], sx: 1, sy: 1 }), f = x => 2 / Math.sqrt(x);
  return p => { const a = p < 1 ? L.lerp(4, 1, p) : L.lerp(1, .01, Math.min(1, p - 1)); return [G.axes(), G.area(f, Math.max(a, .112), 9, L.GREEN, .3), a < .112 ? G.area(() => 6, a, .112, L.GREEN, .3) : '', G.f(f, L.BLUE, { a: .112, b: 9.5, w: 3 }), G.vl(a, L.RED), L.t(400, L.Y0 + 60, '$a=' + L.num(a, 2) + '$', { size: 20, c: L.RED }), L.t(400, L.Y0 + 92, 'area $=' + L.num(12 - 4 * Math.sqrt(a), 2) + '$', { size: 20, b: 1 })]; }; });
A('ud2l1_five', 330, [
  'The integral. Look for an inside whose derivative also stands there.',
  'The inside is $u=x^3+4$.',
  'Its derivative is $3x^2$. So $x^2\\,dx=\\frac13\\,du$.',
  'Replace everything. No $x$ is left.',
  'Integrate in $u$.',
  'Put $x^3+4$ back in.',
], L => { const T = [['$\\int x^2\\,(x^3+4)^5\\,dx$', L.TX], ['$u=x^3+4$', L.BLUE], ['$du=3x^2\\,dx$', L.ORANGE], ['$\\int u^5\\cdot\\frac13\\,du$', L.TX], ['$\\frac{u^6}{18}$', L.TX], ['$\\frac{(x^3+4)^6}{18}+C$', L.GREEN]], X = [30, 330, 330, 30, 30, 30], Y = [46, 46, 92, 116, 186, 256];
  return p => T.map((s, i) => L.show(i, p, [L.t(X[i], L.Y0 + Y[i], s[0], { size: 25, c: s[1], a: 'start', b: Math.round(p) === i ? 1 : 0 }), i > 2 ? L.arr(16, L.Y0 + Y[i] - 62, 16, L.Y0 + Y[i] - 14, L.MU) : null])); });
A('ud2l4_move', 330, [
  '$y=\\sqrt{9-x^2}$: half a circle with radius 3 around the origin. Area $\\frac{9\\pi}{2}$.',
  'Put $x-4$ in place of $x$: the half circle moves 4 to the right.',
  'Now it goes from 1 to 7: $y=\\sqrt{9-(x-4)^2}=\\sqrt{8x-x^2-7}$. The area is the same.',
], L => { const G = L.graph({ x: [-3.6, 8], y: [0, 3.6], at: [30, 10, 600, 200], sx: 1, sy: 1 });
  return p => { const s = L.lerp(0, 4, Math.min(1, p)), f = x => Math.sqrt(Math.max(0, 9 - (x - s) * (x - s))); return [G.axes(), G.area(f, s - 3, s + 3, L.BLUE, .25), G.f(f, L.BLUE, { a: s - 3, b: s + 3, w: 3 }), G.pt(s, 0, L.RED), L.t(330, L.Y0 + 250, 'middle at $x=' + L.num(s, 1) + '$', { size: 20, b: 1 })]; }; });
A('ud2l4_tank', 350, [
  'Empty.',
  'Half a meter: a quarter of the height, $19.6\\%$ of the oil.',
  'One meter: exactly half.',
  '1.5 meters: $80.4\\%$.',
  'Full: 2 meters.',
], L => { const G = L.graph({ x: [-1.1, 1.1], y: [-1.1, 1.1], at: [14, 6, 300, 300], nox: 1, noy: 1 }), K = L.graph({ x: [0, 2.3], y: [0, 1.15], at: [370, 20, 255, 270], sx: .5, sy: .5, xl: 'height', yl: 'share' }), S = h => { const y = Math.max(-1, Math.min(1, h - 1)); return (Math.asin(y) + y * Math.sqrt(1 - y * y) + Math.PI / 2) / Math.PI; };
  return p => { const h = p / 2, y = h - 1, a = Math.asin(Math.max(-1, Math.min(1, y))), q = [], c = []; for (let i = 0; i <= 40; i++) { const u = -Math.PI - a + (2 * a + Math.PI) * i / 40; q.push(G.P(Math.cos(u), Math.sin(u))); } for (let i = 0; i <= 72; i++) c.push([Math.cos(i * Math.PI / 36), Math.sin(i * Math.PI / 36)]);
    return [h > .01 ? L.poly(q, { fill: L.ORANGE, op: .45 }) : null, ...c.slice(1).map((z, i) => G.seg(c[i], z, L.TX, 3)), K.axes(), h > .01 ? K.f(S, L.ORANGE, { a: 0, b: h, w: 3.5 }) : null, K.pt(h, S(h), L.RED, null, { r: 6 }), L.t(500, L.Y0 + 315, L.num(100 * S(h), 1) + ' %', { size: 21, b: 1, c: L.RED })]; }; });
