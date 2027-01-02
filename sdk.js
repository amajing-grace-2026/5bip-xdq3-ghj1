/* Amajing SDK — dipakai bersama oleh portal dan semua game di domain yang sama.
   Data hanya tersimpan di browser ini (localStorage 'amj_portal_v1').
   Di dalam game: window.AMJ_GAME = 'id-game' sebelum file ini dimuat. Waktu main dan rekor tercatat sendiri.
   Game baru bisa memanggil: window.amajing && amajing.skor(1200, 'Rp 1.200') */
(function () {
  'use strict';
  if (window.amajing) return;
  var KUNCI = 'amj_portal_v1';
  var ATURAN = {
    streak: [10, 15, 20, 25, 30, 40, 60], // koin hari ke-1..7, lalu tetap 60
    mainTiap: 300, mainKoin: 5, mainMaks: 40, // tiap 5 menit main, maksimal per hari
    rekorKoin: 15, rekorMaks: 3,              // satu kali per game per hari
    promoKoin: 15, promoMaks: 3, promoDetik: 15,
    diamDetik: 300 // tanpa sentuhan selama ini = tidak dihitung main
  };

  function hari(d) { d = d || new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function kemarin() { var d = new Date(); d.setDate(d.getDate() - 1); return hari(d); }
  function baca() {
    var d; try { d = JSON.parse(localStorage.getItem(KUNCI)); } catch (e) { d = null; }
    if (!d || typeof d !== 'object') d = {};
    d.koin = +d.koin || 0; d.main = d.main || {}; d.skor = d.skor || {}; d.punya = d.punya || []; d.riwayat = d.riwayat || [];
    d.streak = d.streak || { tgl: '', n: 0 };
    if (!d.kini || d.kini.tgl !== hari()) d.kini = { tgl: hari(), detik: 0, koinMain: 0, rekor: {}, game: {}, promo: 0, misi: {} };
    return d;
  }
  function tulis(d) { try { localStorage.setItem(KUNCI, JSON.stringify(d)); return true; } catch (e) { return false; } }
  // Selalu baca ulang sebelum menulis, karena portal dan game bisa terbuka bersamaan di dua tab.
  function ubah(fn) { var d = baca(), r = fn(d); tulis(d); return r; }
  function beri(d, n, sebab) { d.koin += n; d.riwayat.unshift({ t: Date.now(), n: n, s: sebab }); d.riwayat = d.riwayat.slice(0, 30); }

  // ---------- pembaca rekor dari simpanan tiap game (game tidak perlu diubah) ----------
  function json(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } }
  function angka(n) { return Math.round(n).toLocaleString('id-ID'); }
  var PEMBACA = {
    neonrush: function (cb) {
      var best = null;
      try {
        for (var i = 0; i < localStorage.length; i++) {
          var k = localStorage.key(i);
          if (k !== 'nr_guest' && k.indexOf('nr_backup_') !== 0) continue;
          var d = json(k); if (d && (!best || (+d.rep || 0) > best.rep)) best = { rep: +d.rep || 0, wins: +d.wins || 0 };
        }
      } catch (e) { /* abaikan */ }
      cb(best && best.rep > 0 ? { n: best.rep, teks: angka(best.rep) + ' REP, ' + best.wins + ' kali menang' } : null);
    },
    warungkopi: function (cb) {
      var s = json('amj-warung-kopi-naik-kelas-v1'), p = s && s.p, n = p && p.total ? +p.total.pendapatan || 0 : 0;
      cb(n > 0 ? { n: n, teks: 'Omzet Rp ' + angka(n) + ' sampai hari ke-' + (p.hari - 1) } : null);
    },
    sentracom: function (cb) {
      var l = json('sentracom-v2-top'), n = 0;
      if (Array.isArray(l)) l.forEach(function (b) { n = Math.max(n, b && +b.nilai || 0); });
      cb(n > 0 ? { n: n, teks: 'Skor ' + angka(n) } : null);
    },
    gabungtinta: function (cb) { var s = json('gabungtinta.v1'), n = s ? +s.rekor || 0 : 0; cb(n > 0 ? { n: n, teks: 'Skor ' + angka(n) } : null); },
    perangtinta: function (cb) { var s = json('perangtinta.v1'), n = s ? +s.rekor || 0 : 0; cb(n > 0 ? { n: n, teks: 'Wilayah terluas ' + n.toFixed(1).replace('.', ',') + '%' } : null); },
    ojek: function (cb) { var s = json('amj-ojek-hujan-v1'), n = s ? +s.skorTinggi || 0 : 0; cb(n > 0 ? { n: n, teks: 'Rp ' + angka(n) + ' dalam satu shift' } : null); },
    ngebut: function (cb) {
      var n = 0; try { for (var i = 0; i < localStorage.length; i++) if (localStorage.key(i).indexOf('ngebut-best-') === 0) n++; } catch (e) { /* abaikan */ }
      cb(n ? { n: n, teks: n + ' rute selesai' } : null);
    },
    dunia: function (cb) {
      var s = window.__dunia && window.__dunia.S, n = s && s.stats ? s.stats.peak : 0;
      cb(n > 2 ? { n: n, teks: 'Puncak ' + angka(n) + ' jiwa' } : null);
    },
    tokokomputer: function (cb) {
      var buat = false, r;
      try { r = indexedDB.open('amajing-toko-komputer'); } catch (e) { return cb(null); }
      // Belum pernah main: batalkan, jangan sampai kita membuat database kosong milik game.
      r.onupgradeneeded = function () { buat = true; r.transaction.abort(); };
      r.onerror = function (e) { if (buat && e.preventDefault) e.preventDefault(); cb(null); };
      r.onsuccess = function () {
        var db = r.result;
        try {
          var q = db.transaction('kv', 'readonly').objectStore('kv').get('board');
          q.onsuccess = function () { var b = q.result && q.result[0]; db.close(); cb(b && b.worth > 0 ? { n: b.worth, teks: 'Nilai usaha Rp ' + angka(b.worth) } : null); };
          q.onerror = function () { db.close(); cb(null); };
        } catch (e) { db.close(); cb(null); }
      };
    }
  };

  function skor(id, n, teks, diam) {
    n = +n; if (!id || !isFinite(n)) return false;
    var lama = baca().skor[id];
    if (lama && n <= lama.n) return false;
    var dapat = ubah(function (d) {
      d.skor[id] = { n: n, teks: String(teks == null ? angka(n) : teks).slice(0, 80), t: Date.now() };
      if (diam || d.kini.rekor[id] || Object.keys(d.kini.rekor).length >= ATURAN.rekorMaks) return 0;
      d.kini.rekor[id] = 1; beri(d, ATURAN.rekorKoin, 'Rekor baru'); return ATURAN.rekorKoin;
    });
    if (dapat) kabar('Rekor baru! +' + dapat + ' koin');
    return true;
  }
  function cekRekor(id, diam, selesai) {
    if (!PEMBACA[id]) { if (selesai) selesai(); return; }
    PEMBACA[id](function (r) { if (r) skor(id, r.n, r.teks, diam); if (selesai) selesai(); });
  }

  // ---------- pesan kecil di dalam game, tidak menghalangi sentuhan ----------
  function kabar(teks) {
    if (!ID || !document.body) return;
    var el = document.createElement('div');
    el.setAttribute('role', 'status'); el.textContent = teks;
    el.style.cssText = 'position:fixed;left:50%;top:calc(12px + env(safe-area-inset-top));transform:translateX(-50%);z-index:2147483000;pointer-events:none;' +
      'background:#ffb347;color:#1d1405;font:700 14px/1.2 system-ui,sans-serif;padding:9px 16px;border-radius:99px;box-shadow:0 6px 20px rgba(0,0,0,.35);transition:opacity .4s';
    document.body.appendChild(el);
    setTimeout(function () { el.style.opacity = 0; }, 2600); setTimeout(function () { el.remove(); }, 3100);
  }

  var ID = window.AMJ_GAME || null, ASAL = document.currentScript ? document.currentScript.src.replace(/[^\/]*$/, '') : '';
  window.amajing = {
    ATURAN: ATURAN, KUNCI: KUNCI, baca: baca, ubah: ubah, beri: beri, hari: hari, kemarin: kemarin, cekRekor: cekRekor, PEMBACA: PEMBACA,
    skor: function (n, teks) { return skor(ID, n, teks); },
    koin: function () { return baca().koin; }
  };
  if (!ID) return;

  // orang yang sedang main ikut terhitung online di portal
  if (ASAL) { var ht = document.createElement('script'); ht.src = ASAL + 'hitung.js'; ht.async = true; document.head.appendChild(ht); var jm = document.createElement('script'); jm.src = ASAL + 'jumlah.js'; jm.async = true; document.head.appendChild(jm); }

  // ---------- pencatat waktu main ----------
  var aksi = Date.now(), DETAK = 10;
  ['pointerdown', 'keydown', 'touchstart', 'wheel'].forEach(function (e) { addEventListener(e, function () { aksi = Date.now(); }, { capture: true, passive: true }); });
  ubah(function (d) { var m = d.main[ID] = d.main[ID] || { detik: 0, kali: 0, t: 0 }; m.kali++; m.t = Date.now(); });
  cekRekor(ID, true); // rekor lama sebelum ada portal dicatat tanpa hadiah
  var putaran = 0;
  setInterval(function () {
    if (document.hidden || Date.now() - aksi > ATURAN.diamDetik * 1000) return;
    var dapat = ubah(function (d) {
      var m = d.main[ID] = d.main[ID] || { detik: 0, kali: 1, t: 0 };
      m.detik += DETAK; m.t = Date.now();
      var lama = Math.floor(d.kini.detik / ATURAN.mainTiap);
      d.kini.detik += DETAK; d.kini.game[ID] = (d.kini.game[ID] || 0) + DETAK;
      if (Math.floor(d.kini.detik / ATURAN.mainTiap) > lama && d.kini.koinMain < ATURAN.mainMaks) {
        d.kini.koinMain += ATURAN.mainKoin; beri(d, ATURAN.mainKoin, 'Bermain 5 menit'); return ATURAN.mainKoin;
      }
      return 0;
    });
    if (dapat) kabar('+' + dapat + ' koin');
    if (++putaran % 2 === 0) cekRekor(ID);
  }, DETAK * 1000);
  addEventListener('pagehide', function () { cekRekor(ID); });
})();
