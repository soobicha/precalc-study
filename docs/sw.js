// Offline support. The page saves every file into the "precalc-files" cache
// (see saveAll in js/app.js); this worker answers requests from that cache first.
const CACHE = 'precalc-files';
const SHELL = ['./', 'index.html', 'app.css', 'js/db.js', 'js/app.js', 'js/calc.js', 'js/ink.js', 'js/ask.js', 'js/mathparse.js',
  'vendor/react.production.min.js', 'vendor/react-dom.production.min.js', 'vendor/katex/katex.min.css', 'data/course.json', 'manifest.webmanifest'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => fetch(u, { cache: 'reload' }).then(r => r.ok && c.put(u, r)).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const FRESH = /\/(files\.json|data\/course\.json)$/; // try the network first for these
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // videos, Khan Academy, Claude: straight to the network
  // The page is refreshing its saved copy: always go to the network (the page stores the answer).
  if (url.searchParams.has('fresh') || req.cache === 'reload' || req.cache === 'no-store') {
    e.respondWith(fetch(req).catch(() => caches.match(req, { ignoreSearch: true })));
    return;
  }
  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(r => { const cl = r.clone(); caches.open(CACHE).then(c => c.put('index.html', cl)); return r; })
      .catch(() => caches.match('index.html')));
    return;
  }
  if (FRESH.test(url.pathname)) {
    e.respondWith(fetch(req).then(r => { if (r.ok) { const cl = r.clone(); caches.open(CACHE).then(c => c.put(req, cl)); } return r; })
      .catch(() => caches.match(req, { ignoreSearch: true })));
    return;
  }
  e.respondWith(caches.match(req, { ignoreSearch: true }).then(hit => hit || fetch(req).then(r => {
    if (r.ok) { const cl = r.clone(); caches.open(CACHE).then(c => c.put(req, cl)); }
    return r;
  })));
});
