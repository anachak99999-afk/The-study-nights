/* Network first, cache as a fallback so the site still opens offline. Only registered on a real host.
   v2: caches only complete (200) same-origin responses, pre-caches each file on its own, falls back to the app shell for page loads. */
const C = 'stn-v2';
const SHELL = ['./', 'index.html', 'config.js', 'manifest.webmanifest'];
self.addEventListener('install', (e) => { self.skipWaiting(); e.waitUntil(caches.open(C).then((c) => Promise.all(SHELL.map((u) => c.add(u).catch(() => {}))))); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin || r.headers.has('range')) return;
  e.respondWith(fetch(r).then((res) => {
    if (res.status === 200 && res.type === 'basic') { const cp = res.clone(); caches.open(C).then((c) => c.put(r, cp)).catch(() => {}); }
    return res;
  }).catch(() => caches.match(r).then((m) => m || (r.mode === 'navigate' ? caches.match('index.html') : undefined) || Response.error())));
});
