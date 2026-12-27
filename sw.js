// انتقل التطبيق إلى https://quran-sunnah.github.io/
// هذا العامل يحذف النسخ المحفوظة القديمة ويُبقي صفحة الانتقال فقط.
const MOVE_CACHE = 'quran-app-moved-v1';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(MOVE_CACHE).then(c => c.addAll([new Request('./', { cache: 'reload' })])).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k !== MOVE_CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim())
    .then(() => self.clients.matchAll({ type: 'window' }))
    .then(list => list.forEach(c => { try { c.navigate(c.url); } catch (_) {} })));
});
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => caches.match('./')));
});
