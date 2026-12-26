// ✅ غيّر رقم الإصدار عند كل تحديث لـ index.html ليصل التحديث للمستخدمين
const CACHE_NAME = 'quran-app-cache-v156';
// 📖 صفحات المصحف في ذاكرة مستقلة لا تُحذف عند تحديث التطبيق
const MUSHAF_CACHE = 'quran-app-mushaf-v1';

// ✅ مسارات نسبية: الموقع يعمل تحت /quran-sunnah/ وليس في جذر النطاق
const FILES_TO_CACHE = [
  './',
  './index.html',
  './css/style.css',
  './js/i18n.js',
  './js/icons.js',
  './js/data.js',
  './js/hisn.js',
  './js/app.js',
  './js/mushaf-ayat.js',
  './js/mushaf-lines.js',
  './manifest.json',
  './icon-192-v2.png',
  './icon-512-v2.png',
  './icon-maskable-192.png',
  './icon-maskable-512.png',
  './css/fonts.css',
  './fonts/ibm-plex-sans-arabic-arabic-400-normal.woff2',
  './fonts/ibm-plex-sans-arabic-latin-400-normal.woff2',
  './fonts/ibm-plex-sans-arabic-arabic-500-normal.woff2',
  './fonts/ibm-plex-sans-arabic-latin-500-normal.woff2',
  './fonts/ibm-plex-sans-arabic-arabic-600-normal.woff2',
  './fonts/ibm-plex-sans-arabic-latin-600-normal.woff2',
  './fonts/ibm-plex-sans-arabic-arabic-700-normal.woff2',
  './fonts/ibm-plex-sans-arabic-latin-700-normal.woff2',
  './fonts/amiri-quran-arabic-400-normal.woff2',
  './fonts/amiri-quran-latin-400-normal.woff2',
  './fonts/amiri-salawat.woff2'
];

// ✅ التثبيت
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(FILES_TO_CACHE.map(u => new Request(u, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

// ✅ حذف النسخ القديمة
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith('quran-app-') && key !== CACHE_NAME && key !== MUSHAF_CACHE).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const req = event.request;

  // ✅ نتعامل فقط مع طلبات GET من نفس الموقع
  // (لا نخزّن API مواقيت الصلاة حتى لا تظهر مواقيت قديمة)
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // ✅ خطوط Google: تُحفظ مرة واحدة لتظهر بدون إنترنت
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.match(req).then(cached => cached || fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      }))
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  // 📖 صفحات المصحف لا تتغير: من الذاكرة أولًا، وتُحفظ عند أول فتح
  if (/\/mushaf\/\d{3}\.webp$/.test(url.pathname) || /\/tafsir\/\d{3}\.js$/.test(url.pathname) || /\/js\/(quran-text|mushaf-ayat|quran-en)\.js$/.test(url.pathname)) {
    event.respondWith(
      caches.open(MUSHAF_CACHE).then(cache =>
        cache.match(req, { ignoreSearch: true }).then(cached => cached || fetch(req).then(res => {
          if (res && res.status === 200) cache.put(req, res.clone());
          return res;
        }))
      )
    );
    return;
  }

  // ✅ الصفحات التعريفية (azkar.html وغيرها): من الشبكة دائمًا، ولا تُحفظ مكان التطبيق
  if (req.mode === 'navigate' && /\.html$/.test(url.pathname) && !/\/index\.html$/.test(url.pathname)) {
    event.respondWith(
      fetch(req).then(res => {
        if (res && res.status === 200) { const copy = res.clone(); caches.open(CACHE_NAME).then(c => c.put(req, copy)); }
        return res;
      }).catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
    );
    return;
  }

  // ✅ الصفحة نفسها: الشبكة أولًا، ثم النسخة المحفوظة عند انقطاع الإنترنت
  if (req.mode === 'navigate') {
    event.respondWith(
      // no-cache: يتحقق من الخادم في كل مرة، فلا تبقى نسخة قديمة من ذاكرة المتصفح
      fetch(req.url, { cache: 'no-cache', credentials: 'same-origin' })
        .then(res => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then(c => c.put('./index.html', copy));
          }
          return res;
        })
        .catch(() =>
          caches.match('./index.html').then(r => r || caches.match('./'))
        )
    );
    return;
  }

  // ✅ باقي ملفات الموقع (التنسيق، البيانات، الكود، الأيقونات):
  // من الإنترنت أولًا لتصل التحديثات فورًا، ومن الذاكرة عند الانقطاع
  event.respondWith(
    fetch(req, { cache: 'no-cache' })
      .then(res => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE_NAME).then(c => c.put(req, copy));
        }
        return res;
      })
      .catch(() => caches.match(req, { ignoreSearch: true }))
  );
});
