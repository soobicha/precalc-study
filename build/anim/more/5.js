// ---------- 5.1 name the curve with two questions ----------
A('u5l1_name', 340, [
  'Four equations and two questions. Are both letters squared? If yes: is there a plus or a minus between the squared terms, once they are on the same side?',
  '$x^2/25 + y^2/4 = 1$. Both squared, a plus, and two different numbers below: an ellipse, $5$ across and $2$ up.',
  '$4x^2 + 4y^2 = 36$. Both squared, a plus, and the same number in front. Divide by $4$: $x^2 + y^2 = 9$, a circle of radius $3$.',
  '$y^2 = 4 + x^2$. First bring the squares together: $y^2 - x^2 = 4$. Now you see the minus: a hyperbola, here opening up and down.',
  '$x + y^2 = 1$. Only $y$ is squared, so the first answer is no: a parabola. $x = 1 - y^2$ opens to the left.',
], L => { const E = [['$x^2/25 + y^2/4 = 1$', '', 'yes', 'plus', 'ellipse', L.BLUE], ['$4x^2 + 4y^2 = 36$', '$x^2 + y^2 = 9$', 'yes', 'plus, same number', 'circle', L.GREEN], ['$y^2 = 4 + x^2$', '$y^2 - x^2 = 4$', 'yes', 'minus', 'hyperbola', L.RED], ['$x + y^2 = 1$', '$x = 1 - y^2$', 'no', '', 'parabola', L.ORANGE]];
  const G = L.graph({ x: [-6, 6], y: [-6, 6], at: [430, 20, 300, 300], sx: 2, sy: 2 }), path = (F, c, u) => { const s = []; for (let i = 0; i <= 120; i++) { const [a, b] = F(i / 120 * u); s.push((Math.abs(a) > 6 || Math.abs(b) > 6) ? null : G.P(a, b).map(v => v.toFixed(1)).join(' ')); } let d = '', pen = 0; s.forEach(v => { if (!v) pen = 0; else { d += (pen ? 'L' : 'M') + v; pen = 1; } }); return h('path', { d, fill: 'none', stroke: c, strokeWidth: 3.2 }); };
  const T = 2 * Math.PI, y = L.Y0;
  return p => { const k = Math.max(1, Math.min(4, Math.ceil(p - 1e-6))), u = p <= 0 ? 0 : L.seg(p, k), e = E[k - 1], c = e[5];
    const cv = k === 1 ? path(t => [5 * Math.cos(T * t), 2 * Math.sin(T * t)], c, u) : k === 2 ? path(t => [3 * Math.cos(T * t), 3 * Math.sin(T * t)], c, u) : k === 3 ? h('g', {}, path(t => [-6 + 12 * t, Math.sqrt(4 + (-6 + 12 * t) ** 2)], c, u), path(t => [-6 + 12 * t, -Math.sqrt(4 + (-6 + 12 * t) ** 2)], c, u), L.ln(G.P(-6, -6), G.P(6, 6), L.GRAY, 1.2, { d: 1 }), L.ln(G.P(-6, 6), G.P(6, -6), L.GRAY, 1.2, { d: 1 })) : path(t => [1 - (2.6 - 5.2 * t) ** 2, 2.6 - 5.2 * t], c, u);
    return [G.axes(), p > 0 ? cv : null, L.t(24, y + 32, p > 0 ? e[0] : 'the equation', { size: 24, b: 1, c: p > 0 ? c : L.T2 }), p > 0 && e[1] ? L.t(24, y + 64, 'rewritten: ' + e[1], { size: 18 }) : null,
      h('rect', { x: 22, y: y + 88, width: 372, height: 50, rx: 8, fill: 'none', stroke: L.AX }), L.t(36, y + 120, 'Are both letters squared?', { size: 18 }), p > 0 ? L.t(382, y + 120, e[2], { size: 20, b: 1, c, a: 'end' }) : null,
      h('g', { opacity: p > 0 && k === 4 ? .35 : 1 }, h('rect', { x: 22, y: y + 156, width: 372, height: 50, rx: 8, fill: 'none', stroke: L.AX }), L.t(36, y + 188, 'Plus or minus?', { size: 18 }), p > 0 ? L.t(382, y + 188, e[3], { size: 20, b: 1, c, a: 'end' }) : null),
      p > 0 ? h('g', { opacity: u }, L.t(24, y + 262, 'so it is ' + (k === 1 ? 'an ' : 'a ') + e[4], { size: 24, b: 1, c })) : null]; }; });
