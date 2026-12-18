// Scientific + graphing calculator panel.
(function () {
  'use strict';
  const { el, store, draggable } = App;
  const M = window.MathParse;
  const panel = document.getElementById('calc');
  const state = Object.assign({ deg: false, tab: 'sci', hist: [], fns: ['sin(x)', '', '', ''], view: { cx: 0, cy: 0, sx: 50 } }, store.get('calc', {}));
  const save = () => store.set('calc', { deg: state.deg, tab: state.tab, hist: state.hist.slice(-40), fns: state.fns, view: state.view });
  const COLORS = ['#c62828', '#1f5fbf', '#2e7d32', '#7b1fa2'];
  let ans;

  panel.append(el('div', { class: 'ph' }, el('b', {}, 'Calculator'),
    el('button', { class: 'btn small', id: 'c-close', onclick: () => toggle(false) }, '✕')));
  const pb = el('div', { class: 'pb' }); panel.append(pb);
  draggable(panel);

  const modes = el('div', { class: 'modes' });
  const tSci = el('button', { class: 'btn small', onclick: () => setTab('sci') }, 'Scientific');
  const tGraph = el('button', { class: 'btn small', onclick: () => setTab('graph') }, 'Graph');
  const tDeg = el('button', { class: 'btn small', onclick: () => { state.deg = !state.deg; updDeg(); evalLive(); drawGraph(); save(); } });
  modes.append(tSci, tGraph, el('span', { style: 'flex:1' }), tDeg);
  pb.append(modes);
  function updDeg() { tDeg.textContent = state.deg ? 'Degrees' : 'Radians'; tDeg.title = 'Angle unit for sin, cos, tan and their inverses. Tap to switch.'; }

  // ---- scientific ----
  const sci = el('div');
  const hist = el('div', { class: 'hist' });
  const input = el('input', { class: 'expr', type: 'text', inputmode: 'none', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false', placeholder: 'Type or tap keys' });
  const res = el('div', { class: 'res' }), err = el('div', { class: 'err' });
  sci.append(el('div', { class: 'disp' }, hist, input, res, err));
  const keyboardBtn = el('button', { class: 'btn small', onclick: () => { input.inputMode = input.inputMode === 'none' ? 'text' : 'none'; input.blur(); input.focus(); keyboardBtn.classList.toggle('on', input.inputMode !== 'none'); } }, '⌨︎ Keyboard');
  const KEYS = [
    ['sin', 'sin('], ['cos', 'cos('], ['tan', 'tan('], ['π', 'π'], ['(', '('], [')', ')'],
    ['sin⁻¹', 'asin('], ['cos⁻¹', 'acos('], ['tan⁻¹', 'atan('], ['e', 'e'], ['x²', '^2'], ['xʸ', '^'],
    ['√', 'sqrt('], ['ln', 'ln('], ['log', 'log('], ['n!', '!'], ['nCr', 'nCr('], ['nPr', 'nPr('],
    ['7', '7'], ['8', '8'], ['9', '9'], ['÷', '/'], ['⌫', 'BK'], ['AC', 'AC'],
    ['4', '4'], ['5', '5'], ['6', '6'], ['×', '*'], [',', ','], ['|x|', 'abs('],
    ['1', '1'], ['2', '2'], ['3', '3'], ['−', '-'], ['ans', 'ans'], ['x', 'x'],
    ['0', '0'], ['.', '.'], ['EE', 'e'], ['+', '+'], ['=', '=', 2],
  ];
  const keys = el('div', { class: 'keys' });
  KEYS.forEach(([label, ins, span]) => {
    const cls = /^[0-9.]$/.test(label) ? '' : label === '=' ? 'eq' : /^[+−×÷]$/.test(label) ? 'op' : 'fn';
    const b = el('button', { class: cls, onclick: () => key(ins) }, label);
    if (span) b.style.gridColumn = 'span ' + span;
    if (label === 'EE') b.title = 'Scientific notation: 3e5 means 3 × 10⁵';
    keys.append(b);
  });
  sci.append(keys, el('div', { class: 'row', style: 'display:flex;gap:6px;margin-top:8px' }, keyboardBtn));
  pb.append(sci);

  function insert(s) {
    const a = input.selectionStart ?? input.value.length, b = input.selectionEnd ?? a;
    input.value = input.value.slice(0, a) + s + input.value.slice(b);
    input.setSelectionRange(a + s.length, a + s.length);
  }
  function key(k) {
    if (k === '=') return compute();
    if (k === 'AC') { input.value = ''; res.textContent = ''; err.textContent = ''; return; }
    if (k === 'BK') {
      const a = input.selectionStart ?? input.value.length;
      if (a > 0) { input.value = input.value.slice(0, a - 1) + input.value.slice(a); input.setSelectionRange(a - 1, a - 1); }
    } else {
      if (k === 'ans' && ans === undefined) { err.textContent = 'No previous answer yet'; return; }
      insert(k);
    }
    evalLive();
  }
  function run(s) { return M.compile(s, { deg: state.deg })({ ans }); }
  function evalLive() {
    const s = input.value.trim(); err.textContent = '';
    if (!s) { res.textContent = ''; return; }
    try { res.textContent = '= ' + M.format(run(s)); res.style.opacity = .5; } catch (e) { res.textContent = ''; }
  }
  function compute() {
    const s = input.value.trim(); if (!s) return;
    try {
      const v = run(s); ans = v;
      res.textContent = '= ' + M.format(v); res.style.opacity = 1; err.textContent = '';
      state.hist.push([s, M.format(v), state.deg ? 'deg' : 'rad']); renderHist(); save();
      input.value = '';
    } catch (e) { err.textContent = e.message; }
  }
  function renderHist() {
    hist.innerHTML = '';
    state.hist.slice(-12).forEach(([s, v, m]) => hist.append(el('div', { title: 'Tap to reuse', onclick: () => { input.value = s; evalLive(); } }, `${s} = ${v}`, m === 'deg' ? ' (deg)' : '')));
    hist.scrollTop = hist.scrollHeight;
  }
  input.addEventListener('input', evalLive);
  input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); compute(); } });

  // ---- graph ----
  const graph = el('div');
  const wrap = el('div', { id: 'graph-wrap' });
  const cv = el('canvas', { id: 'graph' }); const trace = el('div', { id: 'trace', class: 'hidden' });
  wrap.append(cv, trace);
  const fnBox = el('div');
  const fnInputs = state.fns.map((f, i) => {
    const inp = el('input', { type: 'text', value: f, placeholder: i ? 'another function' : 'e.g. sin(x) or x^2 - 3', autocomplete: 'off', autocapitalize: 'off', spellcheck: 'false' });
    inp.addEventListener('input', () => { state.fns[i] = inp.value; drawGraph(); save(); });
    fnBox.append(el('div', { class: 'fnrow' }, el('span', { class: 'sw', style: `background:${COLORS[i]}` }), 'y =', inp));
    return inp;
  });
  const gbtns = el('div', { style: 'display:flex;gap:6px;margin-top:6px;flex-wrap:wrap' },
    el('button', { class: 'btn small', onclick: () => zoom(1.5) }, '＋'),
    el('button', { class: 'btn small', onclick: () => zoom(1 / 1.5) }, '－'),
    el('button', { class: 'btn small', onclick: () => { state.view = { cx: 0, cy: 0, sx: 50 }; drawGraph(); save(); } }, 'Reset'),
    el('button', { class: 'btn small', onclick: () => { state.view = { cx: Math.PI, cy: 0, sx: cv.clientWidth / (4 * Math.PI) }; state.piTicks = true; drawGraph(); save(); } }, 'Trig window'),
    el('button', { class: 'btn small', id: 'pi-ticks', onclick: () => { state.piTicks = !state.piTicks; drawGraph(); } }, 'π ticks'));
  graph.append(wrap, fnBox, gbtns, el('div', { class: 'crumb', style: 'margin-top:6px;font-size:13px' }, 'Drag to move, pinch or ＋/－ to zoom, tap the graph to read values.'));
  pb.append(graph);

  function zoom(f, px, py) {
    const v = state.view, W = cv.clientWidth, H = cv.clientHeight;
    px = px ?? W / 2; py = py ?? H / 2;
    const wx = v.cx + (px - W / 2) / v.sx, wy = v.cy - (py - H / 2) / v.sx;
    v.sx = Math.max(0.5, Math.min(20000, v.sx * f));
    v.cx = wx - (px - W / 2) / v.sx; v.cy = wy + (py - H / 2) / v.sx;
    drawGraph(); save();
  }
  function niceStep(px) { // world units per grid line, about 50px apart
    const raw = 50 / px, p = Math.pow(10, Math.floor(Math.log10(raw))), m = raw / p;
    return (m <= 1 ? 1 : m <= 2 ? 2 : m <= 5 ? 5 : 10) * p;
  }
  function piLabel(k) { // k multiples of pi/2
    const n = k, d = 2; const g = (a, b) => b ? g(b, a % b) : Math.abs(a); const q = g(n, d) || 1;
    const nn = n / q, dd = d / q; if (nn === 0) return '0';
    const num = (nn === 1 ? '' : nn === -1 ? '−' : String(nn).replace('-', '−')) + 'π';
    return dd === 1 ? num : num + '/' + dd;
  }
  let traceX = null;
  function drawGraph() {
    if (state.tab !== 'graph' || panel.classList.contains('hidden')) return;
    const dpr = window.devicePixelRatio || 1, W = cv.clientWidth, H = cv.clientHeight;
    if (!W) return;
    cv.width = W * dpr; cv.height = H * dpr;
    const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0);
    const v = state.view;
    const X = x => W / 2 + (x - v.cx) * v.sx, Y = y => H / 2 - (y - v.cy) * v.sx;
    const x0 = v.cx - W / 2 / v.sx, x1 = v.cx + W / 2 / v.sx, y0 = v.cy - H / 2 / v.sx, y1 = v.cy + H / 2 / v.sx;
    c.fillStyle = '#fff'; c.fillRect(0, 0, W, H);
    document.getElementById('pi-ticks').classList.toggle('on', !!state.piTicks);
    const sxStep = state.piTicks ? Math.PI / 2 * Math.max(1, Math.round(niceStep(v.sx) / (Math.PI / 2))) : niceStep(v.sx);
    const syStep = niceStep(v.sx);
    c.lineWidth = 1; c.strokeStyle = '#e6e6e1'; c.beginPath();
    for (let x = Math.ceil(x0 / sxStep) * sxStep; x <= x1; x += sxStep) { c.moveTo(Math.round(X(x)) + .5, 0); c.lineTo(Math.round(X(x)) + .5, H); }
    for (let y = Math.ceil(y0 / syStep) * syStep; y <= y1; y += syStep) { c.moveTo(0, Math.round(Y(y)) + .5); c.lineTo(W, Math.round(Y(y)) + .5); }
    c.stroke();
    c.strokeStyle = '#3a3a36'; c.beginPath();
    const ax = Math.min(Math.max(Y(0), 0), H), ay = Math.min(Math.max(X(0), 0), W);
    c.moveTo(0, ax + .5); c.lineTo(W, ax + .5); c.moveTo(ay + .5, 0); c.lineTo(ay + .5, H); c.stroke();
    c.fillStyle = '#5f5f5a'; c.font = '11px -apple-system, sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'top';
    for (let x = Math.ceil(x0 / sxStep) * sxStep; x <= x1; x += sxStep) {
      if (Math.abs(x) < sxStep / 2) continue;
      const lab = state.piTicks ? piLabel(Math.round(x / (Math.PI / 2))) : M.format(parseFloat(x.toPrecision(10)));
      c.fillText(lab, X(x), Math.min(ax + 3, H - 14));
    }
    c.textAlign = 'right'; c.textBaseline = 'middle';
    for (let y = Math.ceil(y0 / syStep) * syStep; y <= y1; y += syStep) {
      if (Math.abs(y) < syStep / 2) continue;
      c.fillText(M.format(parseFloat(y.toPrecision(10))), Math.max(ay - 4, 28), Y(y));
    }
    const fs = [];
    state.fns.forEach((src, i) => {
      fnInputs[i].classList.remove('bad'); fnInputs[i].title = '';
      if (!src.trim()) return;
      let f; try { f = M.compile(src, { deg: state.deg }); f({ x: 1 }); } catch (e) { fnInputs[i].classList.add('bad'); fnInputs[i].title = e.message; return; }
      fs.push([i, f]);
      c.strokeStyle = COLORS[i]; c.lineWidth = 2.2; c.beginPath();
      let pen = false, py = null; const step = 1 / v.sx / 2;
      for (let px = 0; px <= W * 2; px++) {
        const x = x0 + px * step; let y;
        try { y = f({ x }); } catch (e) { y = NaN; }
        if (!isFinite(y)) { pen = false; py = null; continue; }
        const sy = Y(y);
        if (pen && py !== null && Math.abs(sy - py) > H * 1.5) pen = false; // jump across an asymptote
        else if (pen && py !== null && Math.abs(sy - py) > H / 4) {
          // a big step: if the value halfway is outside both ends, the curve blows up in between
          let ym; try { ym = f({ x: x - step / 2 }); } catch (e) { ym = NaN; }
          const sm = Y(ym), lo = Math.min(sy, py), hi = Math.max(sy, py);
          if (!isFinite(ym) || sm < lo - H / 8 || sm > hi + H / 8) pen = false;
        }
        const cy = Math.max(-H, Math.min(2 * H, sy));
        if (pen) c.lineTo(px / 2, cy); else c.moveTo(px / 2, cy);
        pen = true; py = sy;
      }
      c.stroke();
    });
    if (traceX !== null && fs.length) {
      const parts = [];
      c.strokeStyle = '#999'; c.setLineDash([4, 4]); c.beginPath(); c.moveTo(X(traceX), 0); c.lineTo(X(traceX), H); c.stroke(); c.setLineDash([]);
      fs.forEach(([i, f]) => {
        let y; try { y = f({ x: traceX }); } catch (e) { y = NaN; }
        if (isFinite(y)) { c.fillStyle = COLORS[i]; c.beginPath(); c.arc(X(traceX), Y(y), 4.5, 0, 7); c.fill(); }
        parts.push(`<span style="color:${COLORS[i]}">y=${M.format(y)}</span>`);
      });
      trace.innerHTML = `x=${M.format(traceX)} &nbsp;` + parts.join(' &nbsp;'); trace.classList.remove('hidden');
    } else trace.classList.add('hidden');
  }
  // pan, pinch, tap to trace
  const pts = new Map(); let last = null, moved = 0;
  wrap.addEventListener('pointerdown', e => { wrap.setPointerCapture(e.pointerId); pts.set(e.pointerId, [e.offsetX, e.offsetY]); moved = 0; last = null; });
  wrap.addEventListener('pointermove', e => {
    if (!pts.has(e.pointerId)) return;
    const prev = pts.get(e.pointerId); pts.set(e.pointerId, [e.offsetX, e.offsetY]);
    if (pts.size === 1) {
      const dx = e.offsetX - prev[0], dy = e.offsetY - prev[1]; moved += Math.abs(dx) + Math.abs(dy);
      state.view.cx -= dx / state.view.sx; state.view.cy += dy / state.view.sx; drawGraph();
    } else if (pts.size === 2) {
      const [a, b] = [...pts.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); moved += 10;
      if (last) zoom(d / last, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2);
      last = d;
    }
  });
  const end = e => {
    if (pts.size === 1 && moved < 6) { traceX = state.view.cx + (e.offsetX - cv.clientWidth / 2) / state.view.sx; drawGraph(); }
    pts.delete(e.pointerId); last = null; save();
  };
  wrap.addEventListener('pointerup', end); wrap.addEventListener('pointercancel', e => { pts.delete(e.pointerId); last = null; });
  wrap.addEventListener('wheel', e => { e.preventDefault(); zoom(e.deltaY < 0 ? 1.15 : 1 / 1.15, e.offsetX, e.offsetY); }, { passive: false });

  function setTab(t) {
    state.tab = t; save();
    sci.classList.toggle('hidden', t !== 'sci'); graph.classList.toggle('hidden', t !== 'graph');
    tSci.classList.toggle('on', t === 'sci'); tGraph.classList.toggle('on', t === 'graph');
    requestAnimationFrame(drawGraph);
  }
  function toggle(show) {
    show = show ?? panel.classList.contains('hidden');
    panel.classList.toggle('hidden', !show);
    document.getElementById('b-calc').classList.toggle('on', show);
    if (show) requestAnimationFrame(drawGraph);
  }
  document.getElementById('b-calc').addEventListener('click', () => toggle());
  window.addEventListener('resize', () => drawGraph());
  updDeg(); renderHist(); setTab(state.tab);
  App.calc = { toggle, compute: s => run(s) };
})();
