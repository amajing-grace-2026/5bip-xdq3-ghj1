/* Jumlah main dan orang online per game. Server: portal-hitung-server/ (Cloudflare).
   Di dalam game (window.AMJ_GAME ada): memberi kabar tiap 60 detik selama game terlihat, dan sekali saat keluar.
   Di portal: mengambil angka tiap 60 detik lalu mengisi setiap [data-jm="id game"].
   Yang dikirim hanya kode acak milik browser ini dan id game, tanpa data pribadi. */
(function () {
  'use strict';
  var url = window.AMJ_JUMLAH || (/github\.io$/.test(location.hostname) ? 'https://portal-hitung.amajinglabs.workers.dev/' : '');
  if (!url || !window.fetch || window.__jumlah) return;
  window.__jumlah = true;
  var ID = window.AMJ_GAME, DETAK = 60000, KUNCI = 'amj_jumlah_v1', data = null, terakhir = 0, sibuk = false, main = false, kode = '';

  function ambil(p, lanjut) {
    if (sibuk) return;
    sibuk = true; terakhir = Date.now();
    fetch(url + p).then(function (r) { return r.json(); }).then(function (r) { if (r.ok && lanjut) lanjut(r.game); }).catch(function () { /* offline: dicoba lagi pada detak berikutnya */ }).then(function () { sibuk = false; });
  }

  if (ID) { // ---------- di dalam game ----------
    try { kode = localStorage.getItem(KUNCI) || ''; } catch (e) { /* abaikan */ }
    if (!/^[a-z0-9]{8,16}$/.test(kode)) { kode = (Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2) + 'amajing0').slice(0, 12); try { localStorage.setItem(KUNCI, kode); } catch (e) { /* abaikan */ } }
    var alamat = '?g=' + ID + '&id=' + kode;
    var kabari = function () { if (!document.hidden) ambil(alamat + (main ? '&m=1' : '')); };
    var sentuh = function () {
      if (main) return;
      main = true; ['pointerdown', 'keydown'].forEach(function (e) { removeEventListener(e, sentuh, true); });
      (function coba() { if (sibuk) setTimeout(coba, 500); else kabari(); })();
    };
    ['pointerdown', 'keydown'].forEach(function (e) { addEventListener(e, sentuh, { capture: true, passive: true }); });
    kabari(); setInterval(kabari, DETAK);
    document.addEventListener('visibilitychange', function () { if (!document.hidden && Date.now() - terakhir > 30000) kabari(); });
    addEventListener('pageshow', function (e) { if (e.persisted) kabari(); });
    addEventListener('pagehide', function () { if (navigator.sendBeacon) navigator.sendBeacon(url + alamat + '&k=1'); });
    return;
  }

  // ---------- di portal ----------
  function angka(n) { return (+n || 0).toLocaleString('id-ID'); }
  function isi() {
    if (!data) return;
    Array.prototype.forEach.call(document.querySelectorAll('[data-jm]'), function (el) {
      var x = data[el.getAttribute('data-jm')] || [0, 0];
      el.innerHTML = '<span class="on' + (x[1] ? ' ada' : '') + '"><i></i><b>' + angka(x[1]) + '</b> online</span>' + (x[0] ? '<span>Dimainkan <b>' + angka(x[0]) + '</b> kali</span>' : '');
    });
  }
  function segar() { if (!document.hidden) ambil('', function (d) { data = d; isi(); }); }
  window.AMJ_ISI_JUMLAH = isi; // dipanggil app.js setiap kali halaman dilukis ulang
  segar(); setInterval(segar, DETAK);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && Date.now() - terakhir > 5000) segar(); });
  addEventListener('pageshow', function (e) { if (e.persisted) segar(); });
})();
