// Draw-anywhere ink layer.
// Each stroke is pinned to the block of the page it was drawn on (a paragraph, figure,
// animation, table...), so it stays on that spot when pictures load, animations open,
// answers expand, or the iPad turns. Strokes are kept per page in IndexedDB.
(function () {
  'use strict';
  const { el, store, toast } = App;
  const KV = window.KV;
  const cv = document.getElementById('ink');
  const bar = document.getElementById('inkbar');
  const ctx = cv.getContext('2d');
  const COLORS = ['#1d1d1b', '#c62828', '#1f5fbf', '#2e7d32', '#ef6c00', '#7b1fa2'];
  const S = Object.assign({ color: COLORS[1], size: 3, tool: 'pen', finger: false, hidden: false }, store.get('ink-settings', {}));
  let on = false, strokes = [], undo = [], cur = null, pageKey = null, loadSeq = 0;

  const keyFor = () => {
    const h = location.hash || '#/';
    const m = h.match(/^#\/lesson\/([^/]+)(?:\/(\w+))?/);
    if (m) return 'ink:' + m[1] + '/' + (m[2] || 'guide');
    const r = h.match(/^#\/(res\/\d+\/[\w-]+|unit\/\d+)/); // a unit page, or a quiz or review from a unit pack
    return 'ink:' + (r ? r[1] : 'home');
  };

  // ---- anchors: the blocks a stroke can be pinned to ----
  let anchors = null; // [{el, key}]
  function blockKey(n) {
    if (n.classList.contains('anim')) return 'anim:' + n.dataset.id;
    const img = n.tagName === 'FIGURE' && n.querySelector('img');
    if (img) return 'fig:' + img.getAttribute('src');
    const t = (n.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
    return n.tagName + ':' + t;
  }
  function getAnchors() {
    if (anchors) return anchors;
    const page = document.getElementById('page');
    const list = [];
    for (const n of page.children) {
      if (n.id === 'tabbody') {
        for (const m of n.children) {
          if (m.classList.contains('guide')) for (const g of m.children) list.push(g);
          else list.push(m);
        }
      } else list.push(n);
    }
    const seen = {};
    // sticky or button rows (tabs, previous/next) can't hold ink: it would ride along with them
    anchors = list.filter(n => !n.hasAttribute('data-noink')).map(n => { let k = blockKey(n); seen[k] = (seen[k] || 0) + 1; if (seen[k] > 1) k += '#' + seen[k]; return { el: n, key: k }; });
    return anchors;
  }
  const invalidate = () => { anchors = null; };
  // the block under a point (client coordinates), or the nearest one above or below it
  function anchorAt(cx, cy) {
    const A = getAnchors(); let best = null, bestD = Infinity;
    for (const a of A) {
      const r = a.el.getBoundingClientRect(); if (!r.height && !r.width) continue;
      const d = cy < r.top ? r.top - cy : cy > r.bottom ? cy - r.bottom : 0;
      if (d < bestD) { bestD = d; best = { a, r }; if (d === 0) break; }
    }
    return best;
  }
  // where a stroke's anchor is now: its rectangle and the scale since it was drawn
  function placeOf(s, rects) {
    if (rects.has(s.a)) return rects.get(s.a);
    const a = getAnchors().find(x => x.key === s.a);
    let pl = null;
    if (a) { const r = a.el.getBoundingClientRect(); if (r.width || r.height) pl = { x: r.left, y: r.top, k: s.aw ? r.width / s.aw : 1 }; }
    if (!pl) { // block gone (the guide changed): fall back to the top of the content column
      const p = document.getElementById('page').getBoundingClientRect(); pl = { x: p.left, y: p.top + (s.ay || 0), k: 1, lost: true };
    }
    rects.set(s.a, pl); return pl;
  }
  const mapper = (s, rects) => { const pl = placeOf(s, rects); return (x, y) => [pl.x + x * pl.k, pl.y + y * pl.k]; };

  // first version stored page coordinates (x from the content column, y from the top of the document)
  function upgradeOld(s) {
    if (s.a) return s;
    const p = document.getElementById('page').getBoundingClientRect();
    const cx = s.p[0] + p.left, cy = s.p[1] - window.scrollY;
    const hit = anchorAt(cx, cy); if (!hit) return null;
    const pts = [];
    for (let i = 0; i < s.p.length; i += 2) pts.push(s.p[i] + p.left - hit.r.left, s.p[i + 1] - window.scrollY - hit.r.top);
    return { c: s.c, w: s.w, t: s.t, a: hit.a.key, aw: hit.r.width, ay: hit.r.top - p.top, p: pts };
  }

  async function load() {
    const my = ++loadSeq; pageKey = keyFor(); strokes = []; undo = []; cur = null; invalidate(); draw();
    await KV.ready;
    let saved = [];
    try { saved = await KV.get(pageKey, []); } catch (e) {}
    if (my !== loadSeq) return; // moved on to another page meanwhile
    strokes = saved || [];
    if (strokes.some(s => !s.a)) { // wait for the page to be laid out, then convert
      setTimeout(() => { if (my !== loadSeq) return; invalidate(); strokes = strokes.map(upgradeOld).filter(Boolean); persist(); draw(); }, 1200);
    }
    draw();
  }
  let saveT = null;
  function persist() {
    const key = pageKey;
    const slim = strokes.map(s => ({ c: s.c, w: s.w, t: s.t, a: s.a, aw: Math.round(s.aw * 10) / 10, ay: Math.round(s.ay || 0), p: s.p.map(v => Math.round(v * 10) / 10) }));
    clearTimeout(saveT);
    saveT = setTimeout(() => {
      (slim.length ? KV.set(key, slim) : KV.del(key)).catch(e => toast('Could not save your drawing on this device (' + (e && e.name || 'storage') + ').', 5000));
    }, 150);
  }

  // ---- canvas ----
  function resize() {
    const dpr = window.devicePixelRatio || 1, W = window.innerWidth, H = window.innerHeight;
    cv.style.width = W + 'px'; cv.style.height = H + 'px';
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); invalidate(); draw();
  }
  function pathStroke(c, s, map, k) {
    const p = s.p; if (p.length < 2) return;
    c.strokeStyle = s.c; c.lineWidth = s.w * (k || 1); c.lineCap = 'round'; c.lineJoin = 'round';
    c.globalAlpha = s.t === 'hl' ? 0.3 : 1;
    c.beginPath();
    let [x, y] = map(p[0], p[1]); c.moveTo(x, y);
    if (p.length === 2) { c.lineTo(x + 0.1, y); }
    for (let i = 2; i < p.length - 2; i += 2) {
      const [ax, ay] = map(p[i], p[i + 1]), [bx, by] = map(p[i + 2], p[i + 3]);
      c.quadraticCurveTo(ax, ay, (ax + bx) / 2, (ay + by) / 2);
    }
    if (p.length >= 4) { const [lx, ly] = map(p[p.length - 2], p[p.length - 1]); c.lineTo(lx, ly); }
    c.stroke(); c.globalAlpha = 1;
  }
  let raf = 0;
  function draw() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      if (S.hidden && !on) return;
      const rects = new Map();
      for (const s of strokes) pathStroke(ctx, s, mapper(s, rects), placeOf(s, rects).k);
      if (cur) pathStroke(ctx, cur, mapper(cur, rects), 1);
    });
  }

  // ---- input ----
  function canDraw(e) {
    if (!on) return false;
    if (e.target.closest && e.target.closest('[data-noink]')) return false;
    if (e.pointerType === 'pen' || e.pointerType === 'mouse') return true;
    return S.finger;
  }
  function erase(cx, cy) {
    const r = 14, rects = new Map(); let hit = false;
    strokes = strokes.filter(s => {
      const m = mapper(s, rects), k = placeOf(s, rects).k;
      for (let i = 0; i < s.p.length; i += 2) {
        const [x, y] = m(s.p[i], s.p[i + 1]);
        if (Math.hypot(x - cx, y - cy) < r + s.w * k / 2) { undo.push({ add: s }); hit = true; return false; }
      }
      return true;
    });
    if (hit) { draw(); persist(); }
  }
  let active = null, activeType = null, swallowClick = false, origin = null;
  function down(e) {
    if (!canDraw(e)) return;
    // For the Pencil, scrolling and text selection are stopped by the touch handlers and CSS below; cancelling a pen's
    // pointerdown as well made WebKit drop the rest of the stroke in testing, so only mouse and finger presses are cancelled.
    if (e.pointerType !== 'pen') e.preventDefault();
    active = e.pointerId; activeType = e.pointerType; swallowClick = true;
    if (S.tool === 'eraser') { cur = null; erase(e.clientX, e.clientY); return; }
    const hit = anchorAt(e.clientX, e.clientY);
    const page = document.getElementById('page').getBoundingClientRect();
    origin = hit ? hit.r : { left: page.left, top: page.top, width: 0 };
    cur = { c: S.color, w: S.tool === 'hl' ? S.size * 5 : S.size, t: S.tool,
      a: hit ? hit.a.key : 'page', aw: origin.width, ay: hit ? hit.r.top - page.top : 0,
      p: [e.clientX - origin.left, e.clientY - origin.top] };
    draw();
  }
  function move(e) {
    if (e.pointerId !== active) return;
    e.preventDefault();
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    for (const ev of (evs.length ? evs : [e])) {
      if (S.tool === 'eraser') { erase(ev.clientX, ev.clientY); continue; }
      if (!cur) continue;
      // the anchor may have moved since the stroke began (it shouldn't while drawing, but be safe)
      const x = ev.clientX - origin.left, y = ev.clientY - origin.top, n = cur.p.length;
      if (Math.hypot(cur.p[n - 2] - x, cur.p[n - 1] - y) > 0.8) cur.p.push(x, y);
    }
    draw();
  }
  function up(e) {
    if (e.pointerId !== active) return;
    active = null; activeType = null;
    setTimeout(() => { swallowClick = false; }, 600);
    if (cur) { strokes.push(cur); undo.push({ remove: cur }); cur = null; persist(); }
    draw();
  }
  // Pencil-only mode: listen on the whole document; fingers keep scrolling.
  document.addEventListener('pointerdown', down, { passive: false, capture: true });
  document.addEventListener('pointermove', move, { passive: false, capture: true });
  document.addEventListener('pointerup', up, true);
  document.addEventListener('pointercancel', up, true);
  // A stroke must not also press a link, button or "Answer" toggle under it.
  document.addEventListener('click', e => {
    if (!swallowClick) return;
    swallowClick = false;
    if (e.target.closest && e.target.closest('[data-noink]')) return;
    e.preventDefault(); e.stopPropagation();
  }, true);
  document.addEventListener('pointerdown', e => { if (!canDraw(e)) swallowClick = false; }, true);
  // iPadOS: stop the Apple Pencil from scrolling the page, and stop a resting palm from
  // scrolling it while a Pencil stroke is under way.
  const stopTouch = e => {
    if (!on) return;
    if (e.target.closest && e.target.closest('[data-noink]')) return;
    const stylus = [...(e.changedTouches || [])].some(t => t.touchType === 'stylus');
    if (stylus || S.finger || activeType === 'pen') e.preventDefault();
  };
  document.addEventListener('touchstart', stopTouch, { passive: false });
  document.addEventListener('touchmove', stopTouch, { passive: false });

  // ---- toolbar ----
  function renderBar() {
    bar.innerHTML = '';
    COLORS.forEach(c => bar.append(el('button', { class: 'dot' + (S.color === c && S.tool !== 'eraser' ? ' cur' : ''), style: `background:${c}`, 'aria-label': 'colour', onclick: () => { S.color = c; if (S.tool === 'eraser') S.tool = 'pen'; saveS(); } })));
    bar.append(el('span', { class: 'sep' }));
    const tb = (t, label) => el('button', { class: 'btn small' + (S.tool === t ? ' on' : ''), onclick: () => { S.tool = t; saveS(); } }, label);
    bar.append(tb('pen', '✒︎ Pen'), tb('hl', '▬ Highlight'), tb('eraser', '⌫ Eraser'));
    const sz = el('select', { class: 'btn small', 'aria-label': 'thickness' }, ...[[2, 'Thin'], [3, 'Medium'], [6, 'Thick']].map(([v, l]) => { const o = el('option', { value: v }, l); if (S.size === v) o.selected = true; return o; }));
    sz.addEventListener('change', () => { S.size = +sz.value; saveS(); });
    bar.append(sz, el('span', { class: 'sep' }),
      el('button', { class: 'btn small', onclick: doUndo }, '↶ Undo'),
      el('button', { class: 'btn small', onclick: clearPage }, 'Clear page'),
      el('button', { class: 'btn small', title: 'Saves your ink on a white background. For the page and your ink together, take a screenshot.', onclick: exportPNG }, 'Save ink as image'),
      el('button', { class: 'btn small' + (S.finger ? ' on' : ''), title: 'Off: only Apple Pencil (or mouse) draws and fingers scroll. On: fingers draw too.', onclick: () => { S.finger = !S.finger; saveS(); } }, S.finger ? '☝︎ Finger draws' : '✎ Pencil only'),
      el('button', { class: 'btn small primary', onclick: () => toggle(false) }, 'Done'));
  }
  function saveS() { store.set('ink-settings', S); document.body.classList.toggle('finger-ink', on && S.finger); renderBar(); }
  function doUndo() {
    const u = undo.pop(); if (!u) return;
    if (u.restore) strokes = u.restore;
    else if (u.remove) strokes = strokes.filter(s => s !== u.remove); else if (u.add) strokes.push(u.add);
    draw(); persist();
  }
  function clearPage() {
    if (!strokes.length) return;
    undo.push({ restore: strokes }); strokes = [];
    draw(); persist();
    toast('Page cleared. Undo brings it back.');
  }

  async function exportPNG() {
    if (!strokes.length) { toast('Nothing drawn on this page yet.'); return; }
    // current page coordinates of every point
    const rects = new Map(), sy = window.scrollY;
    const placed = strokes.map(s => { const m = mapper(s, rects), k = placeOf(s, rects).k; const q = []; for (let i = 0; i < s.p.length; i += 2) { const [x, y] = m(s.p[i], s.p[i + 1]); q.push(x, y + sy); } return { s, q, k }; });
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    placed.forEach(({ q }) => { for (let i = 0; i < q.length; i += 2) { x0 = Math.min(x0, q[i]); x1 = Math.max(x1, q[i]); y0 = Math.min(y0, q[i + 1]); y1 = Math.max(y1, q[i + 1]); } });
    const pad = 20, W = Math.min(4000, x1 - x0 + 2 * pad), H = Math.min(8000, y1 - y0 + 2 * pad), sc = 2;
    const c = document.createElement('canvas'); c.width = W * sc; c.height = H * sc;
    const g = c.getContext('2d'); g.scale(sc, sc); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H);
    placed.forEach(({ s, q, k }) => pathStroke(g, Object.assign({}, s, { p: q }), (x, y) => [x - x0 + pad, y - y0 + pad], k));
    const blob = await new Promise(r => c.toBlob(r, 'image/png'));
    const name = (pageKey || 'ink').replace(/[^a-z0-9-]+/gi, '_') + '.png';
    if (App.inClaude) return showImage(blob);
    const file = new File([blob], name, { type: 'image/png' });
    if (navigator.canShare && navigator.canShare({ files: [file] })) {
      try { await navigator.share({ files: [file], title: 'My notes' }); return; } catch (e) { if (e.name === 'AbortError') return; }
    }
    const a = el('a', { href: URL.createObjectURL(blob), download: name }); document.body.append(a); a.click(); a.remove();
  }

  // claude.ai pages can't download or share: show the picture so it can be pressed and saved
  function showImage(blob) {
    const ov = el('div', { 'data-noink': '', style: 'position:fixed;inset:0;z-index:95;background:rgba(0,0,0,.6);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;padding:20px' },
      el('div', { style: 'color:#fff' }, 'Press and hold the picture to save or copy it.'),
      el('img', { src: URL.createObjectURL(blob), style: 'max-width:100%;max-height:75vh;background:#fff;border-radius:8px' }),
      el('button', { class: 'btn', onclick: () => ov.remove() }, 'Close'));
    document.body.append(ov);
  }
  function toggle(show) {
    on = show ?? !on;
    document.body.classList.toggle('pen-on', on);
    document.body.classList.toggle('finger-ink', on && S.finger);
    bar.classList.toggle('hidden', !on);
    document.getElementById('b-pen').classList.toggle('on', on);
    if (on) { S.hidden = false; renderBar(); toast(S.finger ? 'Drawing with finger and Pencil. Tap Done to scroll again.' : 'Draw with Apple Pencil. Fingers still scroll.'); }
    draw();
  }
  document.getElementById('b-pen').addEventListener('click', () => toggle());
  window.addEventListener('scroll', draw, { passive: true });
  window.addEventListener('resize', resize);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', resize);
  document.addEventListener('routechange', load);
  document.addEventListener('pagechange', () => { invalidate(); draw(); });
  document.addEventListener('toggle', draw, true); // an "Answer" opened or closed
  // pictures and animations finishing loading change the layout
  document.addEventListener('load', e => { if (e.target.tagName === 'IMG') draw(); }, true);
  if (window.ResizeObserver) new ResizeObserver(() => draw()).observe(document.getElementById('page'));
  resize(); load();
  App.ink = { toggle, _state: () => ({ strokes, pageKey }) };
})();
