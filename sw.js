const CACHE = 'prospect-hub-v6';
const CORE = [
  './',
  './index.html',
  './manifest.json',
  './assets/icon.svg',
  './assets/hub.css',
  './assets/hub-data.js',
  './assets/hub-core.js',
  './assets/qr.js',
  './assets/audio-player.js',
  './assets/lesson-studio.css',
  './assets/lesson-content.js',
  './assets/lesson-studio.js',
  './prospect1/',
  './prospect2/',
  './prospect3/',
  './dictation/',
  './mistakes/',
  './grammar-basics/',
  './print-exam/'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then(c => c.addAll(CORE).catch(() => {})).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;

  // Cache-first for MP3 audio clips (fast + offline replay!)
  if (url.pathname.endsWith('.mp3')) {
    e.respondWith(
      caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, clone));
        }
        return res;
      }))
    );
    return;
  }

  // Network-first with cache fallback for HTML/CSS/JS/JSON
  e.respondWith(
    fetch(e.request).then(res => {
      if (res && res.ok) {
        const clone = res.clone();
        caches.open(CACHE).then(c => c.put(e.request, clone));
      }
      return res;
    }).catch(() => caches.match(e.request))
  );
});
