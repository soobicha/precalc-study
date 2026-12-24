// Lesson plans (data/plans.json, written in build/plans): the Plan tab of a lesson, the plan of a unit and the
// timetable for the whole course. Ticks, pace and route stay on this device.
(function () {
  'use strict';
  const { el, store } = App, KA = 'https://www.khanacademy.org';
  const Plan = window.Plan = { data: null };
  const get = key => Plan.data && Plan.data.lessons[key];
  // “Lesson 2.3” for a lesson of the same course, “Precalculus lesson 2.3” for one of another course
  const nl = (key, from) => App.pre(key) === App.pre(from) ? 'Lesson ' + key.replace(/^[a-z]/, '').replace('-', '.') : App.lessonName(key);
  const link = (key, sub) => `#/lesson/${key}/${sub}`;
  const ICON = { guide: '📖', video: '▶', practice: '✎', article: '📄', check: '✓?', quiz: '★', later: '↻' };
  const dur = m => m < 60 ? `${m} min` : `${Math.floor(m / 60)} h${m % 60 ? ` ${m % 60} min` : ''}`;
  const hours = m => m < 90 ? dur(Math.round(m)) : `${(m / 60).toFixed(1).replace(/\.0$/, '')} hours`;
  const count = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;

  // ---------- what is done ----------
  const marks = key => store.get('plan:' + key, {});
  const allDone = key => !!marks(key).all; // “whole lesson done” covers the sittings and the look back, not the quizzes
  // a video counts as done when the app has seen it watched, or when it was ticked here
  const isDone = (key, it) => { const d = marks(key); return !!((d.all && it.k !== 'quiz') || d[it.id] || (it.yt && store.get('vdone:' + it.yt, false))); };
  function mark(key, id, on, yt) {
    const d = marks(key); if (on) d[id] = 1; else delete d[id];
    store.set('plan:' + key, d); if (yt && !on) store.set('vdone:' + yt, false);
  }
  const route = () => store.get('planroute', 'full'), pace = () => store.get('planpace', 5);
  const wanted = it => route() === 'full' || !it.x;
  const laterItem = p => ({ id: 'later', k: 'later', t: 'Look back: Check yourself, the even-numbered questions', s: 'After the next two lessons, or about a week later. Try them before you open the guide.', m: p.later, x: 1, at: 'Check yourself' });
  const quizzes = p => p.quiz.filter(q => route() === 'full' || q.res === 'test');
  const every = p => [...p.sit.flat(), ...quizzes(p), laterItem(p)].filter(wanted);
  const left = key => every(get(key)).filter(i => !isDone(key, i)).reduce((a, i) => a + i.m, 0);
  const total = key => every(get(key)).reduce((a, i) => a + i.m, 0);
  const open = key => get(key).sit.flat().filter(i => wanted(i) && !isDone(key, i)); // what is left of the sittings
  function clear(key) { const p = get(key), d = {}; p.quiz.forEach(z => { if (isDone(key, z)) d[z.id] = 1; }); store.set('plan:' + key, d); p.sit.flat().forEach(i => i.yt && store.set('vdone:' + i.yt, false)); }

  // ---------- one line of a plan ----------
  function where(l, it) {
    if (it.k === 'video') return { href: link(l.key, 'videos/' + it.yt) };
    if (it.k === 'practice') return { href: KA + it.url, out: 1 };
    if (it.k === 'article') { const off = window.Media && Media.has(l.unit.n) && Media.articleFor(l, it.t); return off ? { href: `#/res/${l.unit.n}/${off.id}` } : { href: KA + it.url, out: 1 }; }
    if (it.k === 'quiz') return window.Media && Media.has(l.unit.n) ? { href: `#/res/${l.unit.n}/${it.res}` } : null;
    return { href: link(l.key, 'guide/' + encodeURIComponent(it.at)) };
  }
  function row(l, it, changed) {
    const done = isDone(l.key, it), w = where(l, it);
    const name = { video: `Video ${it.n}: `, practice: 'Practice: ', article: 'Article: ' }[it.k] || '';
    const tick = el('button', { class: 'tick' + (done ? ' on' : ''), role: 'checkbox', 'aria-checked': String(done), 'aria-label': 'Done: ' + name + it.t, onclick: () => {
      const on = !isDone(l.key, it);
      if (!on && allDone(l.key)) { const p = get(l.key), d = {}; [...p.sit.flat(), laterItem(p)].forEach(i => { d[i.id] = 1; }); p.quiz.forEach(i => { if (isDone(l.key, i)) d[i.id] = 1; }); store.set('plan:' + l.key, d); }
      mark(l.key, it.id, on, it.yt); changed();
    } }, done ? '✓' : '');
    const title = name + it.t;
    return el('div', { class: 'prow' + (done ? ' done' : '') + (it.x ? ' extra' : ''), 'data-id': it.id }, tick,
      el('span', { class: 'pic', 'aria-hidden': 'true' }, ICON[it.k]),
      el('span', { class: 'ptxt' }, w ? el('a', { href: w.href, ...(w.out ? { target: '_blank', rel: 'noopener' } : {}) }, title, w.out ? ' ↗' : '') : title,
        it.bg ? el('span', { class: 'ptag' }, 'skip if the warm-up was easy') : it.x && it.k !== 'later' ? el('span', { class: 'ptag' }, 'extra') : null,
        it.s ? el('small', {}, it.s) : null),
      el('span', { class: 'pmin' }, `${it.m} min`));
  }

  // ---------- the Plan tab of a lesson ----------
  Plan.lesson = function (l, body) {
    const p = get(l.key);
    if (!p) { body.append(el('p', { class: 'crumb' }, 'The plan is not saved on this device yet. Open the app once with internet.')); return; }
    const box = el('div', { class: 'plan' }); body.append(box);
    const draw = () => {
      const n = p.sit.length, lt = left(l.key), items = p.sit.flat();
      box.innerHTML = '';
      box.append(el('p', { class: 'psum' }, el('b', {}, `${count(n, 'sitting')}, about ${dur(p.m)}`), p.short < p.m ? ` (${dur(p.short)} without the extras)` : '', '. ',
        lt ? `${items.filter(i => isDone(l.key, i)).length} of ${items.length} steps done, about ${dur(lt)} left with the quizzes and the look back.` : 'All done ✓'));
      box.append(el('h2', {}, 'After this lesson you can'), el('ul', {}, ...p.can.map(c => el('li', {}, c + '.'))));
      if (p.need.length) box.append(el('h2', {}, 'What you need before'), el('ul', {}, ...p.need.map(x => el('li', {}, x.t + '.', ...x.k.map(k => [' ', el('a', { href: link(k, 'plan') }, nl(k, l.key))]).flat()))));
      p.sit.forEach((s, i) => box.append(el('h2', {}, n > 1 ? `Sitting ${i + 1}` : 'The sitting', el('small', {}, ` about ${dur(s.reduce((a, x) => a + x.m, 0))}`)), el('div', { class: 'prows' }, ...s.map(it => row(l, it, draw)))));
      box.append(el('blockquote', {}, el('p', {}, el('b', {}, 'Watch out: '), p.slip)));
      box.append(el('h2', {}, 'How you know that you have it'), el('p', {}, 'You have it when ' + p.done), el('p', { class: 'crumb' }, 'Practice sets: go on with 80% or more. With less, open the step of the guide again and try the set once more tomorrow.'));
      const after = [...p.quiz, laterItem(p)];
      box.append(el('h2', {}, 'Afterwards'), el('div', { class: 'prows' }, ...after.map(it => row(l, it, draw))));
      if (p.quiz.length && !(window.Media && Media.has(l.unit.n))) box.append(el('p', { class: 'crumb' }, App.inClaude ? 'The quizzes are in the unit packs, which only the website version can open. Khan Academy has its own quizzes for this unit, too.' : `The quizzes are in the pack of this unit (import it on the home page). Khan Academy has its own quizzes for this unit, too.`));
      box.append(el('div', { class: 'pbtns', 'data-noink': '' },
        el('button', { class: 'btn small', onclick: () => { mark(l.key, 'all', !allDone(l.key)); draw(); } }, allDone(l.key) ? 'Take back “whole lesson done”' : '✓ Mark the whole lesson as done'),
        el('a', { class: 'btn small', href: `#/plan/${l.unit.n}` }, `Plan and timetable of unit ${l.unit.no}`)));
      document.dispatchEvent(new CustomEvent('pagechange'));
    };
    draw(); window.scrollTo(0, 0);
  };

  // ---------- timetable ----------
  // Every sitting that is still open, in order; the look back of a lesson comes after the next two lessons (or before the unit test).
  function queue(units) {
    const q = [];
    for (const u of units) {
      const ls = u.lessons.filter(l => get(l.key)), back = [];
      const put = (l, name, items) => { const it = items.filter(i => wanted(i) && !isDone(l.key, i)); if (it.length) q.push({ u, l, name, test: items[0].k === 'quiz', m: it.reduce((a, i) => a + i.m, 0) }); };
      ls.forEach((l, i) => {
        const p = get(l.key), n = p.sit.length;
        while (back.length > 2) { const b = back.shift(); put(b, 'look back', [laterItem(get(b.key))]); }
        p.sit.forEach((s, k) => put(l, n > 1 ? `sitting ${k + 1} of ${n}` : '', s));
        back.push(l);
        quizzes(p).forEach(z => { if (z.res === 'test') while (back.length) { const b = back.shift(); put(b, 'look back', [laterItem(get(b.key))]); } put(l, z.t, [z]); });
      });
      while (back.length) { const b = back.shift(); put(b, 'look back', [laterItem(get(b.key))]); }   // a unit without a test
    }
    return q;
  }
  // fills weeks of `pace` hours, starting today; a sitting is never split
  function weeks(q) {
    const cap = pace() * 60, w = []; let cur = null;
    for (const s of q) { if (!cur || (cur.m && cur.m + s.m > cap + 15)) { cur = { m: 0, s: [] }; w.push(cur); } cur.s.push(s); cur.m += s.m; }
    return w;
  }
  const day = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return d; };
  const fmt = (d, y) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', ...(y ? { year: 'numeric' } : {}) });

  function controls(redraw) {
    const h = pace(), r = route();
    const step = d => { store.set('planpace', Math.max(1, Math.min(30, h + d))); redraw(); };
    const R = (id, t) => el('button', { class: 'btn small' + (r === id ? ' on' : ''), 'aria-pressed': String(r === id), onclick: () => { store.set('planroute', id); redraw(); } }, t);
    return el('div', { class: 'pctl' }, el('span', { class: 'grp' }, el('button', { class: 'btn small', 'aria-label': 'One hour less', onclick: () => step(-1) }, '−'), el('b', {}, count(h, 'hour') + ' a week'), el('button', { class: 'btn small', 'aria-label': 'One hour more', onclick: () => step(1) }, '+')),
      el('span', { class: 'grp' }, R('full', 'Everything'), R('short', 'Short route')));
  }
  const routeNote = () => route() === 'full' ? 'Everything: all steps, videos, practice sets, quizzes and look backs.' : 'Short route: without background steps, extra videos, articles, the smaller quizzes and the look backs. The practice sets and the unit test stay.';

  Plan.unit = function (n) {
    const u = App.unit(n), U = Plan.data && Plan.data.units[n], page = document.querySelector('#page');
    if (!u || !U) return Plan.all();
    document.querySelector('#title').textContent = `${App.unitName(u)} · lesson plans`;
    const draw = () => {
      const y = window.scrollY; page.innerHTML = '';
      const box = el('div', { class: 'plan', 'data-noink': '' }); page.append(box);
      const tot = u.lessons.reduce((a, l) => a + total(l.key), 0), lt = u.lessons.reduce((a, l) => a + left(l.key), 0), W = weeks(queue([u]));
      box.append(el('div', { class: 'crumb' }, el('a', { href: '#/plan/' + u.course }, `All lesson plans of ${App.courseOf(u).name}`)), el('h1', {}, `${App.unitName(u)}: ${u.title}`), el('p', { class: 'subtitle' }, U.about),
        el('p', {}, el('b', {}, 'Where you will use it. '), U.use), el('p', {}, el('b', {}, 'How to go about it. '), U.care), controls(draw), el('p', { class: 'crumb' }, routeNote()),
        el('p', { class: 'psum' }, el('b', {}, `${u.lessons.length} lessons, about ${hours(tot)}.`), lt ? ` ${hours(lt)} left: ${count(W.length, 'week')}, until about ${fmt(day(W.length * 7 - 1), true)} if you start today.` : ' All done ✓'),
        el('h2', {}, 'Lessons'));
      u.lessons.forEach(l => {
        const p = get(l.key), its = p.sit.flat().filter(wanted), op = open(l.key), r = op.reduce((a, i) => a + i.m, 0), done = !op.length;
        box.append(el('div', { class: 'prow' + (done ? ' done' : ''), 'data-lesson': l.key },
          el('button', { class: 'tick' + (done ? ' on' : ''), role: 'checkbox', 'aria-checked': String(done), 'aria-label': `Done: lesson ${l.n}`, onclick: () => { if (done) clear(l.key); else mark(l.key, 'all', true); draw(); } }, done ? '✓' : ''),
          el('span', { class: 'ptxt' }, el('a', { href: link(l.key, 'plan') }, `${l.n}. ${l.title}`), el('small', {}, p.can[0] + '. ' + (!done && op.length < its.length ? `${dur(r)} left.` : ''))),
          el('span', { class: 'pmin' }, `${count(p.sit.length, 'sitting')} · ${dur(its.reduce((a, i) => a + i.m, 0))}`)));
        quizzes(p).forEach(z => box.append(row(l, z, draw)));
      });
      if (W.length) {
        box.append(el('h2', {}, 'Timetable'));
        W.forEach((w, i) => box.append(el('div', { class: 'pweek' }, el('b', {}, `Week ${i + 1}`), el('small', {}, `${fmt(day(i * 7))} to ${fmt(day(i * 7 + 6))} · ${dur(w.m)}`),
          el('ul', {}, ...w.s.map(s => el('li', {}, s.test ? el('a', { href: link(s.l.key, 'plan') }, s.name) : [el('a', { href: link(s.l.key, 'plan') }, `Lesson ${s.l.n}`), s.name ? `, ${s.name}` : `, ${s.l.title}`], el('small', {}, ` ${dur(s.m)}`)))))));
      }
      const us = App.unitsOf(u.course), i = us.indexOf(u), a = us[i - 1], b = us[i + 1];
      box.append(el('div', { class: 'pn' }, a ? el('a', { class: 'btn', href: `#/plan/${a.n}` }, `← Unit ${a.no}`) : el('span'), b ? el('a', { class: 'btn', href: `#/plan/${b.n}` }, `Unit ${b.no} →`) : el('span')));
      window.scrollTo(0, y);
    };
    window.scrollTo(0, 0); draw(); window.scrollTo(0, 0);
  };

  const ORDER = {
    precalc: 'The units are in Khan Academy’s order. You can move units 4, 5 and 8, because they do not need the unit right before them. Unit 7 needs unit 6, lesson 9.3 needs combinations from lesson 8.4, and unit 10 uses units 1, 2 and 4.',
    calc1: 'The units are in Khan Academy’s order, and here the order matters: units 2 and 3 give the rules for derivatives, units 4 and 5 use them, unit 6 runs them backwards, and units 7 and 8 use unit 6. Unit 1 goes through limits a second time, one level deeper than unit 10 of Precalculus. If that unit is still fresh, take the short route through unit 1.',
    calc2: 'The units are in Khan Academy’s order. Units 1, 3 and 4 go through things from Calculus 1 a second time, one level deeper. If Calculus 1 is still fresh, take the short route there. Do units 1 and 2 first, because all the others use their integrals. Units 5 and 6 are new. They do not need each other, so you can swap them, but unit 5 uses arc length from unit 4, and unit 6 uses improper integrals from unit 2.',
    calc3: 'The units are in Khan Academy’s order, and here the order matters: unit 2 gives the derivatives, unit 3 uses them to find highest and lowest points, unit 4 builds the integrals, and unit 5 joins both. For machine learning, units 1 to 3 are the heart of the course, above all the gradient, the multivariable chain rule and gradient descent. If time is short, take the short route through units 4 and 5.',
  };
  Plan.all = function (id) {
    const C = App.courses.find(c => c.id === id) || App.courses[0];
    const page = document.querySelector('#page'); document.querySelector('#title').textContent = `Lesson plans · ${C.name}`;
    const draw = () => {
      const y = window.scrollY; page.innerHTML = ''; const box = el('div', { class: 'plan', 'data-noink': '' }); page.append(box);
      box.append(el('h1', {}, `Lesson plans: ${C.name}`), el('div', { class: 'jump' }, ...App.courses.filter(c => App.unitsOf(c.id).length).map(c => el('a', { class: 'btn small' + (c === C ? ' on' : ''), href: '#/plan/' + c.id }, c.name))));
      if (!Plan.data) { box.append(el('p', { class: 'crumb' }, 'The plans are not saved on this device yet. Open the app once with internet.')); return; }
      // a course comes after what is left of the courses before it
      const before = App.courses.slice(0, App.courses.indexOf(C)).filter(c => App.unitsOf(c.id).some(u => u.lessons.some(l => left(l.key))));
      const wait = before.reduce((a, c) => a + weeks(queue(App.unitsOf(c.id))).length, 0);
      const us = App.unitsOf(C.id), W = weeks(queue(us)), lt = us.reduce((a, u) => a + u.lessons.reduce((b, l) => b + left(l.key), 0), 0);
      const ends = {}; W.forEach((w, i) => w.s.forEach(s => { ends[s.u.n] = i + wait; }));
      box.append(el('p', { class: 'subtitle' }, `A plan for each of the ${us.reduce((a, u) => a + u.lessons.length, 0)} lessons: what to do in which order, how long it takes, and how you know that you have it.`), controls(draw), el('p', { class: 'crumb' }, routeNote()),
        el('p', { class: 'psum' }, lt ? [el('b', {}, `${hours(lt)} left.`), ` At ${count(pace(), 'hour')} a week that is ${count(W.length, 'week')}, ${wait ? `from about ${fmt(day(wait * 7), true)} (when what is left of ${before.map(c => c.name).join(', ').replace(/, (?=[^,]*$)/, ' and ')} is done) ` : ''}until about ${fmt(day((wait + W.length) * 7 - 1), true)}.`] : 'All done ✓'));
      us.forEach(u => {
        const t = u.lessons.reduce((a, l) => a + total(l.key), 0), r = u.lessons.reduce((a, l) => a + left(l.key), 0), d = u.lessons.filter(l => !open(l.key).length).length;
        box.append(el('div', { class: 'prow' + (r ? '' : ' done'), 'data-unit': u.n }, el('span', { class: 'ptxt' }, el('a', { href: `#/plan/${u.n}` }, `Unit ${u.no}: ${u.title}`), el('small', {}, `${d} of ${u.lessons.length} lessons done · about ${hours(t)}`), el('span', { class: 'pbar' }, el('i', { style: `width:${Math.round(100 * (1 - r / t))}%` }))),
          el('span', { class: 'pmin' }, r ? `until ${fmt(day(ends[u.n] * 7 + 6), true)}` : 'done ✓')));
      });
      box.append(el('h2', {}, 'How a plan works'), el('ul', {},
        el('li', {}, 'Start with the warm-up. If it was easy, skip the background steps.'),
        el('li', {}, 'Read a step first, then watch the video that belongs to it. The plan lists them in that order.'),
        el('li', {}, 'Go on with 80% or more in a practice set. With less, open the step again and try the set once more tomorrow.'),
        el('li', {}, 'Do the odd-numbered questions of Check yourself now and the even ones about a week later. That week in between is what makes it stick.'),
        el('li', {}, 'Tick what you have finished. The dates move with you.')),
      el('h2', {}, 'The order'), el('p', {}, ORDER[C.id]),
      el('p', { class: 'crumb' }, 'The times are estimates from the length of the guides, the real length of the videos and 12 minutes for a practice set. Nobody has measured them on you, so change the hours a week until the dates look right.'));
      window.scrollTo(0, y);
    };
    window.scrollTo(0, 0); draw(); window.scrollTo(0, 0);
  };
  Plan._ = { queue, weeks, left, total, isDone, get };
})();
