// ---------- 6.1 distance and displacement; 6.2 back from the head ----------
A('u6l1_trip', 270, [
  'A straight street, east to the right. Somebody starts at the red mark. Two measurements: how far they walk, and where they are compared with the start.',
  'They walk $50$ m east. So far both numbers agree: distance $50$ m, displacement $50$ m to the east.',
  'They turn around and walk $20$ m back west. The distance grows to $70$ m. The displacement shrinks to $30$ m to the east.',
  'Distance adds every meter of the way: $50 + 20 = 70$ m. It is a scalar.',
  'Displacement is one arrow from the start to the end: $30$ m to the east. It is a vector.',
], L => { const x0 = 110, k = 11, y = L.Y0 + 78, X = m => x0 + m * k;
  return p => { const a = 50 * L.seg(p, 1), b = p > 1 ? 20 * L.seg(p, 2) : 0, pos = a - b;
    return [L.ln([60, y + 18], [720, y + 18], L.AX, 2), [0, 10, 20, 30, 40, 50].map(m => h('g', { key: m }, L.ln([X(m), y + 13], [X(m), y + 23], L.AX, 1.5), L.t(X(m), y + 42, '$' + m + '$', { a: 'middle', size: 14, c: L.T2 }))), L.t(X(50) + 40, y + 42, 'm', { size: 14, c: L.T2 }), L.ln([X(0), y - 34], [X(0), y + 18], L.RED, 3), L.t(X(0), y - 42, 'start', { a: 'middle', c: L.RED, size: 15 }),
      a > 0 ? L.ln([X(0), y - 2], [X(a), y - 2], L.TX, 5) : null, b > 0 ? L.ln([X(50), y - 16], [X(50 - b), y - 16], L.TX, 5) : null, a > 6 ? L.t(X(a / 2), y - 24 + (b > 0 ? 0 : 8), '$50$ m east', { a: 'middle', size: 15 }) : null, b > 8 ? L.t(X(50 - b / 2), y - 28, '$20$ m back', { a: 'middle', size: 15 }) : null, L.dot([X(pos), y + 4], L.ORANGE, 9),
      h('g', { opacity: p > 3 ? 1 - .6 * L.seg(p, 4) : 1 }, L.t(24, y + 92, 'distance', { size: 17, b: 1 }), h('rect', { x: X(0) + 44, y: y + 78, width: (a + b) * 6, height: 18, fill: L.TX, fillOpacity: .75 }), L.t(X(0) + 54 + (a + b) * 6, y + 93, L.num(a + b, 0) + ' m', { size: 17, b: 1 })),
      h('g', { opacity: p > 2 && p <= 3 ? 1 - .6 * L.seg(p, 3) : p > 3 ? .4 + .6 * L.seg(p, 4) : 1 }, L.t(24, y + 142, 'displacement', { size: 17, b: 1, c: L.BLUE }), pos > 2 ? L.arr([X(0) + 44, y + 136], [X(0) + 44 + pos * 6, y + 136], L.BLUE, 5) : null, L.t(X(0) + 58 + pos * 6, y + 142, L.num(pos, 0) + ' m' + (pos > .5 ? ' to the east' : ''), { size: 17, b: 1, c: L.BLUE }))]; }; });
A('u6l2_back', 350, [
  'The vector $(-5, 9)$ ends at $B = (-2, 4)$. Where does it start? $B$ is the head, so the way leads backwards.',
  'The tempting step: add the components to $B$. That gives $(-7, 13)$. But then $B$ is the tail, and it should be the head.',
  'Undo the move instead. The arrow went $5$ to the left, so go $5$ to the right: $-2 - (-5) = 3$.',
  'The arrow went $9$ up, so go $9$ down: $4 - 9 = -5$. That is the tail, $A = (3, -5)$.',
  'Check forward from $A$: $3 + (-5) = -2$ and $-5 + 9 = 4$. The arrow ends at $B$.',
], L => { const G = L.graph({ x: [-9, 6], y: [-7, 15], at: [40, 10, 330, 330], sx: 3, sy: 3 }), B = G.P(-2, 4), y = L.Y0;
  return p => { const wrong = p > 0 ? (p > 1 ? 1 - .75 * L.seg(p, 2) : 1) : 0, u = p > 1 ? L.seg(p, 2) : 0, v = p > 2 ? L.seg(p, 3) : 0, w = p > 3 ? L.seg(p, 4) : 0;
    return [G.axes(), wrong ? h('g', { opacity: wrong }, L.arr(B, G.P(-2 - 5 * L.seg(p, 1), 4 + 9 * L.seg(p, 1)), L.RED, 3), L.show(p, 1, L.t(G.X(-7) + 12, G.Y(13) + 2, '$(-7, 13)$', { c: L.RED, size: 16 }))) : null,
      u > 0 ? L.ln(B, G.P(-2 + 5 * u, 4), L.BLUE, 3, { d: 1 }) : null, v > 0 ? L.ln(G.P(3, 4), G.P(3, 4 - 9 * v), L.GREEN, 3, { d: 1 }) : null, v > .97 ? h('g', {}, L.dot(G.P(3, -5), L.TX, 7), L.t(G.X(3) + 12, G.Y(-5) + 6, '$A$', { b: 1, size: 19 })) : null, w > 0 ? L.arr(G.P(3, -5), G.P(3 - 5 * w, -5 + 9 * w), L.TX, 3.4) : null,
      L.dot(B, L.ORANGE, 7), L.t(B[0] - 12, B[1] + 20, '$B$', { b: 1, size: 19, a: 'end', c: L.ORANGE }),
      L.t(420, y + 40, 'components  $(-5, 9)$', { size: 19 }), L.t(420, y + 68, 'head  $B = (-2, 4)$', { size: 19, c: L.ORANGE }),
      L.show(p, 1, h('g', { opacity: p > 1 ? 1 - .5 * L.seg(p, 2) : 1 }, L.t(420, y + 116, 'head $+$ components: the next head', { size: 17, c: L.RED }))),
      L.show(p, 2, L.t(420, y + 164, 'tail $=$ head $-$ components', { size: 19, b: 1 }), L.t(420, y + 200, '$x$:  $-2 - (-5) = 3$', { size: 20, c: L.BLUE })), L.show(p, 3, L.t(420, y + 234, '$y$:  $4 - 9 = -5$', { size: 20, c: L.GREEN })), L.show(p, 4, L.t(420, y + 284, '$3 + (-5) = -2$,   $-5 + 9 = 4$', { size: 19, b: 1 }))]; }; });
