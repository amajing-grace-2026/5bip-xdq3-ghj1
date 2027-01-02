(function () {
  'use strict';
  var A = window.amajing, R = A.ATURAN, $ = function (id) { return document.getElementById(id); };
  var kat = 'Semua', cari = '', utama = '';

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return '&#' + c.charCodeAt(0) + ';'; }); }
  function angka(n) { return (+n || 0).toLocaleString('id-ID'); }
  function cariId(l, id) { return l.filter(function (x) { return x.id === id; })[0]; }
  function gameId(id) { return cariId(GAMES, id); }
  function semua(sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); }
  function lama(d) { if (d < 60) return 'kurang dari 1 menit'; var m = Math.round(d / 60); return m < 60 ? m + ' menit' : Math.floor(m / 60) + ' jam ' + (m % 60) + ' menit'; }
  function koin(n) { return '<i class="koin"></i>' + angka(n); }
  var tKabar;
  function kabar(t) { var k = $('kabar'); k.textContent = t; k.hidden = false; clearTimeout(tKabar); tKabar = setTimeout(function () { k.hidden = true; }, 2600); }

  // ---------- hadiah dan misi harian ----------
  var MISI = [
    { id: 'main10', nama: 'Main 10 menit', hadiah: 15, maks: 10, satuan: ' menit', nilai: function (k) { return Math.floor(k.detik / 60); } },
    { id: 'dua', nama: 'Coba 2 game berbeda', hadiah: 15, maks: 2, satuan: ' game', nilai: function (k) { return Object.keys(k.game).length; } },
    { id: 'rekor', nama: 'Pecahkan 1 rekor', hadiah: 20, maks: 1, satuan: ' rekor', nilai: function (k) { return Object.keys(k.rekor).length; } }
  ];
  function klaimHarian() {
    var n = A.ubah(function (d) {
      if (d.streak.tgl === A.hari()) return 0;
      d.streak.n = d.streak.tgl === A.kemarin() ? d.streak.n + 1 : 1; d.streak.tgl = A.hari();
      var h = R.streak[Math.min(d.streak.n, 7) - 1]; A.beri(d, h, 'Hadiah hari ke-' + d.streak.n); return h;
    });
    if (n) kabar('+' + n + ' koin. Datang lagi besok!');
    lukis();
  }
  function klaimMisi(id) {
    var m = cariId(MISI, id);
    var ok = A.ubah(function (d) { if (d.kini.misi[id] || m.nilai(d.kini) < m.maks) return 0; d.kini.misi[id] = 1; A.beri(d, m.hadiah, 'Misi: ' + m.nama); return 1; });
    if (ok) kabar('+' + m.hadiah + ' koin');
    lukis();
  }
  function bagianHarian(d) {
    var sudah = d.streak.tgl === A.hari(), jalan = sudah ? d.streak.n : d.streak.tgl === A.kemarin() ? d.streak.n + 1 : 1, pos = Math.min(jalan, 7), h = '';
    for (var i = 1; i <= 7; i++) h += '<div class="' + (i < pos || (i === pos && sudah) ? 'sudah' : i === pos ? 'kini' : '') + '"><small>' + (i === 7 ? '7+' : i) + '</small>' + R.streak[i - 1] + '</div>';
    return '<section class="harian" aria-label="Hadiah dan misi harian"><div><h2>Hadiah harian</h2><div class="hari7">' + h + '</div>' +
      '<button class="btn" data-a="harian"' + (sudah ? ' disabled' : '') + '>' + (sudah ? 'Sudah diambil, sampai besok' : 'Ambil ' + R.streak[pos - 1] + ' koin') + '</button></div>' +
      '<div><h2>Misi hari ini</h2><ul class="misi">' + MISI.map(function (m) {
        var n = Math.min(m.nilai(d.kini), m.maks), klaim = d.kini.misi[m.id];
        return '<li><div>' + m.nama + '<small>' + n + ' dari ' + m.maks + m.satuan + '</small><progress max="' + m.maks + '" value="' + n + '" aria-label="' + m.nama + '"></progress></div>' +
          '<button class="btn kecil" data-a="misi" data-v="' + m.id + '"' + (klaim || n < m.maks ? ' disabled' : '') + '>' + (klaim ? 'Selesai' : '+' + m.hadiah + ' koin') + '</button></li>';
      }).join('') + '</ul></div></section>';
  }

  // ---------- banner bergerak ----------
  // Setiap game punya sampul/<nama>.jpg + .mp4 (16:9) dan -lebar.jpg + -lebar.mp4 (21:9), dibuat dengan portal-banner/.
  // Hemat untuk HP RAM 4 GB: video baru dimuat setelah gambar selesai, hanya yang paling dekat tengah layar yang jalan
  // (HP / perangkat kecil 1, laptop 3), dan yang tidak jalan dilepas dari memori. Internet lambat atau hemat data: gambar saja.
  var net = navigator.connection || {}, mata, tampak = [], siap = false;
  var diam = matchMedia('(prefers-reduced-motion: reduce)').matches || net.saveData || /2g|3g/.test(net.effectiveType || '');
  function maks() { return innerWidth <= 720 || navigator.deviceMemory <= 4 || navigator.hardwareConcurrency <= 2 ? 1 : 3; }
  function video(g, lebar) { return '<i class="gerak" data-gerak="' + g.sampul.replace('.jpg', '.mp4') + '"' + (lebar ? ' data-lebar="' + g.sampul.replace('.jpg', '-lebar.mp4') + '"' : '') + '></i>'; }
  // fokus = bagian gambar (dari kiri, persen) yang harus tetap terlihat saat banner dipotong jadi kotak di HP; tepi atasnya juga tidak dipotong
  function fokus(g) { return g.fokus ? ' style="--fokus:' + g.fokus + '%;--atas:0%"' : ''; }
  function lepas(k) { var v = k.firstChild; if (!v) return; v.onplaying = null; v.pause(); v.removeAttribute('src'); v.load(); k.textContent = ''; k.className = 'gerak'; }
  function nyala(k) {
    var v = k.firstChild, p;
    if (!v) {
      v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true'); v.tabIndex = -1;
      v.onplaying = function () { k.className = 'gerak jalan'; };
      v.src = innerWidth > 720 && k.getAttribute('data-lebar') || k.getAttribute('data-gerak'); k.appendChild(v);
    }
    if (v.paused) { p = v.play(); if (p && p.catch) p.catch(function () { }); }
  }
  function pilih() {
    if (!siap) return;
    tampak = tampak.filter(function (k) { return k.isConnected; });
    var dlg = document.querySelector('dialog[open]'), tengah = innerHeight / 2;
    var urut = tampak.filter(function (k) { return !dlg || dlg.contains(k); }).map(function (k) { var r = k.getBoundingClientRect(); return { k: k, j: Math.abs(r.top + r.height / 2 - tengah) }; }).sort(function (a, b) { return a.j - b.j; });
    var jalan = urut.slice(0, maks()).map(function (x) { return x.k; });
    semua('[data-gerak]', function (k) { if (jalan.indexOf(k) < 0) lepas(k); });
    jalan.forEach(nyala);
  }
  var jeda; function nanti() { clearTimeout(jeda); jeda = setTimeout(pilih, 180); }
  function gerakkan() {
    if (diam || !window.IntersectionObserver) return;
    if (!mata) {
      mata = new IntersectionObserver(function (l) {
        l.forEach(function (e) { var i = tampak.indexOf(e.target); if (e.isIntersecting && i < 0) tampak.push(e.target); else if (!e.isIntersecting && i >= 0) tampak.splice(i, 1); });
        nanti();
      }, { threshold: 0.5 });
      addEventListener('scroll', nanti, { passive: true });
      var mulai = function () { setTimeout(function () { siap = true; pilih(); }, 300); };
      if (document.readyState === 'complete') mulai(); else addEventListener('load', mulai);
    }
    semua('[data-gerak]', function (k) { mata.observe(k); });
  }

  // ---------- halaman ----------
  function ramai(g) { return g.url ? '<p class="jm" data-jm="' + g.id + '"></p>' : ''; } // angkanya diisi jumlah.js
  function kartu(g) {
    var cap = !g.url ? 'Segera hadir' : g.label || (g.baru ? 'Baru' : '');
    return '<a class="game' + (g.url ? '' : ' nanti') + '" href="#/game/' + g.id + '"><div class="gbr"><img src="' + g.sampul + '" alt="" loading="lazy" width="960" height="540">' + video(g) + '<b class="ajak">' + esc(g.ajak) + '</b>' +
      (cap ? '<span class="cap">' + cap + '</span>' : '') + '</div><h3>' + esc(g.nama) + '</h3>' + ramai(g) + '<p>' + esc(g.desk) + '</p></a>';
  }
  // Tes atau aplikasi tanpa url tampil redup dengan "Segera hadir" (tidak bisa diklik)
  function apl(a) {
    var isi = '<img src="' + a.ikon + '" alt="" loading="lazy"><div><b>' + esc(a.nama) + '</b><span>' + esc(a.desk) + (a.url ? '' : '<small>Segera hadir</small>') + '</span></div>';
    return a.url ? '<a href="' + a.url + '"' + (a.url.indexOf('baca.html') === 0 ? '' : ' target="_blank" rel="noopener"') + '>' + isi + '</a>' : '<div class="nanti">' + isi + '</div>';
  }
  // Banner satu game di halaman lain (dipakai di tab Tes). Seluruh banner bisa diketuk.
  function bannerGame(g, atas) {
    return '<section><a class="panggung pendek"' + fokus(g) + ' href="' + g.url + '"><picture><source media="(max-width:720px)" srcset="' + g.sampul + '"><img src="' + g.sampul.replace('.jpg', '-lebar.jpg') + '" alt="" width="1280" height="548"></picture>' + video(g, 1) +
      '<div class="teks"><div><small>' + esc(atas) + '</small><h2>' + esc(g.ajak) + '</h2><p>' + esc(g.nama) + '</p></div><span class="btn">Main sekarang</span></div></a></section>';
  }
  function cocok(x) { return !cari || (x.nama + ' ' + x.desk + ' ' + (x.kata || '') + ' ' + (x.kategori || []).join(' ')).toLowerCase().indexOf(cari) > -1; }
  function rak() {
    var l = GAMES.filter(function (g) { return (kat === 'Semua' || g.kategori.indexOf(kat) > -1) && cocok(g); });
    // game yang sudah tampil besar di atas tidak diulang di urutan pertama
    if (kat === 'Semua' && !cari) l = l.filter(function (g) { return g.url && g.id !== utama; }).concat(l.filter(function (g) { return g.id === utama; }), l.filter(function (g) { return !g.url; }));
    var ap = cari ? APPS.filter(cocok) : [];
    $('rak').innerHTML = l.map(kartu).join(''); gerakkan(); angkaGame();
    $('rakKosong').innerHTML = l.length || ap.length ? '' : '<p class="kosong">Belum ada yang cocok. Coba kata lain atau pilih kategori Semua.</p>';
    $('rakApl').innerHTML = ap.length ? '<h2 style="font-size:18px;margin:26px 0 8px">Aplikasi yang cocok</h2><div class="apl">' + ap.map(apl).join('') + '</div>' : '';
  }
  function terakhir(d) {
    return Object.keys(d.main).map(gameId).filter(function (g) { return g && g.url; }).sort(function (a, b) { return d.main[b.id].t - d.main[a.id].t; });
  }
  function mirip(a, b) { return a.kategori.filter(function (k) { return b.kategori.indexOf(k) > -1; }).length; }

  var HAL = {
    beranda: function (d) {
      var lanjut = terakhir(d)[0], siap = GAMES.filter(function (g) { return g.url && !g.label; });
      var g = lanjut || siap[Math.floor(Date.now() / 864e5) % siap.length], s = d.skor[g.id];
      utama = g.id;
      return '<section><div class="panggung"' + fokus(g) + '><picture><source media="(max-width:720px)" srcset="' + g.sampul + '"><img src="' + g.sampul.replace('.jpg', '-lebar.jpg') + '" alt="" width="1280" height="548"></picture>' + video(g, 1) + '<div class="teks"><div><small>' + (lanjut ? 'Lanjut bermain' : 'Pilihan hari ini') + '</small><h1>' + esc(g.nama) + '</h1><p>' +
        (lanjut ? (s ? 'Rekormu: ' + esc(s.teks) : 'Sudah main ' + lama(d.main[g.id].detik)) : esc(g.ajak)) + '</p>' + ramai(g) + '</div><a class="btn" href="' + g.url + '">' + (lanjut ? 'Lanjutkan' : 'Main sekarang') + '</a></div></div></section>' +
        '<section><div class="judul"><h2>Semua game</h2><span>' + GAMES.filter(function (x) { return x.url; }).length + ' bisa dimainkan</span></div><div class="saring"><input class="cari" id="q" type="search" placeholder="Cari game atau aplikasi" aria-label="Cari game atau aplikasi" autocomplete="off" value="' + esc(cari) + '"><div class="kat" role="group" aria-label="Kategori">' +
        ['Semua'].concat(KATEGORI).map(function (k) { return '<button type="button" data-a="kat" data-v="' + k + '" aria-pressed="' + (k === kat) + '">' + k + '</button>'; }).join('') +
        '</div></div><div class="rak" id="rak"></div><div id="rakKosong"></div><div id="rakApl"></div></section>' + bagianHarian(d) +
        '<section><div class="judul"><h2>Aplikasi</h2><a href="#/aplikasi">Lihat semua ' + APPS.length + '</a></div><div class="apl">' + APPS.slice(0, 3).map(apl).join('') + '</div></section>';
    },
    game: function (d, id) {
      var g = gameId(id); if (!g) return HAL.hilang();
      var m = d.main[id], s = d.skor[id];
      var lain = GAMES.filter(function (x) { return x.id !== id && x.url; }).sort(function (a, b) { return mirip(b, g) - mirip(a, g); }).slice(0, 3);
      return '<a class="kembali" href="#/">← Semua game</a><section class="detail"><div class="sampul"><img src="' + g.sampul + '" alt="Tampilan game ' + esc(g.nama) + '" width="960" height="540">' + video(g) + '</div>' +
        '<div><h1>' + esc(g.nama) + '</h1><p class="ringkas">' + esc(g.desk) + '</p>' + ramai(g) +
        (g.url ? '<a class="btn" href="' + g.url + '">' + (m ? 'Lanjutkan' : 'Main sekarang') + '</a>' : '<button class="btn" disabled>Segera hadir</button>') +
        '<dl class="fakta">' + (s ? '<dt>Rekormu</dt><dd><b>' + esc(s.teks) + '</b></dd>' : '') + (m ? '<dt>Waktu main</dt><dd>' + lama(m.detik) + '</dd>' : '') +
        '<dt>Jenis</dt><dd>' + g.kategori.join(', ') + '</dd><dt>Layar</dt><dd>' + g.layar + '</dd><dt>Perangkat</dt><dd>' + g.alat + '</dd><dt>Ukuran</dt><dd>' + g.ukuran + '</dd></dl></div>' +
        '<div class="baca"><h2>Tentang game ini</h2><p>' + esc(g.isi) + '</p><h2>Cara main</h2><ol>' + g.cara.map(function (c) { return '<li>' + esc(c) + '</li>'; }).join('') + '</ol></div></section>' +
        '<section><div class="judul"><h2>Coba juga</h2></div><div class="rak">' + lain.map(kartu).join('') + '</div></section>';
    },
    aplikasi: function () {
      return '<section><h1 class="hal">Aplikasi</h1><p class="ket" style="margin:8px 0 18px">Alat gratis dari Amajing Labs untuk kerja dan harian.</p><div class="apl">' + APPS.map(apl).join('') + '</div></section>';
    },
    tes: function () {
      return bannerGame(gameId('sentracom'), 'Istirahat dulu? Coba game ini') + '<section><h1 class="hal">Tes</h1><p class="ket" style="margin:8px 0 18px">Tes singkat gratis dari Amajing Labs. Hasilnya langsung terlihat dan bisa dibagikan.</p><div class="apl">' + TES.map(apl).join('') + '</div></section>' + bannerGame(gameId('goldensky'), 'Mau yang lebih santai?');
    },
    perpustakaan: function () {
      return '<section><h1 class="hal">Perpustakaan</h1><p class="ket" style="margin:8px 0 18px">Belajar terus. Materi gratis dari Amajing Labs, buka PDF-nya langsung di browser.</p><div class="apl">' + PUSTAKA.map(apl).join('') + '</div></section>';
    },
    koin: function (d) {
      var sisa = R.promoMaks - d.kini.promo;
      return '<section><h1 class="hal">Koinmu</h1><div class="saldo">' + koin(d.koin) + '</div>' +
        '<p class="ket" style="margin:10px 0 18px">Koin didapat dari hadiah harian, misi, rekor baru, dan setiap 5 menit bermain (maksimal ' + R.mainMaks + ' koin per hari). Koin tersimpan di browser ini saja, tidak bernilai uang, dan hilang kalau data browser dihapus.</p>' +
        '<button class="btn dua" data-a="promo"' + (sisa > 0 ? '' : ' disabled') + '>' + (sisa > 0 ? 'Lihat promo ' + R.promoDetik + ' detik, dapat ' + R.promoKoin + ' koin' : 'Promo hari ini sudah habis') + '</button></section>' +
        bagianHarian(d) + '<section><div class="judul"><h2>Tukar koin</h2></div><div class="toko">' + TOKO.map(function (t) {
          var punya = d.punya.indexOf(t.id) > -1, pakai = d[t.jenis] === t.id;
          return '<div class="barang">' + (t.jenis === 'tema' ? '<i class="gb wr" style="background:' + t.isi + '"></i>' : '<i class="gb">' + t.isi + '</i>') + '<span>' + t.nama + '</span>' +
            '<button class="btn kecil' + (punya ? ' dua' : '') + '" data-a="barang" data-v="' + t.id + '"' + (!punya && d.koin < t.harga ? ' disabled' : '') +
            ' aria-label="' + (pakai ? 'Lepas ' : punya ? 'Pakai ' : 'Beli ') + t.nama + (punya ? '' : ', ' + t.harga + ' koin') + '"><span>' + (pakai ? 'Lepas' : punya ? 'Pakai' : koin(t.harga)) + '</span></button></div>';
        }).join('') + '</div></section>' +
        (d.riwayat.length ? '<section><div class="judul"><h2>Riwayat koin</h2></div><ul class="riwayat">' + d.riwayat.slice(0, 10).map(function (r) {
          return '<li><span>' + esc(r.s) + '<time>' + new Date(r.t).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' }) + '</time></span><b>' + (r.n > 0 ? '+' : '') + r.n + '</b></li>';
        }).join('') + '</ul></section>' : '');
    },
    hilang: function () { return '<section><h1 class="hal">Halaman tidak ada</h1><p class="ket" style="margin:10px 0 18px">Alamatnya mungkin salah ketik atau gamenya sudah pindah.</p><a class="btn" href="#/">Lihat semua game</a></section>'; }
  };

  // ---------- lukis ----------
  var ruteLama = null;
  function angkaGame() { if (window.AMJ_ISI_JUMLAH) window.AMJ_ISI_JUMLAH(); }
  function lukis() {
    var r = location.hash.replace(/^#\/?/, '').split('/'), d = A.baca(), nama = r[0] || 'beranda';
    if (!Object.prototype.hasOwnProperty.call(HAL, nama)) nama = 'hilang';
    var g = nama === 'game' && gameId(r[1]);
    $('isi').innerHTML = HAL[nama](d, r[1]);
    gerakkan(); angkaGame();
    if (nama === 'beranda') { rak(); $('q').addEventListener('input', function () { cari = this.value.trim().toLowerCase(); rak(); }); }
    document.title = (g ? g.nama + ' · ' : nama === 'aplikasi' ? 'Aplikasi · ' : nama === 'tes' ? 'Tes · ' : nama === 'perpustakaan' ? 'Perpustakaan · ' : nama === 'koin' ? 'Koin · ' : '') + 'Amajing Portal';
    var m = nama === 'beranda' || nama === 'game' ? 'game' : nama;
    semua('nav.menu a', function (a) { if (a.getAttribute('data-m') === m) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    $('saldo').textContent = angka(d.koin);
    var av = cariId(TOKO, d.avatar), tm = cariId(TOKO, d.tema);
    $('avatar').textContent = av ? av.isi : '🙂';
    document.documentElement.style.setProperty('--aksen', tm ? tm.isi : '#ffb347');
    if (ruteLama !== null && ruteLama !== location.hash) { scrollTo(0, 0); $('isi').focus({ preventScroll: true }); }
    ruteLama = location.hash;
  }

  function barang(id) {
    var t = cariId(TOKO, id);
    var p = A.ubah(function (d) {
      if (d.punya.indexOf(id) < 0) {
        if (d.koin < t.harga) return 'Koin belum cukup';
        A.beri(d, -t.harga, 'Beli ' + t.nama); d.punya.push(id); d[t.jenis] = id; return t.nama + ' jadi milikmu';
      }
      d[t.jenis] = d[t.jenis] === id ? null : id; return '';
    });
    if (p) kabar(p);
    lukis();
  }

  // Promo berhadiah: memakai iklan Google H5 (window.adBreak) bila nanti dipasang;
  // sekarang menampilkan promo game sendiri.
  function promo() {
    function hadiah() {
      var ok = A.ubah(function (d) { if (d.kini.promo >= R.promoMaks) return 0; d.kini.promo++; A.beri(d, R.promoKoin, 'Promo'); return 1; });
      if (ok) kabar('+' + R.promoKoin + ' koin');
      lukis();
    }
    if (typeof window.adBreak === 'function') {
      var dapat = false;
      window.adBreak({ type: 'reward', name: 'koin-portal', beforeReward: function (f) { f(); }, adViewed: function () { dapat = true; }, adDismissed: function () { }, adBreakDone: function () { if (dapat) hadiah(); } });
      return;
    }
    var l = GAMES.filter(function (g) { return g.url; }), g = l[Math.floor(Math.random() * l.length)], sisa = R.promoDetik, dlg = $('dlg'), id;
    dlg.innerHTML = '<div class="iklan"><img src="' + g.sampul + '" alt="" width="960" height="540">' + video(g) + '<b class="ajak">' + esc(g.ajak) + '</b></div><h2>' + esc(g.nama) + '</h2><p class="ket">' + esc(g.isi) + '</p><button class="btn dua" type="button" id="pTutup"></button>';
    function tombol() {
      $('pTutup').textContent = sisa > 0 ? 'Tutup tanpa koin (' + sisa + ' detik lagi)' : 'Ambil ' + R.promoKoin + ' koin';
      $('pTutup').className = 'btn' + (sisa > 0 ? ' dua' : '');
    }
    tombol();
    id = setInterval(function () { if (document.hidden) return; sisa--; tombol(); if (sisa <= 0) clearInterval(id); }, 1000);
    $('pTutup').onclick = function () { dlg.close(); if (sisa <= 0) hadiah(); };
    dlg.onclose = function () { clearInterval(id); };
    dlg.showModal(); gerakkan();
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-a]'); if (!b) return;
    var a = b.getAttribute('data-a'), v = b.getAttribute('data-v');
    if (a === 'harian') klaimHarian();
    else if (a === 'misi') klaimMisi(v);
    else if (a === 'barang') barang(v);
    else if (a === 'promo') promo();
    else if (a === 'kat') { kat = v; semua('.kat button', function (x) { x.setAttribute('aria-pressed', x === b); }); rak(); }
  });
  addEventListener('hashchange', lukis);

  // Kembali dari game: catat rekor terbaru lalu lukis ulang. Hadiah rekor hanya untuk game yang dimainkan hari ini.
  function segar() {
    var sisa = GAMES.length, kini = A.baca().kini.game, aktif = document.activeElement;
    GAMES.forEach(function (g) {
      A.cekRekor(g.id, !kini[g.id], function () { if (!--sisa && !$('dlg').open && !(aktif && aktif.id === 'q')) lukis(); });
    });
  }
  addEventListener('pageshow', function (e) { if (e.persisted) segar(); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) segar(); });
  lukis(); segar();

  // ---------- instal ----------
  var btn = $('btnInstall'), tunda = null;
  btn.hidden = matchMedia('(display-mode: standalone)').matches || !!navigator.standalone;
  addEventListener('beforeinstallprompt', function (e) { e.preventDefault(); tunda = e; });
  addEventListener('appinstalled', function () { btn.hidden = true; });
  btn.onclick = function () {
    if (tunda) { tunda.prompt(); tunda = null; return; }
    var ios = /iphone|ipad|ipod/i.test(navigator.userAgent), d = $('dlg');
    d.onclose = null;
    d.innerHTML = '<h2>Instal Amajing Portal</h2><ol>' + (ios
      ? '<li>Buka halaman ini di Safari.</li><li>Ketuk tombol Bagikan (kotak dengan panah ke atas).</li><li>Pilih <b>Tambah ke Layar Utama</b>.</li>'
      : '<li>Buka menu browser di pojok kanan atas.</li><li>Pilih <b>Instal aplikasi</b> atau <b>Tambahkan ke layar utama</b>.</li>') + '</ol><button class="btn" type="button">Mengerti</button>';
    d.querySelector('.btn').onclick = function () { d.close(); };
    d.showModal();
  };
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js');
})();
