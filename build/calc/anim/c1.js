// ---------- 1.1 what a limit is ----------
A('uc1l1_close', 290, [
  'Here is $f(x) = (x^2 - 9)/(x - 3)$: the line $y = x + 3$ with a hole at $x = 3$. The limit never looks at the hole itself.',
  'Start at $x = 1.5$ and slide toward $3$ from the left. The output climbs toward $6$.',
  'Now start at $x = 4.5$ and slide toward $3$ from the right. The output drops toward $6$.',
  'Both sides close in on the same number. So the limit of $f(x)$ as $x$ approaches $3$ is $6$, although $f(3)$ does not exist.',
], L => { const G = L.graph({ x: [0, 5.5], y: [0, 8.8], at: [40, 14, 330, 250] }), f = x => x + 3;
  return p => { const a = L.lerp(1.5, 2.999, L.seg(p, 1)), b = L.lerp(4.5, 3.001, L.seg(p, 2));
    const ball = (x, c) => [G.seg([x, 0], [x, f(x)], c, 1.5, 1), G.seg([0, f(x)], [x, f(x)], L.RED, 1.5, 1), G.pt(x, 0, c), G.pt(0, f(x), L.RED), G.pt(x, f(x), L.TX, '', { r: 4 })];
    return [G.axes(), G.f(f, L.TX), G.pt(3, 6, L.TX, '', { hole: 1 }),
      L.show(p, 1, ...ball(a, L.BLUE), L.t(420, L.Y0 + 60, `from the left:  $x$ = ${L.num(a, 3)}`, { c: L.BLUE }), L.t(420, L.Y0 + 86, `$f(x)$ = ${L.num(f(a), 3)}`, { c: L.RED })),
      L.show(p, 2, ...ball(b, L.BLUE), L.t(420, L.Y0 + 130, `from the right:  $x$ = ${L.num(b, 3)}`, { c: L.BLUE }), L.t(420, L.Y0 + 156, `$f(x)$ = ${L.num(f(b), 3)}`, { c: L.RED })),
      L.show(p, 3, G.hl(6, L.GREEN, { w: 2 }), L.t(420, L.Y0 + 206, 'both close in on $6$', { c: L.GREEN, b: 1, size: 19 }))]; }; });
A('uc1l1_jump', 250, [
  'Postage: $1$ dollar up to $30$ grams, $1.75$ dollars above $30$ grams. What is the limit of the price as the weight approaches $30$?',
  'From the left the weight grows toward $30$. The price stays at $1$ the whole way.',
  'From the right the weight shrinks toward $30$. The price stays at $1.75$ the whole way.',
  'The two sides stay $0.75$ apart, however close they come. No single number works, so the limit does not exist.',
], L => { const G = L.graph({ x: [0, 55], y: [0, 2.2], at: [50, 14, 360, 200], sx: 10, sy: 1, xl: 'grams', yl: 'price' });
  return p => { const a = L.lerp(8, 29.99, L.seg(p, 1)), b = L.lerp(50, 30.01, L.seg(p, 2));
    return [G.axes(), G.seg([0, 1], [30, 1], L.BLUE, 3), G.seg([30.7, 1.75], [52, 1.75], L.RED, 3), G.pt(30, 1, L.BLUE), G.pt(30, 1.75, L.RED, '', { hole: 1 }),
      L.show(p, 1, G.pt(a, 1, L.BLUE, '', { r: 8 }), L.t(470, L.Y0 + 60, `${L.num(a, 2)} grams: $1$ dollar`, { c: L.BLUE })),
      L.show(p, 2, G.pt(b, 1.75, L.RED, '', { r: 8 }), L.t(470, L.Y0 + 95, `${L.num(b, 2)} grams: $1.75$ dollars`, { c: L.RED })),
      L.show(p, 3, G.arr([30, 1.1], [30, 1.66], L.ORANGE, 3), G.arr([30, 1.6], [30, 1.09], L.ORANGE, 3), L.t(470, L.Y0 + 145, 'the gap never closes', { c: L.ORANGE, b: 1 }), L.t(470, L.Y0 + 172, 'no limit at $30$', { b: 1 }))]; }; });
A('uc1l1_speed', 300, [
  'A ball has fallen $d = 5t^2$ meters after $t$ seconds. How fast is it at the moment $t = 2$? Take a stretch of time after $2$ and divide.',
  'From $t = 2$ to $t = 3$: $25$ meters in $1$ second. The average speed is the slope of the red line.',
  'Make the stretch shorter. The far end slides down the curve, and the slope drops: $22.5$ at $h = 0.5$.',
  'Shorter still. The speed is $20 + 5h$, and with $h$ near $0$ it is near $20$.',
  'With $h = 0$ there would be no line at all, only $0/0$. The limit is $20$ meters per second: the speed at that moment.',
], L => { const G = L.graph({ x: [0, 3.5], y: [0, 58], at: [40, 14, 350, 260], xl: 't', yl: 'd', sx: 1, sy: 10 }), f = t => 5 * t * t;
  return p => { const h1 = p <= 1 ? 1 : p <= 2 ? L.lerp(1, 0.5, L.seg(p, 2)) : L.lerp(0.5, 0.01, L.seg(p, 3)), m = 20 + 5 * h1;
    return [G.axes(), G.f(f, L.BLUE), G.pt(2, 20, L.TX, '$(2, 20)$', { a: 'end', dx: -10 }),
      L.show(p, 1, G.line(2, 20, m, L.RED, 2.6), G.pt(2 + h1, f(2 + h1), L.RED), G.seg([2, 20], [2 + h1, 20], L.T2, 1.4, 1), G.seg([2 + h1, 20], [2 + h1, f(2 + h1)], L.T2, 1.4, 1),
        L.t(485, L.Y0 + 60, `$h$ = ${L.num(h1, 2)} s`, { size: 19 }), L.t(440, L.Y0 + 90, `distance = ${L.num(f(2 + h1) - 20, 4)} m`, { size: 19 }), L.t(440, L.Y0 + 120, `average speed = ${L.num(m, 2)} m/s`, { size: 19, c: L.RED })),
      L.show(p, 4, L.t(440, L.Y0 + 180, 'closes in on $20$ m/s', { size: 20, c: L.GREEN, b: 1 }))]; }; });
// ---------- 1.2 reading limits from a graph ----------
H('G2', (L, at) => { const G = L.graph({ x: [-4.3, 7.4], y: [-2, 8.4], at: at || [24, 14, 400, 290], sx: 1, sy: 2, grid: 1 }), q = x => 2.5 + 1.5 / (5 - x);
  G.g = x => x < -1 ? x + 5 : x <= 2 ? 3 - x : x < 5 ? q(x) : x - 6;
  G.all = c => [G.vl(5), G.f(x => x + 5, c, { a: -4, b: -1.1 }), G.f(x => 3 - x, c, { a: -0.9, b: 2 }), G.f(q, c, { a: 2.1, b: 4.8 }), G.f(x => x - 6, c, { a: 5.1, b: 7 }), G.pt(-1, 4, c, '', { hole: 1 }), G.pt(-1, 2, c), G.pt(2, 1, c), G.pt(2, 3, c, '', { hole: 1 }), G.pt(5, -1, c, '', { hole: 1 })];
  return G; });
A('uc1l2_walk', 320, [
  'The graph of $g$ has a jump at $x = 2$. What height does it head for there?',
  'From the left, $x → 2^-$: walk along the lower piece. The height drops toward $1$.',
  'From the right, $x → 2^+$: walk along the upper piece. The height drops toward $3$.',
  'The one-sided limits are $1$ and $3$. They differ, so the two-sided limit at $2$ does not exist.',
], L => { const G = G2(L); return p => { const a = L.lerp(-0.6, 1.99, L.seg(p, 1)), b = L.lerp(4.3, 2.01, L.seg(p, 2));
  const w = (x, c) => [G.seg([x, 0], [x, G.g(x)], c, 1.4, 1), G.seg([0, G.g(x)], [x, G.g(x)], c, 1.4, 1), G.pt(x, G.g(x), c, '', { r: 7 }), G.pt(0, G.g(x), c)];
  return [G.axes(), ...G.all(L.BLUE), L.show(p, 1, ...w(a, L.GREEN), L.t(465, L.Y0 + 60, `$x$ = ${L.num(a, 2)}`, { size: 19, c: L.GREEN }), L.t(465, L.Y0 + 86, `$g(x)$ = ${L.num(G.g(a), 2)}`, { size: 19, c: L.GREEN })),
    L.show(p, 2, ...w(b, L.RED), L.t(465, L.Y0 + 130, `$x$ = ${L.num(b, 2)}`, { size: 19, c: L.RED }), L.t(465, L.Y0 + 156, `$g(x)$ = ${L.num(G.g(b), 2)}`, { size: 19, c: L.RED })),
    L.show(p, 3, L.t(465, L.Y0 + 206, 'left: $1$, right: $3$', { b: 1 }), L.t(465, L.Y0 + 232, 'no limit at $2$', { b: 1 }))]; }; });
A('uc1l2_blow', 300, [
  'The graph of $y = 1/(x - 2)^2$. Does it head for some height at $x = 2$? Try a ceiling at $100$.',
  'At $x = 1.8$ the height is $25$. At $x = 1.9$ it is $100$: the ceiling is reached.',
  'Raise the ceiling to $10000$. At $x = 1.99$ the curve reaches that too.',
  'Whatever ceiling you pick, the curve goes through it. The heights are unbounded, so the limit does not exist.',
], L => { const f = x => 1 / (x - 2) ** 2; return p => { const top = p <= 1 ? 120 : 120 * Math.pow(100, L.seg(p, 2)), G = L.graph({ x: [0, 4], y: [0, top], at: [70, 14, 330, 262], sx: 1 });
  const x = p <= 1 ? L.lerp(1, 1.9, L.seg(p, 1)) : 2 - 0.1 * Math.pow(0.1, L.seg(p, 2)), ceil = p <= 1 ? 100 : 100 * Math.pow(100, L.seg(p, 2));
  return [G.axes(), G.vl(2), G.f(f, L.BLUE, { a: 0, b: 1.9995, n: 1600 }), G.f(f, L.BLUE, { a: 2.0005, b: 4, n: 1600 }), G.hl(ceil, L.ORANGE, { w: 2 }), L.t(G.X(4) + 6, G.Y(ceil) - 6, `ceiling ${L.num(ceil, 0)}`, { c: L.ORANGE, size: 15, a: 'end' }),
    G.pt(x, f(x), L.RED), L.t(465, L.Y0 + 80, `$x$ = ${L.num(x, 3)}`, { size: 19 }), L.t(465, L.Y0 + 108, `height = ${L.num(f(x), 0)}`, { size: 19, c: L.RED }), L.show(p, 3, L.t(465, L.Y0 + 160, 'unbounded: no limit', { b: 1 }))]; }; });
A('uc1l2_check', 320, [
  'Four statements about $g$. True or false? Look at the place each one names, and at nothing else.',
  '$\\lim$ at $2$ from the left is $1$: true. The lower piece heads for $1$.',
  '$\\lim$ at $-1$ is $2$: false. The curve heads for $4$. The dot at height $2$ is the value.',
  '$\\lim$ at $5$ from the right is $-1$: true. The other side runs away, but the statement does not ask about it.',
  '$\\lim$ at $2$ exists: false. The left side heads for $1$ and the right side for $3$.',
].map(s => s.replace('$\\lim$', 'Limit')), L => { const G = G2(L, [24, 14, 370, 290]); const S = ['limit at $2^-$ is $1$', 'limit at $-1$ is $2$', 'limit at $5^+$ is $-1$', 'limit at $2$ exists'], T = [1, 0, 1, 0];
  const hi = [[G.f(x => 3 - x, L.GREEN, { a: -0.9, b: 2, w: 5 }), G.pt(2, 1, L.GREEN, '', { r: 8 })], [G.f(x => x + 5, L.RED, { a: -4, b: -1.1, w: 5 }), G.f(x => 3 - x, L.RED, { a: -0.9, b: 2, w: 5 }), G.pt(-1, 4, L.RED, '', { hole: 1 })], [G.f(x => x - 6, L.GREEN, { a: 5.1, b: 7, w: 5 })], [G.pt(2, 1, L.RED, '', { r: 8 }), G.pt(2, 3, L.RED, '', { r: 8 })]];
  return p => [G.axes(), ...G.all(L.BLUE), ...hi.map((h0, i) => L.only(p, i + 1, ...h0)), ...S.map((s, i) => L.t(425, L.Y0 + 60 + i * 52, s, { size: 18 })), ...S.map((s, i) => L.show(p, i + 1, L.t(425, L.Y0 + 82 + i * 52, T[i] ? 'true' : 'false', { size: 18, b: 1, c: T[i] ? L.GREEN : L.RED })))]; });
// ---------- 1.3 tables ----------
A('uc1l3_table', 300, [
  'What does $f(x) = (√(x + 5) − 3)/(x − 4)$ head for at $x = 4$? Fill in a table, from both sides.',
  'Distance $0.1$: the inputs are $3.9$ and $4.1$.',
  'Distance $0.01$, ten times closer: $3.99$ and $4.01$. The outputs move toward each other.',
  'Distance $0.001$: the outputs are $0.16667$ and $0.16666$. The digits $0.1666$ no longer change.',
  'The limit is about $0.1667$. As a fraction: $1/6$.',
], L => { const f = x => (Math.sqrt(x + 5) - 3) / (x - 4), G = L.graph({ x: [3.86, 4.14], y: [0.1658, 0.1676], at: [390, 14, 260, 240], sx: 0.1, sy: 0.0005 });
  const R = [[3.9, 1], [3.99, 2], [3.999, 3], [4, 0], [4.001, 3], [4.01, 2], [4.1, 1]];
  return p => [L.box(24, L.Y0 + 20, 250, 256, { c: L.AX }), L.ln([150, L.Y0 + 20], [150, L.Y0 + 276], L.AX, 1.2), L.t(87, L.Y0 + 44, '$x$', { a: 'middle', b: 1 }), L.t(212, L.Y0 + 44, '$f(x)$', { a: 'middle', b: 1 }),
    ...R.map(([x, m], i) => [L.ln([24, L.Y0 + 54 + i * 32], [274, L.Y0 + 54 + i * 32], L.AX, 0.8), L.t(87, L.Y0 + 76 + i * 32, String(x), { a: 'middle' }), m ? L.show(p, m, L.t(212, L.Y0 + 76 + i * 32, L.num(f(x), 5), { a: 'middle', c: m === 3 ? L.RED : L.TX, b: m === 3 })) : L.t(212, L.Y0 + 76 + i * 32, 'undefined', { a: 'middle', c: L.T2, size: 15 })]).flat(),
    G.axes(), G.f(f, L.BLUE, { a: 3.86, b: 3.9995 }), G.f(f, L.BLUE, { a: 4.0005, b: 4.14 }), L.show(p, 4, G.hl(1 / 6, L.RED, { w: 2 })), G.pt(4, 1 / 6, L.TX, '', { hole: 1 }), ...R.filter(r => r[1]).map(([x, m]) => L.show(p, m, G.pt(x, f(x), m === 3 ? L.RED : L.TX, '', { r: 5 })))]; });
A('uc1l3_ends', 250, [
  'Three tables for a limit at $a$. The left column is the same each time: $1.9, 1.99, 1.999$ closes in on $2$.',
  'First table: from the right $2.1, 2.01, 2.001$. Both sides close in on $2$, so the limit is $2$.',
  'Second table: from the right $5.1, 5.01, 5.001$. The sides disagree: no limit.',
  'Third table: from the right $50, 500, 5000$. These close in on nothing, they are unbounded: no limit.',
], L => p => { const T = [['2.1', '2.01', '2.001', 'limit $2$', L.GREEN], ['5.1', '5.01', '5.001', 'no limit', L.RED], ['50', '500', '5000', 'no limit', L.RED]], out = [];
  T.forEach((t, i) => { const X = 20 + i * 220; out.push(L.box(X, L.Y0 + 20, 196, 170, { c: L.AX }), L.ln([X + 98, L.Y0 + 20], [X + 98, L.Y0 + 190], L.AX, 1.2), L.t(X + 49, L.Y0 + 46, 'left', { a: 'middle', c: L.BLUE, b: 1 }), L.t(X + 147, L.Y0 + 46, 'right', { a: 'middle', c: L.PURPLE, b: 1 }),
    ...['1.9', '1.99', '1.999'].map((s, j) => L.t(X + 49, L.Y0 + 86 + j * 38, s, { a: 'middle', c: L.BLUE, size: 19 })), ...t.slice(0, 3).map((s, j) => { const q = L.till(p, 0) || L.D ? Math.min(1, Math.max(0, (p - i) * 3 - j)) : 1; return q > 0 ? L.t(X + 147, L.Y0 + 86 + j * 38, s, { a: 'middle', c: L.PURPLE, size: 19, op: q }) : null; }),
    L.show(p, i + 1, L.t(X + 98, L.Y0 + 222, t[3], { a: 'middle', b: 1, c: t[4], size: 20 }))); });
  return out; });
A('uc1l3_round', 280, [
  '$q(x) = (√(x^2 + 16) − 4)/x^2$ has the limit $0.125$ at $0$. A computer tries closer and closer inputs.',
  'From $0.1$ down to $0.00001$ all is well: the outputs sit on $0.125$.',
  'At $0.000001$ the output is $0.1243$, and at $0.0000001$ it is $0.0888$. Digits are being cut off.',
  'At $0.00000001$ the computer sees $√(16) − 4 = 0$ on top and answers $0$. The limit is still $0.125$.',
], L => { const q = x => (Math.sqrt(x * x + 16) - 4) / (x * x), G = L.graph({ x: [0, 8.8], y: [0, 0.16], at: [60, 14, 380, 230], sx: 1, nox: 1, sy: 0.05, xl: 'closer', yl: 'q' });
  return p => { const n = p <= 1 ? Math.max(1, Math.floor(1 + 4.01 * p)) : p <= 2 ? 5 + Math.floor((p - 1) * 2.01) : p < 2.6 ? 7 : 8;
    return [G.axes(), G.hl(0.125, L.RED, { w: 2 }), L.t(G.X(0) - 8, G.Y(0.125) + 5, '0.125', { a: 'end', size: 12, c: L.RED }), ...Array.from({ length: 8 }, (_, i) => L.t(G.X(i + 1), G.Y(0) + 18, '$10^{-' + (i + 1) + '}$', { a: 'middle', size: 13, c: L.T2 })),
      ...Array.from({ length: n }, (_, i) => G.pt(i + 1, q(10 ** -(i + 1)), i < 5 ? L.BLUE : L.ORANGE)), L.t(490, L.Y0 + 90, `$x$ = $10^{-${n}}$`, { size: 19 }), L.t(490, L.Y0 + 120, `$q(x)$ = ${L.num(q(10 ** -n), 5)}`, { size: 19, c: n < 6 ? L.BLUE : L.ORANGE, b: 1 })]; }; });
// ---------- 1.4 epsilon and delta ----------
H('BANDS', (L, G, c, d, l, e) => [L.poly([[G.X(c - d), G.Y(G.y0)], [G.X(c + d), G.Y(G.y0)], [G.X(c + d), G.Y(G.y1)], [G.X(c - d), G.Y(G.y1)]], L.GRAY, 0.3), L.poly([[G.X(G.x0), G.Y(l - e)], [G.X(G.x1), G.Y(l - e)], [G.X(G.x1), G.Y(l + e)], [G.X(G.x0), G.Y(l + e)]], L.GREEN, 0.25)]);
A('uc1l4_game', 310, [
  'Claim: the limit of $2x − 1$ at $3$ is $5$. Round one. Demand: outputs within $ε = 1$ of $5$ (green).',
  'Your answer: inputs within $δ = 0.5$ of $3$ (gray). Inside the gray band the line stays in the green band. Won.',
  'Round two: $ε = 0.5$. The old answer is too wide. $δ = 0.25$ wins.',
  'Round three: $ε = 0.2$. The answer $δ = 0.1$ wins.',
  'You can always answer with $δ = ε/2$, whatever $ε$ is. That proves the limit.',
], L => { const G = Object.assign(L.graph({ x: [1.8, 4.2], y: [3, 7], at: [40, 14, 360, 270], sx: 0.5, sy: 1 }), { x0: 1.8, x1: 4.2, y0: 3, y1: 7 }), f = x => 2 * x - 1;
  return p => { const e = p <= 1 ? 1 : p <= 2 ? L.lerp(1, 0.5, L.seg(p, 2)) : L.lerp(0.5, 0.2, L.seg(p, 3)), d = p <= 1 ? 0.5 * L.fade(p, 1) : p <= 2 ? L.lerp(0.5, 0.25, L.seg(p, 2)) : L.lerp(0.25, 0.1, L.seg(p, 3));
    return [...BANDS(L, G, 3, d, 5, e), G.axes(), G.f(f, L.BLUE), G.f(f, L.RED, { a: 3 - d, b: 3 + d, w: 5 }), G.pt(3, 5, L.TX), L.t(450, L.Y0 + 70, `demand $ε$ = ${L.num(e, 2)}`, { size: 19, c: L.GREEN }), L.show(p, 1, L.t(450, L.Y0 + 104, `answer $δ$ = ${L.num(d, 2)}`, { size: 19 }), L.t(450, L.Y0 + 150, `inputs ${L.num(3 - d, 2)} to ${L.num(3 + d, 2)}`, { c: L.T2 }), L.t(450, L.Y0 + 176, `outputs ${L.num(5 - 2 * d, 2)} to ${L.num(5 + 2 * d, 2)}`, { c: L.RED })), L.show(p, 4, L.t(450, L.Y0 + 226, '$δ = ε/2$', { size: 22, b: 1 }))]; }; });
A('uc1l4_curve', 310, [
  'Now $f(x) = x^2$ with the limit $9$ at $3$. Demand: $ε = 2.8$. Answer: $δ = ε/7 = 0.4$.',
  'Demand $ε = 1.4$, answer $δ = 0.2$. The curve stays inside.',
  'Demand $ε = 0.7$, answer $δ = 0.1$. Inputs from $2.9$ to $3.1$ give outputs from $8.41$ to $9.61$.',
  'The curve is steeper on the right, so the right edge comes closest to the green border. The $7$ in $ε/7$ leaves room for that.',
], L => { const G = Object.assign(L.graph({ x: [2.4, 3.6], y: [5.5, 12.5], at: [40, 14, 360, 270], sx: 0.2, sy: 1 }), { x0: 2.4, x1: 3.6, y0: 5.5, y1: 12.5 }), f = x => x * x;
  return p => { const e = p <= 1 ? L.lerp(2.8, 1.4, L.seg(p, 1)) : L.lerp(1.4, 0.7, L.seg(p, 2)), d = e / 7;
    return [...BANDS(L, G, 3, d, 9, e), G.axes(), G.f(f, L.BLUE), G.f(f, L.RED, { a: 3 - d, b: 3 + d, w: 5 }), G.pt(3, 9, L.TX), L.t(450, L.Y0 + 70, `$ε$ = ${L.num(e, 2)}`, { size: 19, c: L.GREEN }), L.t(450, L.Y0 + 100, `$δ$ = $ε/7$ = ${L.num(d, 2)}`, { size: 19 }), L.t(450, L.Y0 + 146, `inputs ${L.num(3 - d, 2)} to ${L.num(3 + d, 2)}`, { c: L.T2 }), L.t(450, L.Y0 + 172, `outputs ${L.num(f(3 - d), 2)} to ${L.num(f(3 + d), 2)}`, { c: L.RED }), L.t(450, L.Y0 + 198, `allowed ${L.num(9 - e, 2)} to ${L.num(9 + e, 2)}`, { c: L.GREEN })]; }; });
A('uc1l4_lose', 270, [
  'This function is $1$ on the left of $0$ and $3$ on the right. Someone claims: the limit at $0$ is $1$. Demand $ε = 0.5$.',
  'Try $δ = 1.5$. The band holds inputs on the right, and their outputs are $3$, far outside the green band.',
  'Try $δ = 0.5$, then $δ = 0.1$. There are still inputs on the right side of $0$ in the band.',
  'No $δ$ works for $ε = 0.5$. So $1$ is not the limit, and by the same argument no other number is.',
], L => { const G = Object.assign(L.graph({ x: [-2.5, 2.5], y: [0, 4], at: [30, 14, 380, 230], sx: 1, sy: 1 }), { x0: -2.5, x1: 2.5, y0: 0, y1: 4 });
  return p => { const d = p <= 1 ? 1.5 * L.fade(p, 1) : L.lerp(1.5, 0.1, L.seg(p, 2));
    return [...BANDS(L, G, 0, d, 1, 0.5), G.axes(), G.seg([-2.5, 1], [0, 1], L.BLUE, 3), G.seg([0, 3], [2.5, 3], L.BLUE, 3), L.show(p, 1, G.seg([-d, 1], [0, 1], L.GREEN, 6), G.seg([0, 3], [d, 3], L.RED, 6)), G.pt(0, 1, L.BLUE, '', { hole: 1 }), G.pt(0, 3, L.BLUE, '', { hole: 1 }), L.show(p, 1, L.t(450, L.Y0 + 80, `$δ$ = ${L.num(d, 2)}`, { size: 19 }), L.t(450, L.Y0 + 112, 'left: outputs $1$, inside', { c: L.GREEN }), L.t(450, L.Y0 + 138, 'right: outputs $3$, outside', { c: L.RED })), L.show(p, 3, L.t(450, L.Y0 + 186, 'no answer for $ε = 0.5$', { b: 1 }))]; }; });
// ---------- 1.5 calculating with limits ----------
A('uc1l5_sum', 280, [
  'Two functions that jump at $x = 1$. The bars show $f(x)$, $g(x)$ and their sum. Start at $x = −1$.',
  'From the left: $f(x)$ climbs toward $3$ and $g(x)$ falls toward $1$. The sum stays at $4$.',
  'Now start at $x = 3$ and come from the right: $f(x)$ climbs toward $1$, $g(x)$ falls toward $3$. The sum is $4$ again.',
  'At $x = 1$ neither $f$ nor $g$ has a limit. The sum has the limit $4$ from both sides.',
], L => { const G = L.graph({ x: [-1.6, 3.6], y: [-1.4, 5.4], at: [20, 14, 330, 250], sx: 1, sy: 1 }), f = x => x < 1 ? x + 2 : 2 - x, g = x => x < 1 ? 2 - x : x + 2;
  return p => { const x = p <= 1 ? L.lerp(-1, 0.99, L.seg(p, 1)) : L.lerp(3, 1.01, L.seg(p, 2)), bar = (i, v, c, n) => { const X = 420 + i * 90, y0 = L.Y0 + 214, u = 34; return [L.box(X, v >= 0 ? y0 - v * u : y0, 46, Math.abs(v) * u, { f: c, op: 0.35, c, r: 2 }), L.t(X + 23, v >= 0 ? y0 - v * u - 8 : y0 + Math.abs(v) * u + 18, L.num(v, 2), { a: 'middle', c, b: 1 }), L.t(X + 23, L.Y0 + 262, n, { a: 'middle', c })]; };
    return [G.axes(), G.f(x => x + 2, L.BLUE, { a: -1.6, b: 0.94 }), G.f(x => 2 - x, L.BLUE, { a: 1, b: 3.4 }), G.f(x => 2 - x, L.RED, { a: -1.6, b: 1 }), G.f(x => x + 2, L.RED, { a: 1.06, b: 3.4 }), G.vl(x, L.T2), G.pt(1, 3, L.PURPLE, '', { hole: 1 }), G.pt(1, 1, L.PURPLE), G.pt(x, f(x), L.BLUE, '', { r: 7 }), G.pt(x, g(x), L.RED, '', { r: 7 }), L.t(420, L.Y0 + 26, `$x$ = ${L.num(x, 2)}`, { size: 19 }), L.ln([405, L.Y0 + 214], [660, L.Y0 + 214], L.AX, 1.4), ...bar(0, f(x), L.BLUE, '$f(x)$'), ...bar(1, g(x), L.RED, '$g(x)$'), ...bar(2, f(x) + g(x), L.PURPLE, 'sum')]; }; });
H('PAIR', (L, a, b) => [L.graph({ ...a, at: [30, 14, 270, 230] }), L.graph({ ...b, at: [370, 14, 260, 230] })]);
A('uc1l5_chain', 280, [
  'Find the limit of $h(k(x))$ as $x$ approaches $3$. Left: the inside $k$. Right: the outside $h$.',
  'Start with the inside. As $x$ slides to $3$, the height $k(x)$ slides to $2$. The hole at $x = 3$ does not matter.',
  'Carry the height $2$ over: it is now an input, on the horizontal axis of $h$.',
  'At the input $2$ the curve of $h$ has the height $5$. So the limit is $5$. The number $3$ was used only on the left graph.',
], L => { const [K, H1] = PAIR(L, { x: [0, 5.2], y: [0, 6], sx: 1, sy: 1, yl: 'k' }, { x: [0, 5.2], y: [0, 6], sx: 1, sy: 1, xl: 'u', yl: 'h' }), k = x => 0.5 * x + 0.5, h = u => 5 - 0.6 * (u - 2) ** 2 + 0.35 * (u - 2);
  return p => { const x = L.lerp(0.4, 2.98, L.seg(p, 1)), u = k(x), m = L.seg(p, 2);
    return [K.axes(), K.f(k, L.BLUE), K.pt(3, 2, L.BLUE, '', { hole: 1 }), H1.axes(), H1.f(h, L.GREEN), K.seg([x, 0], [x, u], L.T2, 1.4, 1), K.seg([0, u], [x, u], L.RED, 1.8, 1), K.pt(x, 0, L.TX), K.pt(0, u, L.RED), L.show(p, 2, L.dot([L.lerp(K.X(0), H1.X(2), m), L.lerp(K.Y(2), H1.Y(0), m) - Math.sin(Math.PI * m) * 60], L.RED, 7)), L.show(p, 3, H1.seg([2, 0], [2, 5], L.RED, 1.8, 1), H1.seg([0, 5], [2, 5], L.GREEN, 1.8, 1), H1.pt(2, 5, L.GREEN, '$(2, 5)$'), H1.pt(0, 5, L.GREEN)), L.t(120, L.Y0 + 276, `$x$ = ${L.num(x, 2)}, $k(x)$ = ${L.num(u, 2)}`, { size: 16 })]; }; });
A('uc1l5_above', 280, [
  'The inside is $k(x) = 2 + (x − 1)^2$. The outside $h$ jumps at the input $2$, from $4$ to $7$. What happens as $x$ approaches $1$?',
  'From the left: $k(x)$ comes down to $2$ from above. So the input of $h$ comes to $2$ from the right.',
  'From the right: $k(x)$ comes down to $2$ from above again. The input of $h$ again comes from the right.',
  'Both times $h$ heads for $7$. The limit is $7$. The left piece of $h$ is never used.',
], L => { const [K, H1] = PAIR(L, { x: [-1, 3], y: [0, 6], sx: 1, sy: 1, yl: 'k' }, { x: [0, 5.2], y: [0, 9], sx: 1, sy: 1, xl: 'u', yl: 'h' }), k = x => 2 + (x - 1) ** 2;
  return p => { const x = p <= 1 ? L.lerp(-0.6, 0.97, L.seg(p, 1)) : L.lerp(2.6, 1.03, L.seg(p, 2)), u = k(x);
    return [K.axes(), K.f(k, L.BLUE), K.hl(2), H1.axes(), H1.f(u => 2.8 + 0.6 * u, L.GRAY, { a: 0, b: 1.94 }), H1.f(u => 7 + 0.5 * (u - 2), L.GREEN, { a: 2.06, b: 5.2 }), H1.pt(2, 4, L.GRAY, '', { hole: 1 }), H1.pt(2, 7, L.GREEN, '', { hole: 1 }), K.pt(x, u, L.RED, '', { r: 7 }), K.pt(-1 + 1, u, L.RED), H1.pt(u, 0, L.RED), H1.seg([u, 0], [u, 7 + 0.5 * (u - 2)], L.RED, 1.5, 1), H1.pt(u, 7 + 0.5 * (u - 2), L.GREEN, '', { r: 7 }), L.t(100, L.Y0 + 276, `$x$ = ${L.num(x, 2)}, $k(x)$ = ${L.num(u, 2)}`, { size: 16 }), L.t(430, L.Y0 + 276, `$h$ = ${L.num(7 + 0.5 * (u - 2), 2)}`, { size: 16, c: L.GREEN })]; }; });
// ---------- 1.6 substitution ----------
A('uc1l6_three', 290, [
  'Three fractions, one target: $x = 2$. Slide the input toward $2$ from the right and read the outputs.',
  'First: the output heads for $0.75$. Substitution gives $3/4$, a number. That is the limit.',
  'Second: the output runs away. Substitution gives $3/0$: no limit.',
  'Third: the output heads for $3$, but substitution gives $0/0$. That form does not tell you the limit. Algebra will.',
], L => { const at = i => [40 + i * 214, 14, 170, 190], Gs = [L.graph({ x: [0, 4.2], y: [0, 1.5], at: at(0), sx: 1, sy: 0.5 }), L.graph({ x: [0, 4.2], y: [-30, 60], at: at(1), sx: 1, sy: 20 }), L.graph({ x: [0, 4.2], y: [0, 5.2], at: at(2), sx: 1, sy: 1 })], F = [x => (x + 1) / (x + 2), x => (x + 1) / (x - 2), x => x + 1], C = [L.BLUE, L.RED, L.GREEN], S = ['$3/4$', '$3/0$', '$0/0$'], V = ['limit $0.75$', 'no limit', 'limit $3$'];
  return p => Gs.map((G, i) => { const x = L.lerp(3.8, i === 1 ? 2.01 : 2.001, L.seg(p, i + 1)), y = F[i](x); return h('g', { key: i }, G.axes(), i === 1 ? G.vl(2) : null, G.f(F[i], C[i], { a: 0, b: i ? 1.98 : 4.2 }), i ? G.f(F[i], C[i], { a: 2.03, b: 4.2 }) : null, i === 2 ? G.pt(2, 3, C[2], '', { hole: 1 }) : null, y < 60 ? G.pt(x, y, L.TX) : null,
    L.t(26 + i * 218, L.Y0 + 232, `$x$ = ${L.num(x, 3)}`, { size: 15, c: L.T2 }), L.t(26 + i * 218, L.Y0 + 253, `output ${L.num(y, i === 1 ? 0 : 3)}`, { size: 16, c: C[i], b: 1 }), L.show(p, i + 1, L.t(26 + i * 218, L.Y0 + 278, S[i] + ': ' + V[i], { size: 16 }))); }); });
A('uc1l6_piece', 300, [
  'Left of $2$ the rule is $x^2 − 1$. From $2$ on the rule is $c − 2x$. With $c = 5$ the pieces do not meet.',
  'The left piece heads for $3$. The right piece starts at $5 − 4 = 1$. Gap: $2$. No limit at $2$.',
  'Raise $c$. The right piece moves up, and the gap closes.',
  'At $c = 7$ the right piece starts at $7 − 4 = 3$. Both sides head for $3$: the limit is $3$.',
], L => { const G = L.graph({ x: [-1.6, 4.4], y: [-2.4, 5.4], at: [24, 14, 370, 270], sx: 1, sy: 1 });
  return p => { const c = L.lerp(5, 7, L.seg(p, 2)), r = c - 4; return [G.axes(), G.f(x => x * x - 1, L.BLUE, { a: -1.6, b: 2 }), G.f(x => c - 2 * x, L.RED, { a: 2, b: 4.4 }), G.pt(2, 3, L.BLUE, '', { hole: 1 }), G.pt(2, r, L.RED), r < 2.6 ? L.show(p, 1, G.arr([2, r + 0.25], [2, 2.75], L.ORANGE, 2.5)) : null, L.t(440, L.Y0 + 70, `$c$ = ${L.num(c, 2)}`, { size: 20 }), L.t(440, L.Y0 + 104, 'left side heads for $3$', { c: L.BLUE }), L.t(440, L.Y0 + 130, `right side heads for ${L.num(r, 2)}`, { c: L.RED }), L.t(440, L.Y0 + 170, r > 2.995 ? 'limit $3$' : 'no limit', { b: 1, size: 19, c: r > 2.995 ? L.GREEN : L.TX })]; }; });
A('uc1l6_tan', 280, [
  '$\\tan x = \\sin x/\\cos x$. On the unit circle: the height divided by the horizontal coordinate. Start at $x = 1$ radian.',
  'Turn toward $π/2$, which is about $1.571$. The sine goes to $1$ and the cosine to $0$.',
  'At $x = 1.56$ the quotient is already above $90$. It is unbounded: no limit at $π/2$.',
].map(s => s.replace(/\\/g, '').replace('$tan x = sin x/cos x$', 'tan $x$ = sin $x$ / cos $x$')), L => { const R = 105, cx = 150, cy = () => L.Y0 + 150;
  return p => { const x = p <= 1 ? L.lerp(1, 1.5, L.seg(p, 1)) : L.lerp(1.5, 1.56, L.seg(p, 2)), c = Math.cos(x), s = Math.sin(x), P1 = [cx + R * c, cy() - R * s], bar = (y, v, m, col, n, d) => [L.t(340, y + 16, n, { c: col }), L.box(410, y, Math.max(1, Math.min(190, v / m * 190)), 22, { f: col, op: 0.35, c: col, r: 2 }), L.t(Math.min(190, v / m * 190) + 420, y + 17, L.num(v, d), { c: col, b: 1 })];
    return [h('circle', { cx, cy: cy(), r: R, fill: 'none', stroke: L.AX, strokeWidth: 1.6 }), L.arr([cx - 125, cy()], [cx + 130, cy()], L.AX, 1.2), L.arr([cx, cy() + 125], [cx, cy() - 128], L.AX, 1.2), L.ln([cx, cy()], P1, L.TX, 2.4), L.ln([P1[0], cy()], P1, L.RED, 4), L.ln([cx, cy()], [P1[0], cy()], L.BLUE, 5), L.dot(P1, L.TX), L.t(340, L.Y0 + 50, `$x$ = ${L.num(x, 3)} radians`, { size: 19 }), ...bar(L.Y0 + 80, s, 1, L.RED, 'sin $x$', 4), ...bar(L.Y0 + 122, c, 1, L.BLUE, 'cos $x$', 4), ...bar(L.Y0 + 164, s / c, 100, L.PURPLE, 'tan $x$', 1)]; }; });
// ---------- 1.7 zero over zero ----------
A('uc1l7_factor', 290, [
  'Find the limit of $(x^2 + x − 6)/(x^2 − 2x)$ at $x = 2$. Substitution gives $0/0$. The graph has a hole.',
  'Factor. Top and bottom are both $0$ at $2$, so both contain the factor $(x − 2)$.',
  'Cancel $(x − 2)$. That is allowed because $x$ is near $2$ but never $2$. The hole closes.',
  'Substitute again: $(2 + 3)/2 = 2.5$. The curve headed for this height all along.',
], L => { const G = L.graph({ x: [0, 5], y: [0, 6], at: [340, 14, 290, 250], sx: 1, sy: 1 }), f = x => (x + 3) / x;
  return p => [G.axes(), G.f(f, L.BLUE, { a: 0.5, b: 5 }), p < 1.6 ? G.pt(2, 2.5, L.BLUE, '', { hole: 1 }) : G.pt(2, 2.5, L.GREEN), L.frac(120, L.Y0 + 46, '$x^2 + x − 6$', '$x^2 − 2x$', { w: 120 }), L.show(p, 1, L.t(34, L.Y0 + 118, '=', { size: 20 }), L.frac(140, L.Y0 + 112, '$(x − 2)(x + 3)$', '$x(x − 2)$', { w: 150 })), L.show(p, 2, L.ln([72, L.Y0 + 112], [118, L.Y0 + 92], L.RED, 2.5), L.ln([122, L.Y0 + 138], [172, L.Y0 + 118], L.RED, 2.5), L.t(34, L.Y0 + 184, '=', { size: 20 }), L.frac(90, L.Y0 + 178, '$x + 3$', '$x$', { w: 64 })), L.show(p, 3, L.t(34, L.Y0 + 250, 'at $x = 2$:', { c: L.T2 }), L.frac(150, L.Y0 + 244, '$2 + 3$', '$2$', { w: 60 }), L.t(196, L.Y0 + 251, '= $2.5$', { size: 20, b: 1, c: L.GREEN }), G.seg([0, 2.5], [2, 2.5], L.GREEN, 1.6, 1), G.seg([2, 0], [2, 2.5], L.GREEN, 1.6, 1))]; });
A('uc1l7_conj', 300, [
  'Find the limit of $(√(x + 5) − 3)/(x − 4)$ at $x = 4$. Substitution gives $0/0$, and there is nothing to factor.',
  'Multiply top and bottom by the conjugate, $√(x + 5) + 3$. The value does not change: it is multiplied by $1$.',
  'On top: root squared minus $3$ squared, $(x + 5) − 9 = x − 4$. Leave the bottom as a product.',
  'The factor $(x − 4)$ is on top and bottom. Cancel it. A $1$ is left on top.',
  'Substitute $4$: $1/(√(9) + 3) = 1/6$.',
], L => p => [L.frac(120, L.Y0 + 44, '$√(x + 5) − 3$', '$x − 4$', { w: 130 }), L.show(p, 1, L.t(206, L.Y0 + 50, '·', { size: 24 }), L.frac(290, L.Y0 + 44, '$√(x + 5) + 3$', '$√(x + 5) + 3$', { w: 130, c: L.PURPLE })), L.show(p, 2, L.t(34, L.Y0 + 128, '=', { size: 20 }), L.frac(170, L.Y0 + 122, '$(x + 5) − 9$', '$(x − 4)(√(x + 5) + 3)$', { w: 200 }), L.t(290, L.Y0 + 128, '=', { size: 20 }), L.frac(420, L.Y0 + 122, '$x − 4$', '$(x − 4)(√(x + 5) + 3)$', { w: 200 })), L.show(p, 3, L.ln([392, L.Y0 + 122], [448, L.Y0 + 102], L.RED, 2.5), L.ln([330, L.Y0 + 148], [384, L.Y0 + 128], L.RED, 2.5), L.t(34, L.Y0 + 208, '=', { size: 20 }), L.frac(130, L.Y0 + 202, '$1$', '$√(x + 5) + 3$', { w: 130 })), L.show(p, 4, L.t(214, L.Y0 + 208, 'heads for', { c: L.T2 }), L.frac(340, L.Y0 + 202, '$1$', '$3 + 3$', { w: 70 }), L.t(388, L.Y0 + 209, '= $1/6$', { size: 21, b: 1, c: L.GREEN }))]);
A('uc1l7_race', 260, [
  'Three fractions. At $x = 3$ each one is $0/0$. Let $x$ slide from $3.5$ toward $3$ and watch top and bottom.',
  'At $x = 3.1$ tops and bottoms are getting small, but not equally fast.',
  'At $x = 3.001$: in A the top is much smaller, so the quotient is near $0$. In B they shrink together: near $6$. In C the bottom is much smaller: the quotient is huge.',
], L => p => { const x = p <= 1 ? L.lerp(3.5, 3.1, L.seg(p, 1)) : 3 + 0.1 * Math.pow(0.01, L.seg(p, 2)), d = x - 3, T = [['A', '$(x−3)^2/(x−3)$', d * d, d, L.BLUE], ['B', '$(x−3)(x+3)/(x−3)$', d * (x + 3), d, L.GREEN], ['C', '$(x−3)(x+3)/(x−3)^2$', d * (x + 3), d * d, L.RED]], c = [30, 250, 370, 500], fm = v => Math.abs(v) >= 100 ? L.num(v, 0) : L.num(v, v < 0.001 ? 6 : 4);
  return [L.t(30, L.Y0 + 36, `$x$ = ${L.num(x, 4)}`, { size: 20, b: 1 }), ...['', 'top', 'bottom', 'quotient'].map((s, i) => L.t(c[i], L.Y0 + 80, s, { c: L.T2, k: i })), L.ln([24, L.Y0 + 90], [650, L.Y0 + 90], L.AX, 1), ...T.map((r, i) => h('g', { key: i }, L.t(c[0], L.Y0 + 122 + i * 46, r[0] + '  ' + r[1], { size: 16 }), L.t(c[1], L.Y0 + 122 + i * 46, fm(r[2])), L.t(c[2], L.Y0 + 122 + i * 46, fm(r[3])), L.t(c[3], L.Y0 + 122 + i * 46, fm(r[2] / r[3]), { b: 1, c: r[4], size: 20 })))]; });
// ---------- 1.8 which method ----------
A('uc1l8_path', 310, [
  'Four limits. Each one starts at A: substitute.',
  '$(x^2 − x − 6)/(x + 4)$ at $1$: $−6/5$. A number, so C. Finished.',
  '$(2x + 5)/(x^2 + x − 12)$ at $3$: $11/0$. Box B, no limit. Finished.',
  '$(x^2 − 9x + 20)/(x^2 − 3x − 10)$ at $5$: $0/0$, so D. Polynomials: E. Back to A: $1/7$, so C.',
  '$(√(5x − 6) − 2)/(x − 2)$ at $2$: $0/0$, so D. A root: F. Back to A: $5/4$, so C.',
], L => { const Y = L.Y0, B = { A: [330, Y + 34, 'A  substitute', L.TX], B: [110, Y + 116, 'B  no limit', L.RED], C: [330, Y + 116, 'C  limit found', L.GREEN], D: [550, Y + 116, 'D  0/0', L.ORANGE], E: [110, Y + 216, 'E  factor', L.PURPLE], F: [330, Y + 216, 'F  conjugate', L.PURPLE], G: [550, Y + 216, 'G  identity', L.PURPLE] };
  const T = [[], ['A', 'C'], ['A', 'B'], ['A', 'D', 'E', 'A', 'C'], ['A', 'D', 'F', 'A', 'C']];
  return p => { const m = Math.ceil(p - 1e-9), path = T[m] || [], q = m ? L.seg(p, m) * (path.length - 1) : 0, i = Math.min(path.length - 2, Math.floor(q)), on = path.slice(0, Math.floor(q + 1.001));
    const mark = m ? [L.lerp(B[path[i]][0], B[path[i + 1]][0], q - i), L.lerp(B[path[i]][1], B[path[i + 1]][1], q - i)] : [B.A[0], B.A[1]];
    return [...[['A', 'B'], ['A', 'C'], ['A', 'D'], ['D', 'E'], ['D', 'F'], ['D', 'G']].map(([a, b], j) => h('g', { key: j }, L.arr([B[a][0], B[a][1] + 18], [B[b][0], B[b][1] - 20], L.AX, 1.3))), ...Object.keys(B).map(k => h('g', { key: k }, h('rect', { x: B[k][0] - 78, y: B[k][1] - 18, width: 156, height: 36, rx: 8, fill: on.includes(k) ? B[k][3] : 'none', fillOpacity: 0.18, stroke: B[k][3], strokeWidth: on.includes(k) ? 3 : 1.4 }), L.t(B[k][0] + 8, B[k][1] + 6, B[k][2], { a: 'middle', c: B[k][3], b: on.includes(k) }))), L.dot([mark[0] - 66, mark[1]], L.BLUE, 8), L.t(16, Y + 286, 'After E, F or G: back to A.', { size: 15, c: L.T2 })]; }; });
A('uc1l8_sort', 280, [
  'Six limits, all $0/0$. Which tool? Look only at the form.',
  'Polynomials on top and below: factor.',
  'A square root plus or minus a number: conjugate.',
  'Squares of sine and cosine, or a double angle: identity.',
  'An exponential mixed with $x$: no algebra helps. Table or graph.',
], L => { const C = [['$(x^2−9)/(x−3)$', 0, 1], ['$(√(x)−2)/(x−4)$', 1, 2], ['$sin(2x)/sin x$', 2, 3], ['$(x^3−x)/(x−1)$', 0, 1], ['$(5^x−1)/x$', 3, 4], ['$x/(√(x+1)−1)$', 1, 2]], N = ['factor', 'conjugate', 'identity', 'table'], K = [L.BLUE, L.PURPLE, L.GREEN, L.ORANGE], cnt = [0, 0, 0, 0];
  const pos = C.map((c, i) => ({ from: [20 + (i % 3) * 215, L.Y0 + 24 + Math.floor(i / 3) * 44], to: [18 + c[1] * 162, L.Y0 + 176 + 40 * cnt[c[1]]++] }));
  return p => [...N.map((n, j) => h('g', { key: n }, L.box(12 + j * 162, L.Y0 + 128, 156, 140, { c: K[j], f: K[j], op: 0.06 }), L.t(90 + j * 162, L.Y0 + 154, n, { a: 'middle', b: 1, c: K[j] }))), ...C.map((c, i) => { const s = L.seg(p, c[2]), x = L.lerp(pos[i].from[0], pos[i].to[0], s), y = L.lerp(pos[i].from[1], pos[i].to[1], s); return h('g', { key: 'c' + i }, h('rect', { x, y, width: 144, height: 32, rx: 6, fill: 'var(--cds-surface,#fff)', stroke: L.AX }), L.t(x + 72, y + 22, c[0].replace('$sin(2x)/sin x$', 'sin $2x$ / sin $x$'), { a: 'middle', size: 15 })); })]; });
// ---------- 1.9 squeeze ----------
A('uc1l9_zoom', 300, [
  '$x^2 sin(1/x)$ swings between $−x^2$ and $x^2$ (red). The window goes from $−0.5$ to $0.5$.'.replace('$x^2 sin(1/x)$', '$x^2$ sin$(1/x)$'),
  'Zoom in to $0.15$. There are more swings than before, but the height is at most $0.0225$.',
  'Zoom in to $0.05$. The height is at most $0.0025$. There is no room left.',
  'Both red curves head for $0$, so the blue one heads for $0$ too. The limit is $0$.',
], L => p => { const w = p <= 1 ? 0.5 * Math.pow(0.3, L.seg(p, 1)) : 0.15 * Math.pow(1 / 3, L.seg(p, 2)), m = w * w, G = L.graph({ x: [-w, w], y: [-0.25, 0.25], at: [30, 14, 400, 262], nox: 1, noy: 1 }), z = 0.25;
  return [G.axes(), G.f(x => x * x, L.RED), G.f(x => -x * x, L.RED), G.f(x => Math.abs(x) < 1e-9 ? 0 : x * x * Math.sin(1 / x), L.BLUE, { n: 2400, w: 1.2 }), L.t(G.X(-w) + 2, G.Y(0) + 18, L.num(-w, 3), { size: 12, c: L.T2 }), L.t(G.X(w) - 2, G.Y(0) + 18, L.num(w, 3), { size: 12, c: L.T2, a: 'end' }), L.t(470, L.Y0 + 80, `window: $−${L.num(w, 3)}$ to $${L.num(w, 3)}$`), L.t(470, L.Y0 + 112, `height at most ${L.num(m, 4)}`, { c: L.RED, b: 1 }), L.show(p, 3, L.t(470, L.Y0 + 160, 'limit $0$', { b: 1, size: 20, c: L.GREEN }))]; });
A('uc1l9_check', 290, [
  '$f(x) = x/$sin$ x$ (blue) at $0$. Three pairs of bounds are suggested. Test the order, then the meeting point.',
  '$1 − x^2$ and $1 + x^2$: at every test line the blue point lies between. At $0$ they meet in $1$. This pair works.',
  '$1 + x$ and $1 − x$: to the right of $0$ the “lower” line is on top. The order fails.',
  '$0.5 − x^2$ and $1.5 + x^2$: the order is fine, but at $0$ there is a gap of $1$. The limits differ, so this pair fails.',
], L => { const G = L.graph({ x: [-1.3, 1.3], y: [-0.6, 2.8], at: [30, 14, 380, 258], sx: 1, sy: 1 }), f = x => Math.abs(x) < 1e-6 ? 1 : x / Math.sin(x), S = [[x => 1 - x * x, x => 1 + x * x], [x => 1 + x, x => 1 - x], [x => 0.5 - x * x, x => 1.5 + x * x]];
  return p => { const m = Math.max(1, Math.ceil(p - 1e-9)), [g, k] = S[m - 1], x = L.lerp(-1, 0.8, p <= 1 ? L.seg(p, 1) : L.seg(p, m)), ok = g(x) <= f(x) && f(x) <= k(x);
    return [G.axes(), G.f(g, L.RED), G.f(k, L.ORANGE), G.f(f, L.BLUE, { w: 3 }), G.pt(0, 1, L.TX, '', { hole: 1 }), p > 0 ? [L.ln([G.X(x), G.Y(-0.6)], [G.X(x), G.Y(2.8)], L.T2, 1.2, { d: 1, k: 'v' }), h('g', { key: 'd' }, G.pt(x, g(x), L.RED), G.pt(x, k(x), L.ORANGE), G.pt(x, f(x), L.BLUE)), L.t(450, L.Y0 + 60, `$x$ = ${L.num(x, 2)}`, { k: 'a' }), L.t(450, L.Y0 + 88, `lower: ${L.num(g(x), 2)}`, { c: L.RED, k: 'b' }), L.t(450, L.Y0 + 114, `$f$: ${L.num(f(x), 2)}`, { c: L.BLUE, k: 'c' }), L.t(450, L.Y0 + 140, `upper: ${L.num(k(x), 2)}`, { c: L.ORANGE, k: 'e' }), L.t(450, L.Y0 + 176, ok ? 'between' : 'not between', { b: 1, c: ok ? L.GREEN : L.RED, k: 'f' }), L.t(450, L.Y0 + 204, ['meet in $1$: works', 'order fails', 'do not meet: fails'][m - 1], { b: 1, k: 'h' })] : null].flat(); }; });
A('uc1l9_areas', 300, [
  'The unit circle with an angle of $x = 1$ radian. First area: the triangle, $(1/2)$ sin $x$.',
  'Second area: the sector, $x/2$. It contains the triangle.',
  'Third area: the big triangle, $(1/2)$ tan $x$. It contains the sector.',
  'Now shrink the angle to $0.2$. The three areas become almost equal, and $($sin $x)/x$ is squeezed between cos $x$ and $1$.',
], L => { const R = 150, O = [40, L.Y0 + 268];
  return p => { const x = p <= 2 ? 1 : L.lerp(1, 0.2, L.seg(p, 3)), C = (t, r) => [O[0] + (r || R) * Math.cos(t), O[1] - (r || R) * Math.sin(t)], arc = Array.from({ length: 31 }, (_, i) => C(x * i / 30)), c = Math.cos(x), s = Math.sin(x), T = [O[0] + R, O[1] - R * Math.tan(x)];
    return [L.show(p, 2, L.poly([O, [O[0] + R, O[1]], T], L.ORANGE, 0.22, L.ORANGE)), L.show(p, 1, L.poly([O, ...arc], L.GREEN, 0.28, L.GREEN)), L.poly([O, [O[0] + R, O[1]], C(x)], L.BLUE, 0.3, L.BLUE), h('path', { d: 'M' + Array.from({ length: 41 }, (_, i) => C(Math.PI / 2 * i / 40).map(v => v.toFixed(1)).join(' ')).join('L'), fill: 'none', stroke: L.TX, strokeWidth: 1.6 }), L.ln(O, [O[0] + 180, O[1]], L.AX, 1.3), L.ln(O, [O[0], O[1] - 175], L.AX, 1.3), L.ln(O, C(x), L.TX, 2),
      L.t(300, L.Y0 + 40, `$x$ = ${L.num(x, 2)} radians`, { size: 19 }), L.t(300, L.Y0 + 78, `triangle: ${L.num(s / 2, 4)}`, { c: L.BLUE }), L.show(p, 1, L.t(300, L.Y0 + 104, `sector: ${L.num(x / 2, 4)}`, { c: L.GREEN })), L.show(p, 2, L.t(300, L.Y0 + 130, `big triangle: ${L.num(Math.tan(x) / 2, 4)}`, { c: L.ORANGE })),
      L.show(p, 3, L.t(300, L.Y0 + 180, `cos $x$ = ${L.num(c, 4)}`), L.t(300, L.Y0 + 206, `(sin $x$)/$x$ = ${L.num(s / x, 4)}`, { b: 1 }), L.t(300, L.Y0 + 232, 'upper bound = 1'))]; }; });
// ---------- 1.10 types of discontinuities ----------
A('uc1l10_ask', 290, [
  'Three broken graphs, all at $x = 2$. Ask each one: which height do the two sides head for?',
  'Both sides head for $2$. The limit exists, and the dot at $4$ does not change that. Removable.',
  'The left side heads for $4$, the right side for $1$. Two different numbers. Jump.',
  'The left side runs down and the right side runs up, without end. Infinite.',
], L => { const F = [[x => x / 2 + 1, x => x / 2 + 1], [x => x / 2 + 3, x => x / 2], [x => 1 / (x - 2), x => 1 / (x - 2)]], N = ['removable', 'jump', 'infinite'], K = [L.GREEN, L.ORANGE, L.RED], G = [0, 1, 2].map(i => L.graph({ x: [-0.4, 4.4], y: i === 2 ? [-7, 7] : [-0.8, 5.4], at: [18 + i * 222, 34, 196, 176], sx: 1, noy: 1 }));
  return p => G.map((g, i) => { const m = i + 1, s = L.seg(p, m), d = L.lerp(1.7, 0.16, s), [a, b] = F[i]; return h('g', { key: i, opacity: p > i - 0 || p === 0 ? 1 : 0.35 }, g.axes(), i === 2 ? L.ln([g.X(2), g.Y(-7)], [g.X(2), g.Y(7)], L.AX, 1.2, { d: 1 }) : null, g.f(a, L.BLUE, { a: -0.4, b: i === 2 ? 1.86 : 2 }), g.f(b, L.BLUE, { a: i === 2 ? 2.14 : 2, b: 4.4 }), i === 0 ? [g.pt(2, 2, L.BLUE, '', { hole: 1, k: 'h' }), g.pt(2, 4, L.BLUE, '', { k: 'd' })] : i === 1 ? [g.pt(2, 4, L.BLUE, '', { hole: 1, k: 'h' }), g.pt(2, 1, L.BLUE, '', { k: 'd' })] : null,
    p > i ? [h('g', { key: 'm' }, g.pt(2 - d, a(2 - d), L.RED), g.pt(2 + d, b(2 + d), L.GREEN)), L.t(18 + i * 222 + 98, L.Y0 + 238, `left ${i === 2 ? 'runs down' : L.num(a(2 - d), 2)}, right ${i === 2 ? 'runs up' : L.num(b(2 + d), 2)}`, { a: 'middle', size: 14, k: 't' }), s > 0.95 ? L.t(18 + i * 222 + 98, L.Y0 + 264, N[i], { a: 'middle', b: 1, c: K[i], size: 18, k: 'n' }) : null] : null); }); });
A('uc1l10_hunt', 320, [
  'One graph, six places. Go from left to right and do not stop at the first find.',
  '$x = −5$: both sides head for $2$, the dot sits at $4$. Removable.',
  '$x = −3$: unbounded on both sides. Infinite.',
  '$x = −1$: $3$ from the left, $1$ from the right. Jump.',
  '$x = 1$: $−1$ from both sides, and the graph is there. A corner is no break.',
  '$x = 3$: both sides head for $1$, and there is no dot. Removable.',
  '$x = 5$: $3$ from the left, $−2$ from the right. Jump. So the jumps are at $−1$ and $5$.',
], L => { const G = L.graph({ x: [-7.4, 7.4], y: [-5, 6], at: [16, 14, 470, 290], sx: 1, sy: 2 }), S = [-5, -3, -1, 1, 3, 5], N = ['removable', 'infinite', 'jump', 'no break', 'removable', 'jump'], K = { removable: L.GREEN, infinite: L.RED, jump: L.ORANGE, 'no break': L.T2 };
  return p => { const m = Math.ceil(p - 1e-9), x = m ? L.lerp(m === 1 ? -7.2 : S[m - 2], S[m - 1], L.seg(p, m)) : -7.2;
    return [G.axes(), L.ln([G.X(-3), G.Y(-5)], [G.X(-3), G.Y(6)], L.AX, 1.2, { d: 1, k: 'as' }), G.f(x => -1 / (x + 3) + 1.5, L.BLUE, { a: -7.2, b: -3.13 }), G.f(x => 3.5 - 1 / (x + 3), L.BLUE, { a: -2.88, b: -1 }), G.f(x => -x, L.BLUE, { a: -1, b: 1 }), G.f(x => x - 2, L.BLUE, { a: 1, b: 5 }), G.f(x => -2 + 0.5 * (x - 5), L.BLUE, { a: 5, b: 7.2 }), ...[[-5, 2, 1], [-5, 4, 0], [-1, 3, 1], [-1, 1, 0], [3, 1, 1], [5, 3, 0], [5, -2, 1]].map(([a, b, o], i) => h('g', { key: 'p' + i }, G.pt(a, b, L.BLUE, '', { hole: o }))), p > 0 ? L.ln([G.X(x), G.Y(-5)], [G.X(x), G.Y(6)], L.RED, 2, { k: 'v' }) : null, ...S.map((s, i) => L.show(p, i + 1, L.t(505, L.Y0 + 46 + i * 34, `$x = ${s < 0 ? '−' + -s : s}$: ${N[i]}`, { c: K[N[i]], b: 1 })))]; }; });
// ---------- 1.11 continuity at a point ----------
A('uc1l11_stairs', 300, [
  'Four statements about the point $x = 2$. Check them from top to bottom, for each graph again.',
  'Pieces and dot meet: all four are true. Continuous.',
  'Hole with a dot elsewhere: three are true. The dot is not at the height of the limit.',
  'Hole without a dot: the limit exists, but $f(2)$ does not.',
  'Jump with a dot: the one-sided limits exist and $f(2)$ exists. The limit does not.',
  'Asymptote: nothing is true here.',
], L => { const C = [[3, 3, 3], [3, 3, 1], [3, 3, null], [4, 1.5, 1.5], null], V = [[1, 1, 1, 1], [1, 1, 1, 0], [1, 1, 0, 0], [1, 0, 1, 0], [0, 0, 0, 0]], S = ['Both one-sided limits exist', 'The limit exists', '$f$ is defined at $2$', '$f$ is continuous at $2$'];
  return p => { const m = Math.max(1, Math.ceil(p - 1e-9)), i = m - 1, s = L.seg(p, m), G = L.graph({ x: [-0.4, 4.4], y: i === 4 ? [-5, 5] : [-0.8, 5.4], at: [24, 14, 280, 260], sx: 1, noy: i === 4 }), c = C[i];
    return [G.axes(), L.ln([G.X(2), G.Y(i === 4 ? -5 : 0)], [G.X(2), G.Y(i === 4 ? 5 : 5.4)], L.AX, 1.1, { d: 1, k: 'v' }), c ? [G.f(x => c[0] + 0.5 * (x - 2), L.BLUE, { a: -0.4, b: 2 }), G.f(x => c[1] - 0.4 * (x - 2), L.BLUE, { a: 2, b: 4.4 }), h('g', { key: 'h' }, G.pt(2, c[0], L.BLUE, '', { hole: 1 })), h('g', { key: 'h2' }, G.pt(2, c[1], L.BLUE, '', { hole: 1 })), c[2] === null ? null : h('g', { key: 'd' }, G.pt(2, c[2], L.RED))].map((e, j) => h('g', { key: 'c' + j }, e)) : [h('g', { key: 'l' }, G.f(x => 1 / (x - 2), L.BLUE, { a: -0.4, b: 1.8 })), h('g', { key: 'r' }, G.f(x => 1 / (x - 2), L.BLUE, { a: 2.2, b: 4.4 }))],
      ...S.map((t, j) => h('g', { key: 's' + j }, L.t(380, L.Y0 + 70 + j * 48, t), p > 0 && s > (j + 0.8) / 4.2 ? L.t(340, L.Y0 + 70 + j * 48, V[i][j] ? '✓' : '✗', { b: 1, size: 22, c: V[i][j] ? L.GREEN : L.RED }) : null))]; }; });
A('uc1l11_slide', 300, [
  '$f(x) = x^2 − 1$ up to $3$ (blue) and $2x + c$ after $3$ (red). The left piece ends at $8$. Now $c = −2$.',
  'With $c = −2$ the right piece starts at $2 · 3 − 2 = 4$. The gap is $4$. Not continuous.',
  'Raise $c$ to $5$: it starts at $11$. The gap is $3$ in the other direction.',
  '$c = 2$: it starts at $8$. Left end, right start and dot agree. Continuous.',
], L => { const G = L.graph({ x: [-0.6, 5.4], y: [-2.5, 16], at: [24, 14, 400, 270], sx: 1, sy: 4 });
  return p => { const c = p <= 1 ? -2 : p <= 2 ? L.lerp(-2, 5, L.seg(p, 2)) : L.lerp(5, 2, L.seg(p, 3)), r = 6 + c, ok = Math.abs(r - 8) < 0.02;
    return [G.axes(), G.f(x => x * x - 1, L.BLUE, { a: -0.6, b: 3 }), G.f(x => 2 * x + c, L.RED, { a: 3, b: 5.4 }), ok ? null : L.ln([G.X(3), G.Y(8)], [G.X(3), G.Y(r)], L.ORANGE, 3, { k: 'gap' }), h('g', { key: 'a' }, G.pt(3, r, L.RED, '', { hole: 1 })), h('g', { key: 'b' }, G.pt(3, 8, L.BLUE)), L.t(460, L.Y0 + 70, `$c$ = ${L.num(c, 1)}`, { size: 20 }), L.t(460, L.Y0 + 110, 'left end: $8$', { c: L.BLUE }), L.t(460, L.Y0 + 138, `right start: ${L.num(r, 1)}`, { c: L.RED }), L.t(460, L.Y0 + 166, `gap: ${L.num(Math.abs(r - 8), 1)}`, { c: L.ORANGE }), L.t(460, L.Y0 + 206, ok ? 'continuous' : 'not continuous', { b: 1, size: 19, c: ok ? L.GREEN : L.RED })]; }; });
// ---------- 1.12 continuity over an interval ----------
A('uc1l12_scan', 320, [
  'One graph with a hole at $2$ and a jump at $5$. The dot at $5$ belongs to the right piece.',
  '$[0, 1.5]$: no break on the way, both ends are on the graph. Continuous.',
  '$[1, 3]$: the finger falls into the hole at $2$. Not continuous.',
  '$[3, 5]$: no break inside, but the right end arrives at the open circle, not at $f(5)$. Not continuous.',
  '$[5, 7]$: the left end starts on the dot. Continuous.',
], L => { const G = L.graph({ x: [-0.4, 7.6], y: [-1.6, 5.2], at: [20, 14, 440, 280], sx: 1, sy: 1 }), f = x => x < 2 ? 1 + 0.5 * x : x < 5 ? 2 + 0.4 * Math.pow(x - 2, 1.3) : 1.2 + 0.25 * (x - 5) * (x - 5), e = 2 + 0.4 * Math.pow(3, 1.3), I = [[0, 1.5, 1.5, 1], [1, 3, 2, 0], [3, 5, 5, 0], [5, 7, 7, 1]];
  return p => { const m = Math.ceil(p - 1e-9), r = I[m - 1], x = r ? L.lerp(r[0], r[2], L.seg(p, m)) : 0, y = r ? (m === 3 && x > 4.99 ? e : f(x)) : 0;
    return [G.axes(), G.f(f, L.BLUE, { a: 0, b: 1.999 }), G.f(f, L.BLUE, { a: 2, b: 4.999 }), G.f(f, L.BLUE, { a: 5, b: 7.2 }), ...[[2, 2, 1], [5, e, 1], [5, 1.2, 0], [0, 1, 0]].map(([a, b, o], i) => h('g', { key: i }, G.pt(a, b, L.BLUE, '', { hole: o }))), r ? [L.ln([G.X(r[0]), G.Y(-0.9)], [G.X(r[1]), G.Y(-0.9)], r[3] ? L.GREEN : L.RED, 6, { k: 'bar' }), h('g', { key: 'e1' }, G.pt(r[0], -0.9, r[3] ? L.GREEN : L.RED)), h('g', { key: 'e2' }, G.pt(r[1], -0.9, r[3] ? L.GREEN : L.RED)), L.ln([G.X(x), G.Y(-1.4)], [G.X(x), G.Y(5)], L.RED, 1.5, { d: 1, k: 'v' }), h('g', { key: 'f' }, G.pt(x, y, L.RED, '', { hole: m === 2 && x > 1.99 || m === 3 && x > 4.99 })), L.t(490, L.Y0 + 90, `$[${r[0]}, ${r[1]}]$`, { size: 20, k: 'n' }), L.seg(p, m) > 0.95 ? L.t(490, L.Y0 + 126, r[3] ? 'continuous' : 'not continuous', { b: 1, size: 18, c: r[3] ? L.GREEN : L.RED, k: 'w' }) : null] : null].flat(); }; });
A('uc1l12_domain', 320, [
  'Where is ln$(x^2 − 4)$ defined? A point runs along the $x$-axis. The inside must be greater than $0$.',
  'From $−4$ to $−2$ the inside is positive. The logarithm is defined, and the graph is drawn.',
  'From $−2$ to $2$ the inside is zero or negative. No logarithm, no graph.',
  'From $2$ on it is positive again. Domain: $x < −2$ or $x > 2$. There the function is continuous.',
], L => { const G = L.graph({ x: [-4.4, 4.4], y: [-4.4, 3.4], at: [20, 14, 400, 284], sx: 1, sy: 2 });
  return p => { const x = p <= 1 ? L.lerp(-4, -2.02, L.seg(p, 1)) : p <= 2 ? L.lerp(-2, 2, L.seg(p, 2)) : L.lerp(2.02, 4, L.seg(p, 3)), q = x * x - 4, ok = q > 1e-9, f = t => t * t - 4 > 0 ? Math.log(t * t - 4) : NaN;
    return [G.axes(), G.band ? null : null, h('rect', { key: 'b', x: G.X(-2), y: G.Y(3.4), width: G.X(2) - G.X(-2), height: G.Y(-4.4) - G.Y(3.4), fill: L.RED, opacity: p > 1 ? 0.09 : 0 }), G.f(f, L.BLUE, { a: -4, b: Math.min(x, -2.012), n: 400 }), x > 2.01 ? h('g', { key: 'r' }, G.f(f, L.BLUE, { a: 2.012, b: x, n: 400 })) : null, h('g', { key: 'p' }, G.pt(x, 0, ok ? L.GREEN : L.RED)), L.t(450, L.Y0 + 70, `$x$ = ${L.num(x, 2)}`, { size: 19 }), L.t(450, L.Y0 + 104, `$x^2 − 4$ = ${L.num(q, 2)}`, { c: ok ? L.GREEN : L.RED, b: 1 }), L.t(450, L.Y0 + 138, ok ? `ln = ${L.num(Math.log(q), 2)}` : 'ln: undefined', { c: ok ? L.TX : L.RED })]; }; });
// ---------- 1.13 removing discontinuities ----------
A('uc1l13_dot', 300, [
  '$f(x) = (x^2 − x − 6)/(x − 3)$ and $f(3) = k$. The hole is at height $5$. Now $k = 1$.',
  'Raise $k$ to $3$. The dot is still too low.',
  '$k = 5$: the dot sits in the hole. Limit and value agree. Continuous.',
  '$k = 7$: too high. The hole is open again. Only the limit fits.',
], L => { const G = L.graph({ x: [-2.6, 6.4], y: [-1, 8.6], at: [24, 14, 380, 270], sx: 1, sy: 1 });
  return p => { const k = p <= 2 ? L.lerp(1, 5, p / 2) : L.lerp(5, 7, L.seg(p, 3)), ok = Math.abs(k - 5) < 0.02; return [G.axes(), G.f(x => x + 2, L.BLUE), h('g', { key: 'h' }, G.pt(3, 5, L.BLUE, '', { hole: 1 })), L.ln([G.X(3), G.Y(0)], [G.X(3), G.Y(8.6)], L.AX, 1, { d: 1 }), h('g', { key: 'd' }, G.pt(3, k, ok ? L.GREEN : L.RED)), L.t(440, L.Y0 + 80, 'limit: $5$', { c: L.BLUE }), L.t(440, L.Y0 + 112, `$k$ = ${L.num(k, 2)}`, { c: ok ? L.GREEN : L.RED, b: 1, size: 19 }), L.t(440, L.Y0 + 150, ok ? 'continuous' : 'not continuous', { b: 1, c: ok ? L.GREEN : L.RED })]; }; });
A('uc1l13_bend', 310, [
  'Red: $k · x + 3$ up to $x = 4$. Blue: $x^2 − 1$ from $4$ on, which starts at $15$. Now $k = 0$.',
  '$k = 2$: the red end is at $4 · 2 + 3 = 11$. Too low.',
  '$k = 4$: the red end is at $19$. Too high.',
  '$k = 3$: the red end is at $15$. The two pieces meet. $4k + 3 = 15$ gives $k = 3$.',
], L => { const G = L.graph({ x: [-0.8, 5.4], y: [-1, 24], at: [24, 14, 380, 280], sx: 1, sy: 5 });
  return p => { const k = p <= 2 ? 2 * p : L.lerp(4, 3, L.seg(p, 3)), e = 4 * k + 3, ok = Math.abs(e - 15) < 0.05; return [G.axes(), G.f(x => x * x - 1, L.BLUE, { a: 4, b: 5 }), G.f(x => k * x + 3, L.RED, { a: -0.8, b: 4 }), h('g', { key: 'b' }, G.pt(4, 15, L.BLUE, '', { hole: 1 })), h('g', { key: 'r' }, G.pt(4, e, ok ? L.GREEN : L.RED)), L.t(440, L.Y0 + 80, `$k$ = ${L.num(k, 2)}`, { size: 19 }), L.t(440, L.Y0 + 112, `red end: ${L.num(e, 1)}`, { c: L.RED }), L.t(440, L.Y0 + 140, 'blue start: $15$', { c: L.BLUE }), L.t(440, L.Y0 + 178, ok ? 'continuous' : 'not continuous', { b: 1, c: ok ? L.GREEN : L.RED })]; }; });
// ---------- 1.14 infinite limits ----------
A('uc1l14_sign', 310, [
  '$f(x) = (x − 5)/(x − 2)$ at $2$. Put in $2$: $−3/0$. So it is unbounded. Up or down?',
  'From the left: the top is near $−3$, the bottom is small and negative. Minus over minus: plus. It runs up.',
  'From the right: the top is near $−3$, the bottom is small and positive. Minus over plus: minus. It runs down.',
], L => { const G = L.graph({ x: [-3.4, 7.4], y: [-16, 16], at: [22, 14, 370, 280], sx: 2, sy: 5 }), f = x => (x - 5) / (x - 2);
  return p => { const x = p <= 1 ? L.lerp(0.5, 1.8, L.seg(p, 1)) : L.lerp(3.8, 2.2, L.seg(p, 2)), t = x - 5, b = x - 2, q = t / b, C = v => v > 0 ? L.GREEN : L.RED, S = v => (v > 0 ? '+' : '') + L.num(v, 2);
    return [G.axes(), L.ln([G.X(2), G.Y(-16)], [G.X(2), G.Y(16)], L.AX, 1.2, { d: 1 }), G.f(f, L.BLUE, { a: -3.4, b: 1.82 }), G.f(f, L.BLUE, { a: 2.18, b: 7.4 }), h('g', { key: 'p' }, G.pt(x, q, L.RED)), L.t(430, L.Y0 + 60, `$x$ = ${L.num(x, 2)}`, { size: 19 }), L.t(430, L.Y0 + 98, `top $x − 5$ = ${S(t)}`, { c: C(t), b: 1 }), L.t(430, L.Y0 + 128, `bottom $x − 2$ = ${S(b)}`, { c: C(b), b: 1 }), L.t(430, L.Y0 + 166, `quotient = ${S(q)}`, { c: C(q), b: 1 }), p === 1 || p === 2 ? L.t(430, L.Y0 + 204, p === 1 ? 'left limit $∞$' : 'right limit $−∞$', { b: 1, size: 19 }) : null]; }; });
A('uc1l14_match', 290, [
  'Given: the left limit at $3$ is $−∞$ and the right limit at $3$ is $∞$. Which graph agrees with both?',
  'Left side: it must run down. (b) and (c) pass, (a) and (d) are out.',
  'Right side: it must run up. (b) runs down on the right and is out.',
  'Only (c) agrees with both lines.',
], L => { const F = [x => 1 / (x - 3) ** 2, x => -1 / (x - 3) ** 2, x => 1 / (x - 3), x => -1 / (x - 3)], G = [0, 1, 2, 3].map(i => L.graph({ x: [0.6, 5.4], y: [-7, 7], at: [10 + i * 168, 40, 146, 190], nox: 1, noy: 1 })), l = [1, 0, 0, 1], r = [1, 0, 1, 0];
  return p => G.map((g, i) => { const out = (p >= 0.9 && l[i]) || (p >= 1.9 && !r[i]); return h('g', { key: i, opacity: out ? 0.28 : 1 }, L.ln([g.X(3), g.Y(-7)], [g.X(3), g.Y(7)], L.AX, 1.2, { d: 1 }), L.ln([g.X(0.6), g.Y(0)], [g.X(5.4), g.Y(0)], L.AX, 1.2), h('g', { key: 'l' }, g.f(F[i], L.BLUE, { a: 0.6, b: i < 2 ? 2.6 : 2.85 })), h('g', { key: 'r' }, g.f(F[i], L.BLUE, { a: i < 2 ? 3.4 : 3.15, b: 5.4 })), L.t(g.X(3), L.Y0 + 26, '(' + 'abcd'[i] + ')', { a: 'middle', b: 1 }), p > 0.2 ? L.t(g.X(1.8), L.Y0 + 256, l[i] ? 'up' : 'down', { a: 'middle', c: l[i] ? L.RED : L.GREEN, b: 1 }) : null, p > 1.2 ? L.t(g.X(4.2), L.Y0 + 256, r[i] ? 'up' : 'down', { a: 'middle', c: r[i] ? L.GREEN : L.RED, b: 1 }) : null, p > 2.5 && i === 2 ? h('rect', { x: g.X(0.6) - 4, y: L.Y0 + 6, width: 156, height: 262, rx: 8, fill: 'none', stroke: L.GREEN, strokeWidth: 3 }) : null); }); });
// ---------- 1.15 limits at infinity ----------
A('uc1l15_shrink', 290, [
  '$(6x^2 − 5x + 1)/(3x^2 + 4)$, every term divided by $x^2$. At $x = 1$ all terms count.',
  '$x = 10$: the small terms are already short.',
  '$x = 100$: only $6$ and $3$ are left to see.',
  '$x = 10000$: the quotient is $1.9998$. The limit is $6/3 = 2$.',
], L => p => { const e = p <= 1 ? L.seg(p, 1) : p <= 2 ? 1 + L.seg(p, 2) : 2 + 2 * L.seg(p, 3), x = Math.pow(10, e), T = [['$6$', 6, L.BLUE], ['$−5/x$', -5 / x, L.RED], ['$1/x^2$', 1 / x / x, L.GREEN]], B = [['$3$', 3, L.BLUE], ['$4/x^2$', 4 / x / x, L.GREEN]], row = (q, i, x0) => h('g', { key: x0 + i }, L.t(x0, L.Y0 + 92 + i * 38, q[0], { c: q[2] }), h('rect', { x: x0 + 58, y: L.Y0 + 78 + i * 38, width: Math.max(1.5, Math.abs(q[1]) * 18), height: 18, fill: q[2], opacity: 0.75 }), L.t(x0 + 178, L.Y0 + 92 + i * 38, L.num(q[1], 4), { size: 14 })), t = T.reduce((s, q) => s + q[1], 0), b = B.reduce((s, q) => s + q[1], 0);
  return [L.t(20, L.Y0 + 26, `$x$ = ${Math.round(x)}`, { size: 20, b: 1 }), L.t(20, L.Y0 + 56, 'top', { c: L.T2 }), L.t(350, L.Y0 + 56, 'bottom', { c: L.T2 }), ...T.map((q, i) => row(q, i, 20)), ...B.map((q, i) => row(q, i, 350)), L.ln([20, L.Y0 + 200], [650, L.Y0 + 200], L.AX, 1), L.t(20, L.Y0 + 232, `top = ${L.num(t, 4)}`), L.t(230, L.Y0 + 232, `bottom = ${L.num(b, 4)}`), L.t(440, L.Y0 + 232, `quotient = ${L.num(t / b, 4)}`, { b: 1, c: L.ORANGE })]; });
A('uc1l15_ends', 300, [
  '$√(9x^2 + 5)/(2x + 1)$. Where does it settle at the two ends?',
  'To the right: $√(9x^2)$ is $3x$, so the height goes to $3x/(2x) = 1.5$.',
  'To the left: $x$ is negative, so $√(9x^2)$ is $−3x$, and the height goes to $−1.5$.',
], L => { const G = L.graph({ x: [-21, 21], y: [-4, 4], at: [20, 14, 430, 270], sx: 5, sy: 1 }), f = x => Math.sqrt(9 * x * x + 5) / (2 * x + 1);
  return p => { const x = p <= 1 ? L.lerp(1, 20, L.seg(p, 1)) : L.lerp(-2, -20, L.seg(p, 2)); return [G.axes(), G.f(f, L.BLUE, { a: -21, b: -0.9 }), G.f(f, L.BLUE, { a: -0.18, b: 21 }), L.show(p, 1, L.ln([G.X(0), G.Y(1.5)], [G.X(21), G.Y(1.5)], L.RED, 1.6, { d: 1 })), L.show(p, 2, L.ln([G.X(-21), G.Y(-1.5)], [G.X(0), G.Y(-1.5)], L.RED, 1.6, { d: 1 })), h('g', { key: 'p' }, G.pt(x, f(x), L.RED)), L.t(480, L.Y0 + 80, `$x$ = ${L.num(x, 1)}`, { size: 19 }), L.t(480, L.Y0 + 114, `height = ${L.num(f(x), 3)}`, { b: 1 }), L.show(p, 1, L.t(480, L.Y0 + 156, 'right end: $1.5$', { c: L.RED })), L.show(p, 2, L.t(480, L.Y0 + 184, 'left end: $−1.5$', { c: L.RED }))]; }; });
// ---------- 1.16 intermediate value theorem ----------
A('uc1l16_table', 320, [
  'A continuous function, known at five points. First question: where must $f(x) = 0$ have a solution?',
  '$[−2, −1]$: from $5$ to $1$. $0$ is not between. No promise.',
  '$[−1, 0]$: from $1$ to $−3$. $0$ is between. There must be a solution.',
  '$[0, 1]$: from $−3$ to $−4$. No promise.',
  '$[1, 2]$: from $−4$ to $2$. There must be another one.',
  'Now $f(x) = 3$: only in $[−2, −1]$ is $3$ between the two values, $5$ and $1$.',
], L => { const G = L.graph({ x: [-2.6, 2.7], y: [-5, 6], at: [22, 14, 400, 290], sx: 1, sy: 2 }), X = [-2, -1, 0, 1, 2], Y = [5, 1, -3, -4, 2];
  return p => { const m = Math.ceil(p - 1e-9), v = p > 4 ? L.lerp(0, 3, L.seg(p, 5)) : 0, hit = i => v < 0.01 ? (Y[i] - 0) * (Y[i + 1] - 0) < 0 && p >= i + 0.9 : p > 4.9 && (Y[i] - 3) * (Y[i + 1] - 3) < 0, i = Math.min(3, m - 1);
    return [...[0, 1, 2, 3].map(j => hit(j) ? h('rect', { key: 'g' + j, x: G.X(X[j]), y: G.Y(6), width: G.X(X[j + 1]) - G.X(X[j]), height: G.Y(-5) - G.Y(6), fill: L.GREEN, opacity: 0.14 }) : null), G.axes(), L.ln([G.X(-2.6), G.Y(v)], [G.X(2.7), G.Y(v)], L.RED, 2, { d: 1 }), ...X.map((x, j) => h('g', { key: 'p' + j }, G.pt(x, Y[j], m && m < 5 && (j === i || j === i + 1) ? L.ORANGE : L.BLUE))), m && m < 5 ? [L.ln([G.X(X[i]), G.Y(-4.7)], [G.X(X[i + 1]), G.Y(-4.7)], L.ORANGE, 5, { k: 'b' }), L.t(460, L.Y0 + 90, `$${String(X[i]).replace('-', '−')}$ to $${String(X[i + 1]).replace('-', '−')}$`, { size: 19, k: 'i' }), L.t(460, L.Y0 + 122, `heights $${String(Y[i]).replace('-', '−')}$ and $${String(Y[i + 1]).replace('-', '−')}$`, { c: L.ORANGE, k: 'h' }), L.t(460, L.Y0 + 158, Y[i] * Y[i + 1] < 0 ? '$0$ is between' : '$0$ is not between', { b: 1, c: Y[i] * Y[i + 1] < 0 ? L.GREEN : L.RED, k: 'v' })] : m === 5 ? [L.t(460, L.Y0 + 90, `line at ${L.num(v, 1)}`, { c: L.RED, k: 'l' }), L.t(460, L.Y0 + 122, 'solution in $[−2, −1]$', { b: 1, c: L.GREEN, k: 's' })] : null].flat(); }; });
A('uc1l16_half', 300, [
  '$f(x) = x^3 + x − 5$. $f(1) = −3$ and $f(2) = 5$: there is a root in $[1, 2]$.',
  'Middle $1.5$: $f(1.5) = −0.125$, negative. The change of sign is on the right: $[1.5, 2]$.',
  'Middle $1.75$: $f = 2.109$, positive. Keep the left half: $[1.5, 1.75]$.',
  'Middle $1.625$: $f = 0.916$, positive. Keep $[1.5, 1.625]$.',
  'Middle $1.5625$: $f = 0.377$, positive. Keep $[1.5, 1.5625]$. The root is about $1.516$.',
], L => { const G = L.graph({ x: [0.9, 2.1], y: [-4, 6], at: [30, 14, 420, 270], sx: 0.25, sy: 2 }), f = x => x * x * x + x - 5, I = [[1, 2], [1.5, 2], [1.5, 1.75], [1.5, 1.625], [1.5, 1.5625]];
  return p => { const m = Math.ceil(p - 1e-9), s = L.seg(p, m), a = m ? L.lerp(I[m - 1][0], I[m][0], L.fade ? Math.max(0, s * 2 - 1) : s) : 1, b = m ? L.lerp(I[m - 1][1], I[m][1], Math.max(0, s * 2 - 1)) : 2, mid = m ? (I[m - 1][0] + I[m - 1][1]) / 2 : 1.5;
    return [h('rect', { key: 'r', x: G.X(a), y: G.Y(6), width: Math.max(2, G.X(b) - G.X(a)), height: G.Y(-4) - G.Y(6), fill: L.GREEN, opacity: 0.16 }), G.axes(), L.ln([G.X(0.9), G.Y(0)], [G.X(2.1), G.Y(0)], L.AX, 1.4), G.f(f, L.BLUE, { a: 1, b: 2 }), h('g', { key: 'a' }, G.pt(a, f(a), L.RED)), h('g', { key: 'b' }, G.pt(b, f(b), L.GREEN)), m && s < 0.75 || m && p === m ? h('g', { key: 'm' }, G.pt(mid, f(mid), L.ORANGE)) : null, L.t(480, L.Y0 + 80, 'interval', { c: L.T2 }), L.t(480, L.Y0 + 106, `${L.num(a, 4)} to ${L.num(b, 4)}`, { b: 1 }), L.t(480, L.Y0 + 140, `length ${L.num(b - a, 4)}`), m ? L.t(480, L.Y0 + 178, `$f(${mid})$ = ${L.num(f(mid), 3)}`, { c: L.ORANGE }) : null]; }; });
// ---------- second edition: more scenes ----------
A('uc1l1_dot', 290, [
  'The parabola $y = x^2$, with the dot in its usual place. At $x = 2$ the value is $4$, and the curve heads for $4$ as well.',
  'Now the point is moved down to $(2, 1)$ and leaves a hole. The value is $1$. The curve still heads for $4$ from both sides.',
  'Now the point is taken away. There is no value at $2$. The curve still heads for $4$.',
  'Three different answers to “what is the value at $2$?”, one answer to “what is the limit at $2$?”.',
], L => { const G = L.graph({ x: [-2.4, 3.2], y: [-0.6, 8.6], at: [30, 14, 330, 262], sx: 1, sy: 1 }), f = x => x * x;
  return p => { const y = L.lerp(4, 1, L.seg(p, 1)), op = 1 - L.seg(p, 2), row = (i, v, m) => [L.t(430, L.Y0 + 96 + i * 34, v[0], { size: 17 }), L.t(560, L.Y0 + 96 + i * 34, v[1], { a: 'middle', c: L.RED, b: 1 }), L.t(640, L.Y0 + 96 + i * 34, '$4$', { a: 'middle', c: L.GREEN, b: 1 })];
    const w = L.lerp(0.6, 1.95, (p * 1.0) % 1), v = 4 - w;
    return [G.axes(), G.f(f, L.BLUE), G.hl(4, L.GREEN), G.arr([1.35, 1.82 - 0.35], [1.93, 3.55], L.GREEN, 2.4), G.arr([2.62, 6.95], [2.12, 4.6], L.GREEN, 2.4), G.pt(2, 4, L.BLUE, '', { hole: 1 }), op > 0.01 ? h('g', { opacity: op }, G.pt(2, y, L.RED, '', { r: 7 })) : null,
      L.t(560, L.Y0 + 60, 'value', { a: 'middle', c: L.RED }), L.t(640, L.Y0 + 60, 'limit', { a: 'middle', c: L.GREEN }), L.ln([425, L.Y0 + 70], [680, L.Y0 + 70], L.AX, 1.2), ...row(0, ['dot on curve', '$4$']), L.show(p, 1, ...row(1, ['dot moved', '$1$'])), L.show(p, 2, ...row(2, ['no dot', 'none']))]; }; });
A('uc1l2_wild', 290, [
  'The graph of $y = sin(π/x)$, with $x$ from $-1$ to $1$. What height does it head for at $0$?',
  'Zoom in ten times: the window is now $-0.1$ to $0.1$. The swings between $-1$ and $1$ are all still there.',
  'Zoom in ten times again: $-0.01$ to $0.01$. Nothing has calmed down.',
  'However close you come to $0$, the curve still reaches both $1$ and $-1$. It settles on no height, so there is no limit.',
], L => p => { const e = L.lerp(0, 2, Math.min(1, p / 2)), w = Math.pow(10, -e), G = L.graph({ x: [-1, 1], y: [-1.3, 1.3], at: [40, 14, 560, 250], nox: 1, sy: 1 }), pts = [];
  // equal steps in the angle π/x: every swing gets its points
  const a0 = Math.PI / w, R = Math.min(26 * a0, 150 * Math.PI), M = Math.ceil(R / Math.PI * 12), c = 1 / (1 + R / a0);  // beyond this many swings the ink runs together
  const side = s => { let d = ''; for (let i = 0; i <= M; i++) { const a = a0 + R * i / M, x = Math.PI / a / w; d += (i ? 'L' : 'M') + G.X(s * x).toFixed(1) + ' ' + G.Y(s * Math.sin(a)).toFixed(1); } return h('path', { d, fill: 'none', stroke: L.BLUE, strokeWidth: 1.3 }); };
  return [G.axes(), G.hl(1, L.AX), G.hl(-1, L.AX), h('rect', { x: G.X(-c), y: G.Y(1), width: G.X(c) - G.X(-c), height: G.Y(-1) - G.Y(1), fill: L.BLUE, opacity: 0.85 }), side(1), side(-1), L.t(G.X(-1), G.Y(0) + 20, L.num(-w, p < 1 ? 2 : 3), { size: 14, c: L.RED, b: 1 }), L.t(G.X(1), G.Y(0) + 20, L.num(w, p < 1 ? 2 : 3), { size: 14, a: 'end', c: L.RED, b: 1 }), L.t(G.X(-1), L.Y0 + 284, 'edges of the window in red', { size: 15, c: L.T2 })]; });
A('uc1l3_fool', 290, [
  'What does $y = sin(π/x)$ head for at $0$? Two students make a table.',
  'The first takes $0.1, 0.01, 0.001$. Every output is $0$. “The limit is $0$.”',
  'The second takes $0.3, 0.03, 0.003$. Every output is $-0.866$. “The limit is $-0.866$.”',
  'Both tables are correct, and they disagree. The wave never settles, so there is no limit at all.',
], L => { const G = L.graph({ x: [0, 0.36], y: [-1.35, 1.35], at: [40, 14, 330, 250], sx: 0.1, sy: 1 }), f = x => Math.sin(Math.PI / x), col = (X, c, xs, y, p, m) => [L.t(X, L.Y0 + 40, '$x$', { b: 1, c }), L.t(X + 70, L.Y0 + 40, '$y$', { b: 1, c }), L.ln([X - 4, L.Y0 + 50], [X + 120, L.Y0 + 50], c, 1.2), ...xs.map((x, i) => { const q = Math.min(1, Math.max(0, (p - m + 1) * 3.2 - i)); return q > 0 ? h('g', { opacity: q }, L.t(X, L.Y0 + 78 + i * 30, x, { size: 18 }), L.t(X + 70, L.Y0 + 78 + i * 30, y, { size: 18, c })) : null; })];
  return p => [G.axes(), h('path', { d: Array.from({ length: 2400 }, (_, i) => { const a = Math.PI / 0.36 + i / 2400 * 120, x = Math.PI / a; return (i ? 'L' : 'M') + G.X(x).toFixed(1) + ' ' + G.Y(Math.sin(a)).toFixed(1); }).join(''), fill: 'none', stroke: L.BLUE, strokeWidth: 1.3 }),
    L.show(p, 1, ...[0.1, 0.05, 1 / 15].map(x => G.pt(x, 0, L.GREEN, '', { r: 6 }))), L.show(p, 2, G.pt(0.3, f(0.3), L.RED, '', { r: 7 }), G.pt(0.03, f(0.03), L.RED, '', { r: 6 })),
    ...(p > 0.01 ? col(420, L.GREEN, ['0.1', '0.01', '0.001'], '$0$', p, 1) : []), ...(p > 1.01 ? col(570, L.RED, ['0.3', '0.03', '0.003'], '$-0.866$', p, 2) : []), L.show(p, 3, L.t(420, L.Y0 + 220, 'two tables, two answers:', { b: 1 }), L.t(420, L.Y0 + 246, 'no limit at $0$', { b: 1, c: L.RED }))]; });
A('uc1l4_slope', 310, [
  'The demand stays the same all the time: outputs within $1$ of $5$. The line through $(3, 5)$ has the slope $1$. The answer is $δ = 1$.',
  'Slope $2$: the output moves twice as fast as the input. Now only $δ = 0.5$ keeps the line in the green band.',
  'Slope $5$: the line leaves the green band five times as fast. $δ = 0.2$.',
  'The rule for every line: $δ$ is $ε$ divided by the slope (without its sign).',
], L => { const G = Object.assign(L.graph({ x: [1.6, 4.4], y: [3, 7], at: [40, 14, 360, 270], sx: 0.5, sy: 1 }), { x0: 1.6, x1: 4.4, y0: 3, y1: 7 });
  return p => { const m = p <= 1 ? L.lerp(1, 2, L.seg(p, 1)) : L.lerp(2, 5, L.seg(p, 2)), d = 1 / m; return [...BANDS(L, G, 3, d, 5, 1), G.axes(), G.line(3, 5, m, L.BLUE, 2.8), G.pt(3, 5, L.BLUE), L.t(450, L.Y0 + 70, `slope = ${L.num(m, 1)}`, { size: 19, c: L.BLUE }), L.t(450, L.Y0 + 104, '$ε$ = 1', { size: 19, c: L.GREEN }), L.t(450, L.Y0 + 138, `$δ$ = 1/${L.num(m, 1)} = ${L.num(d, 2)}`, { size: 19, b: 1 }), L.show(p, 3, L.t(450, L.Y0 + 190, '$δ$ = $ε$ / slope', { size: 20, c: L.RED, b: 1 }))]; }; });
A('uc1l5_rect', 290, [
  'A rectangle with the sides $f(x)$ and $g(x)$. Its area is the product. Here $f$ will head for $3$ and $g$ for $2$.',
  'The input $x$ slides toward $a$. The side $f(x)$ comes to $3$ and the side $g(x)$ to $2$.',
  'The orange strips get thin. The area heads for $3 · 2 = 6$: the product of the limits.',
], L => { const X0 = 60, Y1 = L.Y0 + 262, k = 74;
  return p => { const e = p <= 1 ? L.lerp(1, 0.12, L.seg(p, 1)) : L.lerp(0.12, 0.005, L.seg(p, 2)), a = 3 + 0.9 * e, b = 2 + 1.1 * e;
    return [h('rect', { x: X0, y: Y1 - b * k, width: a * k, height: b * k, fill: L.ORANGE, fillOpacity: 0.35, stroke: L.ORANGE, strokeWidth: 1.6 }), h('rect', { x: X0, y: Y1 - 2 * k, width: 3 * k, height: 2 * k, fill: '#cfe2f5', stroke: L.BLUE, strokeWidth: 1.8 }), L.t(X0 + 1.5 * k, Y1 - k + 6, '$3 · 2 = 6$', { a: 'middle', c: '#1f5fa8', size: 19 }),
      L.t(X0 + 1.5 * k, Y1 + 22, `$f(x)$ = ${L.num(a, 3)}`, { a: 'middle' }), L.t(X0 - 8, Y1 - k, '$g(x)$', { a: 'end' }), L.t(430, L.Y0 + 80, `$f(x)$ = ${L.num(a, 3)}`, { size: 19 }), L.t(430, L.Y0 + 110, `$g(x)$ = ${L.num(b, 3)}`, { size: 19 }), L.ln([430, L.Y0 + 122], [620, L.Y0 + 122], L.AX, 1.2), L.t(430, L.Y0 + 148, `$f(x) · g(x)$ = ${L.num(a * b, 3)}`, { size: 19, c: L.ORANGE, b: 1 }), L.show(p, 2, L.t(430, L.Y0 + 196, 'the area heads for $6$', { c: L.GREEN, b: 1, size: 19 }))]; }; });
A('uc1l6_abs', 300, [
  'The inside $x − 3$ and its absolute value $|x − 3|$. Start on the right, at $x = 6$.',
  'Right of $3$ the inside is positive. Both bars are equal, and the quotient is $1$ all the way.',
  'Left of $3$ the inside is negative. The absolute value flips the bar upward. Same length, other direction: the quotient is $−1$.',
  'So the quotient jumps from $−1$ to $1$ at $x = 3$. There is no limit.',
], L => { const G = L.graph({ x: [-1, 7.4], y: [-2, 2], at: [30, 14, 350, 260], sx: 1, sy: 1 }), y0 = L.Y0 + 150, B = (x, v, c, s) => [h('rect', { x: x - 24, y: v > 0 ? y0 - v * 30 : y0, width: 48, height: Math.abs(v) * 30, fill: c, fillOpacity: 0.4, stroke: c, strokeWidth: 1.5 }), L.t(x, L.Y0 + 262, s, { a: 'middle', c, size: 15 })];
  return p => { const x = p <= 1 ? L.lerp(6, 3.05, L.seg(p, 1)) : p <= 1.02 ? 3.05 : p <= 2 ? L.lerp(2.95, 0.5, L.seg(p, 2)) : L.lerp(0.5, 2.95, L.seg(p, 3)), d = x - 3, q = d > 0 ? 1 : -1;
    return [G.axes(), G.seg([-1, -1], [2.9, -1], L.RED, 2.6), G.seg([3.1, 1], [7, 1], L.BLUE, 2.6), G.vl(x), G.pt(3, -1, L.RED, '', { hole: 1 }), G.pt(3, 1, L.BLUE, '', { hole: 1 }), G.pt(x, q, L.TX), G.t(q > 0 ? 5 : 1.2, q > 0 ? 1.3 : -1.55, `quotient = $${q}$`, { a: 'middle' }),
      L.ln([400, y0], [660, y0], L.AX, 1.3), ...B(455, d, L.ORANGE, `$x − 3$ = ${L.num(d, 2)}`), ...B(600, Math.abs(d), L.PURPLE, `$|x − 3|$ = ${L.num(Math.abs(d), 2)}`), L.t(530, L.Y0 + 24, `$x$ = ${L.num(x, 2)}`, { a: 'middle', b: 1 })]; }; });
A('uc1l8_share', 300, [
  'The zeros in $(x² − 16)/(x² − 8x + 16)$ at $x = 4$. Factor both sides.',
  'One factor $(x − 4)$ on top, two below. Each red factor is $0$ at $4$.',
  'Cancel one pair. The top has no zero left, the bottom still has one.',
  'Substitute again: $8/0$. That is box B, no limit. If the numbers of zeros had been equal, a real number would have come out.',
], L => { const cx = 250, y = L.Y0 + 60, w = 112, box = (x, yy, s, c, gone) => [h('rect', { x: x - w / 2, y: yy - 20, width: w, height: 38, rx: 6, fill: c === L.RED ? '#fbe0dd' : '#e4eef9', stroke: c, strokeWidth: 1.5, opacity: gone ? 0.3 : 1 }), L.t(x, yy + 5, s, { a: 'middle', c, size: 17, op: gone ? 0.3 : 1 }), gone ? L.ln([x - w / 2, yy + 18], [x + w / 2, yy - 20], L.TX, 2) : null];
  return p => { const g = p >= 2; return [ ...(p < 1 ? [L.t(cx, y + 5, '$x² − 16$', { a: 'middle', size: 20 }), L.t(cx, y + 75, '$x² − 8x + 16$', { a: 'middle', size: 20 })] : [...box(cx - 62, y, '$x − 4$', L.RED, g), ...box(cx + 62, y, '$x + 4$', L.BLUE), ...box(cx - 62, y + 70, '$x − 4$', L.RED, g), ...box(cx + 62, y + 70, '$x − 4$', L.RED)]), L.ln([cx - 130, y + 35], [cx + 130, y + 35], L.TX, 2),
    L.show(p, 1, L.t(430, y + 5, 'zeros on top: 1', { c: L.RED })), L.show(p, 1, L.t(430, y + 75, 'zeros below: 2', { c: L.RED })), L.show(p, 2, L.t(cx, y + 130, 'left: $(x + 4)/(x − 4)$', { a: 'middle', size: 18 })), L.show(p, 3, L.t(cx, y + 168, 'at $4$: $8/0$, no limit', { a: 'middle', size: 19, b: 1, c: L.RED }))]; }; });
A('uc1l7_slope', 300, [
  'The curve $y = x²$. A line through $(3, 9)$ and the point at $3 + h$. Its slope is $6 + h$.',
  'Make $h$ smaller. The second point slides down the curve, and the slope heads for $6$.',
  'At $h = 0$ the formula $((3 + h)² − 9)/h$ is $0/0$. The simplified $6 + h$ has no such trouble: the limit is $6$.',
], L => { const G = L.graph({ x: [-0.4, 5.3], y: [0, 26], at: [44, 14, 410, 262], sx: 1, sy: 5 });
  return p => { const e = p <= 1 ? L.lerp(2, 0.05, L.seg(p, 1)) : 0.05, m = 6 + e, x1 = 3 + e;
    return [G.axes(), G.f(x => x * x, L.BLUE, 2.4, -0.4, 5.05), G.seg([3 - 8 / m, 1], [Math.min(5.1, 3 + 17 / m), Math.min(9 + 2.1 * m, 26)], L.RED, 2.2), G.pt(3, 9, L.TX, '$(3, 9)$', { a: 'end', dx: -10 }), G.pt(x1, x1 * x1, L.RED),
      L.t(485, L.Y0 + 60, `$h$ = ${L.num(e, 2)}`, { size: 19 }), L.t(485, L.Y0 + 92, `slope = $6 + h$ = ${L.num(m, 2)}`, { size: 19, c: L.RED, b: 1 }), L.show(p, 2, L.t(485, L.Y0 + 136, 'limit $6$', { size: 20, c: L.GREEN, b: 1 }))]; }; });
A('uc1l9_match', 300, [
  'The wave $y = sin(4x)$ and the line $y = 4x$, from $0$ to $0.8$. The quotient $sin(4x)/x$ is far from $4$.',
  'Zoom in. Near $0$ the wave runs along the line.',
  'At $x = 0.02$ the quotient is $4.00$. The wave starts with the steepness $4$, so the limit is $4$.',
], L => p => { const w = p <= 1 ? L.lerp(0.8, 0.2, L.seg(p, 1)) : L.lerp(0.2, 0.02, L.seg(p, 2)), G = L.graph({ x: [0, w * 1.15], y: [0, w * 4], at: [56, 14, 340, 240], sx: w > 0.5 ? 0.2 : w > 0.12 ? 0.05 : w > 0.05 ? 0.02 : 0.005, sy: w > 0.5 ? 1 : w > 0.12 ? 0.2 : w > 0.05 ? 0.05 : 0.02 }), q = Math.sin(4 * w) / w;
    return [G.axes(), G.f(x => 4 * x, L.RED, { d: 1, w: 2 }), G.f(x => Math.sin(4 * x), L.BLUE, { w: 3 }), G.pt(w, Math.sin(4 * w), L.BLUE), L.t(460, L.Y0 + 60, `$x$ = ${L.num(w, 3)}`, { size: 19 }), L.t(460, L.Y0 + 92, `$sin(4x)$ = ${L.num(Math.sin(4 * w), 4)}`, { size: 19, c: L.BLUE }), L.t(460, L.Y0 + 124, `quotient = ${L.num(q, 3)}`, { size: 19, b: 1 }), L.show(p, 2, L.t(460, L.Y0 + 166, 'limit $4$', { size: 20, b: 1, c: L.GREEN }))]; });
A('uc1l10_dot', 300, [
  'The left piece heads for $3$, the right piece starts at $1$. Which height for the dot at $x = 2$ would close the break?',
  'Height $3$: the dot fits the left piece. The right side is still $2$ units away.',
  'Height $1$: now it fits the right piece, and the left side is $2$ units away.',
  'Height $2$, in the middle: it fits neither side. No single dot can close a jump.',
], L => { const G = L.graph({ x: [-1.4, 4.6], y: [-2.6, 4.6], at: [40, 14, 360, 256], sx: 1, sy: 1 });
  return p => { const y = p <= 1 ? L.lerp(4.2, 3, L.seg(p, 1)) : p <= 2 ? L.lerp(3, 1, L.seg(p, 2)) : L.lerp(1, 2, L.seg(p, 3)), gl = Math.abs(3 - y), gr = Math.abs(1 - y);
    return [G.axes(), G.vl(2), G.f(x => x + 1, L.BLUE, { b: 1.95 }), G.f(x => 5 - 2 * x, L.GREEN, { a: 2.05, b: 3.8 }), G.pt(2, 3, L.BLUE, '', { hole: 1 }), G.pt(2, 1, L.GREEN, '', { hole: 1 }), gl > 0.15 ? G.arr([1.86, y], [1.86, 3], L.RED, 2) : null, gr > 0.15 ? G.arr([2.14, y], [2.14, 1], L.RED, 2) : null, G.pt(2, y, L.TX, '', { r: 6 }),
      L.t(450, L.Y0 + 70, `dot at height ${L.num(y, 1)}`, { size: 19, b: 1 }), L.t(450, L.Y0 + 104, `gap to the left piece: ${L.num(gl, 1)}`, { size: 18, c: L.BLUE }), L.t(450, L.Y0 + 134, `gap to the right piece: ${L.num(gr, 1)}`, { size: 18, c: L.GREEN })]; }; });
A('uc1l11_fingers', 310, [
  'Two fingers on the graph, one on each side of $x = 2$. Both move toward $2$.',
  'They run toward the heights $3$ and $3$. Both one-sided limits exist, and they are equal: the limit is $3$.',
  'Now look for the filled dot: it is at height $1$. So $f$ is defined, $f(2) = 1$.',
  'Limit $3$, value $1$: not equal, not continuous. Three of the four statements are true.',
], L => { const G = L.graph({ x: [-1.2, 5.4], y: [-0.8, 5], at: [36, 14, 350, 262], sx: 1, sy: 1 }), f = x => x < 2 ? 3 - 0.35 * (x - 2) * (x - 2) : 3 + 0.18 * (x - 2) * (x - 2);
  const row = (i, s, v, p, m) => [L.t(430, L.Y0 + 50 + i * 40, s, { size: 17 }), L.show(p, m, L.t(405, L.Y0 + 50 + i * 40, v ? '✓' : '✗', { size: 20, b: 1, c: v ? L.GREEN : L.RED }))];
  return p => { const d = L.lerp(2.6, 0.12, L.seg(p, 1)), a = 2 - d, b = 2 + d; return [G.axes(), G.vl(2), G.f(f, L.BLUE, { a: -0.9, b: 1.94 }), G.f(f, L.BLUE, { a: 2.06, b: 5.1 }), G.pt(2, 3, L.BLUE, '', { hole: 1 }), G.pt(2, 1, L.BLUE), G.pt(a, f(a), L.ORANGE, '', { r: 8 }), G.pt(b, f(b), L.ORANGE, '', { r: 8 }), G.seg([0, f(a)], [a, f(a)], L.ORANGE, 1.4, 1), G.seg([b, f(b)], [0, f(b)], L.ORANGE, 1.4, 1), L.show(p, 2, G.t(2.15, 0.85, 'dot at $1$', { size: 16 })),
    ...row(0, 'both one-sided limits exist', 1, p, 1), ...row(1, 'the limit exists', 1, p, 1), ...row(2, '$f$ is defined at $2$', 1, p, 2), ...row(3, '$f$ is continuous at $2$', 0, p, 3)]; }; });
A('uc1l12_ends', 300, [
  'A jump at $x = 1$: the filled dot belongs to the left piece. First the interval $[−2, 1]$.',
  'Slide from $−2$ to $1$. The curve reaches the dot from the inside: continuous over $[−2, 1]$.',
  'Now $[1, 4]$. Start at the dot at height $2$. The curve on the right begins at $−1$, so the pencil must jump: not continuous.',
  'The open interval $(1, 4)$ leaves out the dot. Nobody asks about $x = 1$: continuous.',
], L => { const G = L.graph({ x: [-2.8, 5], y: [-2.6, 4], at: [30, 14, 380, 236], sx: 1, sy: 1 }), l = x => 2 - 0.22 * (x - 1) * (x - 1) + 0.35 * (1 - x), r = x => -1 + 0.8 * (x - 1);
  return p => { const m = Math.max(0, p), I = m <= 1 ? [-2, 1, L.BLUE] : [1, 4, m <= 2 ? L.RED : L.GREEN], x = m <= 1 ? L.lerp(-2, 1, L.seg(p, 1)) : m <= 2 ? L.lerp(1, 4, L.seg(p, 2)) : L.lerp(1.12, 4, L.seg(p, 3));
    return [G.axes(), h('rect', { x: G.X(I[0]), y: G.Y(4), width: G.X(I[1]) - G.X(I[0]), height: G.Y(-2.6) - G.Y(4), fill: I[2], fillOpacity: 0.1 }), G.f(l, L.TX, { a: -2.5, b: 1 }), G.f(r, L.TX, { a: 1.06, b: 4.6 }), G.pt(1, 2, L.TX), G.pt(1, -1, L.TX, '', { hole: 1 }), m > 1 && m <= 2 ? G.arr([1.12, 1.9], [1.12, -0.85], L.RED, 2.4) : null, m > 2 ? L.arr([G.X(1), G.Y(2) - 26], [G.X(1), G.Y(2) - 8], L.T2, 1.6) : null, G.pt(x, x <= 1 ? l(x) : r(x), I[2], '', { r: 7 }),
      L.show(p, 1, L.t(440, L.Y0 + 60, '$[−2, 1]$: continuous', { c: L.BLUE, b: 1 })), L.show(p, 2, L.t(440, L.Y0 + 100, '$[1, 4]$: not continuous', { c: L.RED, b: 1 })), L.show(p, 3, L.t(440, L.Y0 + 140, '$(1, 4)$: continuous', { c: L.GREEN, b: 1 }))]; }; });
A('uc1l13_osc', 310, [
  'The curve $y = x · sin(1/x)$ swings between the lines $y = x$ and $y = −x$. At $x = 0$ it has no value. The dot is a first try, at height $0.1$.',
  'Zoom in. The swings go on, but they get lower and lower. The dot at $0.1$ is far above the curve.',
  'Move the dot to height $0$, the limit. Now it closes the hole.',
], L => p => { const w = p <= 1 ? L.lerp(0.5, 0.12, L.seg(p, 1)) : 0.12, y = p <= 1 ? 0.1 : L.lerp(0.1, 0, L.seg(p, 2)), G = L.graph({ x: [-w, w], y: [-w, w], at: [30, 14, 420, 262], sx: w > 0.3 ? 0.2 : 0.05, sy: w > 0.3 ? 0.2 : 0.05 });
    const path = s => { let d = ''; const T = 1 / w, U = T + 2 * Math.PI * 40, n = 2400; for (let i = 0; i <= n; i++) { const t = T + (U - T) * i / n, x = s / t; d += (i ? 'L' : 'M') + G.X(x).toFixed(1) + ' ' + G.Y(Math.sin(t) / t).toFixed(1); } return h('path', { d, fill: 'none', stroke: L.BLUE, strokeWidth: 1.5 }); }, z = 1 / (1 / w + 2 * Math.PI * 40);
    return [G.axes(), G.seg([-w, -w], [w, w], L.RED, 1.4, 1), G.seg([-w, w], [w, -w], L.RED, 1.4, 1), path(1), path(-1), L.poly([G.P(0, 0), G.P(z, z), G.P(z, -z)], L.BLUE, 0.9), L.poly([G.P(0, 0), G.P(-z, z), G.P(-z, -z)], L.BLUE, 0.9), G.pt(0, 0, L.BLUE, '', { hole: 1 }), G.pt(0, y, L.GREEN, '', { r: 6.5 }), L.t(480, L.Y0 + 70, `$k$ = ${L.num(y, 2)}`, { size: 20, b: 1, c: L.GREEN }), L.show(p, 2, L.t(480, L.Y0 + 104, 'the hole is closed', { size: 18, c: L.GREEN }))]; });
A('uc1l14_ceiling', 310, [
  'A ceiling at $10$. The curve $y = 1/(x − 2)^2$ is above it as soon as $x$ is less than $0.32$ away from $2$.',
  'Raise the ceiling to $100$. The curve is above it for all $x$ less than $0.1$ away from $2$.',
  'A ceiling at $1000$: now the distance must be less than $0.032$. The strip is narrow, but it is there.',
  'For every ceiling there is such a strip. That is what $lim = ∞$ says.',
], L => p => { const c = p <= 1 ? 10 * Math.pow(10, L.seg(p, 1)) : p <= 2 ? 100 * Math.pow(10, L.seg(p, 2)) : 1000, d = 1 / Math.sqrt(c), top = c * 1.6, G = L.graph({ x: [0.8, 3.2], y: [0, top], at: [66, 16, 350, 240], sx: 0.5, sy: c < 30 ? 5 : c < 300 ? 50 : 500 });
    return [h('rect', { x: G.X(2 - d), y: G.Y(top), width: G.X(2 + d) - G.X(2 - d), height: G.Y(0) - G.Y(top), fill: L.GREEN, fillOpacity: 0.2 }), G.axes(), G.f(x => 1 / ((x - 2) * (x - 2)), L.BLUE, { a: 0.8, b: 2 - 0.79 * d, n: 900 }), G.f(x => 1 / ((x - 2) * (x - 2)), L.BLUE, { a: 2 + 0.79 * d, b: 3.2, n: 900 }), G.vl(2), G.hl(c, L.RED, { w: 2 }), L.t(460, L.Y0 + 70, `ceiling: ${Math.round(c)}`, { size: 19, c: L.RED, b: 1 }), L.t(460, L.Y0 + 104, `strip: $2$ ± ${L.num(d, 3)}`, { size: 19, c: L.GREEN, b: 1 })]; });
A('uc1l15_strip', 300, [
  'The curve swings around the height $3$. First a strip of $±1$.',
  'From about $x = 2.2$ on, the curve never leaves the strip of $±1$ again.',
  'A strip of $±0.5$: now it takes until about $x = 5.4$.',
  'A strip of $±0.25$: from about $x = 14.4$ on. Thinner strip, later start, but there is always a start.',
], L => { const f = x => 3 + 4 * Math.sin(x) / (x + 1), last = w => { let t = 0; for (let x = 0; x < 60; x += 0.01) if (Math.abs(f(x) - 3) > w) t = x; return t; }, W = [1, 1, 0.5, 0.25], T = W.map(last);
  return p => { const k = Math.min(3, Math.floor(p)), q = p - k, w = k < 1 ? 1 : k < 3 ? L.lerp(W[k], W[k + 1], q) : 0.25, t = last(w), s = L.seg(p, 1), G = L.graph({ x: [0, 25], y: [0, 5], at: [44, 16, 600, 232], sx: 5, sy: 1 });
    return [h('rect', { x: G.X(0), y: G.Y(3 + w), width: G.X(25) - G.X(0), height: G.Y(3 - w) - G.Y(3 + w), fill: L.GREEN, fillOpacity: 0.18 }), G.axes(), G.seg([0, 3], [25, 3], L.RED, 2, 1), G.f(f, L.GRAY, { a: 0, b: 25, n: 500 }), s > 0 && G.f(f, L.BLUE, { a: t, b: L.lerp(t, 25, s), n: 500, w: 4 }), s > 0 && G.vl(t, L.ORANGE, { w: 2 }), s > 0 && L.t(G.X(t) + 6, G.Y(0.5), `from ${L.num(t, 1)} on`, { c: L.ORANGE, b: 1, size: 17 }), L.t(560, G.Y(4.5), `strip ± ${L.num(w, 2)}`, { c: L.GREEN, b: 1, size: 17, a: 'middle' })]; }; });
A('uc1l15_wild', 320, [
  'Left: $4·cos(x)/x$. Right: $(x^2 + 4)/cos(x)$. Both contain the same cosine.',
  'Left, the growing $x$ stands below. The swings are squeezed between two curves that go to $0$.',
  'Right, the growing part stands on top. Every zero of the cosine makes a vertical asymptote, and the pieces lie far up, far down, far up.',
  'Left the limit is $0$. Right there is no limit, not even $∞$.',
], L => p => { const G = L.graph({ x: [0, 20], y: [-2, 2], at: [40, 30, 280, 220], sx: 5, sy: 1 }), R = L.graph({ x: [0, 20], y: [-900, 900], at: [390, 30, 280, 220], sx: 5, sy: 300 }), a = L.seg(p, 1), b = L.seg(p, 2), out = [G.axes(), R.axes()], pi = Math.PI, r = x => (x * x + 4) / Math.cos(x);
    if (a > 0) out.push(G.f(x => 4 / x, L.GREEN, { a: 2, b: L.lerp(2, 20, a), d: 1, w: 2 }), G.f(x => -4 / x, L.GREEN, { a: 2, b: L.lerp(2, 20, a), d: 1, w: 2 }));
    const e = L.lerp(4, 20, a); out.push(G.f(x => 4 * Math.cos(x) / x, L.BLUE, { a: 1.3, b: e, n: 500 }), G.pt(e, 4 * Math.cos(e) / e, L.BLUE));
    const ends = [0, 0.5, 1.5, 2.5, 3.5, 4.5, 5.5, 6.366], lim = L.lerp(3, 20, b);
    for (let i = 0; i < 7; i++) { const lo = ends[i] * pi + (i ? 1e-3 : 0), hi = Math.min(ends[i + 1] * pi - 1e-3, lim); if (hi > lo) { const xs = []; for (let x = lo; x <= hi; x += 0.004) if (Math.abs(r(x)) <= 900) xs.push(x); if (xs.length > 1) out.push(R.f(r, L.RED, { a: xs[0], b: xs[xs.length - 1], n: 300 })); } if (i && ends[i] * pi < lim) out.push(R.vl(ends[i] * pi, L.GRAY)); }
    out.push(L.t(180, L.Y0 + 14, 'over something that grows: calm', { a: 'middle', c: L.BLUE, b: 1, size: 16 }), L.t(530, L.Y0 + 14, 'below something that grows: wild', { a: 'middle', c: L.RED, b: 1, size: 16 })); return out; });
A('uc1l16_try', 300, [
  'Start at height $1$, end at height $6$. The dashed line lies at $4$, in between.',
  'The pencil may climb and turn back as often as it wants, as long as it stays below the line.',
  'But the end lies above the line. Sooner or later the pencil has to cross. That place is $c$.',
  'The only way around it: lift the pencil and jump over the line. Then the function is not continuous.',
], L => { const f = x => x <= 5 ? 1 + 0.9 * x - 0.13 * x * x + 1.35 * Math.sin(1.9 * x) * Math.min(1, x / 1.2) * 0.8 : null, pts = [[0, 1], [0.8, 2.6], [1.6, 3.5], [2.4, 2.4], [3.2, 1.7], [4, 3], [4.6, 3.6], [5.3, 2.9], [6, 3], [6.6, 4], [7.2, 5.4], [8, 6]];
  const g = x => { let i = 0; while (i < pts.length - 2 && x > pts[i + 1][0]) i++; const P = pts, d = j => j <= 0 ? (P[1][1] - P[0][1]) / (P[1][0] - P[0][0]) : j >= P.length - 1 ? (P[j][1] - P[j - 1][1]) / (P[j][0] - P[j - 1][0]) : ((P[j][1] - P[j - 1][1]) * (P[j + 1][1] - P[j][1]) <= 0 ? 0 : (P[j + 1][1] - P[j - 1][1]) / (P[j + 1][0] - P[j - 1][0])), h0 = P[i + 1][0] - P[i][0], t = (x - P[i][0]) / h0, m = d(i) * h0, n = d(i + 1) * h0, a = P[i][1], b = P[i + 1][1]; return (2 * t * t * t - 3 * t * t + 1) * a + (t * t * t - 2 * t * t + t) * m + (3 * t * t - 2 * t * t * t) * b + (t * t * t - t * t) * n; };
  return p => { const G = L.graph({ x: [0, 9], y: [0, 7], at: [44, 14, 390, 236], sx: 1, sy: 1 }), e = p <= 1 ? L.lerp(0, 0.4, L.seg(p, 1)) : 0, x1 = p <= 1 ? 0.8 * L.seg(p, 1) : p <= 2 ? L.lerp(0.8, 6, L.seg(p, 2)) : p <= 3 ? L.lerp(6, 8, L.seg(p, 2)) : 8, w = L.seg(p, 1), a = p < 1 ? 5.8 * L.seg(p, 1) : 5.8, b = L.lerp(5.8, 8, L.seg(p, 2)), jump = p > 2, j = L.seg(p, 3), out = [G.axes(), G.seg([0, 4], [9, 4], L.RED, 2, 1)];
    if (!jump) out.push(G.f(g, L.BLUE, { a: 0, b: Math.max(0.02, p <= 1 ? a : b), n: 300 })); else { const k = Math.min(1, j); out.push(G.f(g, k > 0 ? L.GRAY : L.BLUE, { a: 0, b: 8, n: 300 })); if (k > 0) { out.push(G.f(x => 1 + 0.45 * x, L.ORANGE, { a: 0, b: Math.max(0.02, Math.min(4, 8 * k)), n: 60 })); if (k > 0.5) out.push(G.f(x => 5 + 0.25 * (x - 4), L.ORANGE, { a: 4, b: Math.max(4.02, 8 * k), n: 60 }), G.pt(4, 2.8, L.ORANGE, '', { hole: 1 }), G.pt(4, 5, L.ORANGE)); } }
    out.push(G.pt(0, 1, L.GREEN, 'start', { dx: 10, dy: 16 }), G.pt(8, 6, L.GREEN, 'end', { dx: 8, dy: -4 }));
    if (p >= 2) out.push(G.pt(6.6, 4, L.RED), G.vl(6.6, L.RED), L.t(G.X(6.6) + 6, G.Y(0.4), '$c$', { c: L.RED, b: 1, size: 18 }));
    out.push(L.t(462, L.Y0 + 70, p < 1 || a < 5.7 ? 'below the line' : p < 2 ? 'now it must get up' : p <= 2.05 ? 'crossed at $c$' : 'jumped over the line:', { size: 18, b: 1, c: p > 2.05 ? L.ORANGE : p >= 2 ? L.RED : L.BLUE }), p > 2.05 && L.t(462, L.Y0 + 96, 'not continuous', { size: 18, b: 1, c: L.ORANGE })); return out; }; });
