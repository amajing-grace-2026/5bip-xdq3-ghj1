/* Penghitung pengunjung: online sekarang, kunjungan hari ini, pengunjung unik hari ini, total pengunjung.
   Server: portal-server/Code.gs (Google Apps Script). URL kosong = penghitung mati dan tidak tampil.
   Dimuat portal (index.html) dan semua game (lewat sdk.js), jadi orang yang sedang main tetap terhitung online.
   Yang dikirim hanya kode acak milik browser ini, tanpa data pribadi.
   Kunjungan baru = pertama buka, atau kembali setelah 30 menit. Unik = browser yang sama dihitung sekali per hari (WIB).
   Total = browser berbeda yang pernah datang sejak penghitung dipasang. */
(function () {
  'use strict';
  var URL_SERVER = 'https://script.google.com/macros/s/AKfycbyDEye7Rv51z1nylQzCz1W00iRN65zgaob-sbW7UQm9xwEZafdWgHSS7iZloj5HkSTM/exec';
  var url = window.AMJ_HITUNG || (/github\.io$/.test(location.hostname) ? URL_SERVER : '');
  if (!url || !window.fetch || window.__hitung) return;
  window.__hitung = true;
  var KUNCI = 'amj_hitung_v1', DETAK = 60000, JEDA = 30 * 60000, el = document.getElementById('ramai'), terakhir = 0, sibuk = false, cadangan = null;

  function hariWIB() { return new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10); }
  function baca() {
    var d = null; try { d = JSON.parse(localStorage.getItem(KUNCI)); } catch (e) { /* abaikan */ }
    if (!d || !/^[a-z0-9]{8,16}$/.test(d.id)) d = cadangan || { id: (Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2) + 'amajing0').slice(0, 12), t: 0, hari: '' };
    return d;
  }
  function tulis(d) { cadangan = d; try { localStorage.setItem(KUNCI, JSON.stringify(d)); } catch (e) { /* abaikan */ } }
  function angka(n) { return (+n || 0).toLocaleString('id-ID'); }
  function tampil(r) {
    if (!el) return;
    [['online', r.online], ['kunjungan', r.kunjungan], ['unik', r.unik], ['total', r.total]].forEach(function (x) { el.querySelector('[data-h=' + x[0] + ']').textContent = angka(x[1]); });
    el.className = 'ramai w siap'; el.hidden = false;
  }
  function kabari() {
    if (document.hidden || sibuk) return;
    sibuk = true; terakhir = Date.now();
    var d = baca(), h = hariWIB(), unik = d.hari !== h, perdana = !d.hari, baru = unik || Date.now() - d.t > JEDA;
    fetch(url + '?id=' + d.id + (baru ? '&v=1' : '') + (unik ? '&u=1' : '') + (perdana ? '&b=1' : '')).then(function (r) { return r.json(); }).then(function (r) {
      if (!r.ok) return;
      d.t = Date.now(); d.hari = h; tulis(d); tampil(r);
    }).catch(function () { /* offline atau server sibuk: dicoba lagi pada detak berikutnya */ }).then(function () { sibuk = false; if (el && !/siap/.test(el.className)) el.hidden = true; }); // belum ada angka: sembunyikan barisnya
  }
  if (el) el.hidden = false;
  // setelah halaman selesai dimuat, supaya tidak memperlambat banner
  if (document.readyState === 'complete') kabari(); else addEventListener('load', kabari);
  setInterval(kabari, DETAK);
  document.addEventListener('visibilitychange', function () { if (!document.hidden && Date.now() - terakhir > 30000) kabari(); });
})();
