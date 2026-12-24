// What is on screen, for Ask Claude (js/ask.js):
//   App.see.look()      the place, the part of the page on screen in words (formulas as TeX), and what is marked on it
//   App.see.pictures()  the same as pictures: the screen with the ink, and a close-up of the newest mark
// The pictures are painted here piece by piece (words, formulas, figures, video frames, ink), because a web page
// may not take a screenshot of itself. Panels and bars lying over the page are left out.
(function () {
  'use strict';
  const { el, store } = App;
  const pageEl = document.getElementById('page'), topEl = document.getElementById('top'), askEl = document.getElementById('ask');
  const clock = t => { t = Math.max(0, Math.floor(t)); return Math.floor(t / 60) + ':' + String(t % 60).padStart(2, '0'); };

  // ---------- which part of the page is on screen ----------
  function view() {
    const d = document.documentElement, p = pageEl.getBoundingClientRect();
    let top = topEl.getBoundingClientRect().bottom, bottom = Math.min(window.innerHeight, d.clientHeight || 1e9), left = 0, right = d.clientWidth || window.innerWidth;
    const stuck = pageEl.querySelector('.tabs, .scorebar'); // the row that stays at the top while scrolling
    if (stuck) { const r = stuck.getBoundingClientRect(); if (r.top <= top + 1 && r.bottom > top) top = r.bottom; }
    if (document.body.classList.contains('ask-below')) bottom = Math.min(bottom, askEl.getBoundingClientRect().top);
    const v = window.visualViewport;
    if (v && v.scale > 1.05) { // zoomed in with two fingers (the keyboard also makes this smaller: that is not a zoom)
      top = Math.max(top, v.offsetTop); left = Math.max(left, v.offsetLeft); bottom = Math.min(bottom, v.offsetTop + v.height); right = Math.min(right, v.offsetLeft + v.width);
    }
    return { x0: Math.floor(Math.max(left, p.left)), x1: Math.ceil(Math.min(right, p.right)), y0: Math.round(top), y1: Math.round(Math.max(top + 40, bottom)), left, right };
  }
  function blocks() {
    const out = [];
    const put = n => { if (!n.matches('.tabs, .pn, .notice.next, .scorebar')) out.push(n); };
    for (const n of pageEl.children) {
      if (n.id !== 'tabbody') { put(n); continue; }
      for (const m of n.children) { if (m.classList.contains('guide')) for (const g of m.children) put(g); else put(m); }
    }
    return out;
  }

  // ---------- where in the app ----------
  function place() {
    const l = App.lesson, h = location.hash, both = App.course ? App.courseNames('ka') : 'Khan Academy math', base = u => App.courseOf(u).ka;
    if (l) {
      const tab = /\/plan$/.test(h) ? 'plan' : /\/videos(\/|$)/.test(h) ? 'videos' : /\/practice(\/|$)/.test(h) ? 'practice' : 'guide';
      return { key: l.key, tab, label: `${App.unitName(l.unit)} · Lesson ${l.n}: ${l.title}`,
        short: `I'm studying ${base(l.unit)}, unit ${l.unit.no} (${l.unit.title}), lesson ${l.n} (${l.title}). I have ${{ plan: 'its lesson plan', guide: 'my from-scratch study guide for it', videos: 'its Videos tab', practice: 'its Practice tab' }[tab]} open.` };
    }
    const m = h.match(/^#\/(res|unit)\/([a-z]?\d+)(?:\/([\w-]+))?/), u = m && App.course && App.unit(m[2]), h1 = pageEl.querySelector('h1');
    if (u && m[1] === 'res' && h1) {
      const quiz = !!pageEl.querySelector('.scorebar'), t = h1.textContent.trim();
      return { key: `res/${m[2]}/${m[3]}`, tab: quiz ? 'quiz' : 'review', label: `${App.unitName(u)} · ${t}`, short: `I'm studying ${base(u)}, unit ${u.no} (${u.title}). I have the ${quiz ? 'practice quiz' : 'review article'} "${t}" open.` };
    }
    if (u) return { key: `unit/${u.n}`, tab: 'unit', label: `${App.unitName(u)}: ${u.title}`, short: `I'm studying ${base(u)}. I have the overview page of unit ${u.no} (${u.title}) open.` };
    if (/^#\/plan/.test(h) && h1) return { key: h.slice(2), tab: 'plan', label: h1.textContent.trim() + ' · plan', short: `I'm studying ${both}. I have the plan “${h1.textContent.trim()}” open.` };
    return { key: 'home', tab: 'home', label: App.course ? App.courseNames() : 'Math', short: `I'm studying ${both}. I have the course map open.` };
  }

  // ---------- the page in words ----------
  const texOf = k => { const a = k.querySelector('annotation'); return (k.dataset.tex || (a ? a.textContent : '')).trim(); };
  const faint = (n, svg) => { for (; n && n !== svg; n = n.parentElement) { const c = getComputedStyle(n); if (+c.opacity < 0.2 || c.visibility === 'hidden' || c.display === 'none') return true; } return false; };
  // the labels of a drawing that show now (animations keep the labels of later steps, unseen), without its own buttons
  const svgWords = (svg, B) => [...svg.querySelectorAll('text')].filter(t => {
    if (!t.textContent.trim() || /^(▶|❚❚|↺)?\s*(Play|Pause|Back|Next|Start over|Replay)$/.test(t.textContent.trim()) || faint(t, svg)) return false;
    if (!B) return true;
    const r = t.getBoundingClientRect(), x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2;
    return x > B[0] && x < B[2] && y > B[1] && y < B[3];
  }).map(t => t.textContent.replace(/\s+/g, ' ').trim());
  function videoWords(card) {
    const v = card.querySelector('video'), f = card.querySelector('.frame:not(.hidden) iframe');
    if (f) return '[The YouTube player is open. The app cannot tell which moment it is showing.]';
    if (!v) return '[A video that has not been started on this screen]';
    const t = v.currentTime, tt = v.textTracks && v.textTracks[0], cues = tt && tt.cues ? [...tt.cues] : [];
    const said = cues.filter(c => c.endTime > t - 40 && c.startTime < t + 5).map(c => c.text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ')).join(' ');
    return `[The video is ${v.ended ? 'finished' : v.paused ? 'paused' : 'playing'} at ${clock(t)} of ${clock(v.duration || 0)}.` + (said ? ` Said in the last 40 seconds: "${said}"` : '') + ']';
  }
  const ROWS = /^(P|DIV|SECTION|ARTICLE|H[1-6]|UL|OL|TABLE|FIGURE|FIGCAPTION|BLOCKQUOTE|PRE)$/;
  const kids = n => [...n.childNodes].map(read).join('');
  function read(n) {
    if (n.nodeType === 3) return n.data.replace(/\s+/g, ' ');
    if (n.nodeType !== 1) return '';
    const T = n.tagName.toUpperCase(), cl = n.classList;
    if (/^(SCRIPT|STYLE|INPUT|TEXTAREA|SELECT)$/.test(T) || cl.contains('hidden') || cl.contains('inkvid') || cl.contains('vtools') || cl.contains('pl-ctl')) return '';
    if (cl.contains('katex')) { const t = texOf(n); return !t ? n.textContent : n.parentElement && n.parentElement.classList.contains('katex-display') ? `\n$$${t}$$\n` : `$${t}$`; }
    if (cl.contains('anim')) {
      const svg = n.querySelector('svg'), w = svg ? svgWords(svg).filter(t => !/^Step \d+ of \d+$/.test(t)) : [], st = (n.textContent.match(/Step \d+ of \d+/) || [])[0];
      return `\n[${n.dataset.title || 'Animation'}${st ? `, showing ${st.toLowerCase()}` : ''}. Words in it now: ${w.join(' | ').slice(0, 900)}]\n`;
    }
    if (cl.contains('plane')) { const c = n.querySelector('.pl-cap.on'); return `\n[${!n.dataset.move ? 'A complex plane whose grid moves' : /"line"/.test(n.dataset.move) ? 'A number line whose copy moves' : 'An x-y plane whose grid moves'}, now at step ${n.dataset.step || 0}. Caption: ${c ? kids(c).trim() : ''}]\n`; }
    if (cl.contains('hline')) return `\n[A graph with a level line the learner can slide. ${n.querySelector('svg').getAttribute('aria-label')} ${n.querySelector('.hl-n').textContent}]\n`;
    if (cl.contains('plot') && cl.contains('xy')) {
      const fb = n.querySelector('.fb'), at = n.dataset.at ? n.dataset.at.split(';').map(p => `(${p})`).join(' and ') : '';
      return `\n[Answer by tapping points on an x-y graph. ${n.querySelector('svg').getAttribute('aria-label')} ${at ? `The learner's points: ${at}.` : 'No point placed yet.'}${fb && at ? ' ' + fb.textContent : ''}]\n`;
    }
    if (cl.contains('plot')) {
      const fb = n.querySelector('.fb'), at = n.dataset.at && n.dataset.at.split(',');
      return `\n[Answer by tapping a point on the complex plane. ${at ? `The learner's point: ${at[0]} on the real axis, ${at[1]} on the imaginary axis.` : 'No point placed yet.'}${fb && at ? ' ' + fb.textContent : ''}]\n`;
    }
    if (cl.contains('vid')) return `\n${[...n.querySelector('.vt').childNodes].map(c => c.nodeType === 1 ? `(${c.textContent})` : c.textContent).join(' ')}\n${videoWords(n)}\n${n.querySelector('.tx:not(.hidden)') ? read(n.querySelector('.tx')) : ''}`;
    if (cl.contains('tx')) { // a transcript scrolls in its own box: only the lines that show
      const R = n.getBoundingClientRect();
      return '\nTranscript lines on screen: ' + [...n.children].filter(p => { const r = p.getBoundingClientRect(); return r.bottom > R.top + 4 && r.top < R.bottom - 4; }).map(p => p.textContent.trim()).join('\n') + '\n';
    }
    if (T === 'IMG') return `\n[Figure: ${n.alt || 'no description'}]\n`;
    if (T === 'SVG') return `\n[Drawing: ${[n.getAttribute('aria-label'), svgWords(n).join(' | ')].filter(Boolean).join('. ').slice(0, 700)}]\n`;
    if (T === 'DETAILS') {
      const s = n.querySelector('summary'), name = s ? kids(s).trim() : 'Answer';
      return n.open ? `\n[Opened box "${name}":]\n${[...n.childNodes].filter(c => c !== s).map(read).join('')}\n[End of the box]\n` : `\n[Box "${name}", still closed: the learner has not looked inside]\n`;
    }
    if (T === 'TABLE') return '\n' + [...n.rows].map(r => '| ' + [...r.cells].map(c => kids(c).replace(/\s+/g, ' ').trim()).join(' | ') + ' |').join('\n') + '\n';
    if (cl.contains('ch')) {
      const st = cl.contains('good') ? 'x] (checked: right)' : cl.contains('bad') ? 'x] (checked: wrong)' : cl.contains('sel') ? 'x] (chosen, not checked yet)' : ' ]';
      return `\n[${st} ${kids(n).trim()}`;
    }
    if (T === 'BUTTON') return '';
    if (cl.contains('mark')) { const b = n.querySelector('button.on'); return b ? `\n[The learner marked this question: ${b.textContent.replace(/^\W+/, '')}]\n` : ''; }
    if (T === 'LI') { const o = n.parentElement; return `\n${o && o.tagName === 'OL' ? (o.start || 1) + [...o.children].indexOf(n) + '.' : '-'} ${kids(n).trim()}`; }
    if (/^H[1-6]$/.test(T)) return `\n## ${kids(n).trim()}\n`;
    if (T === 'BR') return '\n';
    return ROWS.test(T) ? `\n${kids(n)}\n` : kids(n);
  }
  const tidy = t => t.replace(/[ \t]+/g, ' ').replace(/ ?\n ?/g, '\n').replace(/\n{2,}/g, '\n').trim();
  const words = n => { let t = tidy(read(n)); const k = n.classList; if (k.contains('right')) t += '\n[The learner has this question right]'; if (k.contains('wrong')) t += '\n[The learner missed this question]'; return t; };

  // ---------- the marks in words ----------
  // Cuts TeX after every top-level relation or operator, which is where KaTeX breaks a formula into pieces.
  const REL = /^(=|<|>|:|\\(le|leq|ge|geq|ne|neq|lt|gt|approx|equiv|sim|cong|to|in|notin|Rightarrow|rightarrow|leftarrow|Leftrightarrow|leftrightarrow|iff|implies|mid|perp|parallel|propto|ll|gg|subset|subseteq|mapsto|longrightarrow))$/;
  const BIN = /^(\+|-|\*|\\(cdot|times|div|pm|mp|circ|cap|cup|setminus|bullet|oplus|ast|star))$/;
  const OP = /^\\(sin|cos|tan|cot|sec|csc|arcsin|arccos|arctan|ln|log|lim|max|min|exp|det|sum|prod|int)$/;
  function texPieces(t) {
    const out = []; let i = 0, start = 0, prev = 'open';
    const group = () => { let d = 0; do { if (t[i] === '\\') i++; else if (t[i] === '{') d++; else if (t[i] === '}') d--; i++; } while (d && i < t.length); };
    const tok = () => { const m = /^\\([a-zA-Z]+|[\s\S])/.exec(t.slice(i)); const s = m ? m[0] : t[i]; i += s.length; return s; };
    const until = (open, close) => { let d = 1; while (d && i < t.length) { if (t.startsWith(open, i)) { d++; i += open.length; } else if (t.startsWith(close, i)) { d--; i += close.length; } else i++; } };
    while (i < t.length) {
      if (/\s/.test(t[i])) { i++; continue; }
      if (t[i] === '{') { group(); prev = 'ord'; continue; }
      if (t[i] === '^' || t[i] === '_') { i++; while (/\s/.test(t[i] || '')) i++; if (t[i] === '{') group(); else tok(); prev = 'ord'; continue; }
      const k = tok();
      if (k === '\\left') { until('\\left', '\\right'); while (/\s/.test(t[i] || '')) i++; tok(); prev = 'ord'; continue; }
      if (k === '\\begin') { until('\\begin', '\\end'); if (t[i] === '{') group(); prev = 'ord'; continue; }
      if (/^\\(quad|qquad|[,;:! ])$|^~$/.test(k)) continue; // a space changes nothing
      if (k === '\\\\') { if (t[i] === '[') i = t.indexOf(']', i) + 1; out.push(t.slice(start, i).replace(/\\\\(\[[^\]]*\])?$/, '').trim()); start = i; prev = 'open'; continue; }
      if (/^\\[bB]igg?$/.test(k)) { tok(); prev = 'ord'; continue; }
      if (REL.test(k) || (BIN.test(k) && (prev === 'ord' || prev === 'close'))) { out.push(t.slice(start, i).trim()); start = i; prev = 'break'; continue; }
      prev = /^[([]$|^\\[{|]$/.test(k) ? 'open' : /^[,;]$/.test(k) ? 'punct' : OP.test(k) ? 'op' : 'ord';
    }
    if (t.slice(start).trim()) out.push(t.slice(start).trim());
    return out;
  }
  const katexOf = a => a && a.el && a.el.classList.contains('base') ? a.el.closest('.katex') : null;
  const isPic = a => a && a.el && !a.el.classList.contains('base');
  // atoms i to j as text, formulas as TeX; a formula that is only partly in the range gives just that part
  function phrase(A, i, j) {
    const out = [];
    for (let k = Math.max(0, i); k <= Math.min(A.length - 1, j); k++) {
      const a = A[k]; if (a.hid) continue;
      const f = katexOf(a);
      if (!f) { out.push({ t: a.t }); continue; }
      const all = [...f.querySelectorAll('.katex-html .base')], from = all.indexOf(a.el); let to = from;
      while (k < Math.min(A.length - 1, j) && katexOf(A[k + 1]) === f) { k++; to++; }
      const tex = texOf(f), P = texPieces(tex), whole = from === 0 && to === all.length - 1;
      out.push({ t: whole ? `$${tex}$` : P.length === all.length ? `$${P.slice(from, to + 1).join(' ')}$` : all.slice(from, to + 1).map(x => x.textContent).join(' '), part: whole ? null : tex, glued: /\S$/.test((f.previousSibling && f.previousSibling.data) || ' ') });
    }
    return { t: out.reduce((s, x) => s + (s && !x.glued ? ' ' : '') + x.t, ''), part: (out.find(x => x.part) || {}).part || null };
  }
  const runs = idx => idx.reduce((R, i) => { const z = R[R.length - 1]; if (z && z[1] === i - 1) z[1] = i; else R.push([i, i]); return R; }, []);
  const WORD = { circled: 'Circled', underlined: 'Underlined', 'crossed out': 'Crossed out', highlighted: 'Highlighted', 'drew on': 'Drew over', note: 'Wrote or drew by hand' };
  // where a mark lies in a picture
  function spot(B, r) {
    const x = ((B[0] + B[2]) / 2 - r.left) / r.width, y = ((B[1] + B[3]) / 2 - r.top) / r.height;
    const a = y < 0.34 ? 'upper ' : y > 0.66 ? 'lower ' : '', b = x < 0.34 ? 'left' : x > 0.66 ? 'right' : a ? 'middle' : 'middle';
    return `the ${a}${b} part of it (${Math.round(x * 100)}% from the left, ${Math.round(y * 100)}% from the top)`;
  }
  // the letters of a formula or word that lie inside a mark smaller than it
  function lettersIn(a, B) {
    const R = document.createRange(), w = document.createTreeWalker(a.el, NodeFilter.SHOW_TEXT); let s = '';
    while (w.nextNode()) { const n = w.currentNode; for (let i = 0; i < n.length; i++) { R.setStart(n, i); R.setEnd(n, i + 1); const r = R.getBoundingClientRect(), x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2; if (r.width && x > B[0] && x < B[2] && y > B[1] && y < B[3]) s += n.data[i]; } }
    return s.replace(/[\s\u200b]+/g, ' ').trim();
  }
  function describe(k, V) {
    const A = k.atoms, first = A[k.idx[0]], B = k.box;
    const seen = !!B && B[3] > V.y0 && B[1] < V.y1 && B[2] > V.left && B[0] < V.right && (k.step == null || k.step === k.stepNow);
    const m = { kind: k.kind, color: k.color, at: k.at, box: B, seen, shut: k.shut, block: k.block, atoms: k.idx.map(i => A[i]).filter(Boolean), text: '', what: '' };
    const verb = `${WORD[k.kind]} in ${k.color}`;
    if (!k.block) { m.what = `${verb}: something that is no longer in the guide`; return m; }
    if (isPic(first)) { // a figure, animation, drawing or video
      const e = first.el, card = e.closest('.vid'), anim = e.closest('.anim'), alt = (e.getAttribute('alt') || e.getAttribute('aria-label') || '').trim();
      const name = card ? `the video "${(card.querySelector('.vt').firstChild || {}).textContent || ''}"` : anim ? `the ${(anim.dataset.title || 'animation').replace(/^Animation: /, 'animation "')}${/^Animation: /.test(anim.dataset.title || '') ? '"' : ''}` : `the figure "${alt.slice(0, 200)}"`;
      m.pic = card ? 'the video' : anim ? 'the animation' : 'the figure';
      const near = B && e.tagName.toLowerCase() === 'svg' ? svgWords(e, [B[0] - 6, B[1] - 6, B[2] + 6, B[3] + 6]) : [];
      m.text = near.join(' ');
      m.what = `${k.kind === 'note' ? verb + ' beside ' : k.kind === 'circled' ? `Circled in ${k.color}, on ` : k.kind === 'drew on' ? `Drew in ${k.color} on ` : verb + ' on '}${name}` +
        (B && k.kind !== 'note' ? `, in ${spot(B, e.getBoundingClientRect())}` : '') + (near.length ? `. Labels inside or touching the mark: ${near.map(t => `"${t}"`).join(', ')}` : '') +
        (k.step != null ? `. Drawn on step ${k.step}` + (k.stepNow !== k.step ? ` (it shows step ${k.stepNow} now)` : '') : '');
      return m;
    }
    const R = runs(k.idx), P = R.map(([i, j]) => phrase(A, i, j)), t = P.map(p => p.t).join(' … ');
    const i0 = k.idx[0], i1 = k.idx[k.idx.length - 1];
    const whole = phrase(A, i0 - 16, i1 + 16).t;
    if (k.kind === 'note') {
      m.what = `${verb}${k.strokes > 1 ? ` (${k.strokes} strokes)` : ''}, ${k.side || 'near'} the words "${phrase(A, i0 - 5, i1 + 5).t}"`;
      m.near = t; return m;
    }
    m.text = t;
    const part = P.find(p => p.part), small = k.idx.length === 1 && katexOf(first) && B && (r => (B[2] - B[0]) * (B[3] - B[1]) < 0.55 * r.width * r.height)(first.el.getBoundingClientRect());
    const inside = small ? lettersIn(first, B) : '';
    m.what = `${verb}: ${inside ? `the part "${inside}" of ` : ''}"${t}"` + (part ? ` (a piece of the formula $${part.part}$)` : '') + (whole !== t ? `. The words around it: "${whole}"` : '');
    if (inside) m.text = inside;
    return m;
  }

  // ---------- look ----------
  const cut = (t, n, end) => t.length <= n ? t : end ? '…' + t.slice(t.length - n) : t.slice(0, n) + '…';
  let asked = 0; // when the last question was sent: marks made after it are the new ones
  function look() {
    const V = view(), P = place(), B = blocks(), out = { place: P, view: V, marks: [], label: P.label, section: '' };
    const on = B.map(n => { const r = n.getBoundingClientRect(); return r.height > 0 && Math.min(r.bottom, V.y1) - Math.max(r.top, V.y0) > Math.min(8, r.height * 0.5); });
    const a = on.indexOf(true), z = on.lastIndexOf(true);
    if (a >= 0) {
      const isH = n => n.tagName === 'H2'; let h = a; while (h >= 0 && !isH(B[h])) h--;
      let e = z + 1; while (e < B.length && !isH(B[e])) e++;
      out.section = h >= 0 ? B[h].textContent.trim() : '';
      out.now = cut(B.slice(a, z + 1).map(words).filter(Boolean).join('\n'), 7000);
      if (P.tab === 'guide' || P.tab === 'review') { // the rest of the step being read, when there is room
        const room = Math.max(0, 9500 - out.now.length);
        out.before = h >= 0 && h < a ? cut(B.slice(h, a).map(words).filter(Boolean).join('\n'), Math.floor(room * 0.55), true) : '';
        out.after = cut(B.slice(z + 1, e).map(words).filter(Boolean).join('\n'), Math.floor(room * 0.45));
      }
      if (P.tab === 'quiz') { const s = pageEl.querySelector('.scorebar span'); if (s) out.score = s.textContent.trim(); }
    } else out.now = '';
    const f = B.filter((n, i) => on[i] && n.matches('figure, .anim, .plane, .hline'));
    out.picture = f.length === 1 ? (f[0].matches('.anim, .plane, .hline') ? 'an animation' : 'a figure') : f.length ? f.length + ' pictures' : '';
    const M = App.ink ? App.ink.marks().map(k => describe(k, V)) : [];
    out.marks = M.filter(m => m.seen); out.away = M.filter(m => !m.seen && !m.shut);
    out.newest = out.marks.length ? out.marks.reduce((x, m) => m.at >= x.at ? m : x) : null;
    out.text = write(out);
    out.sig = hash(write(out, true));
    // a shorter version, for a link: the marks first, then the words on screen
    out.brief = [marksText(out, true), `On my screen: ${out.section ? `(part "${out.section}") ` : ''}${out.now}`].filter(Boolean).join('\n\n');
    return out;
  }
  const hash = t => { let h = 5381; for (let i = 0; i < t.length; i++) h = (h * 33 ^ t.charCodeAt(i)) >>> 0; return h.toString(36) + t.length; };
  function marksText(o, plain) { // plain: without saying which marks are new since the last question
    if (!o.marks.length) return '';
    const list = o.marks.slice(-12).reverse(), i = list.indexOf(o.newest); if (i > 0) list.unshift(list.splice(i, 1)[0]);
    const fresh = m => !plain && asked && m.at > asked;
    return '[What I marked on my screen with the pen, newest first]\n' + list.map((m, k) => `${k + 1}. ${m.what}.${m === o.newest ? ` (The newest mark${fresh(m) ? ', made since my last question' : ''}.)` : fresh(m) ? ' (Also made since my last question.)' : ''}`).join('\n');
  }
  function write(o, plain) {
    const L = [`[Where I am] ${o.place.short}${o.section ? ` The part I'm reading: "${o.section}".` : ''}${o.score ? ` Quiz score so far: ${o.score}.` : ''}`];
    if (o.before) L.push(`[Earlier in this part, above my screen]\n${o.before}`);
    L.push(`[On my screen right now, top to bottom]\n${o.now || '(nothing readable)'}`);
    if (o.after) L.push(`[Further down in this part, not on my screen]\n${o.after}`);
    L.push(marksText(o, plain) || '[I have not marked anything on this part of the page]');
    if (o.away && o.away.length) L.push('[Marks elsewhere on this page, not on my screen]\n' + o.away.slice(-3).reverse().map(m => `- ${m.what}`).join('\n'));
    return L.join('\n\n');
  }

  // ---------- the picture ----------
  const clear = c => !c || c === 'transparent' || /,\s*0\)$/.test(c) || /\/\s*0\)$/.test(c);
  const SVGP = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-dasharray', 'stroke-dashoffset', 'stroke-linecap', 'stroke-linejoin', 'opacity', 'font-family', 'font-size', 'font-weight', 'font-style',
    'text-anchor', 'dominant-baseline', 'paint-order', 'visibility', 'display', 'transform', 'transform-origin', 'transform-box', 'clip-path', 'marker-end', 'marker-start'];
  const loadImg = src => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = () => rej(new Error('picture')); i.src = src; setTimeout(() => rej(new Error('slow')), 4000); });
  // an SVG drawing as an image, with the page's styles written into it
  function svgImage(svg, r, k) {
    const c = svg.cloneNode(true), from = [svg, ...svg.querySelectorAll('*')], to = [c, ...c.querySelectorAll('*')];
    from.forEach((n, i) => { const cs = getComputedStyle(n); let s = ''; for (const p of SVGP) { const v = cs.getPropertyValue(p); if (v && (v !== 'none' || /^(fill|stroke|display)$/.test(p))) s += `${p}:${v};`; } to[i].setAttribute('style', s); });
    if (!c.getAttribute('viewBox')) c.setAttribute('viewBox', `0 0 ${r.width} ${r.height}`);
    c.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); c.setAttribute('width', Math.round(r.width * k)); c.setAttribute('height', Math.round(r.height * k)); c.style.transform = 'none';
    return loadImg('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(c)));
  }
  // a picture the canvas may use: some embedded pages count their own files as foreign, then it is read again as data
  const safe = new Map();
  async function usable(img) {
    const src = img.currentSrc || img.src;
    if (!safe.has(src)) safe.set(src, (async () => {
      if (!img.complete) await new Promise(r => { img.addEventListener('load', r, { once: true }); setTimeout(r, 1500); });
      try { const c = document.createElement('canvas'); c.width = c.height = 1; const g = c.getContext('2d'); g.drawImage(img, 0, 0, 1, 1); g.getImageData(0, 0, 1, 1); return null; } // fine as it is
      catch (e) { return createImageBitmap(await (await fetch(src)).blob()); }
    })());
    try { return (await safe.get(src)) || img; } catch (e) { safe.delete(src); return null; }
  }
  const url = bg => (/url\("?(.*?)"?\)/.exec(bg) || [])[1];
  async function gather(R, k) { // everything that has to be loaded before painting
    const G = new Map(), jobs = [], hit = n => { const r = n.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.bottom > R.y0 && r.top < R.y1 ? r : null; };
    pageEl.querySelectorAll('img, svg, .poster').forEach(n => {
      if (n.closest('.katex')) return; const r = hit(n); if (!r) return;
      const job = n.tagName === 'IMG' ? usable(n) : n.tagName.toLowerCase() === 'svg' ? svgImage(n, r, k) : (u => u ? loadImg(u) : null)(url(getComputedStyle(n).backgroundImage));
      if (job) jobs.push(job.then(i => { if (i) G.set(n, i); }).catch(() => {}));
    });
    await Promise.all(jobs); return G;
  }
  function round(c, x, y, w, h, r) { r = Math.max(0, Math.min(r, w / 2, h / 2)); c.beginPath(); if (r && c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }
  const metrics = new Map(), rg = document.createRange();
  function wordsOf(c, n, cs, o) {
    const font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, re = /\S+/g, lines = []; let m, L = null;
    while ((m = re.exec(n.data))) { // word by word; Safari rounds where a word starts to whole points, so there a line is drawn in one go
      rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length);
      const r = rg.getBoundingClientRect(); if (!r.width) continue;
      if (L && Number.isInteger(r.left) && Number.isInteger(L.left) && Math.abs(r.top - L.top) < 2 && r.left >= L.right - 1) { L.t += ' ' + m[0]; L.right = r.right; } else lines.push(L = { t: m[0], left: r.left, right: r.right, top: r.top, h: r.height });
    }
    if (!lines.some(l => l.top + l.h >= o.y0 && l.top <= o.y1)) return;
    const e = n.parentElement;
    if (lines.length === 1 && e.firstChild === e.lastChild && /^\S/.test(n.data)) { const x = e.getBoundingClientRect().left + parseFloat(cs.paddingLeft || 0) + parseFloat(cs.borderLeftWidth || 0); if (Math.abs(x - lines[0].left) < 1.5) lines[0].left = x; }
    c.font = font; c.fillStyle = cs.color;
    if (!metrics.has(font)) { const t = c.measureText('x'); metrics.set(font, [Math.round(t.fontBoundingBoxAscent), Math.round(t.fontBoundingBoxDescent)]); }
    const [a, d] = metrics.get(font), px = window.devicePixelRatio || 1;
    for (const l of lines) {
      const y = Math.round((a ? l.top + (l.h - a - d) / 2 + a : l.top + l.h * 0.78) * px) / px; // text stands on whole pixels
      c.fillText(l.t, l.left, y);
      if (/underline/.test(cs.textDecorationLine)) c.fillRect(l.left, y + 2, l.right - l.left, 1);
    }
  }
  function katexLine(c, svg, color) { // roots, long bars and arrows: paths stretched over a line
    const r = svg.getBoundingClientRect(), vb = (svg.getAttribute('viewBox') || '').split(/[\s,]+/).map(Number), ar = svg.getAttribute('preserveAspectRatio') || '';
    if (!r.width || !r.height) return;
    c.save(); c.beginPath(); c.rect(r.left, r.top, r.width, r.height); c.clip(); c.fillStyle = c.strokeStyle = color; c.translate(r.left, r.top);
    if (vb.length === 4) {
      if (/none/.test(ar)) c.scale(r.width / vb[2], r.height / vb[3]);
      else { const s = (/slice/.test(ar) ? Math.max : Math.min)(r.width / vb[2], r.height / vb[3]); c.translate(/xMax/.test(ar) ? r.width - vb[2] * s : /xMid/.test(ar) ? (r.width - vb[2] * s) / 2 : 0, /YMid/.test(ar) ? (r.height - vb[3] * s) / 2 : 0); c.scale(s, s); }
      c.translate(-vb[0], -vb[1]);
    }
    svg.querySelectorAll('path').forEach(p => c.fill(new Path2D(p.getAttribute('d'))));
    svg.querySelectorAll('line').forEach(l => { const v = a => { const t = l.getAttribute(a) || '0'; return /%$/.test(t) ? parseFloat(t) / 100 * (/x/.test(a) ? r.width : r.height) : parseFloat(t); }; c.lineWidth = parseFloat(getComputedStyle(l).strokeWidth) || 1; c.beginPath(); c.moveTo(v('x1'), v('y1')); c.lineTo(v('x2'), v('y2')); c.stroke(); });
    c.restore();
  }
  function note(c, r, t) { c.fillStyle = '#3a3a36'; c.fillRect(r.left, r.top, r.width, r.height); c.fillStyle = '#fff'; c.font = '16px system-ui, sans-serif'; c.textAlign = 'center'; c.fillText(t, (r.left + r.right) / 2, (r.top + r.bottom) / 2, r.width - 20); c.textAlign = 'left'; }
  function paint(c, n, G, o) {
    if (n.nodeType === 3) { if (n.parentElement && /\S/.test(n.data)) wordsOf(c, n, getComputedStyle(n.parentElement), o); return; }
    if (n.nodeType !== 1 || n.classList.contains('katex-mathml')) return;
    const T = n.tagName.toUpperCase(), cs = getComputedStyle(n); if (cs.display === 'none') return;
    const r = n.getBoundingClientRect(), tex = o.tex || n.classList.contains('katex');
    if (!tex && r.height && (r.bottom < o.y0 - 60 || r.top > o.y1 + 60)) return;
    c.save();
    if (+cs.opacity < 1) c.globalAlpha *= +cs.opacity;
    if (cs.visibility !== 'hidden' && r.width && T !== 'SVG') {
      const rad = parseFloat(cs.borderTopLeftRadius) || 0;
      if (!clear(cs.backgroundColor) && r.height) { c.fillStyle = cs.backgroundColor; round(c, r.left, r.top, r.width, r.height, /%$/.test(cs.borderTopLeftRadius) ? r.width : rad); c.fill(); }
      const S = ['Top', 'Right', 'Bottom', 'Left'].map(s => /none|hidden/.test(cs[`border${s}Style`]) || clear(cs[`border${s}Color`]) ? 0 : parseFloat(cs[`border${s}Width`]) || 0), col = s => cs[`border${s}Color`];
      if (S[0] && S.every(w => w === S[0]) && col('Top') === col('Left')) { c.strokeStyle = col('Top'); c.lineWidth = S[0]; round(c, r.left + S[0] / 2, r.top + S[0] / 2, r.width - S[0], r.height - S[0], rad); c.stroke(); }
      else {
        if (S[0]) { c.fillStyle = col('Top'); c.fillRect(r.left, r.top, r.width, S[0]); } if (S[2]) { c.fillStyle = col('Bottom'); c.fillRect(r.left, r.bottom - S[2], r.width, S[2]); }
        if (S[3]) { c.fillStyle = col('Left'); c.fillRect(r.left, r.top, S[3], r.height); } if (S[1]) { c.fillStyle = col('Right'); c.fillRect(r.right - S[1], r.top, S[1], r.height); }
      }
      if (cs.overflowX !== 'visible' && r.height) { c.beginPath(); c.rect(r.left, r.top, r.width, r.height); c.clip(); }
      if (T === 'IMG') { const i = G.get(n); if (i) c.drawImage(i, r.left, r.top, r.width, r.height); else note(c, r, 'picture not loaded'); }
      else if (T === 'CANVAS') c.drawImage(n, r.left, r.top, r.width, r.height);
      else if (T === 'VIDEO') {
        const w = n.videoWidth, h = n.videoHeight, k = w && Math.min(r.width / w, r.height / h);
        try { if (k) c.drawImage(n, (r.left + r.right - w * k) / 2, (r.top + r.bottom - h * k) / 2, w * k, h * k); else throw 0; } catch (e) { note(c, r, 'video'); }
      } else if (T === 'IFRAME') note(c, r, 'YouTube video (the app cannot see inside it)');
      else if (T === 'INPUT' && n.type === 'range') { const y = (r.top + r.bottom) / 2, f = (n.value - n.min) / (n.max - n.min || 1); c.fillStyle = '#c9c9c3'; c.fillRect(r.left, y - 2, r.width, 4); c.fillStyle = '#1f5fbf'; c.beginPath(); c.arc(r.left + 8 + f * (r.width - 16), y, 8, 0, 7); c.fill(); }
      else if (n.classList.contains('poster') && G.get(n)) { const i = G.get(n), k = Math.max(r.width / i.naturalWidth, r.height / i.naturalHeight); c.drawImage(i, (r.left + r.right - i.naturalWidth * k) / 2, (r.top + r.bottom - i.naturalHeight * k) / 2, i.naturalWidth * k, i.naturalHeight * k); }
      if (T === 'LI' && cs.listStyleType !== 'none' && n.firstChild) {
        rg.selectNodeContents(n); const f = [...rg.getClientRects()].find(q => q.width > 0) || r, num = n.parentElement.tagName === 'OL';
        c.font = `${cs.fontSize} ${cs.fontFamily}`; c.fillStyle = cs.color; c.textAlign = 'right';
        c.fillText(num ? (n.parentElement.start || 1) + [...n.parentElement.children].indexOf(n) + '.' : '•', r.left - 6, f.top + f.height * 0.78); c.textAlign = 'left';
      }
      if (T === 'SUMMARY') { c.font = `13px ${cs.fontFamily}`; c.fillStyle = cs.color; c.fillText(n.parentElement.open ? '▼' : '▶', r.left + (parseFloat(cs.paddingLeft) || 0), r.top + r.height * 0.64); }
    }
    if (T === 'SVG') { if (tex) katexLine(c, n, cs.color); else if (G.get(n)) c.drawImage(G.get(n), r.left, r.top, r.width, r.height); else note(c, r, 'drawing'); }
    else if (!/^(IMG|VIDEO|CANVAS|IFRAME|INPUT|SELECT|TEXTAREA)$/.test(T)) {
      const shut = T === 'DETAILS' && !n.open, sum = shut && n.querySelector('summary'), oo = tex === o.tex ? o : Object.assign({}, o, { tex });
      for (const k of n.childNodes) if (!shut || k === sum) paint(c, k, G, oo);
    }
    c.restore();
  }
  async function shot(R, edge, max) {
    const w = R.x1 - R.x0, h = R.y1 - R.y0, k = Math.min(max, edge / Math.max(w, h)), c = document.createElement('canvas');
    c.width = Math.round(w * k); c.height = Math.round(h * k);
    const G = await gather(R, k), g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height); g.scale(k, k); g.translate(-R.x0, -R.y0);
    paint(g, pageEl, G, R);
    if (App.ink) App.ink.paintOn(g, R.y0, R.y1);
    const blob = await new Promise((res, rej) => { try { c.toBlob(b => b ? res(b) : rej(new Error('no picture')), 'image/jpeg', 0.86); } catch (e) { rej(e); } });
    c.width = c.height = 0; // Safari keeps canvas memory until told otherwise
    return { blob, w: Math.round(w * k), h: Math.round(h * k) };
  }
  // The screen with its ink and, when something is marked, a close-up of the newest mark. The page may not move while this runs.
  async function pictures(o) {
    o = o || look(); if (document.fonts) await document.fonts.ready;
    const V = o.view, R = { x0: V.x0, x1: V.x1, y0: V.y0, y1: V.y1 }, out = [];
    o.marks.forEach(m => { R.x0 = Math.max(V.left, Math.min(R.x0, m.box[0] - 8)); R.x1 = Math.min(V.right, Math.max(R.x1, m.box[2] + 8)); }); // notes in the margin
    out.push(Object.assign(await shot(R, 1568, 2), { what: 'my screen' }));
    if (o.newest) {
      const B = o.newest.box, cx = (B[0] + B[2]) / 2, cy = (B[1] + B[3]) / 2, w = Math.max(320, (B[2] - B[0]) * 1.5 + 60), h = Math.max(150, (B[3] - B[1]) * 1.5 + 50);
      const Z = { x0: Math.max(V.left, cx - w / 2), x1: Math.min(V.right, cx + w / 2), y0: Math.max(V.y0 - 20, cy - h / 2), y1: Math.min(V.y1 + 20, cy + h / 2) };
      if ((Z.x1 - Z.x0) * (Z.y1 - Z.y0) < 0.6 * (R.x1 - R.x0) * (R.y1 - R.y0)) out.push(Object.assign(await shot(Z, 1100, 3), { what: 'a close-up of my newest mark' }));
    }
    return out;
  }
  App.see = { look, pictures, place, sent: () => { asked = Date.now(); }, _pieces: texPieces };
})();
