// Offline support. The page saves every file into the "precalc-files" cache
// (see saveAll in js/app.js); this worker answers requests from that cache first.
const CACHE = 'precalc-files';
const SHELL = ['./', 'index.html', 'app.css', 'js/db.js', 'js/app.js', 'js/plan.js', 'js/plane.js', 'js/media.js', 'js/calc.js', 'js/ink.js', 'js/see.js', 'js/ask.js', 'js/mathparse.js', 'vendor/purify.min.js',
  'vendor/react.production.min.js', 'vendor/react-dom.production.min.js', 'vendor/katex/katex.min.css', 'data/course.json', 'manifest.webmanifest'];
// a file that is already saved stays: the page swaps in a new version when all of it has arrived
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => Promise.all(SHELL.map(u => c.match(u).then(hit => hit || fetch(u, { cache: 'reload' }).then(r => r.ok && c.put(u, r))).catch(() => {})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
const FRESH = /\/(files\.json|data\/course\.json)$/; // try the network first for these
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== location.origin) return; // YouTube, Khan Academy, Claude: straight to the network
  // Unit packs (media/u<N>/...) live in their own cache, written by js/media.js. Answer from it,
  // with byte ranges for video. "fresh" (a pack download) always goes to the network.
  if (url.pathname.includes('/media/u')) {
    e.respondWith(url.searchParams.has('fresh') ? fetch(req) : media(req, url));
    return;
  }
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

const MEDIA = 'precalc-media';
async function media(req, url) {
  const hit = await (await caches.open(MEDIA)).match(url.origin + url.pathname);
  if (!hit) return fetch(req);
  const range = req.headers.get('range');
  if (!range) return hit;
  const blob = await hit.blob(), size = blob.size;
  const m = /bytes=(\d*)-(\d*)/.exec(range);
  let start = 0, end = size - 1;
  if (m && m[1] === '' && m[2]) start = Math.max(0, size - +m[2]);
  else if (m) { start = +m[1]; if (m[2]) end = Math.min(+m[2], size - 1); }
  if (!m || start >= size || start > end) return new Response('', { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  return new Response(blob.slice(start, end + 1), { status: 206, headers: {
    'Content-Type': hit.headers.get('Content-Type') || 'application/octet-stream', 'Content-Range': `bytes ${start}-${end}/${size}`,
    'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
}
