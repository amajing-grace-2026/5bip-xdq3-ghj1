// Service worker Amajing Portal — jaringan dulu, cache cadangan saat offline.
// Naikkan CACHE setiap rilis, dan samakan angka ?v= di index.html.
const CACHE = 'amajing-portal-v35';
const CORE = ['./', './index.html', './style.css', './sdk.js', './data.js', './app.js', './hitung.js', './jumlah.js', './baca.html', './baca.css', './baca.js', './manifest.webmanifest', './brand/logo-kecil-gelap.svg',
  './brand/ikon-192.png', './brand/favicon-32.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).catch(() => {}).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // Cache Storage dipakai bersama semua aplikasi di origin ini: hapus hanya cache lama milik sendiri
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => /^amajing-portal-v\d+$/.test(k) && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const req = e.request;
  const u = new URL(req.url);
  if (req.method !== 'GET' || u.origin !== location.origin || u.pathname.endsWith('.mp4')) return; // video langsung dari jaringan: Safari perlu jawaban per potongan (Range)
  e.respondWith(
    // no-cache juga untuk halaman utama: GitHub menyuruh browser menyimpannya 10 menit, jadi dulu halaman lama bisa bercampur dengan file baru
    fetch(req.url, { cache: 'no-cache' }).then(res => {
      if (res.redirected && req.mode === 'navigate') return Response.redirect(res.url);
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true, cacheName: CACHE })
      .then(hit => hit || (req.mode === 'navigate' ? caches.match('./index.html', { cacheName: CACHE }) : Response.error())))
  );
});
