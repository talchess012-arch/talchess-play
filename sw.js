// טל-שחמט — offline support. Bump VERSION when publishing a new index.html.
const VERSION = 'talchess-v27';
const CORE = ['./', './index.html', './manifest.json', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.hostname.endsWith('supabase.co') || /\.(mp3|mp4)$/.test(url.pathname)) return; // accounts, sync and voice recordings always go to the network
  // the page itself: network first, so updates arrive; fall back to the saved copy offline
  const root = new URL('./', self.registration.scope).pathname;
  const isApp = url.origin === location.origin && (url.pathname === root || url.pathname === root + 'index.html'); // only the site's own page (not the game in derech/)
  if (isApp) {
    e.respondWith(fetch(req).then(r => { if (r.ok) { const copy = r.clone(); caches.open(VERSION).then(c => c.put('./index.html', copy)); } return r; })
      .catch(() => caches.match('./index.html')));
    return;
  }
  if (req.mode === 'navigate') return; // other pages (e.g. the recorder) are not cached
  // everything else (icons, fonts, the Supabase library): saved copy first, refreshed in the background
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(r => { if (r.ok || r.type === 'opaque') { const copy = r.clone(); caches.open(VERSION).then(c => c.put(req, copy)); } return r; }).catch(() => hit);
    return hit || net;
  }));
});
