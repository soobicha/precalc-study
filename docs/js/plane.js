// Moving pictures and tap-the-point questions in unit pack pages (made by build/media/mkres.js):
//   .plane[data-plane]  a grid of the complex plane that turns and stretches as it is multiplied by one number after another
//   .plot[data-plot]    a question: tap where the number sits, or tap one or more points on an x-y graph (.plot.xy)
//   .hline[data-hline]  a graph with a level line to slide: how many inputs share one output?
(function () {
  'use strict';
  const { el } = App;
  const NS = 'http://www.w3.org/2000/svg';
  const sv = (tag, attrs, ...kids) => {
    const n = document.createElementNS(NS, tag);
    for (const k in attrs) n.setAttribute(k, attrs[k]);
    n.append(...kids); return n;
  };
  const minus = v => String(v).replace('-', '−');
  const mul = (a, b) => [a[0] * b[0] - a[1] * b[1], a[0] * b[1] + a[1] * b[0]];

  // The fixed plane: grid, axes, numbers. R = how far it reaches on every side, S = pixels per unit.
  function base(R, W, step) {
    const S = W / (2 * R), C = W / 2, g = sv('g', { class: 'pl-base' });
    const X = v => C + v * S, Y = v => C - v * S;
    for (let k = -Math.floor(R / step) * step; k <= R; k += step) {
      g.append(sv('line', { x1: X(k), x2: X(k), y1: 0, y2: W }), sv('line', { x1: 0, x2: W, y1: Y(k), y2: Y(k) }));
    }
    g.append(sv('line', { class: 'ax', x1: 0, x2: W, y1: C, y2: C }), sv('line', { class: 'ax', x1: C, x2: C, y1: 0, y2: W }));
    const lab = step * Math.max(1, Math.round(R / step / 5));
    for (let k = -Math.floor(R / lab) * lab; k <= R; k += lab) {
      if (Math.abs(k) < 1e-9 || Math.abs(k) > R * 0.96) continue;
      const v = Math.round(k * 100) / 100;
      g.append(sv('text', { x: X(k), y: C + 15, 'text-anchor': 'middle' }, minus(v)),
        sv('text', { x: C - 6, y: Y(k) + 4, 'text-anchor': 'end' }, (Math.abs(v) === 1 ? (v < 0 ? '−' : '') : minus(v)) + 'i'));
    }
    g.append(sv('text', { class: 'nm', x: W - 6, y: C - 7, 'text-anchor': 'end' }, 'Re'), sv('text', { class: 'nm', x: C + 7, y: 14 }, 'Im'));
    return { g, X, Y, S };
  }

  // ---------- the moving grid ----------
  function mountPlane(box) {
    const sp = JSON.parse(box.dataset.plane), W = 440, R = sp.rng, N = sp.steps.length;
    const step = R > 12 ? 4 : R > 7 ? 2 : R < 2 ? 0.5 : 1;
    const caps = [...box.querySelectorAll('.pl-cap')];
    const F = base(R, W, step), { X, Y, S } = F;
    const svg = sv('svg', { viewBox: `0 0 ${W} ${W}`, role: 'img', 'aria-label': 'The complex plane with a second grid on top that moves' });
    // the moving grid: a patch of the plane, with its own real and imaginary axis
    const M = R < 2 ? 1 : 4, d = R < 2 ? 0.5 : 1, mg = sv('g', { class: 'pl-move' });
    const mv = [];
    const line = (a, b, cls) => { const n = sv('line', { class: cls }); mv.push([n, a, b]); return n; };
    for (let k = -M; k <= M + 1e-9; k += d) if (Math.abs(k) > 1e-9) mg.append(line([k, -M], [k, M], ''), line([-M, k], [M, k], ''));
    mg.append(line([-M, 0], [M, 0], 're'), line([0, -M], [0, M], 'im'));
    const marks = sv('g', {}), trail = sv('g', { class: 'pl-trail' });
    const ring = (p, t, c) => marks.append(sv('circle', { class: 'ring ' + c, cx: X(p[0]), cy: Y(p[1]), r: 9 }),
      sv('text', { class: 'rl ' + c, x: X(p[0]) + (p[0] < 0 ? -13 : 13), y: Y(p[1]) + (p[1] < 0 ? 21 : -10), 'text-anchor': p[0] < 0 ? 'end' : 'start' }, t));
    const z = sp.z && [sp.z[0], sp.z[1]], start = sp.back ? z : sp.one ? [1, 0] : null;
    if (z && !sp.back) ring(z, sp.z[2], 'z');
    if (sp.back) ring([1, 0], '1', 'one');
    const arm = sv('line', { class: 'pl-arm', x1: X(0), y1: Y(0) }), dot = sv('circle', { class: 'pl-dot', r: 6 });
    svg.append(F.g, mg, trail, marks); if (start) svg.append(arm, dot);
    // where everything is after t steps (t can be between two steps)
    const pol = sp.steps.map(([a, b]) => ({ r: Math.hypot(a, b), a: Math.atan2(b, a) }));
    function at(t) {
      let r = 1, a = 0;
      for (let k = 0; k < N; k++) { const f = Math.max(0, Math.min(1, t - k)); r *= Math.pow(pol[k].r, f); a += pol[k].a * f; }
      return [r * Math.cos(a), r * Math.sin(a)];
    }
    let t = 0, goal = 0, raf = 0, last = 0;
    const range = el('input', { type: 'range', min: 0, max: N, step: 0.01, value: 0, 'aria-label': 'Move the grid by hand' });
    const play = el('button', { type: 'button', class: 'btn small' }, '▶ Play');
    const back = el('button', { type: 'button', class: 'btn small', 'aria-label': 'One step back' }, '‹');
    const next = el('button', { type: 'button', class: 'btn small', 'aria-label': 'One step on' }, '›');
    const count = el('span', { class: 'pl-n' });
    function draw() {
      const w = at(t);
      for (const [n, a, b] of mv) {
        const p = mul(a, w), q = mul(b, w);
        n.setAttribute('x1', X(p[0]).toFixed(1)); n.setAttribute('y1', Y(p[1]).toFixed(1));
        n.setAttribute('x2', X(q[0]).toFixed(1)); n.setAttribute('y2', Y(q[1]).toFixed(1));
      }
      const k = t >= N ? N : Math.floor(t + 1e-6);
      if (start) {
        const p = mul(start, w);
        dot.setAttribute('cx', X(p[0])); dot.setAttribute('cy', Y(p[1])); arm.setAttribute('x2', X(p[0])); arm.setAttribute('y2', Y(p[1]));
        trail.replaceChildren();
        if (sp.trail) for (let j = 0; j <= k; j++) { const q = mul(start, at(j)); trail.append(sv('circle', { cx: X(q[0]), cy: Y(q[1]), r: 4 })); }
      }
      caps.forEach((c, i) => c.classList.toggle('on', i === k));
      box.dataset.step = k;
      count.textContent = `Step ${k} of ${N}`;
      back.disabled = t <= 0; next.disabled = t >= N; range.value = t;
    }
    function tick(now) {
      raf = 0;
      if (!box.isConnected) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      // slow into and out of every step
      const f = t - Math.floor(t), v = 0.25 + 2.6 * Math.sin(Math.PI * Math.min(1, Math.max(0, f)));
      t = Math.min(goal, t + dt * v * 0.55);
      if (goal - t < 0.002) t = goal;
      draw();
      if (t < goal) raf = requestAnimationFrame(tick); else play.textContent = t >= N ? '↺ Again' : '▶ Play';
    }
    const go = to => { goal = to; last = performance.now(); if (!raf) raf = requestAnimationFrame(tick); };
    const stop = () => { cancelAnimationFrame(raf); raf = 0; play.textContent = t >= N ? '↺ Again' : '▶ Play'; };
    play.addEventListener('click', () => {
      if (raf) { stop(); return; }
      if (t >= N) { t = 0; draw(); }
      play.textContent = '❚❚ Pause'; go(N);
    });
    next.addEventListener('click', () => { stop(); go(Math.min(N, Math.floor(t + 1e-6) + 1)); });
    back.addEventListener('click', () => { stop(); t = goal = Math.max(0, Math.ceil(t - 1e-6) - 1); draw(); play.textContent = '▶ Play'; });
    range.addEventListener('input', () => { stop(); t = goal = +range.value; draw(); play.textContent = t >= N ? '↺ Again' : '▶ Play'; });
    const ctl = el('div', { class: 'pl-ctl', 'data-noink': '' }, play);
    if (N > 1) ctl.append(back, next);
    ctl.append(range, count);
    box.prepend(svg); box.append(ctl); draw();
  }

  // ---------- tap the point ----------
  function mountPlot(box, done) {
    const sp = JSON.parse(box.dataset.plot), W = 440, R = sp.rng + 0.5, F = base(R, W, 1), { X, Y } = F;
    const svg = sv('svg', { viewBox: `0 0 ${W} ${W}`, role: 'img', 'aria-label': 'The complex plane. Tap where the number sits.' });
    const dot = sv('circle', { class: 'pl-dot hidden', r: 8 });
    const fb = el('span', { class: 'fb', 'aria-live': 'polite' }, 'Tap the plane to place your point.');
    const check = el('button', { type: 'button', class: 'btn small check-plot' }, 'Check');
    let at = null;
    svg.append(F.g, dot);
    svg.addEventListener('click', e => {
      const r = svg.getBoundingClientRect(), k = 2 * R / r.width;
      const c = v => Math.max(-sp.rng, Math.min(sp.rng, Math.round(v)));
      at = [c((e.clientX - r.left) * k - R), c(R - (e.clientY - r.top) * k)];
      dot.setAttribute('class', 'pl-dot'); dot.setAttribute('cx', X(at[0])); dot.setAttribute('cy', Y(at[1]));
      box.dataset.at = at.join(',');
      fb.textContent = `Your point: ${minus(at[0])} along the real axis, ${minus(at[1])} along the imaginary axis.`;
    });
    check.addEventListener('click', () => {
      if (!at) { fb.textContent = 'Tap the plane first to place your point.'; return; }
      const [a, b] = sp.pt, ok = at[0] === a && at[1] === b;
      dot.setAttribute('class', 'pl-dot ' + (ok ? 'good' : 'bad'));
      fb.textContent = ok ? '✓ Right.'
        : at[0] === b && at[1] === a ? '✗ Those are the right two numbers on the wrong axes. The real part goes left or right, the imaginary part goes up or down.'
        : Math.abs(at[0]) === Math.abs(a) && Math.abs(at[1]) === Math.abs(b) ? '✗ The distances are right, but check the signs.'
        : at[0] === a ? '✗ The real part is right. Look at the imaginary part again.'
        : at[1] === b ? '✗ The imaginary part is right. Look at the real part again.'
        : '✗ Not there. Find the real part (the number without i) first, then the imaginary part.';
      done(ok);
    });
    box.append(svg, el('div', { class: 'chrow' }, check, fb));
  }

  // Pixels of a ready-made x-y graph from its coordinates, and back
  const scale = sp => ({ X: v => (v - sp.x[0]) / (sp.x[1] - sp.x[0]) * sp.W, Y: v => (sp.y[1] - v) / (sp.y[1] - sp.y[0]) * sp.H });

  // ---------- tap one or more points on an x-y graph ----------
  function mountXY(box, done) {
    const sp = JSON.parse(box.dataset.plot), N = sp.pts.length, { X, Y } = scale(sp), svg = box.querySelector('svg');
    const dots = sv('g', {}), ask = N > 1 ? `Tap the graph to place your ${N} points.` : 'Tap the graph to place your point.';
    const fb = el('span', { class: 'fb', 'aria-live': 'polite' }, ask);
    const check = el('button', { type: 'button', class: 'btn small check-plot' }, 'Check');
    let at = [];
    const show = p => `(${minus(p[0])}, ${minus(p[1])})`, same = (p, q) => p[0] === q[0] && p[1] === q[1];
    svg.append(dots);
    function draw(judge) {
      dots.replaceChildren(...at.map(p => sv('circle', { class: 'pl-dot' + (!judge ? '' : sp.pts.some(q => same(p, q)) ? ' good' : ' bad'), r: 7, cx: X(p[0]), cy: Y(p[1]) })));
      box.dataset.at = at.map(p => p.join(',')).join(';');
    }
    svg.addEventListener('click', e => {
      const r = svg.getBoundingClientRect(), c = (v, [a, b]) => Math.max(Math.ceil(a), Math.min(Math.floor(b), Math.round(v)));
      const p = [c(sp.x[0] + (e.clientX - r.left) / r.width * (sp.x[1] - sp.x[0]), sp.x), c(sp.y[1] - (e.clientY - r.top) / r.height * (sp.y[1] - sp.y[0]), sp.y)];
      const k = at.findIndex(q => same(p, q));
      if (k >= 0) at.splice(k, 1); else { at.push(p); if (at.length > N) at.shift(); } // a second tap takes a point away
      draw();
      fb.textContent = at.length ? `Your point${at.length > 1 ? 's' : ''}: ${at.map(show).join(' and ')}.` + (at.length < N ? ` ${N - at.length} more to place.` : '') : ask;
    });
    check.addEventListener('click', () => {
      if (at.length < N) { fb.textContent = at.length ? `Place ${N - at.length} more first.` : 'Tap the graph first.'; return; }
      const right = at.filter(p => sp.pts.some(q => same(p, q))).length, ok = right === N;
      draw(true);
      fb.textContent = ok ? '✓ Right.'
        : at.every(p => sp.pts.some(q => same([p[1], p[0]], q))) ? '✗ Those are the right numbers in the wrong order. The first number goes left or right, the second goes up or down.'
        : right ? `✗ ${right} of ${N} points ${right === 1 ? 'is' : 'are'} right.` : '✗ Not there yet. ' + (sp.tip || 'The first number goes left or right, the second goes up or down.');
      done(ok);
    });
    box.append(el('div', { class: 'chrow' }, check, fb));
  }

  // ---------- the horizontal line test ----------
  function mountLine(box) {
    const sp = JSON.parse(box.dataset.hline), { X, Y } = scale(sp), svg = box.querySelector('svg');
    const line = sv('line', { class: 'hl-line', x1: 0, x2: sp.W }), dots = sv('g', {}), words = el('p', { class: 'hl-n', 'aria-live': 'polite' });
    const range = el('input', { type: 'range', min: sp.lo, max: sp.hi, step: sp.step, value: sp.at, 'aria-label': 'Slide the level line up and down' });
    svg.append(line, dots);
    // neighbours with the same height become one stretch from a to b, so that a flat spot counts once
    const flats = sp.runs.map(run => run.reduce((o, [x, y]) => { const z = o[o.length - 1]; if (z && z.y === y) z.b = x; else o.push({ y, a: x, b: x }); return o; }, []));
    function draw() {
      const c = +range.value, hits = [];
      for (const run of flats) for (let i = 0; i < run.length; i++) {
        const p = run[i], q = run[i + 1], o = run[i - 1];
        if (Math.abs(p.y - c) < 1e-6) hits.push((p.a + p.b) / 2);
        else if (q && (p.y - c) * (q.y - c) < -1e-12) hits.push(p.b + (q.a - p.b) * (c - p.y) / (q.y - p.y));
        else if (o && q && Math.abs(p.y - c) < 0.012 && (p.y - o.y) * (q.y - p.y) < 0) hits.push((p.a + p.b) / 2); // the line touches a turning point
      }
      const at = hits.sort((a, b) => a - b).filter((x, i) => (!i || x - hits[i - 1] > 0.06) && x >= sp.x[0] && x <= sp.x[1]);
      const n = v => minus((Math.round(v * 100) / 100 || 0));
      line.setAttribute('y1', Y(c)); line.setAttribute('y2', Y(c));
      dots.replaceChildren(...at.map(x => sv('circle', { class: 'pl-dot bad', cx: X(x), cy: Y(c), r: 6 })));
      words.textContent = `The line y = ${n(c)} ` + (!at.length ? 'does not meet the graph here.' : `meets the graph ${at.length === 1 ? 'once' : at.length === 2 ? 'twice' : at.length + ' times'}: x ≈ ${at.map(n).join(', ')}.`).replace(/≈ (−?\d+(?:, −?\d+)*)\.$/, '= $1.');
    }
    range.addEventListener('input', draw);
    box.append(words, el('div', { class: 'pl-ctl', 'data-noink': '' }, el('span', { class: 'pl-n' }, 'Slide the line'), range)); draw();
  }

  window.Plane = {
    mount(root, onAnswer) {
      root.querySelectorAll('.plane[data-plane]').forEach(mountPlane);
      root.querySelectorAll('.hline[data-hline]').forEach(mountLine);
      root.querySelectorAll('.plot[data-plot]').forEach(b => (b.classList.contains('xy') ? mountXY : mountPlot)(b, ok => onAnswer(b.closest('.q'), ok)));
    },
  };
})();
