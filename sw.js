/* Pratika service worker (Sandbox v0.12.3)
   Yalnızca uygulamanın kendi statik dosyalarını önbelleğe alır: arayüz çevrimdışı açılabilsin diye.
   Görüşme kayıtları ve sesli notlar ağdan gelmez (cihazdaki dosyadan ve IndexedDB'den okunur);
   service worker bunlara hiç dokunmaz ve hiçbir medyayı önbelleğe almaz.
   v0.6.0: Uygulama dosyaları önce bu sürümün önbelleğinden verilir; böylece sayfa, simgeler ve manifest
   her zaman aynı sürümden gelir. Yeni sürüm kurulurken dosyalar tarayıcı önbelleği atlanarak ağdan alınır
   ve kendiliğinden devreye girmez: sayfa "skip" mesajını kullanıcı onayıyla gönderir. */
const VERSION = 'pratika-v0.12.3';
const SHELL = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png', './icon-maskable-512.png',
  './font-manrope-latin.woff2', './font-manrope-latin-ext.woff2', './font-newsreader-latin.woff2', './font-newsreader-latin-ext.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })))));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('pratika-') && k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', e => {
  if (e.data === 'skip') self.skipWaiting();
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  const path = url.pathname.replace(/^.*\//, './').replace(/^\.\/$/, './');
  const isShell = req.mode === 'navigate' || SHELL.includes(path);
  if (!isShell) return; // başka hiçbir isteğe karışılmaz
  const key = req.mode === 'navigate' ? './index.html' : path;
  // Önce bu sürümün önbelleği, yoksa ağ: sayfa ile yardımcı dosyalar farklı sürümlerden karışmaz.
  e.respondWith(
    caches.open(VERSION)
      .then(c => c.match(key, { ignoreSearch: true }))
      .then(hit => hit || fetch(req).catch(() => caches.match('./index.html')))
  );
});
