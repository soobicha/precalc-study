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
        L.t(440, L.Y0 + 60, `$h$ = ${L.num(h1, 2)} s`, { size: 19 }), L.t(440, L.Y0 + 90, `distance = ${L.num(f(2 + h1) - 20, 4)} m`, { size: 19 }), L.t(440, L.Y0 + 120, `average speed = ${L.num(m, 2)} m/s`, { size: 19, c: L.RED })),
      L.show(p, 4, L.t(440, L.Y0 + 180, 'closes in on $20$ m/s', { size: 20, c: L.GREEN, b: 1 }))]; }; });
