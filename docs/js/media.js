// Offline packs: each lesson's videos (with captions, transcript and resume), the unit's review
// articles and practice quizzes. A pack is one .zip file: a unit (build/media/mkpack.py) or a whole
// course, which is all its units in one zip (build/media/mkcourse.py).
// It reaches the iPad by "Import a pack file" (each file is read straight out of the zip, checked
// against its SHA-256, then kept in the "precalc-media" cache) or, when a website serves
// media/u<N>/, by "Download". Nothing here needs the network once a pack is saved.
(function () {
  'use strict';
  const App = window.App, { el, store, toast } = App;
  const MEDIA = 'precalc-media';
  const units = {};            // unit id -> pack index (see mkpack.py)
  const uname = id => { const u = App.unit(id); return u ? App.unitName(u) : 'Unit ' + id; };
  const urls = [];             // blob: URLs made for the current page, freed on the next route
  const Media = window.Media = { units };
  const abs = p => new URL(p, document.baseURI).href;
  const key = (u, p) => abs(`media/u${u}/${p}`);
  const mins = s => Math.round(s / 60) + ' min';
  const clock = s => { s = Math.max(0, Math.floor(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = String(s % 60).padStart(2, '0'); return h ? `${h}:${String(m).padStart(2, '0')}:${x}` : `${m}:${x}`; };
  const MB = b => b >= 1e9 ? (b / 1e9).toFixed(1) + ' GB' : (b / 1e6).toFixed(b < 1e7 ? 1 : 0) + ' MB';
  const canStore = () => !App.inClaude && !!window.caches;
  // “Calculus 1” when these are all units of the course, “2 units of Calculus 1”, or the unit's own name
  function packName(ids) {
    if (ids.length === 1) return uname(ids[0]);
    return App.courses.map(c => {
      const all = App.unitsOf(c.id), n = all.filter(u => ids.some(i => String(i) === String(u.n))).length;
      return !n ? '' : n === all.length ? c.name : `${n} unit${n > 1 ? 's' : ''} of ${c.name}`;
    }).filter(Boolean).join(' and ');
  }

  // ---------- reading what is saved ----------
  Media.init = async function () {
    if (!canStore()) return;
    try {
      const c = await caches.open(MEDIA);
      for (const u of App.course.units) {
        const r = await c.match(key(u.n, 'index.json'));
        if (r) { try { units[u.n] = await r.json(); } catch (e) { console.warn('pack index', u.n, e); } }
      }
    } catch (e) { console.warn('media cache', e); }
  };
  Media.has = u => !!units[u];
  Media.video = (u, yt) => units[u] && units[u].videos[yt];
  async function blobURL(u, p, type) {
    const r = await (await caches.open(MEDIA)).match(key(u, p));
    if (!r) throw new Error('not saved on this device');
    let b = await r.blob();
    if (type && b.type !== type) b = new Blob([b], { type });
    const x = URL.createObjectURL(b); urls.push(x); return x;
  }
  async function text(u, p) {
    const r = await (await caches.open(MEDIA)).match(key(u, p));
    if (!r) throw new Error('not saved on this device');
    return r.text();
  }
  document.addEventListener('routechange', () => { while (urls.length) URL.revokeObjectURL(urls.pop()); });

  // ---------- saving a pack ----------
  const mime = p => /\.mp4$/.test(p) ? 'video/mp4' : /\.vtt$/.test(p) ? 'text/vtt' : /\.jpg$/.test(p) ? 'image/jpeg' : /\.json$/.test(p) ? 'application/json' : 'text/html; charset=utf-8';
  const hex = buf => Array.from(new Uint8Array(buf), b => b.toString(16).padStart(2, '0')).join('');
  // The zip's table of contents: name -> where its bytes start, and how many. Only stored (uncompressed) entries.
  // Numbers over 4 GB (and with some programs over 2 GB) stand in the zip64 records.
  async function zipEntries(file) {
    const big = (d, p) => d.getUint32(p, true) + d.getUint32(p + 4, true) * 4294967296, FULL = 0xffffffff;
    const tailLen = Math.min(file.size, 65577);
    const tail = new DataView(await file.slice(file.size - tailLen).arrayBuffer());
    let e = -1;
    for (let i = tailLen - 22; i >= 0; i--) if (tail.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Error('this file is not a .zip pack, or it was not copied completely');
    let n = tail.getUint16(e + 10, true), cdSize = tail.getUint32(e + 12, true), cdOff = tail.getUint32(e + 16, true);
    if (n === 0xffff || cdSize === FULL || cdOff === FULL) {
      if (e < 20 || tail.getUint32(e - 20, true) !== 0x07064b50) throw new Error('the pack file is damaged (its end)');
      const at = big(tail, e - 12), r = new DataView(await file.slice(at, at + 56).arrayBuffer());
      if (r.byteLength < 56 || r.getUint32(0, true) !== 0x06064b50) throw new Error('the pack file is damaged (its end)');
      n = big(r, 32); cdSize = big(r, 40); cdOff = big(r, 48);
    }
    const cd = new DataView(await file.slice(cdOff, cdOff + cdSize).arrayBuffer());
    const dec = new TextDecoder(), out = new Map();
    let p = 0;
    for (let k = 0; k < n; k++) {
      if (p + 46 > cd.byteLength || cd.getUint32(p, true) !== 0x02014b50) throw new Error('the pack file is damaged (table of contents)');
      const method = cd.getUint16(p + 10, true), nl = cd.getUint16(p + 28, true), xl = cd.getUint16(p + 30, true), cl = cd.getUint16(p + 32, true);
      let csize = cd.getUint32(p + 20, true), usize = cd.getUint32(p + 24, true), lho = cd.getUint32(p + 42, true);
      if (csize === FULL || usize === FULL || lho === FULL)
        for (let q = p + 46 + nl, end = q + xl; q + 4 <= end; q += 4 + cd.getUint16(q + 2, true)) {
          if (cd.getUint16(q, true) !== 1) continue;
          let x = q + 4;
          if (usize === FULL) { usize = big(cd, x); x += 8; }
          if (csize === FULL) { csize = big(cd, x); x += 8; }
          if (lho === FULL) lho = big(cd, x);
          break;
        }
      const name = dec.decode(new Uint8Array(cd.buffer, cd.byteOffset + p + 46, nl));
      out.set(name, { name, method, size: usize, csize, lho });
      p += 46 + nl + xl + cl;
    }
    return out;
  }
  async function entryStart(file, ent) {
    const h = new DataView(await file.slice(ent.lho, ent.lho + 30).arrayBuffer());
    if (h.getUint32(0, true) !== 0x04034b50) throw new Error('the pack file is damaged at ' + ent.name);
    return ent.lho + 30 + h.getUint16(26, true) + h.getUint16(28, true);
  }
  const job = Media.job = { running: false, looking: false, stop: false, done: 0, total: 0, bytes: 0, totalBytes: 0, wrote: 0, unit: null, units: [], step: 0, error: null, what: '' };
  function changed() { document.dispatchEvent(new CustomEvent('mediachange')); }
  async function spaceFor(bytes) {
    try { if (navigator.storage && navigator.storage.persist) await navigator.storage.persist(); } catch (e) {}
    if (!bytes || !(navigator.storage && navigator.storage.estimate)) return;
    const { usage, quota } = await navigator.storage.estimate();
    if (quota && quota - usage < bytes * 1.05)
      throw new Error(`not enough room: the pack needs ${MB(bytes)}, and this browser lets the app add about ${MB(Math.max(0, quota - usage))} more. Free some space on the iPad, then try again`);
  }
  // A big pack takes minutes, and the iPad stops the app when it locks: keep the screen on meanwhile.
  // Safari allows this only right after a tap, so the first request goes out with the tap on "Import a pack file…".
  const wake = {
    lock: null, want: false,
    async on() {
      wake.want = true;
      if (wake.lock || !navigator.wakeLock || document.hidden) return;
      try {
        const l = await navigator.wakeLock.request('screen');
        if (!wake.want || wake.lock) { l.release(); return; }
        wake.lock = l; l.addEventListener('release', () => { if (wake.lock === l) wake.lock = null; });
      } catch (e) {}
    },
    off() { wake.want = false; const l = wake.lock; wake.lock = null; if (l) l.release().catch(() => {}); }
  };
  document.addEventListener('visibilitychange', () => { if (!document.hidden && wake.want) wake.on(); });
  const sameFiles = (a, b) => !!a && a.files.length === b.files.length && a.files.every((f, i) => f.path === b.files[i].path && f.sha256 === b.files[i].sha256);
  // Saves the packs of one or more units, unit by unit. get(file) returns its bytes as a blob. A unit's index is written after
  // all its files, so a half-saved unit never counts as saved. Files already saved with the same checksum are skipped:
  // an import that was interrupted goes on where it stopped, and a newer pack writes only what changed.
  async function savePacks(packs, get, what) {
    const sum = f => packs.reduce((a, ix) => a + f(ix), 0), subtle = window.crypto && crypto.subtle;
    Object.assign(job, { running: true, looking: true, stop: false, done: 0, total: sum(ix => ix.files.length), bytes: 0, totalBytes: sum(ix => ix.bytes), wrote: 0, units: packs.map(ix => ix.unit), unit: packs[0].unit, step: 0, error: null, what }); changed();
    const c = await caches.open(MEDIA), saved = new Set();
    let need = 0, t = 0;
    for (const ix of packs) {
      const done = sameFiles(units[ix.unit], ix);
      for (const f of ix.files) {
        if (!f.path.startsWith(`media/u${ix.unit}/`) || f.path.includes('..')) throw new Error('unexpected file in pack: ' + f.path);
        if (done) continue;
        const old = await c.match(abs(f.path));
        if (old && old.headers.get('x-sha256') === f.sha256) saved.add(f.path); else need += f.size;
      }
    }
    await spaceFor(need);
    job.looking = false;
    for (const ix of packs) {
      const U = ix.unit, done = sameFiles(units[U], ix);
      job.unit = U; job.step++;
      if (done) { job.done += ix.files.length; job.bytes += ix.bytes; }
      else {
        await c.delete(key(U, 'index.json')); delete units[U];
        const keep = new Set([key(U, 'index.json')]);
        for (const f of ix.files) {
          if (job.stop) throw new Error('stopped');
          const k = abs(f.path); keep.add(k);
          if (!saved.has(f.path)) {
            // The bytes are read only for the check and given back at once; what is saved is the blob, which the browser reads
            // from the file itself. A video can have 150 MB, and the iPad closes a page that holds several of them in memory.
            const blob = await get(f);
            if (blob.size !== f.size) throw new Error(`${f.path} has the wrong size in this copy of the pack`);
            if (subtle) {
              const buf = await blob.arrayBuffer(), sum = hex(await subtle.digest('SHA-256', buf));
              if (buf.transfer) buf.transfer(0);
              if (sum !== f.sha256) throw new Error(`${f.path} is damaged in this copy of the pack (its checksum differs). Copy the pack file to the iPad again`);
            }
            await c.put(k, new Response(blob, { headers: { 'Content-Type': mime(f.path), 'x-sha256': f.sha256 } }));
            job.wrote += f.size;
          }
          job.done++; job.bytes += f.size;
          if (Date.now() - t > 400) { t = Date.now(); changed(); }
        }
        for (const req of await c.keys()) if (req.url.includes(`/media/u${U}/`) && !keep.has(req.url)) await c.delete(req);
      }
      if (!done || JSON.stringify(units[U]) !== JSON.stringify(ix)) await c.put(key(U, 'index.json'), new Response(JSON.stringify(ix), { headers: { 'Content-Type': 'application/json' } }));
      units[U] = ix; changed();
    }
    if (!subtle) toast('Saved. (This browser could not double-check the files: only their sizes were checked.)', 6000);
  }
  const place = id => App.course.units.findIndex(u => String(u.n) === String(id));
  Media.importFile = async function (file) {
    if (job.running) return;
    Object.assign(job, { running: true, looking: true, stop: false, error: null, units: [], what: 'Importing' }); changed(); wake.on();
    try {
      const z = await zipEntries(file), packs = [];
      for (const e of z.values()) {
        if (!/^media\/u[a-z]?\d+\/index\.json$/.test(e.name)) continue;
        const s = await entryStart(file, e);
        packs.push(JSON.parse(await file.slice(s, s + e.size).text()));
      }
      if (!packs.length) throw new Error('this .zip is not a pack for this app (it has no media/u<N>/index.json)');
      for (const e of z.values()) if (e.method !== 0 || e.csize !== e.size) throw new Error('the pack was compressed after it was made (' + e.name + '). Use the original pack file');
      if (packs.some(ix => place(ix.unit) < 0)) throw new Error('the pack has units that this version of the app does not know yet. Open the app once with internet, so that it updates itself, then import the pack again');
      packs.sort((a, b) => place(a.unit) - place(b.unit));
      const ids = packs.map(ix => ix.unit);
      store.set('packopen', { file: file.name, units: ids });
      await savePacks(packs, async f => {
        const e = z.get(f.path); if (!e) throw new Error('the pack is missing ' + f.path);
        const s = await entryStart(file, e);
        return file.slice(s, s + e.size);
      }, 'Importing');
      store.set('packopen', null);
      const n = f => packs.reduce((a, ix) => a + f(ix), 0);
      toast(`${packName(ids)} saved on this device: ${n(ix => Object.keys(ix.videos).length)} videos and ${n(ix => ix.resources.length)} quizzes and reviews.`, 6000);
    } catch (e) { job.error = job.stop ? null : e.message; } // stopped: the card says how to go on
    job.running = job.looking = false; wake.off(); changed();
  };
  // a website copy of the pack (media/u<N>/ next to the app), when there is one: files.json lists it under "packs"
  let served = null;
  Media.servedPacks = function () {
    if (!canStore() || !navigator.onLine) return Promise.resolve([]);
    if (!served) served = fetch('files.json?fresh=' + Date.now(), { cache: 'no-store' }).then(r => r.ok ? r.json() : {}).then(m => m.packs || []).catch(() => { served = null; return []; });
    return served;
  };
  Media.serverPack = async function (u) {
    if (!(await Media.servedPacks()).includes(u)) return null;
    try { const r = await fetch(`media/u${u}/index.json?fresh=${Date.now()}`, { cache: 'no-store' }); return r.ok ? await r.json() : null; } catch (e) { return null; }
  };
  Media.download = async function (u) {
    if (job.running) return;
    try {
      const index = await Media.serverPack(u);
      if (!index) throw new Error('the website has no pack for ' + uname(u) + ', or there is no internet connection');
      await savePacks([index], async f => {
        const r = await fetch(f.path + '?fresh=' + f.sha256.slice(0, 12), { cache: 'no-store' });
        if (!r.ok) throw new Error(f.path + ': ' + r.status);
        return r.blob();
      }, 'Downloading');
      job.running = false; changed(); toast(`${uname(u)}: videos saved for offline.`, 4000);
    } catch (e) { job.running = job.looking = false; job.error = job.stop ? null : e.message; changed(); }
  };
  Media.remove = async function (ids) {
    ids = [].concat(ids);
    const c = await caches.open(MEDIA);
    for (const u of ids) await c.delete(key(u, 'index.json')); // first, so that a half-removed unit doesn't count as saved
    for (const req of await c.keys()) if (ids.some(u => req.url.includes(`/media/u${u}/`))) await c.delete(req);
    const name = packName(ids); ids.forEach(u => delete units[u]); changed(); toast(`${name} removed from this device.`);
  };
  // the units of an import that was interrupted, or null
  Media.unfinished = function () {
    const o = store.get('packopen', null);
    return o && !job.running && o.units.some(u => !units[u]) ? o : null;
  };

  // ---------- the "videos and quizzes for offline" card (home page) ----------
  const open = new Set(); // courses whose list of units is unfolded
  Media.card = function () {
    const box = el('div', { class: 'notice packcard', id: 'packcard' });
    if (!canStore()) return null;
    box.append(el('b', {}, 'Videos, quizzes and reviews for offline'));
    const list = el('div', { class: 'packs' });
    const remover = (bytes, ids) => {
      let armed = false;
      const rm = el('button', { class: 'btn small', onclick: () => {
        if (!armed) { armed = true; rm.textContent = `Tap again to remove (frees ${MB(bytes)})`; return; }
        Media.remove(ids);
      } }, 'Remove');
      return rm;
    };
    const has = ixs => `${ixs.reduce((a, ix) => a + Object.keys(ix.videos).length, 0)} videos, ${ixs.reduce((a, ix) => a + ix.resources.length, 0)} quizzes and reviews · ${MB(ixs.reduce((a, ix) => a + ix.bytes, 0))}`;
    if (!Object.keys(units).length) list.append(el('div', {}, 'No pack on this device yet. One pack holds a whole course.'));
    App.courses.forEach(c => {
      const all = App.unitsOf(c.id), got = all.filter(u => units[u.n]).map(u => units[u.n]);
      if (!got.length) return;
      const d = el('details', { class: 'packunits', ontoggle: () => { open[d.open ? 'add' : 'delete'](c.id); } }, el('summary', {}, 'Units'),
        ...got.map(ix => el('div', { class: 'packrow' }, el('a', { href: `#/unit/${ix.unit}` }, `Unit ${App.unit(ix.unit).no}: ${App.unit(ix.unit).title}`), el('small', {}, has([ix])), job.running ? null : remover(ix.bytes, ix.unit))));
      d.open = open.has(c.id);
      list.append(el('div', { class: 'packrow course' }, el('span', { class: 'ok' }, got.length === all.length ? '✓' : '◐'),
        el('b', {}, `${c.name}: ` + (got.length === all.length ? `all ${all.length} units` : `${got.length} of ${all.length} units`)),
        el('small', {}, has(got)), job.running ? null : remover(got.reduce((a, ix) => a + ix.bytes, 0), got.map(ix => ix.unit))), d);
    });
    box.append(list);
    if (job.running) {
      const pct = job.totalBytes ? Math.round(100 * job.bytes / job.totalBytes) : 0;
      box.append(el('div', { class: 'prog' }, el('div', { style: `width:${pct}%` })),
        el('div', { class: 'crumb', id: 'packnow' }, job.looking ? 'Looking at the pack and at what is already saved…'
          : `${job.what} ${packName(job.units)}: ` + (job.units.length > 1 ? `unit ${job.step} of ${job.units.length}, ` : '') + `${job.done} of ${job.total} files (${MB(job.bytes)} of ${MB(job.totalBytes)}).`),
        el('div', { class: 'crumb' }, 'Keep the app open until it finishes. ' + (wake.lock ? 'The screen stays on by itself.' : 'Touch the screen now and then, so that the iPad doesn’t lock.')),
        el('div', { class: 'row' }, el('button', { class: 'btn small', onclick: () => { job.stop = true; } }, 'Stop (you can go on later)')));
    } else {
      if (job.error) box.append(el('div', { class: 'err' }, 'Not saved: ' + job.error + '.'));
      const left = Media.unfinished();
      if (left) box.append(el('div', { id: 'packopen' }, `${packName(left.units)} is not finished: ${left.units.filter(u => units[u]).length} of ${left.units.length} unit${left.units.length > 1 ? 's are' : ' is'} saved. `,
        job.error ? 'Solve that first, then import the pack again; it goes on where it stopped. ' : `Import the same file again (${left.file}), and it goes on where it stopped. `,
        el('button', { class: 'btn small', onclick: async () => { store.set('packopen', null); job.error = null; await Media.remove(left.units.filter(u => !units[u])); } }, 'Don’t finish it')));
      const input = el('input', { type: 'file', class: 'hidden', onchange: () => { if (input.files[0]) Media.importFile(input.files[0]); input.value = ''; }, oncancel: () => wake.off() });
      box.append(el('div', { class: 'row' }, input, el('button', { class: 'btn small primary', onclick: () => { wake.on(); input.click(); } }, 'Import a pack file…'), el('span', { class: 'dl' })));
      box.append(el('details', { class: 'help' }, el('summary', {}, 'How to put a course on the iPad'),
        el('ol', {},
          el('li', {}, 'Copy the course pack (for example calculus-1-pack.zip) to the iPad: with a cable into “On My iPad” in the Files app, or through iCloud Drive, OneDrive or Google Drive. A course is 2 to 3 GB. While it is being saved, up to three times that is needed: the file, the copy that iPadOS makes for the app, and what the app saves.'),
          el('li', {}, 'Open this app from its Home Screen icon (Safari and the Home Screen app keep separate storage).'),
          el('li', {}, 'Tap “Import a pack file…” and pick the .zip itself; don’t unzip it. iPadOS copies the file first, so it can take a while until the bar appears.'),
          el('li', {}, 'Leave the app open until the bar is full. A whole course takes several minutes. If it is interrupted, import the same file again: what is saved stays, and it goes on from there.'),
          el('li', {}, 'Then the videos, captions, transcripts, quizzes and reviews work with no internet. Delete the copy in Files, and close the app once (swipe it away) so that iPadOS deletes its own copy too.')),
        el('p', { class: 'crumb' }, 'Packs of a single unit work the same way.')));
      // offer a website copy, if this site has one
      Media.servedPacks().then(list => list.forEach(n => {
        const u = App.unit(n);
        if (!u || units[u.n]) return;
        Media.serverPack(u.n).then(ix => {
          if (!ix) return; const dl = box.querySelector('.dl'); if (!dl) return;
          dl.append(el('button', { class: 'btn small', onclick: () => Media.download(u.n) }, `Download ${uname(u.n)} (${MB(ix.bytes)})`));
        });
      }));
    }
    if (navigator.storage && navigator.storage.estimate) navigator.storage.estimate().then(({ usage, quota }) => {
      if (quota) box.append(el('div', { class: 'crumb' }, `Storage: the app uses ${MB(usage)} of about ${MB(quota)} this browser allows.`));
    }).catch(() => {});
    return box;
  };
  document.addEventListener('mediachange', () => {
    const c = document.getElementById('packcard'); if (c) { const n = Media.card(); if (n) c.replaceWith(n); }
    if (!job.running && App.refresh) App.refresh();
  });

  // ---------- videos ----------
  function parseVTT(t) {
    const sec = s => s.split(':').reduce((a, x) => a * 60 + parseFloat(x), 0);
    const cues = [];
    for (const b of t.replace(/\r/g, '').split(/\n\n+/)) {
      const ls = b.split('\n'), i = ls.findIndex(x => x.includes('-->'));
      if (i < 0) continue;
      const [s, e] = ls[i].split('-->').map(x => sec(x.trim().split(/\s+/)[0]));
      const tx = ls.slice(i + 1).join(' ').replace(/<[^>]+>/g, '').trim();
      if (tx) cues.push({ s, e, tx });
    }
    return cues;
  }
  // captions grouped into short paragraphs that start at a time you can tap
  function paragraphs(cues) {
    const out = []; let cur = null;
    cues.forEach((c, i) => {
      if (!cur || (cur.tx.length > 320 && /[.?!]$/.test(cur.tx)) || (i && c.s - cues[i - 1].e >= 2)) { cur = { s: c.s, tx: '' }; out.push(cur); }
      cur.tx += (cur.tx ? ' ' : '') + c.tx;
    });
    return out;
  }
  const RATES = [1, 1.25, 1.5, 1.75, 2];
  // Double-tap (finger or Pencil) the left or right side of a video to go back 10 seconds.
  // Taps on the top and bottom control bars and in the middle (play button) are left to the video's own controls.
  // A mouse double-click keeps its usual meaning (full screen).
  const SKIP = 10, TAP_GAP = 350;
  function doubleTapBack(stage, video) {
    let last = -1e9, lastSide = '', swallow = false;
    const side = (cx, cy) => {
      const r = video.getBoundingClientRect(), x = (cx - r.left) / r.width, y = cy - r.top;
      if (y < 44 || y > r.height - 56) return '';
      return x < 0.38 ? 'left' : x > 0.62 ? 'right' : '';
    };
    const tap = (s, t) => {
      if (!s) { last = -1e9; return; }
      if (t - last < TAP_GAP && s === lastSide) { last = -1e9; swallow = true; setTimeout(() => { swallow = false; }, 400); back(s); }
      else { last = t; lastSide = s; }
    };
    video.addEventListener('pointerup', e => tap(e.pointerType === 'mouse' ? '' : side(e.clientX, e.clientY), e.timeStamp));
    video.addEventListener('pentap', e => tap(side(e.detail.x, e.detail.y), e.detail.t)); // a tap while Draw is on (js/ink.js)
    // keep the browser's own double-tap handling (Chrome seeks ±10 s itself, Safari may zoom) out of it
    video.addEventListener('touchend', e => { if (swallow) { swallow = false; e.preventDefault(); } }, { passive: false });
    function back(s) {
      video.currentTime = Math.max(0, video.currentTime - SKIP);
      stage.querySelectorAll('.skipfx').forEach(x => x.remove());
      const fx = el('div', { class: 'skipfx ' + s, 'aria-live': 'polite' }, '⟲ 10 s');
      stage.append(fx); setTimeout(() => fx.remove(), 800);
    }
  }
  let playing = null;
  function videoCard(u, l, v, i, open) {
    const meta = Media.video(u, v.yt);
    const done = store.get('vdone:' + v.yt, false), pos = store.get('vpos:' + v.yt, 0);
    const card = el('div', { class: 'vid' + (done ? ' done' : ''), id: 'v-' + v.yt });
    const stage = el('div', { class: 'stage' });
    const status = el('small', {}, mins(v.dur || meta.dur || 0), done ? ' · ✓ watched' : pos > 5 ? ` · stopped at ${clock(pos)}` : '');
    card.append(el('div', { class: 'row' }, el('div', { class: 'vt' }, `${i + 1}. ${v.title}`, status),
      el('span', { class: 'tag off' }, 'Offline ✓')), stage);
    const tools = el('div', { class: 'vtools hidden', 'data-noink': '' });
    const tx = el('div', { class: 'tx hidden' });
    card.append(tools, tx);
    // before playing: the poster picture with a play button
    const posterBtn = el('button', { class: 'poster', 'aria-label': 'Play ' + v.title, onclick: () => start() }, el('span', { class: 'play' }, '▶'));
    stage.append(posterBtn);
    blobURL(u, `v/${v.yt}.jpg`, 'image/jpeg').then(src => { posterBtn.style.backgroundImage = `url("${src}")`; }).catch(() => {});
    let video = null;
    async function start(at) {
      if (video) { if (at != null) { video.currentTime = at; video.play().catch(() => {}); } return; }
      posterBtn.disabled = true; posterBtn.querySelector('.play').textContent = '…';
      let src, vtt;
      try { [src, vtt] = await Promise.all([blobURL(u, `v/${v.yt}.mp4`, 'video/mp4'), blobURL(u, `v/${v.yt}.vtt`, 'text/vtt')]); }
      catch (e) { posterBtn.disabled = false; posterBtn.querySelector('.play').textContent = '▶'; toast('This video is not on this device: ' + e.message); return; }
      video = el('video', { controls: '', playsinline: '', 'webkit-playsinline': '', preload: 'auto', src });
      const track = el('track', { kind: 'subtitles', srclang: 'en', label: 'English', src: vtt });
      video.append(track);
      stage.innerHTML = ''; stage.append(video);
      doubleTapBack(stage, video);
      const rate = store.get('vrate', 1);
      video.addEventListener('loadedmetadata', () => {
        video.playbackRate = rate;
        const t = at != null ? at : store.get('vpos:' + v.yt, 0);
        if (t > 5 && t < video.duration - 15) { video.currentTime = t; if (at == null) toast(`Resumed at ${clock(t)}. Drag the bar to the start to watch from the beginning.`, 3500); }
        const tt = video.textTracks[0]; if (tt) tt.mode = store.get('vcc', false) ? 'showing' : 'hidden';
      }, { once: true });
      let saveT = 0;
      video.addEventListener('timeupdate', () => {
        const t = video.currentTime;
        if (Date.now() - saveT > 4000) { saveT = Date.now(); store.set('vpos:' + v.yt, Math.floor(t)); }
        if (video.duration && t / video.duration > 0.9 && !store.get('vdone:' + v.yt, false)) { store.set('vdone:' + v.yt, true); card.classList.add('done'); status.textContent = `${mins(v.dur || 0)} · ✓ watched`; }
        follow(t);
      });
      video.addEventListener('pause', () => store.set('vpos:' + v.yt, Math.floor(video.currentTime)));
      video.addEventListener('play', () => { if (playing && playing !== video) playing.pause(); playing = video; });
      video.addEventListener('ended', () => store.set('vpos:' + v.yt, 0));
      video.addEventListener('error', () => toast('The video could not play: ' + ((video.error && video.error.message) || 'error ' + (video.error && video.error.code))), 6000);
      // speed, captions, transcript
      tools.classList.remove('hidden'); tools.innerHTML = '';
      const rb = RATES.map(r => el('button', { class: 'btn small' + (r === rate ? ' on' : ''), onclick: () => {
        video.playbackRate = r; store.set('vrate', r); rb.forEach(b => b.classList.toggle('on', b === rb[RATES.indexOf(r)]));
      } }, r + '×'));
      const cc = el('button', { class: 'btn small' + (store.get('vcc', false) ? ' on' : ''), onclick: () => {
        const on = !store.get('vcc', false); store.set('vcc', on); cc.classList.toggle('on', on);
        const tt = video.textTracks[0]; if (tt) tt.mode = on ? 'showing' : 'hidden';
      } }, 'CC captions');
      const tb = el('button', { class: 'btn small', onclick: () => showTx(!tx.classList.contains('hidden') ? false : true) }, 'Transcript');
      tools.append(el('span', { class: 'lbl' }, 'Speed'), ...rb, el('span', { class: 'sep' }), cc, tb);
      if (store.get('vtx', false)) showTx(true);
      video.play().catch(() => {});
    }
    let paras = null, cur = -1;
    async function showTx(on) {
      store.set('vtx', on);
      tx.classList.toggle('hidden', !on);
      tools.querySelectorAll('button').forEach(b => { if (b.textContent === 'Transcript') b.classList.toggle('on', on); });
      if (!on || paras) { document.dispatchEvent(new CustomEvent('pagechange')); return; }
      try {
        paras = paragraphs(parseVTT(await text(u, `v/${v.yt}.vtt`)));
        tx.innerHTML = '';
        paras.forEach((p, k) => {
          const row = el('p', { 'data-k': k }, el('button', { class: 'ts', onclick: () => start(p.s) }, clock(p.s)), ' ');
          row.append(document.createTextNode(p.tx));
          tx.append(row);
        });
      } catch (e) { tx.textContent = 'Transcript unavailable: ' + e.message; }
      document.dispatchEvent(new CustomEvent('pagechange'));
    }
    function follow(t) {
      if (!paras || tx.classList.contains('hidden')) return;
      let k = 0; while (k + 1 < paras.length && paras[k + 1].s <= t + 0.2) k++;
      if (k === cur) return;
      const rows = tx.children; if (rows[cur]) rows[cur].classList.remove('cur');
      cur = k; const r = rows[k]; if (!r) return;
      r.classList.add('cur');
      tx.scrollTop = r.offsetTop - tx.offsetTop - 40; // scroll the transcript box only, not the page
    }
    if (open) setTimeout(() => { card.scrollIntoView({ block: 'start' }); window.scrollBy(0, -110); start(open.t); }, 50);
    return card;
  }
  // The Videos tab when the unit's pack is saved. deep: { yt, t } from #/lesson/<key>/videos/<yt>/<seconds>
  Media.renderVideos = function (l, vids, body, deep) {
    const u = l.unit.n;
    const saved = vids.filter(v => Media.video(u, v.yt));
    body.append(el('p', { class: 'crumb' }, saved.length === vids.length
      ? 'These videos are saved on this device: they play with no internet. Tap ▶ to play; the app remembers where you stopped. Speed, captions and a tappable transcript are under each video.'
      : `${saved.length} of ${vids.length} videos are saved on this device. The others play from Khan Academy’s YouTube channel and need internet.`));
    vids.forEach((v, i) => {
      if (Media.video(u, v.yt)) body.append(videoCard(u, l, v, i, deep && deep.yt === v.yt ? deep : null));
      else body.append(App.youtubeCard(v, i));
    });
  };

  // ---------- practice tab extras, resource pages ----------
  const score = (u, id) => store.get(`qres:${u}:${id}`, {});
  function scoreText(u, r) {
    const s = score(u, r.id), v = Object.values(s), right = v.filter(x => x === 1).length;
    return v.length ? `${right} of ${r.questions} right so far` : `${r.questions} questions`;
  }
  Media.resourcesFor = (l) => units[l.unit.n] ? units[l.unit.n].resources.filter(r => r.covers.includes(l.key) || r.attach === l.key) : [];
  Media.articleFor = (l, title) => units[l.unit.n] ? units[l.unit.n].resources.find(r => r.kaTitle === title) : null;
  Media.practiceExtras = function (l, body) {
    const rs = Media.resourcesFor(l);
    if (!rs.length) return;
    const here = rs.filter(r => r.attach === l.key), more = rs.filter(r => r.attach !== l.key);
    body.append(el('h3', { class: 'sec' }, 'Offline quizzes and reviews'),
      el('p', { class: 'crumb' }, 'These are saved on this device: they work with no internet. Write your work with the pen, then check.'));
    const row = r => el('div', { class: 'item' },
      el('span', { class: 'tag ' + (r.kind === 'quiz' ? 'quiz' : 'rev') }, r.kind === 'quiz' ? 'Quiz' : 'Review'),
      el('span', { style: 'flex:1' }, r.title, el('small', { class: 'sub' }, r.kind === 'quiz' || r.questions ? scoreText(l.unit.n, r) : 'reference')),
      el('a', { class: 'btn small primary', href: `#/res/${l.unit.n}/${r.id}` }, 'Open'));
    here.forEach(r => body.append(row(r)));
    if (more.length) { body.append(el('div', { class: 'crumb', style: 'margin-top:12px' }, 'Also covers this lesson:')); more.forEach(r => body.append(row(r))); }
  };
  // The cleaning below drops the TeX that KaTeX stores in each formula: keep it on the formula, for Ask Claude (js/see.js).
  function keepTex(html) {
    const d = new DOMParser().parseFromString(html, 'text/html');
    d.querySelectorAll('.katex').forEach(k => { const a = k.querySelector('annotation'); if (a) { k.dataset.tex = a.textContent; a.remove(); } });
    return d.body.innerHTML;
  }
  Media.resourcePage = async function (u, id) {
    const p = document.getElementById('page'); p.innerHTML = '';
    const ix = units[u], r = ix && ix.resources.find(x => x.id === id);
    const unit = App.unit(u);
    document.getElementById('title').textContent = r ? r.title : 'Not found';
    if (!r) { p.append(el('div', { class: 'notice' }, `This page is part of the course pack (${uname(u)}), which is not saved on this device. Import it from the home page.`)); return; }
    const lesson = App.lessons.find(x => x.key === r.attach);
    p.append(el('div', { class: 'crumb' }, el('a', { href: `#/unit/${u}` }, `${uname(u)}: ${unit.title}`), ' · ', r.kind === 'quiz' ? 'Practice quiz' : 'Review article'),
      el('h1', {}, r.title), r.subtitle ? el('p', { class: 'subtitle' }, r.subtitle) : '');
    const sb = el('div', { class: 'scorebar', 'data-noink': '' });
    if (r.questions) p.append(sb);
    const body = el('div', { id: 'tabbody' });
    const g = el('article', { class: 'guide res' });
    body.append(g); p.append(body);
    let html;
    try { html = await text(u, `res/${id}.html`); } catch (e) { g.append(el('div', { class: 'notice' }, 'Could not open: ' + e.message)); return; }
    html = keepTex(html);
    g.innerHTML = window.DOMPurify ? DOMPurify.sanitize(html, { ADD_ATTR: ['data-ok', 'data-multi', 'data-q', 'data-m', 'data-noink'] }) : html;
    if (window.Plane) Plane.mount(g, (q, ok) => { res[q.dataset.q] = ok ? 1 : 0; save(); mark(q, res[q.dataset.q]); });
    p.append(el('div', { class: 'notice small' }, r.origin, r.source ? el('span', {}, ' ', el('a', { href: r.source, target: '_blank', rel: 'noopener' }, 'Original on Khan Academy ↗')) : ''));
    p.append(el('div', { class: 'pn', 'data-noink': '' },
      lesson ? el('a', { class: 'btn', href: `#/lesson/${lesson.key}/practice` }, `← Lesson ${lesson.n}: ${lesson.title}`) : el('span'),
      el('a', { class: 'btn', href: `#/unit/${u}` }, `${uname(u)} resources →`)));
    const res = score(u, id);
    const save = () => { store.set(`qres:${u}:${id}`, res); bar(); };
    function bar() {
      const v = Object.values(res), right = v.filter(x => x === 1).length, miss = v.filter(x => x === 0).length;
      sb.innerHTML = '';
      sb.append(el('span', {}, el('b', {}, `${right} right`), ` · ${miss} missed · ${r.questions - v.length} not tried yet (of ${r.questions})`),
        v.length ? el('button', { class: 'btn small', onclick: () => { for (const k in res) delete res[k]; save(); g.querySelectorAll('.q').forEach(q => mark(q, null)); } }, 'Start over') : '');
    }
    function mark(q, val) {
      q.classList.toggle('right', val === 1); q.classList.toggle('wrong', val === 0);
      q.querySelectorAll('.mark button').forEach(b => b.classList.toggle('on', val != null && +b.dataset.m === val));
      if (val == null) { q.querySelectorAll('.ch').forEach(c => c.classList.remove('sel', 'good', 'bad', 'missed')); const fb = q.querySelector('.fb'); if (fb) fb.textContent = ''; }
    }
    g.querySelectorAll('.q').forEach(q => { const k = q.dataset.q; if (k in res) mark(q, res[k]); });
    g.addEventListener('click', e => {
      const q = e.target.closest('.q'); if (!q) return;
      const ch = e.target.closest('.ch');
      if (ch) {
        const multi = ch.parentElement.dataset.multi === '1';
        if (!multi) q.querySelectorAll('.ch').forEach(c => { if (c !== ch) c.classList.remove('sel'); });
        ch.classList.toggle('sel');
        q.querySelectorAll('.ch').forEach(c => c.classList.remove('good', 'bad', 'missed'));
        q.querySelector('.fb').textContent = '';
        return;
      }
      if (e.target.closest('.check')) {
        const all = [...q.querySelectorAll('.ch')], sel = all.filter(c => c.classList.contains('sel'));
        const want = all.filter(c => c.dataset.ok === '1'), multi = q.querySelector('.choices').dataset.multi === '1';
        const fb = q.querySelector('.fb');
        if (!sel.length) { fb.textContent = multi ? 'Pick every answer that works, then Check.' : 'Pick an answer, then Check.'; return; }
        const wrong = sel.filter(c => c.dataset.ok !== '1'), got = sel.filter(c => c.dataset.ok === '1');
        sel.forEach(c => c.classList.add(c.dataset.ok === '1' ? 'good' : 'bad'));
        let ok = false;
        if (wrong.length) fb.textContent = multi ? `✗ ${wrong.length === 1 ? 'One pick is' : wrong.length + ' picks are'} not right. Change your picks and check again, or open the answer.` : '✗ Not this one. Try again, or open the answer.';
        else if (got.length < want.length) { fb.textContent = `Almost: ${got.length} of the ${want.length} right answers picked. “Select all” means there are more. Keep going.`; return; } // not scored until finished
        else { ok = true; fb.textContent = multi ? `✓ Right: you found all ${want.length}.` : '✓ Right.'; }
        res[q.dataset.q] = ok ? 1 : 0; save(); mark(q, res[q.dataset.q]);
        return;
      }
      const m = e.target.closest('.mark button');
      if (m) { res[q.dataset.q] = +m.dataset.m; save(); mark(q, +m.dataset.m); }
    });
    bar();
    window.scrollTo(0, 0);
    document.dispatchEvent(new CustomEvent('pagechange'));
  };

  // ---------- unit page: pack contents, transcript search, every video ----------
  Media.unitPage = function (u) {
    const p = document.getElementById('page'); p.innerHTML = '';
    const unit = App.unit(u); if (!unit) return;
    const ix = units[u];
    document.getElementById('title').textContent = `${uname(u)}: ${unit.title}`;
    p.append(el('div', { class: 'crumb' }, el('a', { href: '#/' }, 'Course map')), el('h1', {}, `${uname(u)}: ${unit.title}`));
    if (!ix) { p.append(el('div', { class: 'notice' }, `This unit’s videos and quizzes are not on this device. Import the course pack from the home page to have them offline.`)); return; }
    const vids = unit.lessons.flatMap(l => l.items.filter(i => i.kind === 'video').map(v => ({ ...v, l })));
    const watched = vids.filter(v => store.get('vdone:' + v.yt, false)).length;
    p.append(el('p', { class: 'subtitle' }, `Saved on this device: ${Object.keys(ix.videos).length} videos with captions and transcripts, ${ix.resources.length} quizzes and reviews. You have watched ${watched} of ${vids.length} videos.`));
    const body = el('div', { id: 'tabbody' }); p.append(body);
    const quizzes = ix.resources.filter(r => r.kind === 'quiz'), at = r => +r.attach.split('-')[1];
    const articles = ix.resources.filter(r => r.kind !== 'quiz').sort((a, b) => at(a) - at(b));
    if (quizzes.length) body.append(el('h2', {}, 'Practice quizzes'), ...quizzes.map(r => resRow(u, r)));
    if (articles.length) body.append(el('h2', {}, 'Review articles'), ...articles.map(r => resRow(u, r)));
    body.append(el('h2', {}, 'Search the video transcripts'));
    const q = el('input', { type: 'search', class: 'search', placeholder: 'A word or phrase, e.g. “reference angle”', 'data-noink': '' });
    const out = el('div', { class: 'hits' });
    body.append(q, out);
    let all = null, timer;
    q.addEventListener('input', () => { clearTimeout(timer); timer = setTimeout(search, 250); });
    async function search() {
      const s = norm(q.value).trim(); out.innerHTML = '';
      if (s.length < 3) { if (s) out.append(el('div', { class: 'crumb' }, 'Type at least 3 letters.')); return; }
      if (!all) { all = []; for (const v of vids) { if (!ix.videos[v.yt]) continue; try { all.push({ v, cues: parseVTT(await text(u, `v/${v.yt}.vtt`)) }); } catch (e) {} } }
      let n = 0;
      for (const { v, cues } of all) {
        // search across caption breaks: each cue with the next one
        const hits = [];
        cues.forEach((c, i) => {
          const one = norm(c.tx), next = cues[i + 1] ? norm(cues[i + 1].tx) : '';
          // in this caption, or split across it and the next one
          if (one.includes(s) || (!next.includes(s) && (one + ' ' + next).includes(s))) hits.push({ i, c });
        });
        if (!hits.length) continue;
        out.append(el('div', { class: 'hitv' }, `Lesson ${v.l.n} · ${v.title}`, el('small', {}, ` ${hits.length} ${hits.length === 1 ? 'place' : 'places'}`)));
        hits.slice(0, 6).forEach(({ i, c }) => {
          const txt = c.tx + ' ' + (cues[i + 1] ? cues[i + 1].tx : '');
          out.append(el('a', { class: 'hit', href: `#/lesson/${v.l.key}/videos/${v.yt}/${Math.floor(c.s)}` }, el('b', {}, clock(c.s)), ' ', txt));
        });
        n += hits.length;
      }
      if (!n) out.append(el('div', { class: 'crumb' }, `No saved video says that (searched ${all.length} videos).`));
    }
    body.append(el('h2', {}, 'All videos'));
    unit.lessons.forEach(l => {
      const vs = l.items.filter(i => i.kind === 'video');
      body.append(el('div', { class: 'unitvids' }, el('a', { href: `#/lesson/${l.key}/videos`, class: 'ul' }, `Lesson ${l.n}: ${l.title}`),
        ...vs.map(v => el('a', { href: `#/lesson/${l.key}/videos/${v.yt}/`, class: 'uv' + (store.get('vdone:' + v.yt, false) ? ' done' : '') },
          (store.get('vdone:' + v.yt, false) ? '✓ ' : '▶ ') + v.title, el('small', {}, ' ' + mins(v.dur || 0))))));
    });
    window.scrollTo(0, 0);
    document.dispatchEvent(new CustomEvent('pagechange'));
  };
  // lower case, punctuation and dashes as spaces: "double-angle" finds "double angle"
  const norm = t => ' ' + t.toLowerCase().replace(/[^a-z0-9'π√θ]+/g, ' ').replace(/\s+/g, ' ') + ' ';
  function resRow(u, r) {
    const lesson = App.lessons.find(x => x.key === r.attach);
    return el('div', { class: 'item' }, el('span', { class: 'tag ' + (r.kind === 'quiz' ? 'quiz' : 'rev') }, r.kind === 'quiz' ? 'Quiz' : 'Review'),
      el('span', { style: 'flex:1' }, r.title, el('small', { class: 'sub' }, (r.questions ? scoreText(u, r) : 'reference') + (lesson ? ` · with lesson ${lesson.n}` : ''))),
      el('a', { class: 'btn small primary', href: `#/res/${u}/${r.id}` }, 'Open'));
  }
})();
