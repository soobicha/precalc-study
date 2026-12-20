// Ask Claude panel. Two ways to ask:
//  1. "Ask in Claude": opens claude.ai (or the Claude app) with the question and lesson filled in.
//  2. "Ask here": answers inside this app, only if you add your own Anthropic API key (Settings below).
// Offline, questions are saved and listed until you are back online.
(function () {
  'use strict';
  const { el, store, toast, draggable } = App;
  const panel = document.getElementById('ask');
  let busy = false;

  panel.append(el('div', { class: 'ph' }, el('b', {}, 'Ask Claude'), el('button', { class: 'btn small', onclick: () => toggle(false) }, '✕')));
  const pb = el('div', { class: 'pb' }); panel.append(pb);
  draggable(panel);

  const ctxLine = el('div', { class: 'ctx' });
  const q = el('textarea', { placeholder: 'What are you stuck on? e.g. “Why is cos(π − θ) negative?”' });
  const incl = el('input', { type: 'checkbox', id: 'ask-incl' }); incl.checked = store.get('ask-incl', true);
  incl.addEventListener('change', () => store.set('ask-incl', incl.checked));
  const hintMode = el('select', { class: 'btn small' }, el('option', { value: 'hint' }, 'Hints first'), el('option', { value: 'full' }, 'Full worked answer'));
  hintMode.value = store.get('ask-mode', 'hint'); hintMode.addEventListener('change', () => store.set('ask-mode', hintMode.value));
  const btnHere = el('button', { class: 'btn primary', onclick: askHere }, 'Ask here');
  // a real link: window.open is blocked inside claude.ai pages
  const btnOut = el('a', { class: 'btn', href: 'https://claude.ai/new', target: '_blank', rel: 'noopener', onclick: askOut }, 'Ask in Claude ↗');
  const inClaude = App.inClaude;
  const btnCopy = el('button', { class: 'btn', onclick: copyQ }, 'Copy');
  const status = el('div', { class: 'ctx' });
  const queueBox = el('div', { class: 'queue' });
  const chat = el('div', { class: 'chat' });
  const keyIn = el('input', { type: 'password', placeholder: 'sk-ant-…', autocomplete: 'off' });
  keyIn.value = store.get('ask-key', '');
  // A few words about the learner, kept only on this device (never in the app's public files).
  const aboutIn = el('textarea', { placeholder: 'e.g. Returning to math after many years; I mix up SOH and CAH.', style: 'min-height:60px' });
  aboutIn.value = store.get('ask-about', window.LEARNER_PROFILE || '');
  aboutIn.addEventListener('change', () => { store.set('ask-about', aboutIn.value.trim()); toast('Saved on this device'); });
  const keyPart = el('div', {},
    el('p', {}, 'To get answers right here, paste an Anthropic API key (from platform.claude.com, billed per use, separate from a Claude subscription). It is stored only in this browser on this device. Without a key, “Ask in Claude” opens claude.ai or the Claude app with your question filled in.'),
    keyIn,
    el('div', { class: 'row' },
      el('button', { class: 'btn small', onclick: () => { store.set('ask-key', keyIn.value.trim()); toast(keyIn.value.trim() ? 'Key saved on this device' : 'Key removed'); refresh(); } }, 'Save key'),
      el('button', { class: 'btn small', onclick: () => { keyIn.value = ''; store.set('ask-key', ''); toast('Key removed'); refresh(); } }, 'Remove key')));
  const set = el('details', { class: 'set' }, el('summary', {}, 'Settings'),
    el('p', { style: 'margin-bottom:4px' }, el('b', {}, 'About you'), ' (optional, helps Claude pitch its answers; stays on this device):'), aboutIn,
    keyPart);
  pb.append(ctxLine, q,
    el('label', { class: 'ctx', for: 'ask-incl' }, incl, ' Include the guide section I’m reading'),
    el('div', { class: 'row' }, btnHere, btnOut, btnCopy, hintMode),
    status, queueBox,
    el('div', { class: 'row' }, el('button', { class: 'btn small', onclick: newChat }, 'New conversation')),
    chat, set);

  // ---- context from the page ----
  function currentSection() {
    const g = document.querySelector('.guide'); if (!g) return null;
    const hs = [...g.querySelectorAll('h2')];
    let h = null;
    for (const x of hs) { if (x.getBoundingClientRect().top < 160) h = x; else break; }
    if (!h) h = hs[0];
    if (!h) return null;
    let text = '', n = h.nextElementSibling;
    while (n && n.tagName !== 'H2' && text.length < 7000) {
      if (n.classList.contains('anim')) text += '[animation: ' + (n.dataset.title || '') + ']\n';
      else if (n.tagName === 'FIGURE') text += '[figure: ' + (n.querySelector('img')?.alt || '') + ']\n';
      else {
        const c = n.cloneNode(true);
        c.querySelectorAll('.katex').forEach(k => { const a = k.querySelector('annotation'); k.replaceWith(a ? ' $' + a.textContent + '$ ' : k.textContent); });
        text += c.textContent.trim() + '\n';
      }
      n = n.nextElementSibling;
    }
    return { title: h.textContent.trim(), text: text.slice(0, 7000) };
  }
  function context() {
    const l = App.lesson;
    if (!l) return { label: 'Khan Academy Precalculus', short: 'I am studying Khan Academy Precalculus.', sec: null };
    const sec = currentSection();
    const tab = /\/videos(\/|$)/.test(location.hash) ? 'videos' : /\/practice(\/|$)/.test(location.hash) ? 'practice' : 'guide';
    const where = `Khan Academy Precalculus, unit ${l.unit.n} (${l.unit.title}), lesson ${l.n} (${l.title})`;
    return {
      label: `Unit ${l.unit.n} · Lesson ${l.n}: ${l.title}` + (sec && tab === 'guide' ? ` · ${sec.title}` : ''),
      short: `I'm studying ${where}` + (sec && tab === 'guide' ? `, reading "${sec.title}" in my study guide` : '') + '.',
      sec: tab === 'guide' ? sec : null,
    };
  }
  function refresh() {
    const c = context(); ctxLine.textContent = 'About: ' + c.label;
    const hasKey = inClaude || !!store.get('ask-key', '');
    keyPart.classList.toggle('hidden', inClaude);
    btnHere.classList.toggle('hidden', !hasKey);
    btnOut.classList.toggle('primary', !hasKey);
    status.textContent = navigator.onLine ? '' : 'You’re offline. Questions you ask are saved here and you can send them when you’re back online.';
    renderQueue(); loadChat();
  }

  // ---- offline queue ----
  function queue() { return store.get('ask-queue', []); }
  function enqueue(text, c) {
    const qq = queue(); qq.push({ text, ctx: c.short, label: c.label, sec: c.sec, at: Date.now() }); store.set('ask-queue', qq);
    q.value = ''; toast('Saved. You can send it when you’re back online.'); renderQueue();
  }
  function renderQueue() {
    const qq = queue(); queueBox.innerHTML = '';
    if (!qq.length) return;
    queueBox.append(el('b', {}, `Saved questions (${qq.length})`));
    qq.forEach((it, i) => queueBox.append(el('div', {},
      el('div', { class: 'ctx' }, it.label), it.text,
      el('div', { class: 'row' },
        el('button', { class: 'btn small', disabled: navigator.onLine ? null : '', onclick: () => { openClaude(it.text, it.ctx); drop(i); } }, 'Ask in Claude ↗'),
        (inClaude || store.get('ask-key', '')) ? el('button', { class: 'btn small', disabled: navigator.onLine ? null : '', onclick: () => { drop(i); sendHere(it.text, it); } }, 'Ask here') : null,
        el('button', { class: 'btn small', onclick: () => drop(i) }, 'Delete')))));
  }
  function drop(i) { const qq = queue(); qq.splice(i, 1); store.set('ask-queue', qq); renderQueue(); }

  // ---- ask in claude.ai ----
  function promptText(text, ctxShort) {
    const mode = hintMode.value === 'hint' ? 'Please give me a hint or the next step first, not the whole answer, unless I ask.' : 'Please show the full worked solution step by step.';
    return `${ctxShort} ${mode}\n\n${text}`;
  }
  const claudeURL = (text, ctxShort) => 'https://claude.ai/new?q=' + encodeURIComponent(promptText(text, ctxShort).slice(0, 6000));
  function openClaude(text, ctxShort) {
    const a = el('a', { href: claudeURL(text, ctxShort), target: '_blank', rel: 'noopener' });
    document.body.append(a); a.click(); a.remove();
  }
  function syncLink() { const t = q.value.trim(); btnOut.href = t ? claudeURL(t, context().short) : 'https://claude.ai/new'; }
  function askOut(e) {
    const t = q.value.trim(); if (!t) { e.preventDefault(); q.focus(); return; }
    const c = context();
    if (!navigator.onLine) { e.preventDefault(); return enqueue(t, c); }
    btnOut.href = claudeURL(t, c.short); // the link itself opens Claude
    setTimeout(() => { q.value = ''; }, 0);
  }
  q.addEventListener('input', syncLink);
  async function copyQ() {
    const t = q.value.trim(); if (!t) return;
    const c = context();
    try { await navigator.clipboard.writeText(promptText(t, c.short)); toast('Copied with the lesson details'); } catch (e) { toast('Could not copy'); }
  }

  // ---- ask here (API key) ----
  // Conversations are kept per lesson in IndexedDB (they include the guide text, so they get big).
  function convKey() { return 'ask-chat:' + (App.lesson ? App.lesson.key : 'home'); }
  let chatKey = null, chatHist = [];
  async function loadChat() {
    const k = convKey(); chatKey = k; chatHist = [];
    await window.KV.ready;
    const h = await window.KV.get(k, []);
    if (chatKey !== k) return;
    chatHist = h || [];
    if (chatHist.length && !(window.marked && window.DOMPurify)) await loadLibs(true).catch(() => {});
    if (chatKey === k) renderChat();
  }
  const saveChat = (k, h) => window.KV.set(k, h).catch(e => toast('Could not save this conversation on the device (' + (e && e.name || 'storage') + ').', 5000));
  function newChat() { chatHist = []; saveChat(chatKey || convKey(), []); renderChat(); }
  // Claude's answers are shown with their formatting, but never as page code: the markdown is turned into HTML,
  // cleaned by DOMPurify, typeset with KaTeX, and placed in a shadow root so it cannot restyle the app.
  const MSG_CSS = ':host{display:block;color:inherit;font:inherit}p{margin:6px 0}ul,ol{margin:6px 0;padding-left:22px}' +
    'pre,code{font-family:ui-monospace,Menlo,monospace;font-size:.92em}pre{overflow-x:auto;background:rgba(127,127,127,.12);padding:6px 8px;border-radius:8px}' +
    'a{color:inherit;text-decoration:underline}table{border-collapse:collapse}td,th{border:1px solid rgba(127,127,127,.4);padding:2px 6px}' +
    'h1,h2,h3,h4{font-size:1.05em;margin:8px 0 4px}blockquote{margin:6px 0;padding-left:10px;border-left:3px solid rgba(127,127,127,.4)}' +
    '.katex-display{overflow-x:auto;overflow-y:hidden;padding:2px 0}';
  const PURIFY = { FORBID_TAGS: ['style', 'form', 'input', 'button', 'select', 'option', 'textarea', 'img', 'video', 'audio', 'source', 'picture', 'svg', 'math'],
    FORBID_ATTR: ['style', 'color', 'bgcolor', 'class', 'id', 'src', 'srcset'], RETURN_DOM_FRAGMENT: true };
  function renderMd(s) {
    const box = el('div', { class: 'msg a' });
    if (!window.marked || !window.DOMPurify) { box.textContent = s; return box; }
    if (!window.marked.__safe) { // HTML the answer contains is shown as plain text; pictures become links; ticks become ☑/☐
      const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
      window.marked.use({ renderer: {
        html(tok) { return esc(typeof tok === 'string' ? tok : tok.text); },
        image(tok) { const h = tok.href || '', t = tok.text || 'picture'; return /^https:\/\//i.test(h) ? `<a href="${esc(h)}">${esc(t)}</a>` : esc(t); },
        checkbox(tok) { return (tok && tok.checked ? '☑' : '☐') + ' '; },
      } });
      window.marked.__safe = true;
    }
    // keep math away from the markdown parser
    const maths = [];
    const keep = (src, disp, body) => { maths.push({ src, disp, body }); return `@@M${maths.length - 1}@@`; };
    const t = s.replace(/\$\$([\s\S]+?)\$\$/g, (m, b) => keep(m, true, b)).replace(/\\\[([\s\S]+?)\\\]/g, (m, b) => keep(m, true, b))
      .replace(/\\\(([\s\S]+?)\\\)/g, (m, b) => keep(m, false, b)).replace(/\$([^$\n]+?)\$/g, (m, b) => keep(m, false, b));
    const frag = window.DOMPurify.sanitize(window.marked.parse(t), PURIFY);
    frag.querySelectorAll('a').forEach(a => {
      if (!/^https:\/\//i.test(a.getAttribute('href') || '')) a.removeAttribute('href');
      else { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
    });
    // put the math back: only into text, typeset by KaTeX (which builds its own markup from the TeX)
    const restore = str => str.replace(/@@M(\d+)@@/g, (m, i) => maths[+i] ? maths[+i].src : m);
    frag.querySelectorAll('*').forEach(n => [...n.attributes].forEach(at => { if (/@@M\d+@@/.test(at.value)) n.setAttribute(at.name, restore(at.value)); }));
    const walker = document.createTreeWalker(frag, NodeFilter.SHOW_TEXT), texts = [];
    while (walker.nextNode()) if (/@@M\d+@@/.test(walker.currentNode.nodeValue)) texts.push(walker.currentNode);
    texts.forEach(tn => {
      const parts = tn.nodeValue.split(/(@@M\d+@@)/), out = document.createDocumentFragment();
      const inCode = tn.parentNode && tn.parentNode.closest && tn.parentNode.closest('code,pre');
      parts.forEach(part => {
        const m = /^@@M(\d+)@@$/.exec(part), mm = m && maths[+m[1]];
        if (!mm) { if (part) out.append(document.createTextNode(part)); return; }
        if (inCode || !window.katex) { out.append(document.createTextNode(mm.src)); return; }
        const span = document.createElement('span');
        try { window.katex.render(mm.body, span, { displayMode: mm.disp, throwOnError: false, trust: false }); } catch (e) { span.textContent = mm.src; }
        out.append(span);
      });
      tn.replaceWith(out);
    });
    const host = el('div', { class: 'md' }), root = host.attachShadow({ mode: 'open' });
    const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = 'vendor/katex/katex.min.css';
    const st = document.createElement('style'); st.textContent = MSG_CSS;
    root.append(css, st, frag);
    box.append(host);
    return box;
  }
  function renderChat() {
    chat.innerHTML = '';
    chatHist.forEach(m => chat.append(m.role === 'user' ? el('div', { class: 'msg u' }, m.show || m.content) : renderMd(m.content)));
  }
  // each script is loaded once; the API client only when it is needed
  const scripts = {};
  function loadScript(src) {
    if (!scripts[src]) scripts[src] = new Promise((res, rej) => {
      const s = document.createElement('script'); s.src = src; s.onload = res;
      s.onerror = () => { delete scripts[src]; s.remove(); rej(new Error('could not load ' + src)); };
      document.head.append(s);
    });
    return scripts[src];
  }
  function loadLibs(noSdk) {
    return Promise.all([...(noSdk || inClaude ? [] : ['vendor/claude-sdk.js']), 'vendor/marked.min.js', 'vendor/purify.min.js', 'vendor/katex/katex.min.js'].map(loadScript));
  }
  function askHere() {
    const t = q.value.trim(); if (!t) { q.focus(); return; }
    const c = context();
    if (!navigator.onLine) return enqueue(t, c);
    q.value = '';
    sendHere(t, { ctx: c.short, sec: incl.checked ? c.sec : null });
  }
  async function sendHere(text, c) {
    if (busy) { toast('Wait for the current answer to finish'); return; }
    const key = store.get('ask-key', '');
    if (!inClaude && !key) { toast('Add an API key in Settings first'); return; }
    busy = true; btnHere.disabled = true;
    if (chatKey !== convKey()) await loadChat();
    const key0 = chatKey, hist = chatHist;
    const here = () => chatKey === key0; // still looking at the same lesson's conversation?
    const content = (c.sec ? `[The guide section I'm reading, "${c.sec.title}":]\n${c.sec.text}\n\n` : '') + `${c.ctx}\n\n${text}`;
    hist.push({ role: 'user', content, show: text });
    saveChat(key0, hist); renderChat();
    let node = renderMd('…'); chat.append(node); node.scrollIntoView({ block: 'nearest' });
    // show the answer as it streams, redrawn at most every 80 ms
    let paintT = null;
    const paint = () => { paintT = null; if (!here()) return; const n = renderMd(acc); node.replaceWith(n); node = n; };
    const onDelta = () => { if (!paintT) paintT = setTimeout(paint, 80); };
    const about = store.get('ask-about', window.LEARNER_PROFILE || '').trim();
    const system = 'You are a patient precalculus tutor for an adult learner who is working through Khan Academy Precalculus with from-scratch study guides. ' +
      (about ? 'What the learner says about themselves: ' + about + ' ' : '') +
      'Explain in plain words, define any new symbol or term right where you use it, and give a small worked numeric example after any definition. ' +
      'Watch for the common slips: distributing a minus sign, exponent rules, π versus degrees, and SOH versus CAH. ' +
      (hintMode.value === 'hint' ? 'Give a hint or the next step first rather than the full answer, unless they ask for the whole solution. ' : 'Give the full worked solution step by step. ') +
      'Write math in LaTeX between $...$ (inline) or $$...$$ (display). Keep answers short enough to read on an iPad.';
    let acc = '';
    try {
      if (inClaude) {
        await loadLibs(true);
        const sample = await window.claude.use('sample');
        if (!sample) throw new Error('Asking Claude is not available in this view');
        // sample() keeps no memory: send the instructions and the whole conversation each time
        const msgs = hist.map((m, i) => ({ role: m.role, content: i === 0 ? system + '\n\n' + m.content : m.content }));
        const r = await sample(msgs, { cache: false, onText: ({ text }) => { acc = text; onDelta(); } });
        acc = r.text;
        if (r.truncated) acc += '\n\n_(answer cut short)_';
      } else {
      await loadLibs();
      const r = await window.askClaudeAPI({
        apiKey: key, system,
        messages: hist.map(m => ({ role: m.role, content: m.content })),
        onText: d => { acc += d; onDelta(); },
      });
      if (r.stopReason === 'refusal') acc += '\n\n_(Claude declined to answer this one.)_';
      }
      clearTimeout(paintT);
      hist.push({ role: 'assistant', content: acc || '(no answer)' });
      saveChat(key0, hist);
    } catch (e) {
      clearTimeout(paintT);
      hist.pop(); saveChat(key0, hist);
      const msg = e && e.code === 'not_granted' ? 'Claude wasn’t allowed to answer in this page.' : e && e.code === 'rate_limited' ? 'Too many questions right now. Try again in a minute.' : e && e.status === 401 ? 'The API key was not accepted. Check it in Settings.' : e && e.status === 429 ? 'Too many requests right now. Try again in a minute.' : 'Could not reach Claude: ' + (e && e.message || e);
      toast(msg, 5000); if (here()) q.value = text;
    }
    busy = false; btnHere.disabled = false; if (here()) renderChat();
  }

  function toggle(show) {
    show = show ?? panel.classList.contains('hidden');
    panel.classList.toggle('hidden', !show);
    document.getElementById('b-ask').classList.toggle('on', show);
    if (show) { refresh(); syncLink(); setTimeout(() => q.focus(), 50); }
  }
  document.getElementById('b-ask').addEventListener('click', () => toggle());
  document.addEventListener('routechange', () => { if (!panel.classList.contains('hidden')) refresh(); });
  window.addEventListener('online', () => { refresh(); const n = queue().length; if (n) toast(`You’re back online. ${n} saved question${n > 1 ? 's' : ''} ready to send (Ask Claude).`, 5000); });
  window.addEventListener('offline', refresh);
  App.ask = { toggle, _renderMd: renderMd, _loadLibs: loadLibs };
})();
