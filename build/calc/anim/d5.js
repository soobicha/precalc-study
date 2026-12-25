// Calculus 2, unit 5: step animations. at: [left, top (below the caption), width, height]
H('PAR', (L, G, fx, fy, a, b, c, w, dash) => { if (Math.abs(b - a) < 1e-6) return null; const q = [], n = 160; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; q.push(G.P(fx(t), fy(t)).join(',')); } return h('polyline', { points: q.join(' '), fill: 'none', stroke: c, strokeWidth: w || 3, strokeLinejoin: 'round', strokeDasharray: dash ? '6 5' : undefined }); });
H('POL', (L, G, r, a, b, c, w, dash) => PAR(L, G, t => r(t) * Math.cos(t), t => r(t) * Math.sin(t), a, b, c, w, dash));
H('SEC', (L, G, r, a, b, c, op, g) => { if (b - a < 1e-6) return null; const q = [], n = 90; for (let i = 0; i <= n; i++) { const t = a + (b - a) * i / n; q.push(G.P(r(t) * Math.cos(t), r(t) * Math.sin(t))); } if (g) for (let i = n; i >= 0; i--) { const t = a + (b - a) * i / n; q.push(G.P(g(t) * Math.cos(t), g(t) * Math.sin(t))); } else q.push(G.P(0, 0)); return L.poly(q, c, op); });
H('WP', (L, W, p) => { const i = Math.min(W.length - 2, Math.floor(p)); return L.lerp(W[i], W[i + 1], Math.min(1, p - i)); });
H('INT', (f, a, b) => { let s = 0; const n = 400; for (let i = 0; i < n; i++) s += f(a + (i + .5) * (b - a) / n); return s * (b - a) / n; });
A('ud5l1_boat', 370, [
  '$t=0$: $x=0$ and $y=0$. The boat is at the origin.',
  '$t=1$: $x=2$, $y=3$. The point (2, 3).',
  '$t=2$: $x=4$, $y=4$. The highest point.',
  '$t=3$: $x=6$ still grows, $y=3$ falls again.',
  '$t=4$: the point (8, 0). Two numbers over time, one path.',
], L => { const X = t => 2 * t, Y = t => 4 * t - t * t, G = L.graph({ x: [0, 9], y: [0, 5], at: [230, 6, 380, 250], sx: 2, sy: 1 }), B = L.Y0 + 256;
  return p => { const t = p, k = 26; return [G.axes(), PAR(L, G, X, Y, 0, t, L.BLUE, 3.4), ...[0, 1, 2, 3, 4].filter(q => q <= t + .01).map(q => h('g', { key: 'k' + q }, G.pt(X(q), Y(q), L.RED, String(q), { r: 5, dx: 8, dy: -8, size: 15 }))), G.pt(X(t), Y(t), L.RED, null, { r: 7 }), L.ln([20, B], [190, B], L.TX, 1.5), L.box(40, B - X(t) * k, 44, X(t) * k, { f: L.ORANGE, op: .5, c: L.ORANGE, r: 0 }), L.box(120, B - Y(t) * k, 44, Y(t) * k, { f: L.GREEN, op: .5, c: L.GREEN, r: 0 }), L.t(62, B - X(t) * k - 8, L.num(X(t), 1), { a: 'middle', size: 17, b: 1, c: L.ORANGE }), L.t(142, B - Y(t) * k - 8, L.num(Y(t), 1), { a: 'middle', size: 17, b: 1, c: L.GREEN }), L.t(62, B + 24, '$x$', { a: 'middle', size: 19, c: L.ORANGE }), L.t(142, B + 24, '$y$', { a: 'middle', size: 19, c: L.GREEN }), L.t(500, L.Y0 + 24, '$t=' + L.num(t, 1) + '$', { size: 21, b: 1, c: L.RED })]; }; });
A('ud5l1_loop', 390, [
  '$t=-2$: the point comes from below at (4, −2). Both speeds: −4 and 9.',
  '$t=-1$: the top. dy/dt is 0, the tangent is horizontal.',
  '$t=0$: dx/dt is 0, the tangent is vertical. The point moves straight down.',
  '$t=1$: the bottom. Horizontal again.',
  '$t=2$: up to the right, slope 9/4.',
], L => { const X = t => t * t, Y = t => t * t * t - 3 * t, G = L.graph({ x: [-.6, 5], y: [-3.4, 3.4], at: [30, 6, 390, 300], sx: 1, sy: 1 });
  return p => { const t = p - 2, dx = 2 * t, dy = 3 * t * t - 3, l = Math.hypot(dx, dy) || 1, u = 1.1 * dx / l, v = 1.1 * dy / l, x = X(t), y = Y(t); return [G.axes(), PAR(L, G, X, Y, -2.12, 2.12, L.GRAY, 2), PAR(L, G, X, Y, -2.12, t, L.BLUE, 3.4), G.seg([x - u, y - v], [x + u, y + v], L.RED, 3), G.pt(x, y, L.RED, null, { r: 7 }), L.t(450, L.Y0 + 60, '$t=' + L.num(t, 1) + '$', { size: 20 }), L.t(450, L.Y0 + 98, 'dx/dt = ' + L.num(dx, 1), { size: 18, b: 1, c: L.ORANGE }), L.t(450, L.Y0 + 132, 'dy/dt = ' + L.num(dy, 1), { size: 18, b: 1, c: L.GREEN }), L.t(450, L.Y0 + 170, 'slope ' + (Math.abs(dx) < .08 ? 'vertical' : L.num(dy / dx, 2)), { size: 19, b: 1, c: L.RED })]; }; });
A('ud5l2_twice', 400, [
  'The boat starts. The slope is 2.',
  'After one minute the slope is 1: one less. But $x$ has grown by 2.',
  'After 4 minutes the slope is −2, and $x$ is 8.',
  'Over $t$ the slope falls by 1 per minute. Over $x$ it falls by 1/2 per step. This is the second derivative.',
], L => { const G = L.graph({ x: [0, 9], y: [0, 4.6], at: [40, 4, 560, 125], sx: 1, sy: 2 }), S = L.graph({ x: [0, 9], y: [-2.6, 2.6], at: [40, 160, 560, 150], sx: 1, sy: 1, yl: 'slope', xl: ' ' }), W = [0, 1, 4, 4];
  return p => { const t = WP(L, W, p); return [G.axes(), PAR(L, G, q => 2 * q, q => 4 * q - q * q, 0, 4, L.GRAY, 1.6), PAR(L, G, q => 2 * q, q => 4 * q - q * q, 0, t, L.BLUE, 3), G.seg([2 * t - .8, 4 * t - t * t - .8 * (2 - t)], [2 * t + .8, 4 * t - t * t + .8 * (2 - t)], L.RED, 3), G.pt(2 * t, 4 * t - t * t, L.RED, null, { r: 6 }), S.axes(), S.seg([0, 2], [t, 2 - t], L.ORANGE, 3.4), S.seg([0, 2], [2 * t, 2 - t], L.GREEN, 3.4), S.pt(t, 2 - t, L.ORANGE, null, { r: 5 }), S.pt(2 * t, 2 - t, L.GREEN, null, { r: 5 }), p > .5 ? S.t(t + .15, 2 - t - .1, p > 1.6 ? 'over t: −1' : '', { size: 16, b: 1, c: L.ORANGE }) : null, p > 1.6 ? S.t(Math.min(6.2, 2 * t - 2.4), 2 - t + 1.35, 'over x: −1/2', { size: 16, b: 1, c: L.GREEN }) : null]; }; });
A('ud5l2_loop', 390, [
  '$t=-1.6$: the tangent lies above the path. It bends down. Second derivative negative.',
  '$t=-0.7$: still down, and stronger.',
  '$t=0.7$: now the tangent lies below the path. It bends up. Positive.',
  '$t=1.6$: up, but weaker.',
], L => { const X = t => t * t, Y = t => t * t * t - 3 * t, G = L.graph({ x: [-.6, 5], y: [-3.4, 3.4], at: [30, 6, 390, 300], sx: 1, sy: 1 }), W = [-1.6, -.7, .7, 1.6];
  return p => { let t = WP(L, W, p); if (Math.abs(t) < .25) t = t < 0 ? -.25 : .25; const m = (3 * t * t - 3) / (2 * t), d = (3 * t * t + 3) / (4 * t * t * t), k = 1.5 / Math.hypot(1, m), c = t < 0 ? L.ORANGE : L.GREEN, x = X(t), y = Y(t); return [G.axes(), PAR(L, G, X, Y, -2.1, 0, L.ORANGE, 3), PAR(L, G, X, Y, 0, 2.1, L.GREEN, 3), G.seg([x - k, y - k * m], [x + k, y + k * m], L.RED, 2.6), G.pt(x, y, c, null, { r: 7 }), L.t(450, L.Y0 + 80, '$t=' + L.num(t, 1) + '$', { size: 20 }), L.t(450, L.Y0 + 118, 'slope ' + L.num(m, 2), { size: 18, c: L.RED }), L.t(450, L.Y0 + 156, 'second ' + L.num(d, 2), { size: 20, b: 1, c }), L.t(450, L.Y0 + 190, d < 0 ? 'bends down' : 'bends up', { size: 18, c })]; }; });
A('ud5l3_twice', 360, [
  'Two points start at (3, 0). One has the speed 3, the other 6.',
  '$t=π/2$: a quarter turn and half a turn. Ways 4.71 and 9.42.',
  '$t=π$: half a turn and a full one. 9.42 and 18.85.',
  '$t=2π$: one turn, 18.85 = 6π. Two turns, 37.70 = 12π. The circle is the same.',
], L => { const G = L.graph({ x: [-3.6, 3.6], y: [-3.6, 3.6], at: [20, 6, 270, 270], sx: 1, sy: 1, nox: 1, noy: 1 }), W = [0, Math.PI / 2, Math.PI, 2 * Math.PI];
  return p => { const t = WP(L, W, p), y = L.Y0 + 70; return [G.axes(), PAR(L, G, q => 3 * Math.cos(q), q => 3 * Math.sin(q), 0, 2 * Math.PI, L.GRAY, 1.6), PAR(L, G, q => 3 * Math.cos(q), q => 3 * Math.sin(q), 0, t, L.BLUE, 5), PAR(L, G, q => 2.75 * Math.cos(q), q => 2.75 * Math.sin(q), 0, 2 * t, L.RED, 3), G.pt(3 * Math.cos(t), 3 * Math.sin(t), L.BLUE, null, { r: 8 }), G.pt(2.75 * Math.cos(2 * t), 2.75 * Math.sin(2 * t), L.RED, null, { r: 8 }), L.t(330, y, 'slow, with $t$: ' + L.num(3 * t, 2), { size: 18, b: 1, c: L.BLUE }), L.box(330, y + 12, 3 * t * 7.4, 20, { f: L.BLUE, op: .5, c: L.BLUE, r: 2 }), L.t(330, y + 80, 'fast, with $2t$: ' + L.num(6 * t, 2), { size: 18, b: 1, c: L.RED }), L.box(330, y + 92, 6 * t * 7.4, 20, { f: L.RED, op: .5, c: L.RED, r: 2 })]; }; });
A('ud5l3_wheel', 320, [
  'The light is on the floor and stands still for a moment.',
  'A quarter turn: it has traveled 1.17.',
  'Half a turn: it is at the top, with the speed 2. Way 4.',
  'A full turn: the wheel moved 6.28 forward, the light traveled 8.',
], L => { const G = L.graph({ x: [-1.2, 7.8], y: [-.2, 2.5], at: [16, 6, 600, 180], sx: 2, sy: 1 }), W = [0, Math.PI / 2, Math.PI, 2 * Math.PI];
  return p => { const t = WP(L, W, p), x = t - Math.sin(t), y = 1 - Math.cos(t), c = G.P(t, 1), k = G.P(1, 0)[0] - G.P(0, 0)[0], B = L.Y0 + 215, w = 4 - 4 * Math.cos(t / 2); return [G.axes(), h('ellipse', { cx: c[0], cy: c[1], rx: k, ry: G.P(0, 0)[1] - G.P(0, 1)[1], fill: L.GRAY, fillOpacity: .15, stroke: L.T2, strokeWidth: 2 }), G.seg([t, 1], [x, y], L.T2, 2), PAR(L, G, q => q - Math.sin(q), q => 1 - Math.cos(q), 0, t, L.BLUE, 4), G.pt(x, y, L.RED, null, { r: 8 }), L.t(40, B + 14, 'way ' + L.num(w, 2), { size: 19, b: 1, c: L.BLUE }), L.box(150, B - 2, w * 50, 20, { f: L.BLUE, op: .5, c: L.BLUE, r: 2 }), L.t(40, B + 46, 'speed ' + L.num(2 * Math.sin(t / 2), 2), { size: 19, b: 1, c: L.RED }), L.box(150, B + 30, 2 * Math.sin(t / 2) * 50, 20, { f: L.RED, op: .5, c: L.RED, r: 2 })]; }; });
A('ud5l4_limit', 390, [
  '$h=1$: from (2, 3) to (4, 4). The arrow is (2, 1).',
  '$h=0.5$: (1, 0.75) divided by 0.5 is (2, 1.5).',
  '$h=0.1$: (2, 1.9).',
  '$h$ goes to 0: the arrow (2, 2) touches the path. This is the derivative.',
], L => { const X = t => 2 * t, Y = t => 4 * t - t * t, G = L.graph({ x: [0, 6.4], y: [0, 5.6], at: [40, 6, 390, 300], sx: 1, sy: 1 }), W = [1, .5, .1, 0];
  return p => { const q = WP(L, W, p), v = 2 - q; return [G.axes(), PAR(L, G, X, Y, 0, 3.1, L.BLUE, 3), q > .02 ? G.pt(X(1 + q), Y(1 + q), L.ORANGE, null, { r: 6 }) : null, G.arr([2, 3], [4, 3 + v], L.RED, 4.5), G.pt(2, 3, L.TX, null, { r: 6 }), L.t(460, L.Y0 + 90, '$h=' + L.num(q, 2) + '$', { size: 20, b: 1, c: L.ORANGE }), L.t(460, L.Y0 + 130, 'arrow (2, ' + L.num(v, 2) + ')', { size: 20, b: 1, c: L.RED })]; }; });
A('ud5l4_va', 380, [
  '$t=0$: the velocity (2, 4) points steeply up. The acceleration is (0, −2).',
  '$t=1$: (2, 2). The upward part has lost 2.',
  '$t=2$: (2, 0). Level for a moment.',
  '$t=3$: (2, −2). Down. The acceleration was always the same.',
], L => { const X = t => 2 * t, Y = t => 4 * t - t * t, G = L.graph({ x: [0, 9.4], y: [-.6, 5.6], at: [40, 6, 430, 290], sx: 2, sy: 1 });
  return p => { const t = p, x = X(t), y = Y(t), v = 4 - 2 * t, k = .6; return [G.axes(), PAR(L, G, X, Y, 0, 4, L.BLUE, 2.6), G.arr([x, y], [x + 2 * k, y + v * k], L.GREEN, 4.5), G.arr([x, y], [x, y - 2 * k], L.RED, 4.5), G.pt(x, y, L.TX, null, { r: 7 }), L.t(490, L.Y0 + 70, '$t=' + L.num(t, 1) + '$', { size: 20 }), L.t(490, L.Y0 + 110, 'v (2, ' + L.num(v, 1) + ')', { size: 19, b: 1, c: L.GREEN }), L.t(490, L.Y0 + 146, 'a (0, −2)', { size: 19, b: 1, c: L.RED })]; }; });
A('ud5l5_speed', 390, [
  '$t=0$: velocity (−4, 1). To the left. Speed 4.12.',
  '$t=1.15$: the left part is almost 0. It flies straight up, speed 3.30.',
  '$t=2$: velocity (8, 5), speed 9.43.',
], L => { const X = t => t * t * t - 4 * t, Y = t => t * t + t, G = L.graph({ x: [-4, 7], y: [0, 9], at: [30, 6, 390, 300], sx: 2, sy: 2 }), W = [0, 1.15, 2];
  return p => { const t = WP(L, W, p), x = X(t), y = Y(t), u = 3 * t * t - 4, v = 2 * t + 1, k = .42; return [G.axes(), PAR(L, G, X, Y, 0, 2.35, L.GRAY, 1.8), PAR(L, G, X, Y, 0, t, L.BLUE, 3.4), G.seg([x, y], [x + u * k, y], L.ORANGE, 3), G.seg([x + u * k, y], [x + u * k, y + v * k], L.GREEN, 3), G.arr([x, y], [x + u * k, y + v * k], L.RED, 4.5), G.pt(x, y, L.TX, null, { r: 6 }), L.t(450, L.Y0 + 60, '$t=' + L.num(t, 2) + '$', { size: 20 }), L.t(450, L.Y0 + 98, 'to the right ' + L.num(u, 1), { size: 18, c: L.ORANGE }), L.t(450, L.Y0 + 130, 'up ' + L.num(v, 1), { size: 18, c: L.GREEN }), L.t(450, L.Y0 + 168, 'speed ' + L.num(Math.hypot(u, v), 2), { size: 20, b: 1, c: L.RED })]; }; });
A('ud5l5_bug', 390, [
  '$x=0$: slope −3. So dy/dt = −3 · 4 = −12.',
  '$x=1.5$: slope 0. dy/dt = 0, the speed is only 4.',
  '$x=3$: slope 3, dy/dt = 12.',
  '$x=5$: slope 7, dy/dt = 28, speed 28.3. And dx/dt is still 4.',
], L => { const f = x => x * x - 3 * x, G = L.graph({ x: [-.8, 6], y: [-3.4, 14.5], at: [30, 6, 390, 300], sx: 1, sy: 2 }), W = [0, 1.5, 3, 5];
  return p => { const x = WP(L, W, p), m = 2 * x - 3, k = .12; return [G.axes(), G.f(f, L.BLUE, { a: -.7, b: 5.2, w: 3 }), G.arr([x, f(x)], [x + 4 * k, f(x) + 4 * m * k], L.RED, 4.5), G.pt(x, f(x), L.TX, null, { r: 7 }), L.t(450, L.Y0 + 60, 'slope ' + L.num(m, 1), { size: 18 }), L.t(450, L.Y0 + 98, 'dx/dt = 4', { size: 18, b: 1, c: L.ORANGE }), L.t(450, L.Y0 + 132, 'dy/dt = ' + L.num(4 * m, 1), { size: 18, b: 1, c: L.GREEN }), L.t(450, L.Y0 + 170, 'speed ' + L.num(4 * Math.hypot(1, m), 1), { size: 20, b: 1, c: L.RED })]; }; });
A('ud5l5_two', 330, [
  'Start at (3, 0). Both counters are 0.',
  '$t=π/2$: the thread is 4.24 long, the way 4.71.',
  '$t=π$: the thread is 6 long, the way 9.42.',
], L => { const G = L.graph({ x: [-3.8, 3.9], y: [-.5, 3.6], at: [20, 6, 400, 215], sx: 1, sy: 1 });
  return p => { const t = p * Math.PI / 2, x = 3 * Math.cos(t), y = 3 * Math.sin(t); return [G.axes(), PAR(L, G, q => 3 * Math.cos(q), q => 3 * Math.sin(q), 0, Math.PI, L.GRAY, 1.5), PAR(L, G, q => 3 * Math.cos(q), q => 3 * Math.sin(q), 0, t, L.BLUE, 4.5), t > .02 ? G.seg([3, 0], [x, y], L.RED, 3.4) : null, G.pt(3, 0, L.TX, null, { r: 5 }), G.pt(x, y, L.RED, null, { r: 7 }), L.t(450, L.Y0 + 80, 'thread ' + L.num(6 * Math.sin(t / 2), 2), { size: 20, b: 1, c: L.RED }), L.t(450, L.Y0 + 118, 'way ' + L.num(3 * t, 2), { size: 20, b: 1, c: L.BLUE })]; }; });
A('ud5l6_draw', 370, [
  'θ = 0: the distance is 1 + 1 = 2. The pen is at (2, 0).',
  'θ = π/2: distance 1, straight up.',
  'θ = π: distance 0. The pen is at the origin.',
  'θ = 3π/2: distance 1, straight down.',
  'θ = 2π: distance 2 again. The curve is closed.',
], L => { const r = t => 1 + Math.cos(t), G = L.graph({ x: [-1, 2.5], y: [-1.6, 1.7], at: [16, 6, 290, 275], sx: 1, sy: 1 }), K = L.graph({ x: [0, 6.8], y: [0, 2.4], at: [350, 60, 265, 170], sx: 10, sy: 1, xl: 'θ', yl: 'r' });
  return p => { const t = p * Math.PI / 2, c = Math.cos(t), s = Math.sin(t); return [G.axes(), G.seg([0, 0], [1.5 * c, 1.5 * s], L.GRAY, 1.5, 1), PAR(L, G, q => .35 * Math.cos(q), q => .35 * Math.sin(q), 0, t, L.ORANGE, 2.5), POL(L, G, r, 0, t, L.BLUE, 4), G.seg([0, 0], [r(t) * c, r(t) * s], L.RED, 4), G.pt(r(t) * c, r(t) * s, L.RED, null, { r: 7 }), K.axes(), ...['π', '2π'].map((q, i) => h('g', { key: q }, K.t((i + 1) * Math.PI, -.28, q, { a: 'middle', size: 15 }))), t > .02 ? K.f(r, L.BLUE, { a: 0, b: t, w: 3 }) : null, K.seg([t, 0], [t, r(t)], L.RED, 4), L.t(400, L.Y0 + 30, 'r = ' + L.num(r(t), 2), { size: 20, b: 1, c: L.RED })]; }; });
A('ud5l6_tan', 390, [
  'θ = 0: at (2, 0). The tangent is vertical.',
  'θ = π/3: the highest point. dy/dθ = 0, horizontal.',
  'θ = π/2: at (0, 1) the slope is 1.',
  'θ = 2π/3: dx/dθ = 0, vertical again. Farthest to the left.',
], L => { const r = t => 1 + Math.cos(t), G = L.graph({ x: [-1.1, 2.7], y: [-1.6, 1.9], at: [20, 6, 335, 309], sx: 1, sy: 1 }), W = [0, Math.PI / 3, Math.PI / 2, 2 * Math.PI / 3];
  return p => { const t = WP(L, W, p), c = Math.cos(t), s = Math.sin(t), dx = -s * c - r(t) * s, dy = -s * s + r(t) * c, l = Math.hypot(dx, dy), x = r(t) * c, y = r(t) * s; return [G.axes(), POL(L, G, r, 0, 2 * Math.PI, L.BLUE, 3), G.seg([0, 0], [x, y], L.ORANGE, 2.4), G.seg([x - .8 * dx / l, y - .8 * dy / l], [x + .8 * dx / l, y + .8 * dy / l], L.RED, 3.6), G.pt(x, y, L.RED, null, { r: 7 }), L.t(390, L.Y0 + 70, 'dx/dθ = ' + L.num(dx, 2), { size: 19, b: 1, c: L.ORANGE }), L.t(390, L.Y0 + 106, 'dy/dθ = ' + L.num(dy, 2), { size: 19, b: 1, c: L.GREEN }), L.t(390, L.Y0 + 146, 'slope ' + (Math.abs(dx) < .02 ? 'vertical' : L.num(dy / dx, 2)), { size: 20, b: 1, c: L.RED })]; }; });
A('ud5l7_fan', 380, [
  'The spiral r = θ from 0 to π. We cut from the origin.',
  '6 slices that fit inside. Sum 3.95.',
  '12 slices: 4.54. The gaps get smaller.',
  '48 slices: 5.01. The exact area is 5.17.',
], L => { const r = t => t, G = L.graph({ x: [-3.5, 1.2], y: [-.2, 2.1], at: [30, 6, 430, 210], sx: 1, sy: 1 }), N = [0, 6, 12, 48];
  return p => { const i = Math.round(p), n = N[i], q = []; let s = 0; for (let j = 0; j < n; j++) { const a = Math.PI * j / n, b = Math.PI * (j + 1) / n; s += a * a * (b - a) / 2; if (j && j / n <= Math.min(1, (p - i + .5) * 2)) q.push(h('g', { key: n + '-' + j }, SEC(L, G, () => a, a, b, j % 2 ? L.ORANGE : L.BLUE, .4))); } return [...q, G.axes(), POL(L, G, r, 0, Math.PI, L.BLUE, 3), n ? L.t(480, L.Y0 + 80, 'slices: ' + n, { size: 20 }) : null, n ? L.t(480, L.Y0 + 118, 'sum ' + L.num(s, 2), { size: 20, b: 1, c: L.RED }) : null]; }; });
A('ud5l7_neg', 380, [
  'θ = 0: $r=3$. The pen is on the ray.',
  'θ = 2π/3: $r=0$. The pen is at the origin.',
  'θ = π: $r=-1$. The ray points to the left, the pen is behind it, on the right.',
  'θ = 4π/3: $r=0$ again. The small loop is finished.',
  'θ = 2π: positive again, the large loop closes.',
], L => { const r = t => 1 + 2 * Math.cos(t), G = L.graph({ x: [-1.6, 3.5], y: [-2.1, 2.2], at: [20, 6, 350, 295], sx: 1, sy: 1 }), a = 2 * Math.PI / 3, W = [0, a, Math.PI, 2 * a, 2 * Math.PI];
  return p => { const t = WP(L, W, p), c = Math.cos(t), s = Math.sin(t), v = r(t); return [G.axes(), POL(L, G, r, 0, Math.min(t, a), L.BLUE, 3.4), t > a ? POL(L, G, r, a, Math.min(t, 2 * a), L.RED, 3.8) : null, t > 2 * a ? POL(L, G, r, 2 * a, t, L.BLUE, 3.4) : null, G.arr([0, 0], [1.5 * c, 1.5 * s], L.GRAY, 2.4), v < -.02 ? G.seg([0, 0], [v * c, v * s], L.RED, 2.4, 1) : null, G.pt(v * c, v * s, v < -.01 ? L.RED : L.BLUE, null, { r: 8 }), L.t(410, L.Y0 + 90, 'r = ' + L.num(v, 2), { size: 22, b: 1, c: v < -.01 ? L.RED : L.BLUE }), L.t(410, L.Y0 + 126, v < -.01 ? 'behind the ray' : 'on the ray', { size: 18, c: v < -.01 ? L.RED : L.BLUE })]; }; });
A('ud5l8_minus', 390, [
  'θ = −π/3: both circles have $r=2$. The strip has the length 0.',
  'θ = 0: the outer edge is at 4, the inner one at 2. Area so far 3.83.',
  'θ = π/3: they meet again. The whole crescent: 7.65.',
], L => { const f = t => 4 * Math.cos(t), G = L.graph({ x: [-2.4, 4.5], y: [-2.4, 2.6], at: [20, 6, 414, 300], sx: 1, sy: 1 }), A1 = t => .5 * (4 * t + 4 * Math.sin(2 * t)) + 2 * Math.PI / 3 + Math.sqrt(3);
  return p => { const t = (p - 1) * Math.PI / 3, c = Math.cos(t), s = Math.sin(t); return [SEC(L, G, f, -Math.PI / 3, t, L.GREEN, .35, () => 2), G.axes(), POL(L, G, f, -Math.PI / 2, Math.PI / 2, L.BLUE, 2.8), POL(L, G, () => 2, 0, 2 * Math.PI, L.ORANGE, 2.8), G.seg([0, 0], [2 * c, 2 * s], L.GRAY, 2, 1), G.seg([2 * c, 2 * s], [f(t) * c, f(t) * s], L.RED, 6), L.t(455, L.Y0 + 80, 'outer ' + L.num(f(t), 2), { size: 19, c: L.BLUE }), L.t(455, L.Y0 + 114, 'inner 2', { size: 19, c: L.ORANGE }), L.t(455, L.Y0 + 154, 'area ' + L.num(A1(t), 2), { size: 21, b: 1, c: L.GREEN })]; }; });
A('ud5l8_plus', 390, [
  'θ = 0: the ray ends at the orange circle, $r=2$. The blue edge is farther away.',
  'θ = π/3: both edges are equally far. Area so far 2.09.',
  'Now the blue circle is closer. The ray ends there.',
  'θ = π/2: the upper half is 2.46, the whole lens 4.91.',
], L => { const f = t => 4 * Math.cos(t), a = Math.PI / 3, G = L.graph({ x: [-2.4, 4.5], y: [-2.4, 2.6], at: [20, 6, 414, 300], sx: 1, sy: 1 }), W = [0, a, 1.3, Math.PI / 2], F = t => t <= a ? 2 * t : 2 * a + INT(q => 8 * Math.cos(q) ** 2, a, t);
  return p => { const t = WP(L, W, p), e = Math.min(2, f(t)); return [SEC(L, G, () => 2, 0, Math.min(t, a), L.ORANGE, .4), t > a ? SEC(L, G, f, a, t, L.BLUE, .4) : null, G.axes(), POL(L, G, f, -Math.PI / 2, Math.PI / 2, L.BLUE, 2.8), POL(L, G, () => 2, 0, 2 * Math.PI, L.ORANGE, 2.8), G.seg([0, 0], [e * Math.cos(t), e * Math.sin(t)], L.RED, 6), L.t(455, L.Y0 + 80, 'edge: ' + (t <= a + .001 ? 'orange' : 'blue'), { size: 19, b: 1, c: t <= a + .001 ? L.ORANGE : L.BLUE }), L.t(455, L.Y0 + 118, 'upper half ' + L.num(F(t), 2), { size: 19, b: 1 })]; }; });
A('ud5l9_heart', 380, [
  'Start at (2, 0).',
  'θ = π/2: 2.83. More than half of the upper part.',
  'θ = π: the upper half is 4 long.',
  'θ = 2π: the whole curve, 8.',
], L => { const r = t => 1 + Math.cos(t), G = L.graph({ x: [-1, 2.5], y: [-1.6, 1.7], at: [20, 6, 310, 292], sx: 1, sy: 1 }), W = [0, Math.PI / 2, Math.PI, 2 * Math.PI], F = t => t <= Math.PI ? 4 * Math.sin(t / 2) : 8 - 4 * Math.sin(t / 2);
  return p => { const t = WP(L, W, p), l = F(t); return [G.axes(), POL(L, G, r, 0, 2 * Math.PI, L.GRAY, 1.6), POL(L, G, r, 0, t, L.RED, 5), G.pt(r(t) * Math.cos(t), r(t) * Math.sin(t), L.RED, null, { r: 7 }), L.t(370, L.Y0 + 90, 'length ' + L.num(l, 2), { size: 21, b: 1, c: L.RED }), L.box(370, L.Y0 + 106, l * 30, 20, { f: L.RED, op: .5, c: L.RED, r: 2 })]; }; });
A('ud5l9_step', 400, [
  'θ = π: $r=1.57$. A turn by 0.4 moves the pen sideways by 0.63 and outward by 0.2.',
  'θ = 2π: $r=3.14$. Sideways now 1.26, outward still 0.2.',
  'θ = 3π: sideways 1.88. Far outside almost the whole way is sideways.',
], L => { const r = t => t / 2, G = L.graph({ x: [-6, 6], y: [-4.8, 5], at: [20, 6, 390, 318], sx: 2, sy: 2 }), d = .4;
  return p => { const t = Math.PI * (1 + p), a = r(t), b = r(t + d); return [G.axes(), POL(L, G, r, 0, 11, L.BLUE, 2.4), G.seg([0, 0], [a * Math.cos(t), a * Math.sin(t)], L.GRAY, 1.6), G.seg([0, 0], [b * Math.cos(t + d), b * Math.sin(t + d)], L.GRAY, 1.6), POL(L, G, () => a, t, t + d, L.ORANGE, 5), G.seg([a * Math.cos(t + d), a * Math.sin(t + d)], [b * Math.cos(t + d), b * Math.sin(t + d)], L.GREEN, 5), L.t(440, L.Y0 + 80, 'r = ' + L.num(a, 2), { size: 19 }), L.t(440, L.Y0 + 118, 'sideways ' + L.num(a * d, 2), { size: 19, b: 1, c: L.ORANGE }), L.t(440, L.Y0 + 154, 'outward ' + L.num(d / 2, 2), { size: 19, b: 1, c: L.GREEN })]; }; });
A('ud5l10_sweep', 390, [
  'θ = 0: $r=0$, area 0.',
  'θ = π/2: $r=3.14$. The area so far is 2.08.',
  'θ = 2.3: $r=3.43$. Area 6.565.',
  'θ = π: $r=0$ again. The loop is closed: 8.765.',
], L => { const r = t => 2 * t * Math.sin(t), G = L.graph({ x: [-3, 2.2], y: [-.4, 3.8], at: [20, 6, 370, 299], sx: 1, sy: 1 }), W = [0, Math.PI / 2, 2.3, Math.PI];
  return p => { const t = WP(L, W, p); return [SEC(L, G, r, 0, t, L.BLUE, .3), G.axes(), POL(L, G, r, 0, t, L.BLUE, 3.6), G.seg([0, 0], [r(t) * Math.cos(t), r(t) * Math.sin(t)], L.RED, 4), G.pt(r(t) * Math.cos(t), r(t) * Math.sin(t), L.RED, null, { r: 7 }), L.t(420, L.Y0 + 70, 'θ = ' + L.num(t, 2), { size: 19 }), L.t(420, L.Y0 + 106, 'r = ' + L.num(r(t), 2), { size: 19, c: L.RED }), L.t(420, L.Y0 + 146, 'area ' + L.num(INT(q => r(q) ** 2 / 2, 0, t), 3), { size: 21, b: 1, c: L.BLUE })]; }; });
A('ud5l10_between', 390, [
  'Start at the origin.',
  'θ = 0.8: from the spiral ($r=0.8$) to the circle ($r=2.15$).',
  'θ = 1.6: the strip gets shorter again.',
  'θ = 2.279: spiral and circle meet. Area 4.267.',
], L => { const f = t => 3 * Math.sin(t), g = t => t, G = L.graph({ x: [-2.2, 2.4], y: [-.4, 3.4], at: [20, 6, 363, 300], sx: 1, sy: 1 }), W = [0, .8, 1.6, 2.27886];
  return p => { const t = WP(L, W, p), c = Math.cos(t), s = Math.sin(t); return [SEC(L, G, f, 0, t, L.GREEN, .35, g), G.axes(), POL(L, G, f, 0, Math.PI, L.BLUE, 2.8), POL(L, G, g, 0, 2.7, L.ORANGE, 2.8), G.seg([g(t) * c, g(t) * s], [f(t) * c, f(t) * s], L.RED, 6), L.t(410, L.Y0 + 70, 'θ = ' + L.num(t, 3), { size: 19 }), L.t(410, L.Y0 + 104, 'circle ' + L.num(f(t), 2), { size: 19, c: L.BLUE }), L.t(410, L.Y0 + 138, 'spiral ' + L.num(g(t), 2), { size: 19, c: L.ORANGE }), L.t(410, L.Y0 + 178, 'area ' + L.num(INT(q => (f(q) ** 2 - q * q) / 2, 0, t), 3), { size: 21, b: 1, c: L.GREEN })]; }; });
A('ud5l1_fall', 400, [
  '$t=0$: the ball leaves the roof at (2, 80).',
  '$t=1$: 6 to the right, only 5 down.',
  '$t=2$: again 6 to the right, now 15 down.',
  '$t=3$: again 6, and 25 down.',
  '$t=4$: it lands at (26, 0). The red shadow kept its speed, the green one got faster.',
], L => { const X = t => 2 + 6 * t, Y = t => 80 - 5 * t * t, G = L.graph({ x: [-2, 30], y: [-6, 90], at: [40, 6, 540, 310], sx: 10, sy: 20 });
  return p => { const t = Math.min(4, p), o = [G.axes(), G.seg([-2, 80], [2, 80], L.TX, 3), PAR(L, G, X, Y, 0, 4, L.GRAY, 1.4), PAR(L, G, X, Y, 0, t, L.BLUE, 3.4), G.seg([X(t), 0], [X(t), Y(t)], L.RED, 1), G.seg([0, Y(t)], [X(t), Y(t)], L.GREEN, 1)]; for (let i = 0; i <= Math.floor(t + .001); i++) o.push(G.pt(X(i), 0, L.RED, null, { r: 4 }), G.pt(0, Y(i), L.GREEN, null, { r: 4 })); o.push(G.pt(X(t), 0, L.RED, null, { r: 7 }), G.pt(0, Y(t), L.GREEN, null, { r: 7 }), G.pt(X(t), Y(t), L.BLUE, null, { r: 8 }), L.t(440, L.Y0 + 30, '$t=' + L.num(t, 1) + '$', { size: 20 })); return o; }; });
A('ud5l2_lines', 330, [
  'Two equations. First $dx/dt$ = $12e^{3t}$ and $dy/dt$ = $5e^{5t}$.',
  'Line 1: up divided by right. Subtract the exponents.',
  'Line 2: differentiate the slope by $t$. The 2 comes down.',
  'Line 3: the orange box is used again. Divide.',
], L => p => { const y = L.Y0, o = [L.box(20, y, 250, 60, { f: L.ORANGE, c: L.ORANGE, op: .2, r: 8 }), L.t(40, y + 38, '$x=4e^{3t}$,   $dx/dt=12e^{3t}$', { size: 18 }), L.box(300, y, 250, 60, { f: L.BLUE, c: L.BLUE, op: .2, r: 8 }), L.t(320, y + 38, '$y=e^{5t}+2$,   $dy/dt=5e^{5t}$', { size: 18 })];
  const row = (k, n, s, c) => { if (p >= k - .5) { const yy = y + 95 + (k - 1) * 62; o.push(L.t(20, yy + 20, n, { size: 17, c: c, b: 1 }), L.t(k === 3 ? 270 : 370, yy + 20, s, { size: 20 })); } };
  row(1, '1  slope', '$5e^{5t}÷12e^{3t}$ = $(5/12)\\,e^{2t}$', L.BLUE); row(2, '2  by $t$', '$(5/12)\\cdot2e^{2t}$ = $(5/6)\\,e^{2t}$', L.PURPLE); row(3, '3  divide again', '$(5/6)\\,e^{2t}÷12e^{3t}$ = $(5/72)\\,e^{-t}$', L.GREEN);
  if (p > 2.4) o.push(L.arr([215, y + 64], [350, y + 95 + 126], L.ORANGE)); return o; });
A('ud5l4_speeds', 400, [
  'Both points start at the origin.',
  'The fast one is at (2, 4). Its arrow is (4, 16).',
  'The slow one has reached (2, 4) too. Its arrow is (1, 4): same direction, a quarter as long.',
], L => { const G = L.graph({ x: [-.4, 4.8], y: [-.6, 11.6], at: [30, 6, 400, 320], sx: 1, sy: 2 }), f = x => x * x, k = .3;
  return p => { const a = p <= 1 ? .5 * p : L.lerp(.5, .8, p - 1), b = p <= 1 ? .5 * p : L.lerp(.5, 2, p - 1), x = Math.min(3.2, 4 * a), q = p <= 1.001 ? 1 : .35, o = [G.axes(), G.f(f, L.BLUE, { a: 0, b: 3.3, w: 3 })]; if (p <= 1.4) o.push(G.arr([x, f(x)], [x + 4 * k, f(x) + 8 * x * k], L.ORANGE, 3.4), G.pt(x, f(x), L.ORANGE, null, { r: 7 })); o.push(G.arr([b, f(b)], [b + k, f(b) + 2 * b * k], L.RED, 4.4), G.pt(b, f(b), L.RED, null, { r: 7 }), L.t(450, L.Y0 + 60, 'slow: $(t, t^2)$', { size: 17, c: L.RED, b: 1 }), L.t(450, L.Y0 + 95, 'fast: $(4t, 16t^2)$', { size: 17, c: L.ORANGE, b: 1 })); return o; }; });
A('ud5l5_product', 390, [
  'The point is at (6, 2). Width 6, height 2, area 12.',
  'At (4, 3): $x$ is smaller, $y$ is larger, the area is still 12.',
  'At (3, 4): when $x$ falls by 2 per second, $y$ grows by 2.67 per second.',
  'At (2, 6): now $y$ grows by 6 per second.',
], L => { const G = L.graph({ x: [-.4, 8], y: [-.4, 8], at: [30, 6, 370, 310], sx: 1, sy: 1 }), W = [6, 4, 3, 2];
  return p => { const x = WP(L, W, p), y = 12 / x, a = G.P(0, y), b = G.P(x, 0), d = 2 * y / x, k = .3; return [L.box(a[0], a[1], b[0] - a[0], b[1] - a[1], { f: L.BLUE, c: L.BLUE, op: .2, r: 1 }), G.axes(), G.f(u => 12 / u, L.BLUE, { a: 1.5, b: 8, w: 3 }), G.arr([x, y], [x - 2 * k, y + d * k], L.RED, 4.4), G.pt(x, y, L.TX, null, { r: 7 }), L.t(430, L.Y0 + 60, '$x$ = ' + L.num(x, 2), { size: 18 }), L.t(430, L.Y0 + 92, '$y$ = ' + L.num(y, 2), { size: 18 }), L.t(430, L.Y0 + 130, 'dx/dt = −2', { size: 18, c: L.ORANGE, b: 1 }), L.t(430, L.Y0 + 162, 'dy/dt = ' + L.num(d, 2), { size: 18, c: L.GREEN, b: 1 })]; }; });
A('ud5l6_rose', 390, [
  'θ from 0 to π/2: $r$ is positive. First petal, first quadrant.',
  'θ from π/2 to π: $r$ is negative. The ray is upper left, the petal lower right.',
  'θ from π to 3π/2: positive. The petal is in the third quadrant.',
  'θ from 3π/2 to 2π: negative. The last petal is upper left.',
], L => { const r = t => 3 * Math.sin(2 * t), G = L.graph({ x: [-3.4, 3.4], y: [-3.4, 3.4], at: [30, 6, 320, 320], sx: 1, sy: 1, nox: 1, noy: 1 });
  return p => { const t = Math.min(4, p + 1) * Math.PI / 2 - (p < .001 ? .0001 : 0), a = r(t), o = [G.axes()]; for (let i = 0; i < 4; i++) { const u = i * Math.PI / 2, v = Math.min(t, u + Math.PI / 2); if (v > u) o.push(POL(L, G, r, u, v, i % 2 ? L.RED : L.BLUE, 3.4)); } o.push(G.seg([0, 0], [3.2 * Math.cos(t), 3.2 * Math.sin(t)], L.ORANGE, 2.4), G.pt(a * Math.cos(t), a * Math.sin(t), a < 0 ? L.RED : L.BLUE, null, { r: 7 }), L.t(390, L.Y0 + 70, 'θ = ' + L.num(t * 180 / Math.PI, 0) + '°', { size: 20 }), L.t(390, L.Y0 + 105, '$r$ = ' + L.num(a, 2), { size: 20, b: 1, c: a < 0 ? L.RED : L.BLUE })); return o; }; });
A('ud5l7_mis', 380, [
  'Right: square 6, then halve: 18.',
  'No half: 36. The region would be twice as large.',
  'Halved before squaring: 9. Half as large as it is.',
  'Not squared: 3. That is not even an area.',
], L => { const V = [18, 36, 9, 3], N = ['½ · 6²', '6²', '(½ · 6)²', '½ · 6'], C = [L.GREEN, L.RED, L.RED, L.RED];
  return p => { const y = L.Y0, o = [L.t(20, y + 24, '$r$ = 6, a slice with the angle 1 radian', { size: 19, b: 1 })]; for (let i = 0; i < 4; i++) { const g = Math.max(0, Math.min(1, p - i + 1)); if (g <= 0) continue; o.push(L.t(20, y + 82 + i * 62, N[i], { size: 20, c: C[i] }), L.box(150, y + 60 + i * 62, V[i] * 11 * g, 32, { f: C[i] === L.GREEN ? L.GREEN : L.RED, c: C[i], op: .2, r: 4 }), L.t(160 + V[i] * 11 * g, y + 83 + i * 62, String(V[i]), { size: 19, b: 1, c: C[i] })); } return o; }; });
A('ud5l10_sum', 370, [
  'θ from 0: the spiral is the closer edge. The slices are small.',
  'θ = 1.03: spiral and circle meet. So far 0.182.',
  'Now the circle is the closer edge.',
  'θ = π/2: the common part is 0.282.',
], L => { const f = t => 2 * Math.cos(t), k = 1.0298665, m = t => t < k ? t : f(t), G = L.graph({ x: [-.3, 2.3], y: [-.3, 1.5], at: [20, 6, 400, 277], sx: 1, sy: 1 }), W = [.001, k, 1.3, Math.PI / 2];
  return p => { const t = WP(L, W, p); return [SEC(L, G, u => u, 0, Math.min(t, k), L.ORANGE, .45), t > k ? SEC(L, G, f, k, t, L.BLUE, .4) : null, G.axes(), POL(L, G, f, 0, Math.PI / 2, L.BLUE, 3), POL(L, G, u => u, 0, 1.45, L.ORANGE, 3), G.seg([0, 0], [m(t) * Math.cos(t), m(t) * Math.sin(t)], L.RED, 4), G.pt(m(t) * Math.cos(t), m(t) * Math.sin(t), L.RED, null, { r: 6 }), L.t(450, L.Y0 + 80, 'θ = ' + L.num(t, 2), { size: 19 }), L.t(450, L.Y0 + 115, 'area ' + L.num(INT(x => .5 * m(x) * m(x), 0, t), 3), { size: 20, b: 1 })]; }; });
A('ud5l9_hose', 360, [
  'Four turns are rolled up. The radius goes from 1 to 3.',
  'One turn less. The outer turns are the longest.',
  'Half of the turns, but much more than half of the hose.',
  'One turn is left.',
  'All rolled out: 4 turns with the average radius 2: about 50.',
], L => { const N = 8 * Math.PI, r = t => 1 + 2 * t / N, G = L.graph({ x: [-3.3, 3.3], y: [-3.3, 3.3], at: [10, 6, 230, 230], sx: 9, sy: 9, nox: 1, noy: 1 }), len = (a, b) => (b - a) + (b * b - a * a) / N;
  return p => { const m = N * (1 - p / 4), l = len(m, N), y = L.Y0 + 275; return [m > .05 ? POL(L, G, r, 0, m, L.BLUE, 4) : null, L.ln([20, y], [20 + l * 11, y], L.BLUE, 5), L.t(280, L.Y0 + 90, 'still rolled up: ' + L.num(m / 2 / Math.PI, 1) + ' turns', { size: 18 }), L.t(280, L.Y0 + 125, 'rolled out: ' + L.num(l, 1), { size: 20, b: 1 })]; }; });
A('ud5l3_pieces', 370, [
  'One piece, straight from start to end: 8.',
  'Two pieces: 11.31.',
  'Four pieces: 11.68. You can hardly see the gaps.',
  'Eight pieces: 11.79.',
  'Sixteen: 11.82. The limit is 11.83, the length.',
], L => { const X = t => 2 * t, Y = t => 4 * t - t * t, G = L.graph({ x: [-.4, 9], y: [-.4, 5], at: [30, 6, 560, 290], sx: 1, sy: 1 });
  return p => { const n = Math.pow(2, Math.round(p)), o = [G.axes(), PAR(L, G, X, Y, 0, 4, L.BLUE, 3.4)]; let s = 0; for (let i = 0; i < n; i++) { const a = 4 * i / n, b = 4 * (i + 1) / n; s += Math.hypot(X(b) - X(a), Y(b) - Y(a)); o.push(G.seg([X(a), Y(a)], [X(b), Y(b)], L.RED, 2.6), G.pt(X(b), Y(b), L.RED, null, { r: 4 })); } o.push(G.pt(0, 0, L.RED, null, { r: 4 }), L.t(230, L.Y0 + 250, n + (n > 1 ? ' pieces: ' : ' piece: ') + L.num(s, 2), { size: 20, b: 1 })); return o; }; });
A('ud5l8_lemon', 390, [
  'θ = 0: the ray leaves at once, $4\\sin θ$ is 0.',
  'θ = π/8: the orange circle is the first edge, at 1.53. The blue one would be at 3.70.',
  'θ = π/4: both at 2.83. Half of the lemon: 1.14.',
  'θ = 3π/8: now blue is the first edge.',
  'θ = π/2: the whole lemon, 2.28.',
], L => { const f = t => 4 * Math.sin(t), g = t => 4 * Math.cos(t), m = t => Math.min(f(t), g(t)), G = L.graph({ x: [-2.3, 4.4], y: [-2.3, 4.4], at: [20, 6, 320, 320], sx: 2, sy: 2 });
  return p => { const t = Math.max(.0001, p * Math.PI / 8), q = Math.PI / 4; return [SEC(L, G, f, 0, Math.min(t, q), L.ORANGE, .45), t > q ? SEC(L, G, g, q, t, L.BLUE, .4) : null, G.axes(), POL(L, G, f, 0, Math.PI, L.ORANGE, 2.8), POL(L, G, g, 0, Math.PI, L.BLUE, 2.8), G.seg([0, 0], [4.4 * Math.cos(t), 4.4 * Math.sin(t)], L.GRAY, 1.4), G.seg([0, 0], [m(t) * Math.cos(t), m(t) * Math.sin(t)], L.RED, 4), L.t(370, L.Y0 + 80, 'θ = ' + L.num(t * 180 / Math.PI, 1) + '°', { size: 19 }), L.t(370, L.Y0 + 115, 'area ' + L.num(INT(x => .5 * m(x) * m(x), 0, t), 2), { size: 20, b: 1 })]; }; });
