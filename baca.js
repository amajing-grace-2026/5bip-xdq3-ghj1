// Pembaca buku Amajing Portal.
// baca.html?f=<alamat PDF di domain yang sama>&j=<judul>
// Halaman PDF digambar dengan PDF.js, lalu dibalik seperti buku: geser, ketuk tepi, tombol, atau panah keyboard.
// Lebar layar besar = dua halaman berdampingan; HP = satu halaman.
import * as pdfjs from 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/pdf.min.mjs';
pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/legacy/build/pdf.worker.min.mjs';

const $ = (id) => document.getElementById(id);
const buku = $('buku'), lembar = $('lembar'), lMuka = $('lMuka'), lPunggung = $('lPunggung');
const hKiri = $('hKiri'), hKanan = $('hKanan');
const jatuh = document.createElement('i'); jatuh.className = 'jatuh';
const bMuka = lMuka.querySelector('.bayang'), bPunggung = lPunggung.querySelector('.bayang');
const SIMPAN = 'amj_baca_v1';
const SKALA_SIMPAN = 'amj_baca_skala';
const SKALA_LEVEL = [1, 1.25, 1.5, 1.75, 2];   // perbesar halaman: 100%, 125%, 150%, 175%, 200%
let skala = 1;
try {
  const s = +localStorage.getItem(SKALA_SIMPAN);
  if (SKALA_LEVEL.indexOf(s) > -1) skala = s;
} catch (e) { /* penyimpanan diblokir */ }

const q = new URLSearchParams(location.search);
let doc = null, N = 0, rasio = 1.414;      // rasio = tinggi / lebar halaman
let dua = false;                            // mode dua halaman
let hal = 1;                                // halaman pertama yang terlihat (mode satu) / halaman kanan atau kiri pertama
let pw = 300, ph = 420;
let halTampil = 0;                          // halaman yang terakhir ditampilkan
let gerak = null;                           // balikan yang sedang berjalan
const gambar = new Map();                   // nomor halaman -> Promise<url gambar>
let ukuranGambar = 0;

function galat(teks, pdf) {
  const p = $('pesan'); p.className = 'galat';
  p.innerHTML = teks + (pdf ? '<br><br><a href="' + pdf + '">Buka PDF biasa</a>' : '') + '<br><br><a href="index.html#/perpustakaan">Kembali ke Perpustakaan</a>';
  buku.hidden = true; $('judul').textContent = 'Buku tidak bisa dibuka';
}

// ---------- alamat PDF: hanya dari domain yang sama ----------
let alamat = null;
try {
  const u = new URL(q.get('f') || '', location.href);
  if (u.origin === location.origin && /\.pdf$/i.test(u.pathname)) alamat = u.href;
} catch (e) { /* alamat salah */ }
const judul = (q.get('j') || '').slice(0, 120);
if (judul) { $('judul').textContent = judul; document.title = judul + ' · Amajing Portal'; }

// ---------- posisi halaman ----------
// Mode dua: lembar ke-s berisi kiri = 2s, kanan = 2s+1 (halaman 0 kosong, jadi sampul sendirian di kanan).
const lembarDari = (p) => Math.floor(p / 2);
const kiriDari = (s) => 2 * s, kananDari = (s) => 2 * s + 1;
const sAkhir = () => Math.floor(N / 2);
function bisa(arah) {
  if (!N) return false;
  if (dua) { const s = lembarDari(hal); return arah > 0 ? s < sAkhir() : s > 0; }
  return arah > 0 ? hal < N : hal > 1;
}

// ---------- gambar halaman ----------
function ambil(n) {
  if (n < 1 || n > N) return null;
  if (!gambar.has(n)) {
    gambar.set(n, (async () => {
      const page = await doc.getPage(n);
      const vp1 = page.getViewport({ scale: 1 });
      const lebarPx = Math.min(2400, Math.round(ukuranGambar));
      const vp = page.getViewport({ scale: lebarPx / vp1.width });
      const c = document.createElement('canvas');
      c.width = Math.round(vp.width); c.height = Math.round(vp.height);
      const ctx = c.getContext('2d');
      ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, c.width, c.height);
      await page.render({ canvasContext: ctx, viewport: vp }).promise;
      const blob = await new Promise((ok) => c.toBlob(ok, 'image/jpeg', 0.9));
      return URL.createObjectURL(blob);
    })());
  }
  return gambar.get(n);
}
function pasang(el, n, kosongBoleh) {
  el.dataset.n = n;
  el.querySelectorAll('img').forEach((i) => i.remove());
  el.classList.remove('kosong', 'muat', 'isi');
  if (n < 1 || n > N) { if (kosongBoleh) el.classList.add('kosong'); return; }
  el.classList.add('muat', 'isi');
  ambil(n).then((url) => {
    if (el.dataset.n !== String(n)) return;
    const img = new Image(); img.alt = 'Halaman ' + n; img.src = url; img.draggable = false;
    el.insertBefore(img, el.firstChild); el.classList.remove('muat');
  }).catch(() => { if (el.dataset.n === String(n)) el.classList.remove('muat'); });
}
function siapkanSekitar() {
  for (let d = -2; d <= 4; d++) ambil(hal + d);
}

// ---------- tampilan diam ----------
function tampil() {
  if (dua) {
    const s = lembarDari(hal);
    pasang(hKiri, kiriDari(s), true); pasang(hKanan, kananDari(s), true);
  } else {
    pasang(hKanan, hal, false);
  }
  hKanan.appendChild(jatuh); jatuh.style.opacity = 0;
  lembar.hidden = true;
  const s = lembarDari(hal);
  const a = dua ? Math.max(1, kiriDari(s)) : hal, b = dua ? Math.min(N, kananDari(s)) : hal;
  $('nomor').textContent = (a === b ? a : a + '–' + b) + ' / ' + N;
  if (halTampil !== hal) { $('meja').scrollTop = 0; $('meja').scrollLeft = 0; halTampil = hal; }   // halaman baru dibaca dari kiri atas
  $('geser').value = hal;
  $('mundur').disabled = !bisa(-1); $('maju').disabled = !bisa(1);
  siapkanSekitar();
  if (alamat) try {
    const m = JSON.parse(localStorage.getItem(SIMPAN) || '{}'); m[alamat] = hal;
    localStorage.setItem(SIMPAN, JSON.stringify(m));
  } catch (e) { /* penyimpanan penuh atau diblokir */ }
}

// ---------- ukuran ----------
function atur() {
  const m = $('meja').getBoundingClientRect();
  const lebar = m.width - 24, tinggi = m.height - 24;
  // saat diperbesar, buku selalu satu halaman dan bisa digulir (ke bawah dan ke samping)
  dua = skala === 1 && innerWidth >= 900 && m.height >= 480 && innerWidth > innerHeight;
  // HP mendatar: halaman pas lebar layar dan digulir ke bawah, supaya tulisannya tidak terlalu kecil
  const gulir = skala > 1 || (!dua && innerWidth > innerHeight && tinggi / rasio < lebar * 0.6);
  document.body.classList.toggle('gulir', gulir);
  const dasar = gulir ? Math.min(lebar, 760) : Math.min(dua ? lebar / 2 : lebar, tinggi / rasio);
  pw = Math.floor(dasar * skala);
  ph = Math.floor(pw * rasio);
  buku.style.touchAction = skala > 1 ? 'auto' : '';
  buku.classList.toggle('satu', !dua);
  buku.style.setProperty('--pw', pw + 'px');
  buku.style.setProperty('--ph', ph + 'px');
  buku.style.setProperty('--bw', (dua ? pw * 2 : pw) + 'px');
  buku.style.setProperty('--kanan', (dua ? pw : 0) + 'px');
  // gambar lebih tajam dari layar supaya tetap jelas saat dicubit-perbesar di HP
  const perlu = pw * Math.min(3, devicePixelRatio || 1) * (dua ? 1.2 : 1.6);
  if (perlu > ukuranGambar * 1.25 || !ukuranGambar) {
    ukuranGambar = perlu;
    gambar.forEach((p) => p.then((u) => URL.revokeObjectURL(u)).catch(() => {}));
    gambar.clear();
  }
}

// ---------- membalik ----------
// p = 0: lembar rata di kanan. p = 1: lembar sudah terbalik ke kiri.
function setP(p) {
  gerak.p = p;
  lembar.style.transform = 'rotateY(' + (-180 * p) + 'deg)';
  const t = Math.sin(Math.PI * p);
  bMuka.style.opacity = Math.min(1, p * 1.6);
  bPunggung.style.opacity = Math.min(1, (1 - p) * 1.6);
  jatuh.style.opacity = (gerak.arah > 0 ? 1 - p : p) * 0.9 * (0.4 + t);
}
function mulai(arah) {
  if (gerak || !bisa(arah)) return false;
  gerak = { arah, p: arah > 0 ? 0 : 1 };
  lembar.classList.remove('jalan');
  if (dua) {
    const s = lembarDari(hal);
    if (arah > 0) {          // kanan sekarang dibalik ke kiri, kanan berikut terlihat di bawah
      pasang(lMuka, kananDari(s), true); pasang(lPunggung, kiriDari(s + 1), true);
      pasang(hKanan, kananDari(s + 1), true);
    } else {                 // kiri sekarang dibalik kembali ke kanan, kiri sebelumnya terlihat di bawah
      pasang(lMuka, kananDari(s - 1), true); pasang(lPunggung, kiriDari(s), true);
      pasang(hKiri, kiriDari(s - 1), true);
    }
  } else {
    if (arah > 0) { pasang(lMuka, hal, false); pasang(hKanan, hal + 1, false); }
    else { pasang(lMuka, hal - 1, false); pasang(hKanan, hal, false); }
    pasang(lPunggung, 0, false);
  }
  (dua && arah < 0 ? hKiri : hKanan).appendChild(jatuh);
  lembar.hidden = false;
  setP(gerak.p);
  return true;
}
function selesai(jadi, durasi) {
  if (!gerak) return;
  const g = gerak, akhir = (g.arah > 0) === jadi ? 1 : 0;
  lembar.style.setProperty('--durasi', (durasi || 0.5) + 's');
  void lembar.offsetWidth;
  lembar.classList.add('jalan');
  g.selesai = true;
  setP(akhir);
  let beres = false;
  const tutup = () => {
    if (beres) return; beres = true;
    lembar.classList.remove('jalan');
    if (jadi) hal = dua ? Math.max(0, 2 * (lembarDari(hal) + g.arah)) || 1 : hal + g.arah;
    if (dua && hal === 0) hal = 1;
    gerak = null; tampil();
  };
  lembar.addEventListener('transitionend', tutup, { once: true });
  setTimeout(tutup, (durasi || 0.5) * 1000 + 120);
}
function balik(arah) {
  if (gerak) return;
  if (mulai(arah)) requestAnimationFrame(() => selesai(true, 0.6));
}
function lompat(n) {
  if (gerak) return;
  hal = Math.max(1, Math.min(N, n)); tampil();
}

// ---------- perbesar / perkecil halaman ----------
function labelSkala() {
  const t = Math.round(skala * 100) + '%';
  $('besar').title = skala < 2 ? 'Perbesar tulisan (sekarang ' + t + ')' : 'Sudah ukuran terbesar (' + t + ')';
  $('kecil').title = skala > 1 ? 'Perkecil tulisan (sekarang ' + t + ')' : 'Sudah ukuran terkecil (100%)';
  $('besar').disabled = skala >= 2; $('kecil').disabled = skala <= 1;
}
function ubahSkala(langkah) {
  if (gerak) return;
  const i = Math.max(0, Math.min(SKALA_LEVEL.length - 1, SKALA_LEVEL.indexOf(skala) + langkah));
  if (SKALA_LEVEL[i] === skala) return;
  skala = SKALA_LEVEL[i];
  try { localStorage.setItem(SKALA_SIMPAN, String(skala)); } catch (e) { /* tidak apa */ }
  atur(); tampil(); labelSkala();
  $('meja').scrollTop = 0; $('meja').scrollLeft = 0;
}
$('besar').onclick = () => ubahSkala(1);
$('kecil').onclick = () => ubahSkala(-1);
labelSkala();

// ---------- geser dengan jari atau mouse ----------
let tekan = null;
const diperbesar = () => window.visualViewport && visualViewport.scale > 1.05;
buku.addEventListener('pointerdown', (e) => {
  if (e.button > 0 || diperbesar() || (gerak && gerak.selesai)) return;
  tekan = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId, mulai: false };
});
buku.addEventListener('pointermove', (e) => {
  if (!tekan || e.pointerId !== tekan.id) return;
  const dx = e.clientX - tekan.x, dy = e.clientY - tekan.y;
  if (!tekan.mulai) {
    if (skala > 1) return;      // saat diperbesar, geser untuk menggulir, bukan membalik halaman
    if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy)) return;
    if (!mulai(dx < 0 ? 1 : -1)) { tekan = null; return; }
    tekan.mulai = true; buku.classList.add('tarik');
    try { buku.setPointerCapture(e.pointerId); } catch (er) { /* tidak apa */ }
  }
  const jarak = pw * (dua ? 1.6 : 1.3);
  const p = gerak.arah > 0 ? -dx / jarak : 1 - dx / jarak;
  setP(Math.max(0, Math.min(1, p)));
  tekan.vx = dx / Math.max(1, performance.now() - tekan.t);
});
function lepas(e, batal) {
  if (!tekan || e.pointerId !== tekan.id) return;
  const t = tekan; tekan = null; buku.classList.remove('tarik');
  const dx = e.clientX - t.x, dt = performance.now() - t.t;
  if (t.mulai) {
    if (batal) return selesai(false, 0.3);
    const cepat = Math.abs(dx) / dt > 0.45;
    const jadi = gerak.arah > 0 ? gerak.p > 0.35 || (cepat && dx < 0) : gerak.p < 0.65 || (cepat && dx > 0);
    return selesai(jadi, jadi ? 0.45 : 0.3);
  }
  if (batal || Math.abs(dx) > 10 || dt > 400) return;
  // ketuk: tepi kanan maju, tepi kiri mundur, tengah sembunyikan atau tampilkan tombol
  const r = buku.getBoundingClientRect(), x = (e.clientX - r.left) / r.width;
  if (x > 0.7) balik(1); else if (x < 0.3) balik(-1); else document.body.classList.toggle('fokus');
}
buku.addEventListener('pointerup', (e) => lepas(e, false));
buku.addEventListener('pointercancel', (e) => lepas(e, true));
buku.addEventListener('contextmenu', (e) => e.preventDefault());

$('maju').onclick = () => balik(1);
$('mundur').onclick = () => balik(-1);
$('geser').oninput = (e) => lompat(+e.target.value);
addEventListener('keydown', (e) => {
  if (e.target.tagName === 'INPUT' && e.key !== 'Escape') return;
  if (e.key === 'ArrowRight' || e.key === 'PageDown' || e.key === ' ') { e.preventDefault(); balik(1); }
  else if (e.key === 'ArrowLeft' || e.key === 'PageUp') { e.preventDefault(); balik(-1); }
  else if (e.key === 'Home') lompat(1);
  else if (e.key === 'End') lompat(N);
});
$('layar').onclick = () => {
  if (document.fullscreenElement) document.exitFullscreen();
  else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
};
if (!document.documentElement.requestFullscreen) $('layar').hidden = true;
let tunda = 0;
addEventListener('resize', () => {
  clearTimeout(tunda);
  tunda = setTimeout(() => { if (gerak || !N) return; atur(); tampil(); }, 150);
});

// ---------- buka ----------
(async () => {
  if (!alamat) return galat('Alamat buku tidak dikenal.');
  $('unduh').href = alamat;
  $('pesan').textContent = 'Membuka buku…';
  try {
    doc = await pdfjs.getDocument({ url: alamat }).promise;
  } catch (e) {
    return galat('Buku gagal dimuat. Periksa koneksi internet, lalu muat ulang halaman ini.', alamat);
  }
  N = doc.numPages;
  const v = (await doc.getPage(1)).getViewport({ scale: 1 });
  rasio = v.height / v.width;
  $('geser').max = N;
  try { hal = Math.max(1, Math.min(N, JSON.parse(localStorage.getItem(SIMPAN) || '{}')[alamat] || 1)); } catch (e) { hal = 1; }
  $('pesan').textContent = hal > 1 ? 'Lanjut dari halaman ' + hal + '.' : 'Geser ke kiri atau ketuk tepi kanan untuk membalik halaman.';
  setTimeout(() => { if (!$('pesan').classList.contains('galat')) $('pesan').textContent = ''; }, 4000);
  atur(); tampil();
  window.BACA = { balik, lompat, keadaan: () => ({ hal, N, dua, pw, ph, gerak: !!gerak }) };
})();
