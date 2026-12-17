// Giup app chay khi mat mang. Moi lan sua app thi tang so phien ban.
const CACHE = 'den-long-13';
const FILES = ['./', 'index.html', 'data.js', 'manifest.json', 'fonts.css', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'anh/banner-anh-mau.jpg', 'anh/banner-chuan-bi.jpg', 'anh/banner-giao-tiep.jpg', 'anh/banner-hang-chau.jpg', 'anh/banner-lich-trinh.jpg', 'anh/banner-thuong-hai.jpg', 'anh/icon-an.jpg', 'anh/icon-ks.jpg', 'anh/icon-lac.jpg', 'anh/icon-noi.jpg', 'anh/icon-pack.jpg', 'anh/icon-pin.jpg', 'anh/icon-sos.jpg', 'anh/icon-todo.jpg', 'anh/icon-vi.jpg'];

self.addEventListener('install', e => e.waitUntil(
  caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())
));
self.addEventListener('activate', e => e.waitUntil(
  caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('den-long-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch: true })).then(r => r || fetch(e.request)));
});
