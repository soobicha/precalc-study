// Draw-anywhere ink layer.
// Every stroke is pinned to what it was drawn on, not to a place on the page:
//  - a circle, underline or highlight is pinned to the words (or formula) it marks, so it finds
//    them again when the text wraps differently (Lessons menu open or closed, iPad turned);
//  - a mark on a figure, video or animation is pinned to that picture, and on an animation also to
//    the step it was drawn on;
//  - handwriting in empty space hangs on the nearest line, and strokes written together move together.
// Ink inside a closed "Answer" is hidden until the answer is opened. Strokes are kept per page in IndexedDB.
//
// A stroke: c colour, w width, t tool, a the block's key, aw and ay the block's width and top when drawn,
// p the points measured from the block's top left corner, m the mark (see pin()). Strokes from
// before m existed are given one the first time their page is opened.
(function () {
  'use strict';
  const { el, store, toast } = App;
  const KV = window.KV;
  const cv = document.getElementById('ink');
  const wrap = document.getElementById('inkwrap');
  const pageEl = document.getElementById('page');
  const bar = document.getElementById('inkbar');
  const ctx = cv.getContext('2d');
  const COLORS = ['#1d1d1b', '#c62828', '#1f5fbf', '#2e7d32', '#ef6c00', '#7b1fa2'];
  const S = Object.assign({ color: COLORS[1], size: 3, tool: 'pen', finger: false, hidden: false }, store.get('ink-settings', {}));
  let on = false, strokes = [], undo = [], cur = null, pageKey = null, loadSeq = 0;

  const keyFor = () => {
    const h = location.hash || '#/';
    const m = h.match(/^#\/lesson\/([^/]+)(?:\/(\w+))?/);
    if (m) return 'ink:' + m[1] + '/' + (m[2] || 'guide');
    const r = h.match(/^#\/(res\/[a-z]?\d+\/[\w-]+|unit\/[a-z]?\d+|plan(?:\/\w+)?)/); // a unit page, or a quiz or review from a unit pack
    return 'ink:' + (r ? r[1] : 'home');
  };

  // ---- blocks: the paragraphs, figures, tables... a stroke can belong to ----
  let blocks = null;            // [{ el, key, old }]
  const atomCache = new Map();  // block element -> its atoms
  let placeCache = new Map();   // stroke -> where it goes now
  function invalidate() { blocks = null; atomCache.clear(); placeCache = new Map(); }
  const clip = t => (t || '').replace(/\s+/g, ' ').trim().slice(0, 60);
  // the key ink used before video cards and home cards had fixed names (their text changes as you use them)
  function textKey(n) {
    if (n.classList.contains('anim')) return 'anim:' + n.dataset.id;
    const img = n.tagName === 'FIGURE' && n.querySelector('img');
    return img ? 'fig:' + (img.dataset.fig || img.getAttribute('src')) : n.tagName + ':' + clip(n.textContent);
  }
  function getBlocks() {
    if (blocks) return blocks;
    const list = [];
    for (const n of pageEl.children) {
      if (n.id === 'tabbody') {
        for (const m of n.children) {
          if (m.classList.contains('guide')) for (const g of m.children) list.push(g);
          else list.push(m);
        }
      } else list.push(n);
    }
    const seen = {}, seenOld = {};
    const uniq = (map, k) => { map[k] = (map[k] || 0) + 1; return map[k] > 1 ? k + '#' + map[k] : k; };
    // sticky or button rows (tabs, previous/next) can't hold ink: it would ride along with them
    blocks = list.filter(n => !n.hasAttribute('data-noink')).map(n => {
      const old = textKey(n), fixed = n.dataset.ink || n.id;
      return { el: n, key: uniq(seen, fixed ? 'id:' + fixed : old), old: uniq(seenOld, old) };
    });
    return blocks;
  }
  function findBlock(key) {
    const B = getBlocks();
    const hit = B.find(b => b.key === key) || B.find(b => b.old === key);
    if (hit) return hit;
    // an old key of a video card: its title is still the start of the key, only the status after it changed
    return B.find(b => { const t = b.el.classList.contains('vid') && b.el.querySelector('.vt'); return t && t.firstChild && key.startsWith(('DIV:' + clip(t.firstChild.textContent)).slice(0, 64)); }) || null;
  }
  // the block at a height on the screen, or the nearest one above or below it
  function blockAt(cy) {
    let best = null, bestD = Infinity;
    for (const b of getBlocks()) {
      const r = b.el.getBoundingClientRect(); if (!r.height && !r.width) continue;
      const d = cy < r.top ? r.top - cy : cy > r.bottom ? cy - r.bottom : 0;
      if (d < bestD) { bestD = d; best = { b, r }; if (d === 0) break; }
    }
    return best;
  }

  // ---- atoms: the words, formulas and pictures inside a block, in reading order ----
  const BOXES = /^(IMG|VIDEO|IFRAME|CANVAS|INPUT|SELECT|TEXTAREA|SVG)$/;
  function atomsOf(block) {
    let A = atomCache.get(block);
    if (A) return A;
    A = [];
    (function walk(n, hid) {
      if (n.nodeType === 3) {
        const re = /\S+/g; let m;
        while ((m = re.exec(n.data))) A.push({ n, s: m.index, e: m.index + m[0].length, t: m[0], hid });
        return;
      }
      if (n.nodeType !== 1) return;
      const tag = n.tagName.toUpperCase(), cl = n.classList;
      if (tag === 'SCRIPT' || tag === 'STYLE' || cl.contains('katex-mathml')) return;
      if (n !== block && n.hasAttribute('data-noink')) return;
      if (cl.contains('stage') || cl.contains('frame')) { A.push({ el: n, t: '[video]', hid }); return; } // a video player, whatever it shows now
      if (cl.contains('base')) { A.push({ el: n, t: n.textContent, hid }); return; }                     // a piece of a formula that never wraps
      if (BOXES.test(tag)) { A.push({ el: n, t: '[' + tag.toLowerCase() + ']', hid }); return; }
      const closed = tag === 'DETAILS' && !n.open; let head = false;
      for (const c of n.childNodes) {
        const isHead = closed && !head && c.nodeName === 'SUMMARY'; if (isHead) head = true;
        walk(c, hid || (closed && !isHead));
      }
    })(block, false);
    atomCache.set(block, A);
    return A;
  }
  const range = document.createRange();
  function atomRect(a) {
    if (a.el) return a.el.getBoundingClientRect();
    range.setStart(a.n, a.s); range.setEnd(a.n, a.e); return range.getBoundingClientRect();
  }
  // rectangles in reading order -> one rectangle per line of text
  function toLines(rects) {
    const out = []; let L = null;
    for (const r of rects) {
      const x1 = r.left + r.width, y1 = r.top + r.height;
      if (L && Math.min(L[3], y1) - Math.max(L[1], r.top) > 0.4 * Math.min(L[3] - L[1], r.height) && r.left >= L[2] - 4) {
        L[1] = Math.min(L[1], r.top); L[2] = Math.max(L[2], x1); L[3] = Math.max(L[3], y1);
      } else out.push(L = [r.left, r.top, x1, y1]);
    }
    return out; // [x0, y0, x1, y1]
  }
  const hull = L => L.reduce((h, r) => [Math.min(h[0], r[0]), Math.min(h[1], r[1]), Math.max(h[2], r[2]), Math.max(h[3], r[3])]);
  const detailsIn = block => (block.tagName === 'DETAILS' ? [block] : []).concat([...block.querySelectorAll('details')]);
  // the outermost closed <details> around a node, if any
  function closedAround(n, block) {
    let hit = null;
    for (let x = n; x; x = x.parentElement) { if (x.tagName === 'DETAILS' && !x.open) hit = x; if (x === block) break; }
    return hit;
  }
  const stepOf = block => { // "Step 3 of 6" under an animation
    let k = null; block.querySelectorAll('svg text').forEach(t => { const m = /^Step (\d+) of \d+$/.exec(t.textContent); if (m) k = +m[1]; }); return k;
  };

  // ---- pinning a finished stroke ----
  let lastNote = null; // the last piece of free handwriting: { m, a, box, at }
  function box(p) {
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    for (let i = 0; i < p.length; i += 2) { x0 = Math.min(x0, p[i]); x1 = Math.max(x1, p[i]); y0 = Math.min(y0, p[i + 1]); y1 = Math.max(y1, p[i + 1]); }
    return [x0, y0, x1, y1];
  }
  function inside(p, cx, cy, x, y) { // is (x, y) inside the closed stroke, drawn 15% smaller around its middle?
    let c = false; const n = p.length;
    for (let i = 0, j = n - 2; i < n; j = i, i += 2) {
      const xi = cx + (p[i] - cx) * 0.85, yi = cy + (p[i + 1] - cy) * 0.85, xj = cx + (p[j] - cx) * 0.85, yj = cy + (p[j + 1] - cy) * 0.85;
      if ((yi > y) !== (yj > y) && x < (xj - xi) * (y - yi) / (yj - yi) + xi) c = !c;
    }
    return c;
  }
  // which atoms does the stroke mark? (circled, underlined, struck through, highlighted, or drawn on)
  function marked(p, B, A, R) {
    const w = B[2] - B[0], h = B[3] - B[1], cx = (B[0] + B[2]) / 2, cy = (B[1] + B[3]) / 2;
    const seen = i => !A[i].hid && R[i].width > 0 && R[i].height > 0;
    if (h < 16 && w > 20) { // a line: under, through or over words
      for (const dy of [-5, -11, 0]) {
        const y = cy + dy, hit = [];
        for (let i = 0; i < A.length; i++) {
          if (!seen(i) || y < R[i].top || y > R[i].bottom) continue;
          const o = Math.min(B[2], R[i].right) - Math.max(B[0], R[i].left);
          if (o > 0 && (o >= 0.5 * R[i].width || o >= 0.5 * w)) hit.push(i);
        }
        if (hit.length) return hit;
      }
    }
    const ring = [];
    for (let i = 0; i < A.length; i++) if (seen(i) && inside(p, cx, cy, (R[i].left + R[i].right) / 2, (R[i].top + R[i].bottom) / 2)) ring.push(i);
    if (ring.length) return ring;
    // part of a picture, a formula or a long word
    for (let i = 0; i < A.length; i++) {
      if (!seen(i) || cx < R[i].left || cx > R[i].right || cy < R[i].top || cy > R[i].bottom) continue;
      if (/^\[(img|svg|video|canvas|iframe)\]$/.test(A[i].t) || (w <= 1.5 * R[i].width && h <= 2 * R[i].height)) return [i];
    }
    return null;
  }
  // the three words before and after the marked ones
  const around = (A, idx) => [-3, -2, -1].map(d => idx[0] + d).concat([1, 2, 3].map(d => idx[idx.length - 1] + d)).map(i => A[i] ? A[i].t : '');
  const r1 = v => Math.round(v * 10) / 10;
  // Gives a stroke its block, points and mark from the points on screen (client coordinates).
  //   m.h  the marked atoms, as runs [[first, last], ...]    m.q  their text and m.c the words around it, to find them again
  //   m.r  their rectangles when drawn, one per line         m.on 1 = marks them, 0 = written beside them
  //   m.g  middle of the handwriting it belongs to           m.d  the <details> it was drawn in   m.st animation step
  function pin(s, pts, at) {
    const B = box(pts), w = B[2] - B[0], h = B[3] - B[1], cx = (B[0] + B[2]) / 2, cy = (B[1] + B[3]) / 2;
    const hit = blockAt(h < 16 && w > 20 ? cy - 5 : cy);
    if (!hit) return false;
    const block = hit.b.el, br = hit.r;
    s.a = hit.b.key; s.aw = br.width; s.ay = br.top - pageEl.getBoundingClientRect().top;
    s.p = pts.map((v, i) => i % 2 ? v - br.top : v - br.left); delete s.m;
    const A = atomsOf(block), R = A.map(atomRect);
    // the next letter of a note: keep it with the letters before it
    const L = lastNote, gap = L ? Math.max(L.box[0] - B[2], B[0] - L.box[2], L.box[1] - B[3], B[1] - L.box[3]) : 1e9;
    const near = L && L.a === s.a && at - L.at < 2500 && gap < 60 && strokes.some(x => x.m === L.m);
    let idx = marked(pts, B, A, R);
    const drawnOn = idx && idx.length === 1 && A[idx[0]].el && !A[idx[0]].el.classList.contains('base'); // on a picture: always pinned to it
    if (near && !drawnOn && (!idx || (at - L.at < 1200 && Math.max(w, h) < 2.5 * L.size))) {
      s.m = L.m; Object.assign(L, { box: hull([L.box, B]), at, size: Math.max(L.size, w, h) });
      return true;
    }
    const m = { on: idx ? 1 : 0 };
    if (!idx) {
      let best = -1, bd = Infinity;
      for (let i = 0; i < A.length; i++) {
        const r = R[i]; if (A[i].hid || !r.width || !r.height) continue;
        const dy = Math.max(r.top - cy, cy - r.bottom, 0), dx = Math.max(r.left - cx, cx - r.right, 0), d = dy * 3 + dx;
        if (d < bd) { bd = d; best = i; }
      }
      if (best < 0) return true; // an empty block: placed by the block alone
      idx = [best]; m.g = [r1(cx - br.left), r1(cy - br.top)];
    }
    m.h = []; idx.forEach(i => { const z = m.h[m.h.length - 1]; if (z && z[1] === i - 1) z[1] = i; else m.h.push([i, i]); });
    m.q = idx.slice(0, 24).map(i => A[i].t);
    m.c = around(A, idx);
    m.r = toLines(idx.map(i => R[i])).map(l => [r1(l[0] - br.left), r1(l[1] - br.top), r1(l[2] - br.left), r1(l[3] - br.top)]);
    detailsIn(block).forEach((d, k) => { // the innermost open answer or hint around it
      if (!d.open || closedAround(d, block)) return;
      const r = d.getBoundingClientRect(), sm = d.querySelector('summary'); if (cy <= r.bottom && cy > (sm ? sm.getBoundingClientRect().bottom : r.top)) m.d = k;
    });
    if (block.classList.contains('anim')) { const st = stepOf(block); if (st != null) m.st = st; }
    s.m = m;
    lastNote = m.on ? null : { m, a: s.a, box: B, at, size: Math.max(w, h) };
    return true;
  }

  // ---- where a stroke goes now ----
  function resolve(s) { // -> { b, idx } : the block and atoms its mark names, even if the guide was edited since
    const m = s.m, idx = m.h.flatMap(([i, j]) => Array.from({ length: j - i + 1 }, (_, k) => i + k));
    const look = b => {
      const A = atomsOf(b.el), fits = o => m.q.every((t, k) => { const a = A[idx[k] + o]; return a && a.t === t; });
      for (let d = 0; d <= A.length; d++) { if (fits(d)) return idx.map(i => i + d); if (d && fits(-d)) return idx.map(i => i - d); }
      return null;
    };
    const own = findBlock(s.a);
    if (own) { const i = look(own); if (i) return { b: own, idx: i }; }
    // the paragraph was rewritten: look on the whole page for the same words with (mostly) the same words around them
    if (m.c && m.q.some(t => t[0] !== '[')) {
      let best = null, bs = Math.min(3, m.c.filter(Boolean).length) - 0.5;
      for (const b of getBlocks()) {
        const A = atomsOf(b.el);
        for (let o = -idx[0]; o < A.length - idx[0]; o++) {
          if (!m.q.every((t, k) => { const a = A[idx[k] + o]; return a && a.t === t; })) continue;
          const i = idx.map(k => k + o), sc = around(A, i).filter((t, k) => t && t === m.c[k]).length;
          if (sc > bs) { bs = sc; best = { b, idx: i }; }
        }
      }
      if (best) return best;
    }
    return own ? { b: own, idx: null } : null;
  }
  // -> { el, map(x, y) -> [x, y, piece] measured from the block, k, hid, step } or null when the block is gone
  function placement(s) {
    if (placeCache.has(s)) return placeCache.get(s);
    let pl = null;
    const found = s.m ? resolve(s) : (b => b && { b, idx: null })(findBlock(s.a));
    if (found) {
      const block = found.b.el, br = block.getBoundingClientRect(), kb = s.aw ? br.width / s.aw : 1, m = s.m;
      pl = { el: block, k: kb, hid: !br.width && !br.height, step: m && m.st, shut: null, map: (x, y) => [x * kb, y * kb, 0] };
      const D = m && m.d != null && detailsIn(block)[m.d];
      if (D) pl.shut = closedAround(D, block);
      if (!m && block.tagName === 'DETAILS' && !block.open) { const h = br.height; for (let i = 1; i < s.p.length; i += 2) if (s.p[i] > h + 4) { pl.shut = block; break; } }
      if (found.idx) {
        const A = atomsOf(block), at = found.idx.map(i => A[i]); pl.idx = found.idx;
        const away = at.find(a => a.hid); if (away) pl.shut = closedAround(away.el || away.n.parentElement, block) || pl.shut;
        const now = away ? [] : toLines(at.map(atomRect).filter(r => r.width && r.height)).map(l => [l[0] - br.left, l[1] - br.top, l[2] - br.left, l[3] - br.top]);
        if (!now.length) pl.hid = true;
        else if (!m.on) { // handwriting: moves as one piece, never stretched
          const o = m.r[0], n = now[0], [gx, gy] = m.g;
          const dy = gy > o[3] ? n[3] - o[3] : gy < o[1] ? n[1] - o[1] : n[1] - o[1] + (gy - o[1]) * ((n[3] - n[1]) / (o[3] - o[1]) - 1);
          const dx = gx * (kb - 1);
          pl.k = 1; pl.map = (x, y) => [x + dx, y + dy, 0];
        } else if (m.r.length === 1 && now.length > 1) { // the marked words now wrap onto more lines: each part of the stroke stays with its words
          const o = m.r[0], ky = (now[0][3] - now[0][1]) / (o[3] - o[1]), sum = now.reduce((a, l) => a + l[2] - l[0], 0);
          const sp = Math.max(0, ((o[2] - o[0]) * ky - sum) / (now.length - 1)); const from = []; let at0 = 0;
          now.forEach(l => { from.push(at0); at0 += l[2] - l[0] + sp; });
          pl.k = ky; pl.map = (x, y) => { const X = (x - o[0]) * ky; let i = 0; while (i + 1 < now.length && X >= from[i + 1] - sp / 2) i++; return [now[i][0] + X - from[i], now[i][1] + (y - o[1]) * ky, i]; };
        } else {
          const o = hull(m.r), n = hull(now), kx = (n[2] - n[0]) / (o[2] - o[0]), ky = (n[3] - n[1]) / (o[3] - o[1]);
          pl.k = m.r.length === 1 ? Math.sqrt(kx * ky) : 1; pl.map = (x, y) => [n[0] + (x - o[0]) * kx, n[1] + (y - o[1]) * ky, 0];
        }
      }
      if (pl.shut) pl.hid = true;
    }
    placeCache.set(s, pl); return pl;
  }
  // the stroke's points on screen, cut into pieces where it was split between lines
  function onScreen(s, rects) {
    const pl = placement(s), out = [];
    let o, map;
    if (pl) {
      if (pl.hid) return { pl, parts: out };
      o = rects.get(pl.el); if (!o) rects.set(pl.el, o = pl.el.getBoundingClientRect());
      map = pl.map;
    } else { // block gone (the guide changed): fall back to where it was in the content column
      const r = pageEl.getBoundingClientRect(); o = { left: r.left + parseFloat(getComputedStyle(pageEl).paddingLeft), top: r.top + (s.ay || 0) }; map = (x, y) => [x, y, 0];
    }
    let last = -1, part = null;
    for (let i = 0; i < s.p.length; i += 2) {
      const [x, y, k] = map(s.p[i], s.p[i + 1]);
      if (k !== last) { out.push(part = []); last = k; }
      part.push(o.left + x, o.top + y);
    }
    return { pl, parts: out };
  }

  // ---- strokes from earlier versions ----
  // First version: page coordinates (x from the content column, y from the top of the document). Second: a block and
  // points in it, scaled with the block's width. Both get a mark by laying the block out at the width it had when drawn.
  function upgrade(s, at) { // at: made-up times that let neighbouring letters join into one note
    let pts;
    if (!s.a) {
      const p = pageEl.getBoundingClientRect();
      pts = s.p.map((v, i) => i % 2 ? v - window.scrollY : v + p.left);
      pin(s, pts, at); return true;
    }
    const b = findBlock(s.a); if (!b || !s.aw) return false;
    const n = b.el, w0 = n.style.width, shut = n.tagName === 'DETAILS' && !n.open; let r = n.getBoundingClientRect();
    const B = box(s.p); if (shut && B[3] > r.height + 4) n.open = true;
    if (Math.abs(r.width - s.aw) > 0.6) n.style.width = s.aw + 'px';
    invalidate(); r = n.getBoundingClientRect();
    pts = s.p.map((v, i) => i % 2 ? v + r.top : v + r.left);
    pin(s, pts, at);
    n.style.width = w0; if (shut) n.open = false;
    invalidate();
    return true;
  }
  const settled = () => !document.querySelector('#tabbody > .crumb:only-child, .anim-wait') && [...pageEl.querySelectorAll('img')].every(i => i.hasAttribute('height') || i.complete);
  function upgradeAll() {
    const old = strokes.filter(s => !s.m && !s.kept); if (!old.length || !settled()) return;
    old.forEach((s, i) => { if (!upgrade(s, i * 1500) || !s.m) Object.defineProperty(s, 'kept', { value: true }); }); // kept: stays on its block alone
    lastNote = null; persist(); draw();
  }

  let loaded = Promise.resolve();
  function load() { return (loaded = load1()); }
  async function load1() {
    const my = ++loadSeq; pageKey = keyFor(); strokes = []; undo = []; cur = null; lastNote = null; invalidate(); draw();
    await KV.ready;
    let saved = [];
    try { saved = await KV.get(pageKey, []); } catch (e) {}
    if (my !== loadSeq) return; // moved on to another page meanwhile
    // strokes of one note share one mark: share it again after loading, so the next letter can join it
    const marks = new Map();
    strokes = (saved || []).map(s => { if (s.m && !s.m.on) { const k = JSON.stringify(s.m); if (marks.has(k)) s.m = marks.get(k); else marks.set(k, s.m); } return s; });
    draw(); later(); tell();
  }
  // once the page and its fonts are ready
  function later() { const my = loadSeq; (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(() => { if (my === loadSeq) { invalidate(); upgradeAll(); draw(); } }, 60)); }
  const saveT = {};
  const tell = () => document.dispatchEvent(new CustomEvent('inkchange')); // Ask Claude shows what is marked (js/see.js)
  function persist() {
    tell();
    const key = pageKey;
    const slim = strokes.map(s => Object.assign({ c: s.c, w: s.w, t: s.t }, s.a ? { a: s.a, aw: r1(s.aw || 0), ay: Math.round(s.ay || 0) } : {}, { p: s.p.map(r1) }, s.m ? { m: s.m } : {}));
    clearTimeout(saveT[key]);
    saveT[key] = setTimeout(() => {
      (slim.length ? KV.set(key, slim) : KV.del(key)).catch(e => toast('Could not save your drawing on this device (' + (e && e.name || 'storage') + ').', 5000));
    }, 150);
  }

  // ---- canvas ----
  // The canvas lies on the page itself and covers the screen plus some room above and below, so ink scrolls
  // (and pinch-zooms) with the page. It is moved and redrawn only when scrolling nears its edge.
  let room = 0, dpr = 1;
  const screenSize = () => { const d = document.documentElement; return [Math.max(window.innerWidth, d.clientWidth), Math.max(window.innerHeight, d.clientHeight)]; };
  function resize() {
    const [W, H] = screenSize(); dpr = window.devicePixelRatio || 1;
    room = Math.round(Math.max(0, Math.min(H * 0.6, (15e6 / (W * dpr * dpr) - H) / 2))); // iPadOS allows canvases up to 16.7 million pixels
    const w = Math.round(W * dpr), h = Math.round((H + 2 * room) * dpr);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    cv.style.width = W + 'px'; cv.style.height = (H + 2 * room) + 'px';
    invalidate(); reach(true); draw();
  }
  function reach(force) { // keep the canvas around the part of the page on screen; true if it moved
    const H = screenSize()[1], r = cv.getBoundingClientRect();
    if (!force && r.top <= -room * 0.2 && r.bottom >= H + room * 0.2) return false;
    cv.style.top = Math.round(-room - wrap.getBoundingClientRect().top) + 'px';
    return true;
  }
  function trace(c, p, first) { // a smooth line through the points; first: draw only from that point on
    let i = first || 0; if (p.length < 2) return;
    if (i) { c.moveTo((p[i - 2] + p[i]) / 2, (p[i - 1] + p[i + 1]) / 2); } else { c.moveTo(p[0], p[1]); if (p.length === 2) c.lineTo(p[0] + 0.1, p[1]); i = 2; }
    for (; i < p.length - 2; i += 2) c.quadraticCurveTo(p[i], p[i + 1], (p[i] + p[i + 2]) / 2, (p[i + 1] + p[i + 3]) / 2);
    if (p.length >= 4) c.lineTo(p[p.length - 2], p[p.length - 1]);
  }
  function paint(c, s, parts, k, alpha) {
    c.strokeStyle = s.c; c.lineWidth = s.w * (k || 1); c.lineCap = 'round'; c.lineJoin = 'round';
    c.globalAlpha = (s.t === 'hl' ? 0.3 : 1) * (alpha == null ? 1 : alpha);
    c.beginPath(); parts.forEach(p => trace(c, p)); c.stroke(); c.globalAlpha = 1;
  }
  const GHOST = 0.15; // ink drawn on another step of an animation
  function paintAll(c, top, bottom, shut) { // every stroke between two heights of the screen
    const rects = new Map(), steps = new Map();
    for (const s of strokes) {
      const { pl, parts } = onScreen(s, rects);
      if (pl && pl.shut && shut) shut.add(pl.shut);
      if (!parts.length || parts.every(p => { const b = box(p); return b[3] < top - 20 || b[1] > bottom + 20; })) continue;
      let alpha = 1;
      if (pl && pl.step != null) { if (!steps.has(pl.el)) steps.set(pl.el, stepOf(pl.el)); const st = steps.get(pl.el); if (st != null && st !== pl.step) alpha = GHOST; }
      paint(c, s, parts, pl ? pl.k : 1, alpha);
    }
  }
  let raf = 0;
  function draw() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const o = cv.getBoundingClientRect();
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.setTransform(dpr, 0, 0, dpr, -o.left * dpr, -o.top * dpr);
      const shut = new Set();
      if (!(S.hidden && !on)) paintAll(ctx, o.top, o.bottom, shut);
      if (cur) paint(ctx, cur, [toClient(cur.d)], 1);
      // a closed answer says that there is ink inside
      document.querySelectorAll('details.has-ink').forEach(d => { if (!shut.has(d)) d.classList.remove('has-ink'); });
      shut.forEach(d => d.classList.add('has-ink'));
      watchSteps();
    });
  }
  // redraw when an animation that carries ink changes step
  const watched = new Map();
  const stepWatch = new MutationObserver(() => { for (const [n, st] of watched) if (stepOf(n) !== st) { draw(); return; } });
  function watchSteps() {
    const want = new Set(); strokes.forEach(s => { if (s.m && s.m.st != null) { const pl = placement(s); if (pl) want.add(pl.el); } });
    if (want.size !== watched.size || [...want].some(n => !watched.has(n))) { stepWatch.disconnect(); watched.clear(); want.forEach(n => stepWatch.observe(n, { subtree: true, childList: true, characterData: true })); }
    want.forEach(n => watched.set(n, stepOf(n)));
  }

  // ---- input ----
  // While Draw is on: moving the Pencil draws, and a tap on a button, link, answer or video presses it.
  const CONTROL = 'a[href],button,summary,label,input,select,textarea,video,[role=button],svg [cursor=pointer]';
  const TAP = 8; // px the tip may slip during a tap
  function offLimits(e) { // places the pen leaves alone: the app's own bars, and a video's time bar
    const t = e.target; if (!t.closest) return false;
    if (t.closest('[data-noink]')) return true;
    if (t.tagName !== 'VIDEO') return false;
    const y = (e.changedTouches ? e.changedTouches[0] : e).clientY; return y > t.getBoundingClientRect().bottom - 56;
  }
  function canDraw(e) {
    if (!on || offLimits(e)) return false;
    if (e.pointerType === 'pen' || e.pointerType === 'mouse') return true;
    return S.finger;
  }
  function erase(cx, cy) {
    const r = 14, rects = new Map(); let hit = false;
    strokes = strokes.filter(s => {
      const { pl, parts } = onScreen(s, rects), k = pl ? pl.k : 1;
      for (const p of parts) for (let i = 0; i < p.length; i += 2) if (Math.hypot(p[i] - cx, p[i + 1] - cy) < r + s.w * k / 2) { undo.push({ add: s }); hit = true; return false; }
      return true;
    });
    if (hit) { draw(); persist(); }
    return hit;
  }
  // the stroke being drawn is kept in page coordinates (d), so nothing that moves meanwhile can bend it
  const toClient = d => { const o = wrap.getBoundingClientRect(); return d.map((v, i) => i % 2 ? v + o.top : v + o.left); };
  let active = null, activeType = null, swallowClick = false, ours = false, quiet = 0, tap = null, byTouch = false, pending = null, lastUp = { at: -1e9, x: 0, y: 0 };
  function down(e) {
    if (!canDraw(e)) return;
    // For the Pencil, scrolling and text selection are stopped by the touch handlers and CSS below; cancelling a pen's
    // pointerdown as well made WebKit drop the rest of the stroke in testing, so only mouse and finger presses are cancelled.
    if (e.pointerType !== 'pen') e.preventDefault();
    if (e.target.tagName === 'VIDEO') e.stopPropagation(); // Safari's own player would take a short stroke for a tap
    clearTimeout(quiet); // the timer of the stroke before this one
    active = e.pointerId; activeType = e.pointerType; swallowClick = ours = true; byTouch = false;
    let c = e.target.closest ? e.target.closest(CONTROL) : null;
    // dotting an "i" while writing on a video is not a press
    if (c && c.tagName === 'VIDEO' && e.timeStamp - lastUp.at < 1200 && Math.hypot(e.clientX - lastUp.x, e.clientY - lastUp.y) < 150) c = null;
    tap = { x: e.clientX, y: e.clientY, c };
    if (S.tool === 'eraser') { cur = null; if (erase(e.clientX, e.clientY)) tap = null; return; }
    const o = wrap.getBoundingClientRect();
    cur = { c: S.color, w: S.tool === 'hl' ? S.size * 5 : S.size, t: S.tool, d: [e.clientX - o.left, e.clientY - o.top] };
    if (!c) draw(); // on a control, wait to see whether this is a tap
  }
  function move(e) {
    if (e.pointerId !== active) return;
    e.preventDefault();
    const held = tap && tap.c;
    if (tap && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) > TAP) tap = null;
    const evs = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
    if (S.tool === 'eraser') { if (!tap) for (const ev of (evs.length ? evs : [e])) erase(ev.clientX, ev.clientY); return; }
    if (!cur) return;
    const o = wrap.getBoundingClientRect(), n0 = cur.d.length;
    for (const ev of (evs.length ? evs : [e])) {
      const x = ev.clientX - o.left, y = ev.clientY - o.top, n = cur.d.length;
      if (Math.hypot(cur.d[n - 2] - x, cur.d[n - 1] - y) > 0.8) cur.d.push(x, y);
    }
    if (tap && tap.c) return;
    if (held || cur.t === 'hl') { draw(); return; } // a stroke that began on a control appears now; see-through ink has to be drawn in one go
    if (cur.d.length > n0) { const p = toClient(cur.d), q = cv.getBoundingClientRect(); ctx.setTransform(dpr, 0, 0, dpr, -q.left * dpr, -q.top * dpr); ctx.strokeStyle = cur.c; ctx.lineWidth = cur.w; ctx.lineCap = ctx.lineJoin = 'round'; ctx.globalAlpha = 1; ctx.beginPath(); trace(ctx, p, n0 > 2 ? n0 - 2 : 0); ctx.stroke(); }
  }
  function up(e) {
    if (e.pointerId !== active) return;
    active = null; activeType = null;
    clearTimeout(quiet); quiet = setTimeout(() => { swallowClick = ours = false; }, 600);
    e.stopPropagation(); // the end of a stroke or tap is dealt with here, not by a video under it
    if (tap && tap.c && e.type === 'pointerup') { // a tap on a control: press it, draw nothing
      const { c, x, y } = tap, go = () => { pending = null; press(c, x, y); };
      cur = null; tap = null; draw();
      // on iPad the press waits for the end of the touch, which is when Safari lets a page start a video
      if (byTouch) { pending = go; setTimeout(() => { if (pending === go) go(); }, 120); } else go();
      return;
    }
    tap = null; lastUp = { at: e.timeStamp, x: e.clientX, y: e.clientY };
    if (cur) {
      const s = { c: cur.c, w: cur.w, t: cur.t, p: [] }, pts = toClient(cur.d);
      invalidate();
      if (pin(s, pts, e.timeStamp)) { drawnAt.set(s, Date.now()); strokes.push(s); undo.push({ remove: s }); persist(); }
      cur = null;
    }
    draw();
  }
  function press(c, x, y) {
    if (c.tagName === 'VIDEO') {
      if (c.paused) c.play().catch(() => toast('Tap the video with your finger to start it.')); else c.pause();
      c.dispatchEvent(new CustomEvent('pentap', { detail: { x, y, t: performance.now() } })); // two quick taps on a side go back 10 s
      return;
    }
    if (typeof c.click === 'function') c.click();
    else c.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, view: window, clientX: x, clientY: y })); // a button drawn inside an animation
  }
  // Pencil-only mode: listen on the whole document; fingers keep scrolling.
  document.addEventListener('pointerdown', down, { passive: false, capture: true });
  document.addEventListener('pointermove', move, { passive: false, capture: true });
  document.addEventListener('pointerup', up, true);
  document.addEventListener('pointercancel', up, true);
  // The browser's own click after a stroke or a tap is dropped: a stroke must not press what is under it, and a tap was pressed above.
  document.addEventListener('click', e => {
    setTimeout(() => { invalidate(); draw(); }, 0); // whatever was pressed may have moved things
    if (!swallowClick || !e.isTrusted) return;
    swallowClick = false;
    if (e.target.closest && e.target.closest('[data-noink]')) return;
    e.preventDefault(); e.stopPropagation();
  }, true);
  document.addEventListener('pointerdown', e => { if (!canDraw(e) && active == null) swallowClick = ours = false; }, true);
  // iPadOS: stop the Apple Pencil from scrolling the page, and stop a resting palm from
  // scrolling it while a Pencil stroke is under way.
  const stopTouch = e => {
    if (!on) return;
    if (activeType == null && offLimits(e)) return;
    const stylus = [...(e.changedTouches || [])].some(t => t.touchType === 'stylus');
    if (stylus || S.finger || activeType === 'pen') { e.preventDefault(); if (activeType) byTouch = true; }
  };
  document.addEventListener('touchstart', stopTouch, { passive: false });
  document.addEventListener('touchmove', stopTouch, { passive: false });
  const touchDone = () => { if (pending) pending(); };
  document.addEventListener('touchend', touchDone);
  // Safari's video controls listen to touch and mouse events themselves: without this, a stroke over a video would
  // also press it, and a tap would press it twice.
  for (const t of ['touchstart', 'touchmove', 'touchend', 'touchcancel', 'mousedown', 'mouseup', 'dblclick'])
    window.addEventListener(t, e => {
      if (!on || !ours || e.target.tagName !== 'VIDEO') return;
      if (t === 'touchstart' || t === 'touchmove') stopTouch(e); else if (t === 'touchend') touchDone();
      e.stopImmediatePropagation();
    }, { passive: false, capture: true });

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
    const rects = new Map(), placed = strokes.map(s => { const { pl, parts } = onScreen(s, rects); return { s, parts, k: pl ? pl.k : 1 }; }).filter(x => x.parts.length);
    if (!placed.length) { toast('The ink on this page is inside closed answers. Open them first.'); return; }
    const [x0, y0, x1, y1] = hull(placed.flatMap(x => x.parts.map(box)));
    const pad = 20, W = Math.min(4000, x1 - x0 + 2 * pad), H = Math.min(8000, y1 - y0 + 2 * pad), sc = 2;
    const c = document.createElement('canvas'); c.width = W * sc; c.height = H * sc;
    const g = c.getContext('2d'); g.scale(sc, sc); g.fillStyle = '#fff'; g.fillRect(0, 0, W, H); g.translate(pad - x0, pad - y0);
    placed.forEach(({ s, parts, k }) => paint(g, s, parts, k));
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
    if (!on) ours = false;
    if (on) { S.hidden = false; renderBar(); toast(S.finger ? 'Finger and Pencil draw; a tap still presses. Tap Done to scroll again.' : 'Pencil draws, fingers scroll, and a tap still presses.', 3000); }
    draw();
  }
  document.getElementById('b-pen').addEventListener('click', () => toggle());
  const relayout = () => { invalidate(); draw(); };
  window.addEventListener('scroll', () => { if (reach()) draw(); }, { passive: true });
  document.addEventListener('scroll', e => { if (e.target !== document) relayout(); }, { passive: true, capture: true }); // a wide table or formula scrolled sideways
  window.addEventListener('resize', resize);
  if (window.visualViewport) window.visualViewport.addEventListener('resize', resize);
  document.addEventListener('routechange', load);
  document.addEventListener('pagechange', () => { relayout(); reach(true); later(); });
  document.addEventListener('toggle', relayout, true); // an "Answer" opened or closed
  // pictures and fonts finishing loading change the layout
  document.addEventListener('load', e => { if (e.target.tagName === 'IMG') relayout(); }, true);
  if (document.fonts && document.fonts.addEventListener) document.fonts.addEventListener('loadingdone', relayout);
  // #main as well as #page: opening the Lessons menu can move the page sideways without changing its size
  if (window.ResizeObserver) { const ro = new ResizeObserver(relayout); ro.observe(pageEl); ro.observe(document.getElementById('main')); }
  resize(); load();
  // ---- what the marks mean (for Ask Claude, js/see.js) ----
  const drawnAt = new WeakMap(); // stroke -> when it was drawn, in this visit
  const NAMES = { '#1d1d1b': 'black', '#c62828': 'red', '#1f5fbf': 'blue', '#2e7d32': 'green', '#ef6c00': 'orange', '#7b1fa2': 'purple' };
  // circled, underlined, crossed out, highlighted, drawn over, or written in empty space
  function kindOf(s) {
    const m = s.m; if (!m || !m.on || !m.r) return 'note';
    if (s.t === 'hl') return 'highlighted';
    const p = s.p, B = box(p), w = B[2] - B[0], h = B[3] - B[1], size = Math.max(w, h), r = hull(m.r);
    if (h < 16 && w > 20) { const cy = (B[1] + B[3]) / 2; return cy > r[3] - 0.28 * (r[3] - r[1]) ? 'underlined' : 'crossed out'; }
    let len = 0; for (let i = 2; i < p.length; i += 2) len += Math.hypot(p[i] - p[i - 2], p[i + 1] - p[i - 1]);
    const n = p.length, gap = Math.hypot(p[0] - p[n - 2], p[1] - p[n - 1]);
    return gap < 0.4 * size && len > 1.7 * size ? 'circled' : 'drew on';
  }
  // The marks on this page, oldest first. Letters of one handwritten note are one mark.
  //   atoms and idx: the block's words, formulas and pictures, and which of them are marked (for a note: the one it stands beside)
  //   box: where the mark is on screen now, null when it can't be seen (inside a closed answer)
  function marks() {
    const out = [], notes = new Map(), rects = new Map();
    strokes.forEach(s => {
      const { pl, parts } = onScreen(s, rects), at = drawnAt.get(s) || 0, kind = kindOf(s);
      const B = parts.length ? hull(parts.map(box)) : null;
      let k = kind === 'note' && s.m && notes.get(s.m);
      if (k) { k.strokes++; k.at = Math.max(k.at, at); if (B) k.box = k.box ? hull([k.box, B]) : B; out.push(out.splice(out.indexOf(k), 1)[0]); return; }
      k = { kind, color: NAMES[s.c] || 'coloured', strokes: 1, at, box: B, block: pl && pl.el, atoms: pl ? atomsOf(pl.el) : [], idx: (pl && pl.idx) || [],
        shut: !!(pl && pl.shut), step: pl && pl.step != null ? pl.step : null, stepNow: pl && pl.step != null ? stepOf(pl.el) : null };
      if (kind === 'note' && s.m) { // on which side of its words it stands
        notes.set(s.m, k);
        if (s.m.g && s.m.r) { const o = s.m.r[0], [x, y] = s.m.g; k.side = y > o[3] ? 'below' : y < o[1] ? 'above' : x > o[2] ? 'right of' : 'left of'; }
      }
      out.push(k);
    });
    return out;
  }
  // paints the ink on another canvas whose units are screen pixels, between two heights of the screen
  const paintOn = (c, top, bottom) => { if (!(S.hidden && !on)) paintAll(c, top, bottom); };
  // the step an animation was on when it was last drawn on: it reopens there, so the ink matches the picture
  async function stepFor(id) {
    await Promise.race([loaded, new Promise(r => setTimeout(r, 1500))]);
    let k = 0; strokes.forEach(s => { if (s.a === 'anim:' + id && s.m && s.m.st != null) k = s.m.st; }); return k;
  }
  App.ink = { toggle, stepFor, marks, stepOf, atomRect, paintOn, _state: () => ({ strokes, pageKey }) };
})();
