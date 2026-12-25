// Math Study (Precalculus and Calculus): course map, lesson pages, videos, offline download.
(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s);
  const el = (tag, attrs, ...kids) => {
    const n = document.createElement(tag);
    for (const k in attrs || {}) {
      if (k === 'class') n.className = attrs[k];
      else if (k.startsWith('on')) n.addEventListener(k.slice(2), attrs[k]);
      else if (attrs[k] !== false && attrs[k] != null) n.setAttribute(k, attrs[k]);
    }
    for (const k of kids.flat(2)) if (k != null) n.append(k.nodeType ? k : document.createTextNode(k));
    return n;
  };
  const KA = 'https://www.khanacademy.org';
  const store = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { toast('Could not save on this device (storage full?)'); return false; } },
  };
  let toastT;
  function toast(msg, ms) {
    const t = $('#toast'); t.textContent = msg; t.classList.remove('hidden');
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.add('hidden'), ms || 2600);
  }
  const mins = s => Math.round(s / 60) + ' min';

  // Makes a floating panel draggable by its header.
  function draggable(panel) {
    const h = panel.querySelector('.ph'); let sx, sy, ox, oy, id = null;
    h.addEventListener('pointerdown', e => {
      if (e.target.closest('button') || window.innerWidth <= 760) return;
      id = e.pointerId; h.setPointerCapture(id);
      const r = panel.getBoundingClientRect(); sx = e.clientX; sy = e.clientY; ox = r.left; oy = r.top;
    });
    h.addEventListener('pointermove', e => {
      if (e.pointerId !== id) return;
      const x = Math.max(0, Math.min(window.innerWidth - 80, ox + e.clientX - sx));
      const y = Math.max(0, Math.min(window.innerHeight - 50, oy + e.clientY - sy));
      Object.assign(panel.style, { left: x + 'px', top: y + 'px', right: 'auto' });
      if (panel.id === 'ask') panel.style.bottom = 'auto', panel.style.height = Math.min(window.innerHeight - y - 16, 760) + 'px';
    });
    const up = e => { if (e.pointerId === id) id = null; };
    h.addEventListener('pointerup', up); h.addEventListener('pointercancel', up);
  }

  // Running as the claude.ai copy (an artifact): no offline saving, no embedded video,
  // and Ask Claude answers through claude.ai itself.
  const inClaude = !!(window.claude && typeof window.claude.use === 'function') || /claudeusercontent|claude\.ai$/.test(location.hostname);
  const App = window.App = { el, store, toast, draggable, inClaude, course: null, route: null, lesson: null };

  // ---------- courses ----------
  // A unit has a course, an id (n: 1 to 10 for Precalculus, then the letter of the course and a number: 'c1' ... Calculus 1,
  // 'd1' ... Calculus 2, 'm1' ... Calculus 3) and its number in the course (no).
  // The id is in every address, file name and storage key: #/lesson/c1-3, guidepack/uc1.json, media/uc1/.
  const COURSES = App.courses = [
    { id: 'precalc', pre: '', name: 'Precalculus', ka: 'Khan Academy Precalculus' }, { id: 'calc1', pre: 'c', name: 'Calculus 1', ka: 'Khan Academy Calculus 1' },
    { id: 'calc2', pre: 'd', name: 'Calculus 2', ka: 'Khan Academy Calculus 2' }, { id: 'calc3', pre: 'm', name: 'Calculus 3', ka: 'Khan Academy Multivariable Calculus' }];
  // the courses that have units in this version: “Precalculus, Calculus 1 and Calculus 2”
  App.courseNames = (f = 'name') => COURSES.filter(c => App.unitsOf(c.id).length).map(c => c[f]).join(', ').replace(/, (?=[^,]*$)/, ' and ');
  App.pre = key => key.match(/^[a-z]?/)[0];  // the course letter of a lesson key
  App.uid = id => /^\d+$/.test(id) ? +id : id;
  App.unit = id => App.course.units.find(u => String(u.n) === String(id));
  App.courseOf = u => COURSES.find(c => c.id === u.course);
  App.unitsOf = id => App.course.units.filter(u => u.course === id);
  App.unitName = u => (u.course === 'precalc' ? 'Unit ' : App.courseOf(u).name + ', unit ') + u.no;  // “Unit 3”, “Calculus 1, unit 3”
  App.lessonName = key => { const m = key.match(/^([a-z]?)(\d+)-(\d+)$/); return `${COURSES.find(c => c.pre === m[1]).name} lesson ${m[2]}.${m[3]}`; };

  // ---------- data ----------
  async function loadCourse() {
    const r = await fetch('data/course.json');
    App.course = await r.json();
    App.lessons = [];
    App.course.units.forEach(u => u.lessons.forEach(l => { l.unit = u; App.lessons.push(l); }));
    try { Plan.data = await (await fetch('data/plans.json')).json(); } catch (e) {} // the plans are an extra: the app works without them
  }

  // ---------- sidebar ----------
  function buildSide() {
    const side = $('#side'); side.innerHTML = '';
    side.append(el('a', { href: '#/' }, '🏠 Course map'), el('a', { href: '#/plan', 'data-key': 'plan' }, '📋 Lesson plans and timetable'));
    let course = null;
    App.course.units.forEach(u => {
      if (u.course !== course) { course = u.course; side.append(el('div', { class: 'sidecourse' }, App.courseOf(u).name)); }
      const d = el('details', { 'data-unit': u.n },
        el('summary', {}, `Unit ${u.no}: ${u.title}`, el('small', {}, `${u.lessons.length} lessons`)),
        ...u.lessons.map(l => el('a', { href: `#/lesson/${l.key}`, 'data-key': l.key }, el('span', { class: 'n' }, `${l.n}.`), l.title)),
        window.Media && Media.has(u.n) ? el('a', { href: `#/unit/${u.n}`, 'data-key': 'unit-' + u.n, class: 'unitlink' }, `📦 Unit ${u.no} quizzes, reviews and video search`) : null);
      side.append(d);
    });
    if (side.dataset.wired) return; side.dataset.wired = 1;
    side.addEventListener('click', e => { if (e.target.closest('a') && window.innerWidth <= 1000) document.body.classList.remove('side-open'); });
  }
  function markSide(key) {
    document.querySelectorAll('#side a.cur').forEach(a => a.classList.remove('cur'));
    if (!key) return;
    const a = document.querySelector(`#side a[data-key="${key}"]`);
    if (a) { a.classList.add('cur'); const d = a.closest('details'); if (d) d.open = true; }
  }

  // ---------- pages ----------
  function home() {
    App.lesson = null; markSide(null);
    $('#title').textContent = App.courseNames();
    const p = $('#page'); p.innerHTML = '';
    const last = store.get('lastLesson', null);
    p.append(el('h1', {}, App.courseNames()),
      el('p', { class: 'subtitle' }, 'Every unit and lesson in Khan Academy order. Each lesson has your from-scratch guide and animations (they work offline), its Khan Academy videos and the practice on Khan Academy. A course pack saves all videos, quizzes and reviews of a course on this device too.'));
    if (last) {
      const l = App.lessons.find(x => x.key === last);
      if (l) p.append(el('p', {}, el('a', { class: 'btn primary', href: `#/lesson/${l.key}` }, `Continue: ${App.unitName(l.unit)}, lesson ${l.n}, ${l.title}`)));
    }
    p.append(el('p', {}, el('a', { class: 'btn', href: '#/plan' }, '📋 Lesson plans and timetable')));
    p.append(inClaude ? el('div', { class: 'notice' }, el('b', {}, 'claude.ai version. '), 'Ask Claude answers right here in the page. This copy needs internet, and videos open on Khan Academy. For offline use on the iPad, use the website version from your Home Screen.') : offlineCard());
    const pc = window.Media && Media.card(); if (pc) p.append(pc);
    const used = COURSES.filter(c => App.unitsOf(c.id).length);
    if (used.length > 1) p.append(el('div', { class: 'jump', 'data-noink': '' }, ...used.map(c => el('button', { class: 'btn small', onclick: () => document.getElementById('course-' + c.id).scrollIntoView({ behavior: 'smooth' }) }, `↓ ${c.name}: ${App.unitsOf(c.id).length} units`))));
    let course = null;
    App.course.units.forEach(u => {
      if (u.course !== course) { course = u.course; p.append(el('h2', { class: 'course', id: 'course-' + course }, App.courseOf(u).name)); }
      const vids = u.lessons.reduce((a, l) => a + l.items.filter(i => i.kind === 'video').length, 0);
      const pack = window.Media && Media.has(u.n);
      p.append(el('div', { class: 'unitcard' + (pack ? ' haspack' : '') },
        el('h2', {}, `Unit ${u.no}: ${u.title}`),
        el('div', { class: 'crumb' }, `${u.lessons.length} lessons · ${vids} videos · `, el('a', { href: `#/plan/${u.n}` }, '📋 Lesson plans'),
          pack ? el('span', {}, ' · ', el('a', { href: `#/unit/${u.n}` }, '📦 Saved offline: videos, quizzes and reviews')) : null),
        el('div', { class: 'lessonlist' }, ...u.lessons.map(l => {
          const v = l.items.filter(i => i.kind === 'video');
          return el('a', { href: `#/lesson/${l.key}` }, `${l.n}. ${l.title}`,
            el('small', {}, `${v.length} video${v.length === 1 ? '' : 's'} (${mins(v.reduce((a, i) => a + (i.dur || 0), 0))})`,
              pack ? ` · ${v.filter(i => store.get('vdone:' + i.yt, false)).length} watched` : '', ` · ${l.anims.length} animations`));
        }))));
    });
    window.scrollTo(0, 0);
  }

  function lessonPage(key, tab, yt, t) {
    const l = App.lessons.find(x => x.key === key);
    if (!l) return home();
    App.lesson = l; markSide(key); store.set('lastLesson', key);
    $('#title').innerHTML = '';
    $('#title').append(`${App.unitName(l.unit)} · Lesson ${l.n} `, el('small', {}, l.title));
    const p = $('#page'); p.innerHTML = '';
    const vids = l.items.filter(i => i.kind === 'video');
    const prac = l.items.filter(i => i.kind !== 'video');
    p.append(el('div', { class: 'crumb' }, `${App.unitName(l.unit)}: ${l.unit.title}`),
      el('h1', {}, `Lesson ${l.n}: ${l.title}`),
      el('p', { class: 'subtitle' }, l.guideTitle));
    const tabs = el('div', { class: 'tabs', 'data-noink': '' });
    const body = el('div', { id: 'tabbody' });
    const pack = window.Media && Media.has(l.unit.n);
    const nres = pack ? Media.resourcesFor(l).length : 0;
    const T = [['plan', 'Plan'], ['guide', 'Guide'], ['videos', `Videos (${vids.length})${pack ? ' ✓' : ''}`], ['practice', `Practice & articles (${prac.length + nres})`]];
    tab = T.some(t => t[0] === tab) ? tab : 'guide';
    T.forEach(([id, label]) => tabs.append(el('button', { class: id === tab ? 'cur' : '', onclick: () => { location.hash = `#/lesson/${key}/${id}`; } }, label)));
    p.append(tabs, body);
    if (tab === 'plan') Plan.lesson(l, body);
    else if (tab === 'guide') renderGuide(l, body, yt && decodeURIComponent(yt));
    else if (tab === 'videos') renderVideos(l, vids, body, yt ? { yt, t: t ? +t : null } : null);
    else renderPractice(l, prac, body);
    const i = App.lessons.indexOf(l), prev = App.lessons[i - 1], next = App.lessons[i + 1];
    p.append(el('div', { class: 'pn', 'data-noink': '' },
      prev ? el('a', { class: 'btn', href: `#/lesson/${prev.key}` }, `← ${prev.unit.no}.${prev.n} ${prev.title}`) : el('span'),
      next ? el('a', { class: 'btn', href: `#/lesson/${next.key}` }, `${next.unit.no}.${next.n} ${next.title} →`) : el('span')));
  }

  // guides come one file per unit: guidepack/u<N>.json = { "2-1": html, ... }
  const packs = {};
  async function guideHTML(l) {
    const u = l.unit.n;
    if (!packs[u]) packs[u] = fetch(`guidepack/u${u}.json`).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); })
      .catch(e => { delete packs[u]; throw e; });
    const pack = await packs[u];
    if (!pack[l.key]) throw new Error('missing guide');
    return pack[l.key];
  }
  // at: where to open the guide, from #/lesson/<key>/guide/<step number, a heading, or top>
  async function renderGuide(l, body, at) {
    body.innerHTML = '<p class="crumb">Loading guide…</p>';
    let html;
    try {
      html = await guideHTML(l);
    } catch (e) {
      body.innerHTML = '';
      body.append(el('div', { class: 'notice' }, `This guide isn't saved on this device yet and there's no internet connection. (${e.message})`));
      return;
    }
    if (App.lesson !== l) return;
    body.innerHTML = '';
    const g = el('article', { class: 'guide' }); g.innerHTML = html; body.append(g);
    await bundledFigs(l, g);
    if (App.lesson !== l) return;
    if (l.guideDoc) body.append(el('p', { class: 'crumb' }, 'Online copy of this guide: ', el('a', { href: l.guideDoc, target: '_blank', rel: 'noopener' }, 'open in Claude Docs')));
    if (window.Media && Media.has(l.unit.n)) body.append(el('div', { class: 'notice next', 'data-noink': '' }, 'Finished reading? ',
      el('a', { class: 'btn small primary', href: `#/lesson/${l.key}/videos` }, `Watch the ${l.items.filter(i => i.kind === 'video').length} videos (saved offline)`), ' ',
      el('a', { class: 'btn small', href: `#/lesson/${l.key}/practice` }, 'Practice and quizzes')));
    document.dispatchEvent(new CustomEvent('pagechange'));
    // Open every animation now (not as you scroll) so the page keeps one layout: ink stays put
    // and the saved reading position lands in the right place.
    await mountAnims(g);
    if (App.lesson !== l) return;
    const y = store.get('scroll:' + l.key, 0);
    const goal = at && at !== 'top' && [...g.querySelectorAll('h2')].find(h => h.textContent.trim().startsWith(/^\d+$/.test(at) ? `Step ${at}.` : at));
    if (goal) window.scrollTo(0, goal.getBoundingClientRect().top + window.scrollY - 120);
    else if (y && !at && !location.hash.endsWith('/guide')) window.scrollTo(0, y);
    else window.scrollTo(0, 0);
    document.dispatchEvent(new CustomEvent('pagechange'));
  }

  // claude.ai copy only (build/bundlefigs.py): it may hold 512 files, so from unit 7 on the figures of a lesson
  // come in one file, figpack/u<N>l<L>.json = { "figs/u7l1-f1.webp": base64, ... }. The website has them one by one.
  const figpacks = {};
  async function bundledFigs(l, g) {
    const imgs = [...g.querySelectorAll('img[data-fig]')];
    if (!imgs.length) return;
    const src = `figpack/u${l.unit.n}l${l.n}.json`;
    if (!figpacks[src]) figpacks[src] = fetch(src).then(r => { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json(); }).catch(() => { delete figpacks[src]; return {}; });
    const d = await figpacks[src];
    imgs.forEach(i => { if (d[i.dataset.fig]) i.src = 'data:image/webp;base64,' + d[i.dataset.fig]; });
  }

  // Animations: React components, one file per unit (animpack/u<N>.js).
  const loading = {};
  function loadAnim(id) {
    if (window.ANIM && window.ANIM[id]) return Promise.resolve(window.ANIM[id]);
    const src = `animpack/u${id.match(/^u([a-z]?\d+)l/)[1]}.js`;
    if (!loading[src]) loading[src] = new Promise((res, rej) => {
      const s = document.createElement('script'); s.src = src;
      s.onload = res;
      s.onerror = () => { delete loading[src]; rej(new Error('not saved offline yet')); };
      document.head.append(s);
    });
    return loading[src].then(() => { if (window.ANIM && window.ANIM[id]) return window.ANIM[id]; throw new Error('missing'); });
  }
  function mountAnims(root) {
    const boxes = [...root.querySelectorAll('.anim')];
    boxes.forEach(b => { b.innerHTML = ''; b.append(el('div', { class: 'anim-wait' }, '▶ Animation: ' + (b.dataset.title || ''))); });
    return Promise.all(boxes.map(b => loadAnim(b.dataset.id).then(async C => {
      const s = window.App.ink ? await App.ink.stepFor(b.dataset.id) : 0; // reopen where it was drawn on
      b.innerHTML = ''; const host = el('div'); b.append(host);
      // flushSync: the animation is drawn before we measure the page
      ReactDOM.flushSync(() => ReactDOM.createRoot(host).render(React.createElement(C, { s })));
    }).catch(e => { b.firstChild.textContent = 'Animation unavailable: ' + e.message; })));
  }

  function renderVideos(l, vids, body, deep) {
    if (window.Media && Media.has(l.unit.n)) Media.renderVideos(l, vids, body, deep);
    else {
      body.append(el('p', { class: 'crumb' }, inClaude ? 'In the claude.ai version, videos open on Khan Academy. The website version plays them inside the app.' : 'Videos play from Khan Academy’s YouTube channel, so they need internet. Your guide and animations work offline. To watch offline, import this unit’s pack on the home page (if you have one).'));
      vids.forEach((v, i) => body.append(youtubeCard(v, i)));
    }
    const card = deep && !(window.Media && Media.has(l.unit.n)) && body.querySelector(`[data-ink="v-${CSS.escape(deep.yt)}"]`);
    if (card) window.scrollTo(0, card.getBoundingClientRect().top + window.scrollY - 120);
    else if (!deep) window.scrollTo(0, 0);
    document.dispatchEvent(new CustomEvent('pagechange'));
  }
  function youtubeCard(v, i) {
      const card = el('div', { class: 'vid', 'data-ink': 'v-' + v.yt });
      const frame = el('div', { class: 'frame hidden' });
      const play = el('button', { class: 'btn primary', onclick: () => {
        if (!navigator.onLine) { toast('Videos need internet.'); return; }
        if (!frame.firstChild) frame.append(el('iframe', {
          src: `https://www.youtube-nocookie.com/embed/${v.yt}?rel=0&playsinline=1&modestbranding=1`,
          allow: 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen',
          allowfullscreen: '', title: v.title, referrerpolicy: 'strict-origin-when-cross-origin' }));
        frame.classList.toggle('hidden');
        play.textContent = frame.classList.contains('hidden') ? '▶ Play here' : 'Hide player';
      } }, '▶ Play here');
      card.append(el('div', { class: 'row' },
        el('div', { class: 'vt' }, `${i + 1}. ${v.title}`, el('small', {}, mins(v.dur))),
        inClaude ? null : play, el('a', { class: 'btn', href: KA + v.url, target: '_blank', rel: 'noopener' }, 'On Khan Academy ↗')), frame,
        el('div', { class: 'inkvid', 'data-noink': '' }, el('button', { class: 'btn small', onclick: e => {
          const on = card.classList.toggle('inkable'); e.currentTarget.classList.toggle('on', on);
          e.currentTarget.textContent = on ? '▶ Use the video again' : '✏️ Draw on this video';
        } }, '✏️ Draw on this video')));
      return card;
  }
  App.youtubeCard = youtubeCard;

  function renderPractice(l, items, body) {
    const pack = window.Media && Media.has(l.unit.n);
    body.append(el('p', { class: 'crumb' }, pack
      ? 'Khan Academy practice sets need internet (practice there so your mastery points count). Articles marked “Read offline” and the quizzes below are saved on this device.'
      : 'Practice sets and articles open on Khan Academy (internet needed). Practice there so your mastery points count.'));
    if (!items.length) body.append(el('p', {}, 'This lesson has no practice set or article.'));
    items.forEach(it => {
      const off = pack && it.kind !== 'exercise' && Media.articleFor(l, it.title);
      body.append(el('div', { class: 'item' },
        el('span', { class: 'tag' }, it.kind === 'exercise' ? 'Practice' : 'Article'),
        el('span', { style: 'flex:1' }, it.title, it.kind === 'exercise' ? el('small', { class: 'sub' }, 'on Khan Academy, needs internet') : null),
        off ? el('a', { class: 'btn small primary', href: `#/res/${l.unit.n}/${off.id}` }, 'Read offline') : null,
        el('a', { class: 'btn small', href: KA + it.url, target: '_blank', rel: 'noopener' }, off ? 'Khan Academy ↗' : 'Open ↗')));
    });
    if (pack) Media.practiceExtras(l, body);
    window.scrollTo(0, 0);
    document.dispatchEvent(new CustomEvent('pagechange'));
  }

  // ---------- router ----------
  function route() {
    const h = location.hash.replace(/^#\/?/, '').split('/');
    App.route = location.hash || '#/';
    if (h[0] === 'lesson') lessonPage(h[1], h[2], h[3], h[4]);
    else if (h[0] === 'plan') { App.lesson = null; markSide('plan'); if (h[1] && App.unit(h[1])) Plan.unit(App.uid(h[1])); else Plan.all(h[1]); }
    else if (h[0] === 'unit' && window.Media) { App.lesson = null; markSide('unit-' + h[1]); Media.unitPage(App.uid(h[1])); }
    else if (h[0] === 'res' && window.Media) { App.lesson = null; markSide('unit-' + h[1]); Media.resourcePage(App.uid(h[1]), h[2]); }
    else home();
    document.dispatchEvent(new CustomEvent('routechange'));
    if ((h[0] !== 'lesson' && h[0] !== 'res') || (h[2] && h[2] !== 'guide')) document.dispatchEvent(new CustomEvent('pagechange'));
  }
  let scrollT;
  window.addEventListener('scroll', () => {
    clearTimeout(scrollT);
    scrollT = setTimeout(() => { if (App.lesson && !/\/(plan|videos|practice)(\/|$)/.test(location.hash)) store.set('scroll:' + App.lesson.key, Math.round(window.scrollY)); }, 400);
  }, { passive: true });

  // ---------- offline ----------
  const CACHE = 'precalc-files';
  const off = { total: 0, done: 0, running: false, error: null, manifest: null };
  App.offline = off;
  function chip() {
    const c = $('#netchip');
    const online = navigator.onLine;
    if (inClaude) { c.textContent = online ? 'claude.ai version' : 'Offline'; c.classList.toggle('off', !online); return; }
    let s = online ? 'Online' : 'Offline';
    if (off.running) s += ` · saving ${off.done}/${off.total}`;
    else if (off.total && off.done === off.total) s += ' · all saved ✓';
    else if (off.error) s += store.get('saved-ok', null) ? ' · update paused' : ' · save paused';
    c.textContent = s; c.classList.toggle('off', !online);
    const card = $('#offcard'); if (card) card.replaceWith(offlineCard());
  }
  function offlineCard() {
    const ok = off.total && off.done === off.total;
    const box = el('div', { class: 'notice', id: 'offcard' });
    if (!('serviceWorker' in navigator) || !window.caches) { box.append('This browser can’t save the app for offline use.'); return box; }
    box.append(el('b', {}, ok ? 'Saved for offline ✓ ' : 'Offline copy: '),
      ok ? `All ${off.total} files (guides, figures, animations, calculator) are on this device.`
        : off.running ? `Saving ${off.done} of ${off.total} files…` : off.error ? `Paused: ${off.error}. ${store.get('saved-ok', null) ? 'The version on this device still works offline. ' : ''}` : 'Not saved yet. ');
    if (!ok && !off.running) box.append(' ', el('button', { class: 'btn small', onclick: () => saveAll() }, 'Save everything for offline'));
    box.append(el('div', { class: 'crumb' }, 'On iPad, open the app from its Home Screen icon and save there: Safari and the Home Screen app keep separate copies.'));
    return box;
  }
  // The address may still hand out an old file for some minutes after an update. So every file is checked
  // against the list, and a new version is switched on only when all of it is here.
  const NEXT = 'precalc-next';
  const sum = async r => crypto.subtle ? [...new Uint8Array(await crypto.subtle.digest('SHA-1', await r.clone().arrayBuffer()))].map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 12) : null;
  const same = async (r, hash) => { const h = await sum(r); return h === null || h === hash; };
  let again = 0;
  async function saveAll() {
    if (off.running) return;
    clearTimeout(again);
    if (!navigator.onLine) {
      const ok = store.get('saved-ok', null);
      if (ok) { off.total = off.done = ok.total; off.error = null; } else off.error = 'no internet';
      chip(); return;
    }
    off.running = true; off.error = null; chip();
    // ask the browser not to clear the saved copy when space runs low
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}
    try {
      const m = await (await fetch('files.json?fresh=' + Date.now(), { cache: 'no-store' })).json();
      const have = store.get('saved-files', {}), before = store.get('saved-ok', null), checked = store.get('saved-checked', null) === m.version;
      const cache = await caches.open(CACHE), next = await caches.open(NEXT);
      off.total = m.files.length; off.done = 0;
      const todo = [];
      for (const [path, hash] of m.files) {
        const hit = have[path] === hash && await cache.match(path);
        if (hit && (checked || await same(hit, hash))) off.done++; else todo.push([path, hash, 'next/' + hash + '/' + path]);
      }
      chip();
      let i = 0, late = 0;
      const worker = async () => {
        while (i < todo.length) {
          const [path, hash, key] = todo[i++];
          if (!(before && await next.match(key))) { // not here yet from an earlier try
            // "fresh" makes the service worker go to the network instead of answering from the saved copy
            const r = await fetch(path + '?fresh=' + hash, { cache: 'reload' });
            if (!r.ok) throw new Error(path + ' ' + r.status);
            if (!await same(r, hash)) { late++; continue; }
            if (before) await next.put(key, r); else { await cache.put(path, r); have[path] = hash; }
          }
          off.done++;
          if (off.done % 20 === 0) { store.set('saved-files', have); chip(); }
        }
      };
      await Promise.all([worker(), worker(), worker(), worker()]);
      if (late) {
        store.set('saved-files', have);
        again = setTimeout(saveAll, 3 * 60e3);
        throw new Error('part of the new version has not arrived yet, trying again in 3 minutes');
      }
      if (before) for (const [path, hash, key] of todo) { await cache.put(path, await next.match(key)); have[path] = hash; }
      store.set('saved-files', have); store.set('saved-checked', m.version);
      store.set('saved-ok', { version: m.version, total: off.total });
      await caches.delete(NEXT);
      if (todo.length && before) toast('The app was updated. Close it and open it again to use the new version.', 6000);
    } catch (e) { off.error = e.message; }
    off.running = false; chip();
  }
  App.saveAll = saveAll;

  async function init() {
    $('#b-menu').addEventListener('click', () => {
      if (document.body.classList.contains('side-tucked')) { document.body.classList.remove('side-tucked', 'side-closed'); return; } // put away while Ask Claude is open
      if (window.innerWidth <= 1000) document.body.classList.toggle('side-open');
      else store.set('side-closed', document.body.classList.toggle('side-closed'));
    });
    document.body.classList.toggle('side-closed', !!store.get('side-closed', false)); // the menu stays the way you left it
    $('#netchip').addEventListener('click', () => { location.hash = '#/'; });
    window.addEventListener('online', () => { chip(); if (!inClaude) saveAll(); });
    window.addEventListener('offline', chip);
    try { await loadCourse(); } catch (e) { $('#page').textContent = 'Could not load the course list. Connect to the internet once to save the app.'; return; }
    if (window.Media) await Media.init();
    buildSide();
    App.refresh = () => { const y = window.scrollY; buildSide(); route(); if (!App.lesson) window.scrollTo(0, y); };
    window.addEventListener('hashchange', route);
    route();
    if (!inClaude && 'serviceWorker' in navigator) {
      try { await navigator.serviceWorker.register('sw.js'); } catch (e) { console.warn('sw', e); }
      // count what's already saved, then fetch anything missing
      setTimeout(saveAll, 1500);
    }
    chip();
  }
  document.addEventListener('DOMContentLoaded', init);
})();
