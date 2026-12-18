// Small key-value store for the bigger things (ink and Ask Claude conversations).
// Uses IndexedDB, which has far more room than localStorage (about 5 MB on iPad).
// If IndexedDB can't be opened (some embedded pages block it), it falls back to localStorage.
(function () {
  'use strict';
  const DB = 'precalc-study', STORE = 'kv';
  let dbp = null;
  function open() {
    if (dbp) return dbp;
    dbp = new Promise((res, rej) => {
      let req;
      try { req = indexedDB.open(DB, 1); } catch (e) { rej(e); return; }
      req.onupgradeneeded = () => req.result.createObjectStore(STORE);
      req.onsuccess = () => res(req.result);
      req.onerror = () => rej(req.error || new Error('indexedDB open failed'));
      req.onblocked = () => rej(new Error('indexedDB blocked'));
      setTimeout(() => rej(new Error('indexedDB timeout')), 4000);
    }).catch(e => { console.warn('KV falls back to localStorage:', e && e.message); return null; });
    return dbp;
  }
  function tx(db, mode, fn) {
    return new Promise((res, rej) => {
      const t = db.transaction(STORE, mode); const s = t.objectStore(STORE);
      const r = fn(s);
      t.oncomplete = () => res(r && 'result' in r ? r.result : undefined);
      t.onerror = () => rej(t.error); t.onabort = () => rej(t.error || new Error('aborted'));
    });
  }
  const ls = {
    get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },
    del(k) { try { localStorage.removeItem(k); } catch (e) {} },
  };
  const KV = window.KV = {
    async get(k, d) {
      const db = await open();
      if (!db) return ls.get(k, d);
      try { const v = await tx(db, 'readonly', s => s.get(k)); return v === undefined ? d : v; } catch (e) { return ls.get(k, d); }
    },
    async set(k, v) {
      const db = await open();
      if (!db) return ls.set(k, v); // throws when localStorage is full; callers report it
      await tx(db, 'readwrite', s => s.put(v, k));
    },
    async del(k) {
      const db = await open();
      if (!db) return ls.del(k);
      await tx(db, 'readwrite', s => s.delete(k));
    },
    backend: async () => ((await open()) ? 'indexeddb' : 'localstorage'),
  };
  // Move ink and conversations saved by the first version (in localStorage) into IndexedDB.
  KV.ready = (async () => {
    const db = await open(); if (!db) return;
    const keys = [];
    try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (/^(ink:|ask-chat:)/.test(k)) keys.push(k); } } catch (e) { return; }
    for (const k of keys) {
      try { const v = ls.get(k, null); if (v != null && (await KV.get(k, undefined)) === undefined) await KV.set(k, v); ls.del(k); } catch (e) { console.warn('move', k, e); }
    }
  })();
})();
