// ===== Daftar game dan aplikasi. Tambah atau ubah di sini saja. =====
// url kosong = tampil "Segera hadir". Alamat dibuat relatif supaya bisa diuji di server lokal.
// id game harus sama dengan window.AMJ_GAME di index.html game itu.
(function () {
  var BASE = location.hostname.indexOf('github.io') > -1 || location.port === '8810' ? '../' : 'https://amajing-grace-2026.github.io/';
  window.KATEGORI = ['Balapan', 'Usaha', 'Simulasi', 'Aksi', 'Puzzle'];
  window.GAMES = [
    { id: 'gabungtinta', nama: 'Gabung Tinta', sampul: 'sampul/gabung.jpg', fokus: 30, ajak: 'Sampai Drum Emas?', url: BASE + 'zmw3-ahde-xan6/', kategori: ['Puzzle'], baru: true,
      desk: 'Jatuhkan tinta, gabungkan yang sama, dan jangan sampai tangkinya penuh.',
      isi: 'Dua tetes yang sama bergabung jadi lebih besar: tetes, botol, jeriken, galon, sampai Drum Emas. Layani pesanan pelanggan supaya tangki tetap lega, dan buat gabungan beruntun untuk skor besar. Main sendiri, ikut Tantangan Harian, atau ajak sampai 3 teman lewat WhatsApp.',
      cara: ['Geser untuk mengarahkan, lepas untuk menjatuhkan tinta. Di laptop cukup klik.', 'Dua benda yang sama bergabung begitu bersentuhan.', 'Kalau kartu pesanan berubah hijau, ketuk KIRIM: tangki lebih lega dan kamu dapat koin.', 'Jangan biarkan isi tangki melewati garis MAKS. Kalau terdesak, pakai Kocok, Lap, atau Pelangi.'],
      layar: 'Tegak atau mendatar', alat: 'HP dan laptop', ukuran: 'Ringan', kata: 'tinta gabung merge botol drum jeriken printer isi ulang puzzle teka-teki santai suika online bareng teman multiplayer' },
    { id: 'perangtinta', nama: 'Perang Tinta', sampul: 'sampul/tinta.jpg', fokus: 72, ajak: 'Rebut lantainya!', url: BASE + 'dnin-ymla-ekq2/', kategori: ['Aksi'], baru: true,
      desk: 'Warnai kertas raksasa dan rebut wilayah lawan, sendiri atau bareng teman.',
      isi: 'Enam botol tinta berebut satu lembar kertas. Lantai yang kamu lewati jadi warnamu, dan warna terluas saat waktu habis yang menang. Satu ronde cuma 90 detik. Main sendiri melawan komputer, atau buat ruang dan ajak sampai 3 teman lewat WhatsApp.',
      cara: ['Bergerak saja, lantai yang kamu lewati langsung jadi warnamu.', 'Dekati lawan untuk menembak otomatis. Tinta menipis? Datangi papan ISI ULANG.', 'Saat tombol BOM penuh, tekan untuk mewarnai lantai di sekitarmu sekaligus.', 'HP: geser jari di layar. Laptop: WASD atau panah, Spasi untuk BOM. Tekan Main Bareng untuk mengajak teman.'],
      layar: 'Tegak atau mendatar', alat: 'HP dan laptop', ukuran: 'Ringan', kata: 'tinta cat warna ink printer isi ulang wilayah tembak online bareng teman multiplayer' },
    { id: 'sentracom', nama: 'Sentracom', sampul: 'sampul/sentracom.jpg', fokus: 87, ajak: 'Kuat angkat berapa?', url: BASE + '5d4i-5ngk-yf9r/', kategori: ['Usaha', 'Aksi'], baru: true,
      desk: 'Lari bawa tumpukan laptop dan ramaikan toko komputer Sentracom Jajag.',
      isi: 'Kamu adalah Arif Budiman yang baru membuka toko komputer pertamanya di Jajag. Angkat barang dari gudang, tata di rak, lalu layani pembeli di kasir. Pakai uangnya untuk membuka rak baru, mempekerjakan karyawan, dan membuka sayap kanan toko. Satu hari di toko cuma 1 menit, dan skormu masuk Top Score yang bisa dilihat semua pemain.',
      cara: ['Dekati tumpukan kardus untuk mengambil barang, lalu bawa ke raknya. Barang tertata sendiri.', 'Berdiri di belakang kasir saat pembeli mau bayar.', 'Uang cukup? Berdiri di petak hijau untuk membuka fitur baru.', 'HP: geser jari untuk berjalan. Laptop: WASD atau panah, Spasi untuk lari cepat.'],
      layar: 'Tegak atau mendatar', alat: 'HP dan laptop', ukuran: 'Ringan', kata: 'toko komputer laptop sentracom jajag banyuwangi angkat kasir asus bisnis' },
    { id: 'goldensky', nama: 'Sky Golden Condotel', sampul: 'sampul/hotel.jpg', ajak: '1 kamar jadi hotel!', url: BASE + 'GoldenSkyCondotel/', kategori: ['Usaha', 'Simulasi'], baru: true,
      desk: 'Bangun hotel 3D dari satu kamar sampai setinggi langit.',
      isi: 'Terima tamu, penuhi permintaannya, lalu naikkan level kamar, buka kafe, kolam, dan spa, dan percantik gedungnya. Setiap sore datang Jam Emas: tip berlipat dan lentera melayang untuk ditangkap. Lobinya berganti hiasan mengikuti hari besar, dari Tahun Baru dan Imlek sampai Natal.',
      cara: ['Ketuk tamu di meja resepsionis, lalu pilih kamar yang cocok.', 'Ketuk gelembung di kamar untuk melayani dan membersihkan.', 'Pakai uangnya untuk menaikkan level kamar, menambah lantai, dan mendekor.'],
      layar: 'Tegak atau mendatar', alat: 'HP dan laptop', ukuran: 'Ringan', kata: 'hotel condotel kamar dekor bangun resepsionis tamu kolam' },
    { id: 'neonrush', nama: 'Neon Rush', sampul: 'sampul/neon.jpg', ajak: 'Nitro penuh. Berani?', url: BASE + 'Gamebalap/?map=malang', kategori: ['Balapan', 'Aksi'],
      desk: 'Balap mobil 3D penuh nitro di jalanan kota Malang.',
      isi: 'Pilih mobil pertamamu, keliling kota Malang, lalu masuk ke titik balapan. Menang memberi uang dan REP untuk membeli mobil baru, menaikkan mesin, dan mengecat bodi sesuai seleramu.',
      cara: ['Main sebagai Tamu atau buat akun di layar masuk.', 'Laptop: WASD atau panah untuk menyetir, Spasi rem tangan, Shift nitro. HP: tombol di layar.', 'Datangi penanda di peta untuk mulai balapan.'],
      layar: 'Mendatar', alat: 'HP dan laptop', ukuran: 'Besar, butuh perangkat cukup kuat', kata: 'mobil racing 3d drift' },
    { id: 'warungkopi', nama: 'Warung Kopi Naik Kelas', sampul: 'sampul/warung.jpg', ajak: 'Gerobak jadi kafe!', url: BASE + 'ul8v-ddod-vdh3/', kategori: ['Usaha', 'Simulasi'],
      desk: 'Dari gerobak kopi sampai punya kafe sendiri di ruko.',
      isi: 'Racik pesanan sebelum pelanggan bosan menunggu, bayar sewa tiap malam, dan sisihkan untung untuk naik tahap. Setelah punya ruko, giliranmu mengatur staf, stok, meja, dan iklan.',
      cara: ['Lihat pesanan di atas kepala pelanggan.', 'Ketuk bahan sesuai resep, lalu sajikan.', 'Malam hari: belanja alat, menu baru, dan naik tahap.'],
      layar: 'Tegak atau mendatar', alat: 'HP dan laptop', ukuran: 'Ringan', kata: 'kopi kafe bisnis gerobak barista' },
    { id: 'tokokomputer', nama: 'Toko Komputer', sampul: 'sampul/toko.jpg', ajak: 'Tokomu diserbu!', url: BASE + 'ti35-1ipi-t3en/', kategori: ['Usaha', 'Simulasi'], baru: true,
      desk: 'Mulai sebagai sales, jadi manajer, lalu pemilik jaringan toko.',
      isi: 'Layani pembeli laptop sesuai kebutuhan dan anggaran mereka. Di bab berikutnya kamu mengatur staf, bersaing harga dengan toko sebelah, sampai membuka cabang di sembilan distrik kota.',
      cara: ['Mulai dengan modal Rp100 juta dan belanja stok pertamamu.', 'Dengarkan kebutuhan pembeli, lalu tawarkan laptop yang cocok.', 'Mau coba cepat? Pilih mode demo dan langsung jadi sales, manajer, atau pemilik.'],
      layar: 'Tegak atau mendatar', alat: 'HP dan laptop', ukuran: 'Sedang', kata: 'laptop bisnis sales manager cabang' },
    { id: 'dunia', nama: 'Dunia Awal', sampul: 'sampul/dunia.jpg', ajak: 'Dari hutan jadi kota', url: BASE + 'dunia-awal/', kategori: ['Simulasi'],
      desk: 'Jaga keturunan Adam dan Hawa, dari api pertama sampai roket ke bintang.',
      isi: 'Kamu adalah Penjaga Dunia. Dampingi keluarga pertama bertahan hidup, ambil keputusan yang mengubah nasib desa, dan pakai kekuatanmu untuk menurunkan hujan, menyembuhkan, atau memberi ilham. Ikuti satu keluarga dari generasi ke generasi, selesaikan misi, dan lengkapi Buku Dunia. Setiap dunia berbeda.',
      cara: ['Tekan Mulai Simulasi. Waktu melaju saat sepi dan melambat saat ada peristiwa.', 'Jawab keputusan yang muncul, dan pakai tenagamu saat warga membutuhkan.', 'Klik seseorang untuk membaca pikiran dan kisah hidupnya.', 'Duniamu tersimpan otomatis, jadi bisa dilanjutkan kapan saja.'],
      layar: 'Tegak atau mendatar', alat: 'HP dan laptop', ukuran: 'Ringan', kata: 'adam hawa sejarah peradaban evolusi' },
    { id: 'ojek', nama: 'Ojek Hujan', sampul: 'sampul/ojek.jpg', ajak: 'Awas tergelincir!', url: BASE + '5gcx-64k1-i1w1/', kategori: ['Aksi', 'Balapan'], label: 'Demo',
      desk: 'Antar penumpang di tengah hujan. Awas licin!',
      isi: 'Satu shift, tiga menit. Jemput penumpang, cari jalan tercepat, dan hindari genangan serta mobil. Makin cepat sampai, makin besar bonusnya.',
      cara: ['Ikuti panah kuning, lalu lewat pelan di penandanya untuk jemput dan antar.', 'Laptop: tombol panah atau WASD. HP: tombol di layar.', 'Pelan di genangan supaya tidak jatuh.'],
      layar: 'Tegak atau mendatar', alat: 'HP dan laptop', ukuran: 'Ringan', kata: 'motor ojol hujan antar' },
    { id: 'ngebut', nama: 'Ngebut Malang', sampul: 'sampul/ngebut.jpg', ajak: 'Salip semuanya!', url: BASE + '9g6v-wpau-xb59/', kategori: ['Balapan'], baru: true,
      desk: 'Balap motor dari mata pengendara di jalan asli Malang.',
      isi: 'Peta jalannya diambil dari OpenStreetMap, jadi kamu melewati jalan dan bangunan terkenal yang benar-benar ada di Malang.',
      cara: ['Laptop: W atau panah atas untuk gas, A dan D belok, Shift nitro. HP: tombol di layar.', 'Pilih rute balapan atau keliling bebas.', 'Buka peta dan GPS dengan tombol M, atau lewat menu jeda di HP.'],
      layar: 'Mendatar', alat: 'HP dan laptop', ukuran: 'Sedang', kata: 'motor fpv peta malang' },
    { id: 'towerdefense', nama: 'Amajing Defender', sampul: 'sampul/tower.jpg', ajak: 'Tahan naga ini!', url: BASE + 'wm9d-83sq-y1cx/', kategori: ['Simulasi', 'Aksi'], baru: true,
      desk: 'Bangun tower, upgrade, dan kombinasikan elemen untuk menahan gelombang musuh.',
      isi: '100 level di 10 dunia, 26 jenis monster, 8 jenis tower yang bisa di-upgrade sampai level 5, dan 36 skin. Ada juga mode Tanpa Batas dengan papan 5 teratas.',
      cara: ['Ketuk lingkaran kosong, lalu pilih tower untuk membangun.', 'Mulai gelombang, upgrade tower dengan gold. Jual memberi 50% harga beli.', 'Laptop: angka 1-8 pilih tower, Spasi pause, Enter mulai gelombang.'],
      layar: 'Tegak atau mendatar', alat: 'HP dan laptop', ukuran: 'Ringan', kata: 'tower defense strategi musuh gelombang elemen' }
  ];
  window.APPS = [
    { id: 'player', nama: 'Amajing Player', desk: 'Putar MP3/MP4, YouTube, Drive & radio. Bisa bikin playlist.', ikon: 'ikon/app-player.png', url: BASE + 'lr3i-8m3d-lqir/', kata: 'mp3 mp4 musik lagu video radio playlist' },
    { id: 'converter', nama: 'Amajing Converter', desk: 'PDF ke Word dan sebaliknya, gabung/pecah PDF, gambar, video, MP3 & kalkulator.', ikon: 'ikon/app-converter.png', url: BASE + 'r5w8-pk3d-n7cz/', kata: 'pdf word jpg png heic gif kompres' },
    { id: 'timestamp', nama: 'Amajing Timestamp', desk: 'Kamera selfie dengan cap jam, tanggal & lokasi untuk absen/visit.', ikon: 'ikon/app-timestamp.png', url: BASE + 'p6v3-wq8n-t2kx/', kata: 'kamera foto absen gps lokasi visit' },
    { id: 'cuaca', nama: 'Amajing Cuaca', desk: 'Prakiraan cuaca 8 hari, hujan per 15 menit & kualitas udara.', ikon: 'ikon/app-cuaca.png', url: BASE + 'm4t7-cw2x-h9qd/', kata: 'weather hujan udara ispu' },
    { id: 'notulen', nama: 'Amajing Notulen', desk: 'Rekam rapat, transkrip, terjemahan & ringkasan ke Word.', ikon: 'ikon/app-notulen.png', url: BASE + 'hogh-eba8-xowp/', kata: 'rapat meeting rekam transkrip gemini' },
    { id: 'video', nama: 'Amajing Video', desk: 'Potong, percepat, gabung & ubah format video di browser.', ikon: 'ikon/app-video.png', url: BASE + 'zhn5-b6jb-3gsp/', kata: 'trim cut merge convert' },
    { id: 'vault', nama: 'Amajing Vault', desk: 'Kunci file dengan kata sandi (enkripsi .amj).', ikon: 'ikon/app-vault.png', url: BASE + 'cms7-d4fj-0vft/', kata: 'password enkripsi rahasia aman' },
    { id: 'cerita', nama: 'Studio Cerita', desk: 'Dari ide jadi prompt video, komik & halaman cerita.', ikon: 'ikon/app-cerita.png', url: BASE + 'eqnl-dj8s-saqg/', kata: 'komik prompt flow vids cerita' },
    { id: 'sheet', nama: 'Amajing Sheet', desk: 'Spreadsheet seperti Excel: rumus, grafik, filter, buka & simpan .xlsx.', ikon: 'ikon/app-sheet.png', url: BASE + 'k9rv-x8jl-e3qg/', kata: 'excel xlsx csv tabel rumus spreadsheet grafik chart' }
  ];
  window.APPS.unshift({ id: 'natal', nama: 'Kartu Ucapan', desk: 'Kartu untuk 29 hari besar Indonesia, dari Tahun Baru sampai Natal. Lebih dari 900 gambar, simpan jadi JPEG, GIF, atau video bermusik.', ikon: 'ikon/app-kartu.png', url: BASE === '/' ? '/kartu/' : BASE + '3g25-lhr2-a9b7/', kata: 'natal christmas ucapan kartu selamat tahun baru new year imlek ramadan lebaran idulfitri iduladha kurban nyepi galungan waisak paskah valentine kartini kemerdekaan 17 agustus hari ibu ayah guru anak batik santri pahlawan foto gif jpeg mp4 video' });
  // Tes gratis (tab Tes). Tiap tes punya halamannya sendiri, hasilnya disimpan di browser.
  window.TES = [
    { id: 'critical-thinking', nama: 'Tes Critical Thinking', desk: '18 tantangan interaktif. Dapat angka critical thinking-mu dari 0 sampai 100, pembahasan tiap soal, dan cara menaikkannya.', ikon: 'ikon/tes-critical-thinking.png', url: BASE + '0el3-l3z7-ietr/', kata: 'tes critical thinking berpikir kritis logika nalar argumen bias asumsi data' },
    { id: 'kesiapan', nama: 'Tes Kesiapan Karier di Era AI', desk: '20 soal. Tahu gaya kamu menghadapi AI di dunia kerja: Penjelajah Teknologi, Perancang Strategi, Penguat Manusia, atau Pembelajar Bertahap.', ikon: 'ikon/kesiapan-karier.png', url: BASE + 'r3vk-6dhw-nb7y/', kata: 'tes karier ai kerja kepribadian gaya pekerjaan' },
    { id: 'minat-bakat', nama: 'Tes Minat & Bakat', desk: 'Pilih jenjang SD, SMP, atau SMA, lalu jawab soal sesuai jenjangmu. Hasilnya: minat, bakat, dan penjelasan tiap jawaban.', ikon: 'ikon/tes-minat.svg', url: BASE + 'gcjt-rf32-35sn/', kata: 'tes minat bakat sd smp sma anak sekolah jurusan ekskul' },
    { id: 'healing', nama: 'Tes Tipe Healing & Liburan', desk: '20 soal. Tahu gaya liburanmu: Pencari Sunyi, Pemburu Kafe, Pejalan Pantai, atau Penjelajah Kota.', ikon: 'ikon/tes-healing.png', url: BASE + 't2hq-9mzk-w4px/', kata: 'tes healing liburan glamping kafe pantai kota wisata' },
    { id: 'pasangan', nama: 'Tes Gaya Pasangan', desk: '20 soal. Tahu gaya kamu dalam hubungan: Penyayang, Petualang, Perencana, atau Penjaga Ruang.', ikon: 'ikon/tes-pasangan.png', url: BASE + 'b6jn-3ffe-8usa/', kata: 'tes pasangan cinta hubungan jomblo kencan' },
    { id: 'keuangan', nama: 'Tes Gaya Keuangan', desk: '20 soal. Refleksi kebiasaan uangmu: Perencana Disiplin, Penikmat Hari Ini, Pengejar Peluang, atau Penjaga Aman.', ikon: 'ikon/tes-keuangan.png', url: BASE + 'x9dl-qr7v-c2hm/', kata: 'tes keuangan uang tabungan gaya hidup' },
    { id: 'usia-hati', nama: 'Tes Usia Hati', desk: '20 soal lucu. Tahu usia hatimu: Jiwa Remaja, Jiwa Dewasa Muda, Jiwa Bijaksana, atau Jiwa Anak Ceria.', ikon: 'ikon/tes-usia-hati.png', url: BASE + 'p1ws-kt8e-y5ob/', kata: 'tes usia mental hati lucu kuis fun' },
    { id: 'iq', nama: 'Tes IQ', desk: '20 soal logika, angka, kata, dan hitungan. Dapat estimasi skor dan gaya berpikirmu, dengan penjelasan tiap soal.', ikon: 'ikon/tes-iq.png', url: BASE + 'njvb-5tvp-ke9z/', kata: 'tes iq logika angka kecerdasan berpikir pola analogi' },
    { id: 'kepribadian', nama: 'Tes Kepribadian', desk: '20 soal. Tahu kepribadianmu: Melankolis, Sanguin, Koleris, atau Plegmatis, dengan penjelasan tiap jawaban.', ikon: 'ikon/tes-kepribadian.png', url: BASE + '5qof-xopw-3jzj/', kata: 'tes kepribadian melankolis sanguin koleris plegmatis temperamen' },
    { id: 'entrepreneur', nama: 'Seberapa Entrepreneur kamu?', desk: '36 soal, 12 parameter. Tahu level entrepreneurmu lewat diagram radar, dengan catatan untuk setiap jawaban.', ikon: 'ikon/tes-entrepreneur.png', url: BASE + 'x7kq-m3rd-p9vt/', kata: 'tes entrepreneur wirausaha bisnis usaha jiwa pengusaha radar' }
  ];
  // Tab Perpustakaan: daftar PDF. Tambah PDF baru = taruh berkasnya di folder pdf/ repo materi-marketing (k4fz-7hdv-w9qt), lalu tambah satu baris di sini.
  // Dibuka di pembaca buku (baca.html). PDF harus di domain github.io yang sama.
  var BM = BASE + 'k4fz-7hdv-w9qt/';
  function baca(pdf, nama) { return 'baca.html?f=' + encodeURIComponent(BM + pdf) + '&j=' + encodeURIComponent(nama); }
  window.PUSTAKA = [
    { id: 'gabungan', nama: 'Semua materi psikologi bisnis', desk: '7 topik dalam satu PDF dengan daftar isi: peak-end rule, loss aversion, anchoring, decoy, social proof, reciprocity, dan scarcity.', ikon: 'ikon/materi.svg', url: baca('pdf/gabungan-psikologi-bisnis.pdf', 'Semua materi psikologi bisnis'), kata: 'marketing psikologi bisnis gabungan semua' },
    { id: 'peak-end', nama: 'Peak-End Rule', desk: 'Orang menilai pengalaman dari puncak dan akhirnya saja, bukan dari total durasi.', ikon: 'ikon/materi.svg', url: baca('pdf/peak-end-rule-kahneman.pdf', 'Peak-End Rule'), kata: 'kahneman pengalaman pelanggan akhir puncak' },
    { id: 'loss', nama: 'Loss Aversion', desk: 'Kerugian terasa lebih berat daripada keuntungan yang setara.', ikon: 'ikon/materi.svg', url: baca('pdf/loss-aversion.pdf', 'Loss Aversion'), kata: 'kerugian takut kehilangan prospect theory' },
    { id: 'anchoring', nama: 'Anchoring', desk: 'Angka pertama yang dilihat memengaruhi penilaian berikutnya.', ikon: 'ikon/materi.svg', url: baca('pdf/anchoring.pdf', 'Anchoring'), kata: 'harga coret jangkar negosiasi' },
    { id: 'decoy', nama: 'Efek Decoy', desk: 'Satu pilihan pembanding bisa membuat pilihan target terlihat lebih menarik.', ikon: 'ikon/materi.svg', url: baca('pdf/decoy-effect.pdf', 'Efek Decoy'), kata: 'paket umpan pilihan pembanding asymmetric' },
    { id: 'social', nama: 'Social Proof', desk: 'Orang mengikuti perilaku orang lain saat tidak yakin.', ikon: 'ikon/materi.svg', url: baca('pdf/social-proof.pdf', 'Social Proof'), kata: 'testimoni ulasan bukti sosial rating' },
    { id: 'reciprocity', nama: 'Reciprocity', desk: 'Pemberian di awal mendorong timbal balik.', ikon: 'ikon/materi.svg', url: baca('pdf/reciprocity.pdf', 'Reciprocity'), kata: 'gratis bonus referral timbal balik' },
    { id: 'scarcity', nama: 'Scarcity', desk: 'Yang terbatas atau hampir habis terasa lebih berharga.', ikon: 'ikon/materi.svg', url: baca('pdf/scarcity.pdf', 'Scarcity'), kata: 'stok terbatas kuota batas waktu kelangkaan' },
    { id: 'jilid2', nama: 'Bacaan Riset Psikologi Bisnis, Jilid 2', desk: '5 penelitian: framing, default, IKEA effect, goal gradient, dan choice overload.', ikon: 'ikon/materi.svg', url: baca('pdf/bacaan-riset-jilid-2.pdf', 'Bacaan Riset Psikologi Bisnis, Jilid 2'), kata: 'framing default ikea goal gradient choice overload pilihan riset' },
    { id: 'foot-in-the-door', nama: 'Foot-in-the-Door', desk: 'Menyetujui permintaan kecil dulu membuat permintaan besar lebih mudah diterima.', ikon: 'ikon/materi.svg', url: baca('pdf/foot-in-the-door.pdf', 'Foot-in-the-Door'), kata: 'permintaan kecil langkah komitmen freedman fraser' },
    { id: 'mere-exposure', nama: 'Mere Exposure Effect', desk: 'Paparan yang berulang membuat sesuatu terasa lebih disukai, sampai batas tertentu.', ikon: 'ikon/materi.svg', url: baca('pdf/mere-exposure.pdf', 'Mere Exposure Effect'), kata: 'familiar paparan iklan frekuensi zajonc kesukaan' },
    { id: 'sunk-cost', nama: 'Sunk Cost Effect', desk: 'Investasi yang sudah terjadi membuat orang terus melanjutkan sesuatu yang seharusnya dihentikan.', ikon: 'ikon/materi.svg', url: baca('pdf/sunk-cost.pdf', 'Sunk Cost Effect'), kata: 'biaya tenggelam investasi terlanjur proyek arkes blumer' },
    { id: 'mental-accounting', nama: 'Mental Accounting', desk: 'Uang yang sama bisa terasa berbeda nilainya tergantung kategori mentalnya.', ikon: 'ikon/materi.svg', url: baca('pdf/mental-accounting.pdf', 'Mental Accounting'), kata: 'rekening mental harga cashback bundel thaler' },
    { id: 'status-quo-bias', nama: 'Status Quo Bias', desk: 'Orang cenderung bertahan pada pilihan yang sudah ada, meski ada yang lebih baik.', ikon: 'ikon/materi.svg', url: baca('pdf/status-quo-bias.pdf', 'Status Quo Bias'), kata: 'default bertahan migrasi perpanjangan samuelson zeckhauser' },
    { id: 'social-norms', nama: 'Norma Sosial', desk: 'Informasi tentang perilaku mayoritas bisa mengubah perilaku, tetapi bisa juga berbalik arah.', ikon: 'ikon/materi.svg', url: baca('pdf/social-norms.pdf', 'Norma Sosial'), kata: 'norma deskriptif injungtif tetangga energi bukti sosial' },
    { id: 'pratfall-effect', nama: 'Pratfall Effect', desk: 'Kesalahan kecil yang manusiawi bisa membuat orang yang kompeten terasa lebih disukai.', ikon: 'ikon/materi.svg', url: baca('pdf/pratfall-effect.pdf', 'Pratfall Effect'), kata: 'kesalahan kecil kopi manusiawi kompetensi aronson' },
    { id: 'present-bias', nama: 'Present Bias', desk: 'Orang cenderung memilih kepuasan sekarang daripada manfaat yang lebih besar di masa depan.', ikon: 'ikon/materi.svg', url: baca('pdf/present-bias.pdf', 'Present Bias'), kata: 'menunda tabungan diskon hiperbolik masa kini frederick loewenstein' },
    { id: 'halo-effect', nama: 'Halo Effect', desk: 'Kesan umum tentang seseorang atau merek ikut mewarnai penilaian atas sifat lainnya.', ikon: 'ikon/materi.svg', url: baca('pdf/halo-effect.pdf', 'Halo Effect'), kata: 'kesan umum merek cross sell penilaian nisbett wilson' },
    { id: 'zeigarnik-effect', nama: 'Zeigarnik Effect', desk: 'Gagasan bahwa tugas yang belum selesai mudah diingat, dan bukti yang masih diperdebatkan.', ikon: 'ikon/materi.svg', url: baca('pdf/zeigarnik-effect.pdf', 'Zeigarnik Effect'), kata: 'tugas belum selesai ingatan progress bar keranjang ovsiankina' },
    { id: 'negativity-bias', nama: 'Negativity Bias', desk: 'Hal buruk sering lebih kuat memengaruhi kita daripada hal baik dengan besaran yang sama.', ikon: 'ikon/materi.svg', url: baca('pdf/negativity-bias.pdf', 'Negativity Bias'), kata: 'negatif keluhan pelanggan ulasan buruk baumeister' },
    { id: 'endowment-effect', nama: 'Endowment Effect', desk: 'Orang menilai lebih tinggi barang yang sudah mereka miliki.', ikon: 'ikon/materi.svg', url: baca('pdf/endowment-effect.pdf', 'Endowment Effect'), kata: 'kepemilikan uji coba tukar tambah trade in kahneman' },
    { id: 'confirmation-bias', nama: 'Confirmation Bias', desk: 'Orang cenderung mencari dan menafsirkan data yang mendukung keyakinannya sendiri.', ikon: 'ikon/materi.svg', url: baca('pdf/confirmation-bias.pdf', 'Confirmation Bias'), kata: 'bias konfirmasi keyakinan data strategi riset nickerson' },
    { id: 'dunning-kruger', nama: 'Efek Dunning-Kruger', desk: 'Orang dengan kemampuan rendah sering melebih-lebihkan kemampuan mereka sendiri.', ikon: 'ikon/materi.svg', url: baca('pdf/dunning-kruger.pdf', 'Efek Dunning-Kruger'), kata: 'kemampuan penilaian diri rekrutmen kruger dunning' },
    { id: 'bystander-effect', nama: 'Bystander Effect', desk: 'Semakin banyak orang yang menyaksikan, semakin kecil kemungkinan ada yang bertindak.', ikon: 'ikon/materi.svg', url: baca('pdf/bystander-effect.pdf', 'Bystander Effect'), kata: 'tanggung jawab tim keluhan darurat difusi darley latane' },
    { id: 'low-ball', nama: 'Teknik Low-Ball', desk: 'Komitmen yang sudah dibuat orang tetap bertahan, meski syarat di baliknya berubah.', ikon: 'ikon/materi.svg', url: baca('pdf/low-ball.pdf', 'Teknik Low-Ball'), kata: 'komitmen harga biaya tambahan cialdini konsisten' },
    { id: 'jingle', nama: 'Jingle dan Pengenalan Merek', desk: 'Apakah jingle membantu orang mengingat merek, dan seberapa kuat buktinya.', ikon: 'ikon/materi.svg', url: baca('pdf/jingle-brand-awareness.pdf', 'Jingle dan Pengenalan Merek'), kata: 'jingle musik iklan merek ingatan pengenalan gorn audio' },
    { id: 'batna', nama: 'BATNA: Alternatif Terbaik', desk: 'Kekuatan negosiasi ditentukan oleh pilihan terbaik jika kesepakatan gagal.', ikon: 'ikon/materi.svg', url: baca('pdf/batna.pdf', 'BATNA: Alternatif Terbaik'), kata: 'negosiasi batna alternatif fisher ury getting to yes' },
    { id: 'first-offer-anchor', nama: 'Tawaran Pertama sebagai Jangkar', desk: 'Penawaran pembuka sering menjadi titik acuan hasil akhir negosiasi.', ikon: 'ikon/materi.svg', url: baca('pdf/first-offer-anchor.pdf', 'Tawaran Pertama sebagai Jangkar'), kata: 'negosiasi tawaran pertama jangkar anchor galinsky harga' },
    { id: 'fixed-pie', nama: 'Bias Kue Tetap', desk: 'Negosiator sering mengira kepentingan lawan selalu berlawanan.', ikon: 'ikon/materi.svg', url: baca('pdf/fixed-pie.pdf', 'Bias Kue Tetap'), kata: 'negosiasi kue tetap fixed pie integratif bazerman' },
    { id: 'winners-curse', nama: 'Kutukan Pemenang', desk: 'Pemenang lelang sering membayar terlalu mahal karena terlalu optimis.', ikon: 'ikon/materi.svg', url: baca('pdf/winners-curse.pdf', 'Kutukan Pemenang'), kata: 'lelang winner curse pemenang harga berlebihan' },
    { id: 'anger-happiness', nama: 'Marah dan Senang dalam Negosiasi', desk: 'Emosi lawan memengaruhi seberapa banyak kita mau mengalah.', ikon: 'ikon/materi.svg', url: baca('pdf/anger-happiness.pdf', 'Marah dan Senang dalam Negosiasi'), kata: 'negosiasi marah senang emosi konsesi van kleef' },
    { id: 'gender-initiation', nama: 'Siapa yang Memulai Negosiasi', desk: 'Bingkai situasi memengaruhi siapa yang berani meminta.', ikon: 'ikon/materi.svg', url: baca('pdf/gender-initiation.pdf', 'Siapa yang Memulai Negosiasi'), kata: 'negosiasi gender memulai meminta gaji bingkai' },
    { id: 'rapport-face-to-face', nama: 'Rapport dalam Negosiasi Tatap Muka', desk: 'Kontak langsung membangun kedekatan yang membantu kerja sama.', ikon: 'ikon/materi.svg', url: baca('pdf/rapport-face-to-face.pdf', 'Rapport dalam Negosiasi Tatap Muka'), kata: 'negosiasi rapport tatap muka drolet morris kepercayaan' },
    { id: 'ultimatum', nama: 'Permainan Ultimatum', desk: 'Orang sering menolak tawaran yang dianggap tidak adil.', ikon: 'ikon/materi.svg', url: baca('pdf/ultimatum.pdf', 'Permainan Ultimatum'), kata: 'ultimatum keadilan tawaran pembagian guth' },
    { id: 'power-first-move', nama: 'Kekuasaan dan Menawar Lebih Dulu', desk: 'Rasa berkuasa mendorong inisiatif dalam negosiasi.', ikon: 'ikon/materi.svg', url: baca('pdf/power-first-move.pdf', 'Kekuasaan dan Menawar Lebih Dulu'), kata: 'negosiasi kekuasaan power inisiatif menawar lebih dulu magee' },
    { id: 'informasi-email', nama: 'Negosiasi Lewat Email', desk: 'Sedikit basa-basi pribadi bisa mengurangi gesekan dalam negosiasi email.', ikon: 'ikon/materi.svg', url: baca('pdf/informasi-email.pdf', 'Negosiasi Lewat Email'), kata: 'email negosiasi basa basi gesekan morris schmooze' }
  ];
  // Barang yang bisa dibeli dengan koin (hanya tampilan portal)
  window.TOKO = [
    { id: 'av-motor', jenis: 'avatar', isi: '🛵', nama: 'Motor bebek', harga: 40 },
    { id: 'av-kopi', jenis: 'avatar', isi: '☕', nama: 'Kopi tubruk', harga: 40 },
    { id: 'av-kucing', jenis: 'avatar', isi: '🐈', nama: 'Kucing warung', harga: 60 },
    { id: 'av-mobil', jenis: 'avatar', isi: '🏎️', nama: 'Mobil balap', harga: 100 },
    { id: 'av-singa', jenis: 'avatar', isi: '🦁', nama: 'Singa', harga: 150 },
    { id: 'av-mahkota', jenis: 'avatar', isi: '👑', nama: 'Mahkota', harga: 400 },
    { id: 'tm-daun', jenis: 'tema', isi: '#7ed491', nama: 'Tema Kebun Teh', harga: 80 },
    { id: 'tm-laut', jenis: 'tema', isi: '#67c7f0', nama: 'Tema Pantai Selatan', harga: 80 },
    { id: 'tm-mawar', jenis: 'tema', isi: '#ff8fa8', nama: 'Tema Mawar Batu', harga: 120 }
  ];
})();
