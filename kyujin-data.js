// GANTI NOMOR WHATSAPP DI SINI (format 628xxx tanpa tanda + atau spasi)
const ADMIN_WHATSAPP = "6281234567890";

// DAFTAR KYUJIN AKTIF — satu sumber data untuk index.html dan kyujin.html
const KYUJIN_LIST = [
  {
    id: "#00193 - Peternakan Sapi Perah (Hokkaido)",
    kode: "Kyujin #00193",
    kategori: "jepang",
    gambar: "./images/kyujin-rakunou.jpg",
    status: "Open • Kuota 2 Pria",
    prefektur: "Kamikawa-gun, Hokkaido",
    judul: "Peternakan Sapi Perah (Rakunou)",
    deskripsi: "Peternakan modern (900 ekor sapi, mesin perah & robot). Asrama ¥5.000/bln (include listrik/air/gas) + support SSW 2.",
    gaji: "¥260.000 (Bersih ~¥210.000)",
    syarat: "Pria • N4 + B. Inggris dasar",
    target: "Sudah di Jepang (Kokunai)",
    presetLokasi: "Sudah di Jepang (Tenshoku)",
    detail: {
      poinUnggulan: [
        "Peternakan sapi perah skala besar (900 ekor sapi, pemerahan ±420 ekor/hari).",
        "Tersedia dukungan jalur karier ke visa Tokutei Ginou 2 (SSW Tipe 2).",
        "Sebagian besar pekerjaan sudah menggunakan mesin (milking parlor & robot menyusui anak sapi).",
        "Kuota 2 orang pria (terbuka untuk WNI, jadwal masuk kerja fleksibel)."
      ],
      jamKerja: "05:00 – 19:00 JST (total istirahat 300 menit / 5 jam di tengah hari). Libur 1 hari/minggu serta cuti berbayar (Yukyu) 10 hari di tahun pertama.",
      gajiRinci: "Gaji kotor ¥260.000/bulan (upah per jam ¥1.131; estimasi 6 hari kerja, lembur 1 jam/hari, tunjangan malam 30 menit/hari). Gaji bersih (Tedori) ±¥210.000/bulan. Kenaikan gaji 1×/tahun (pekerja berprestasi bisa mencapai ¥400.000/bulan). Bonus: Tidak ada.",
      asrama: "Asrama lajang (kamar ±6 jou; kamar mandi, toilet, dan dapur bersama). Biaya sewa ¥5.000/bulan sudah termasuk listrik, air, dan gas. Dilengkapi perabot, elektronik, serta pinjaman sepeda. Jarak 2 menit jalan kaki ke lokasi kerja. Diantar senior ke supermarket 1×/minggu, dan tersedia pinjaman mobil gratis bagi pemilik SIM Jepang.",
      syaratLengkap: "Pria yang saat ini berdomisili di Jepang (Kokunai), kemampuan bahasa Jepang minimal setara JLPT N4, serta bahasa Inggris percakapan sehari-hari. Wajib mengikuti sesi konsultasi awal sebelum mensetsu."
    }
  },
  {
    id: "Pengolahan Makanan (Inshokuryo)",
    kode: "Contoh Kyujin",
    kategori: "indo",
    gambar: "./images/kyujin-food.jpg",
    status: "Buka Mensetsu",
    prefektur: "Pref. [Isi Prefektur]",
    judul: "Pengolahan Makanan (Inshokuryo)",
    deskripsi: "Produksi & pengemasan makanan di pabrik bersih berstandar higienis Jepang.",
    gaji: "¥180.000 – ¥200.000",
    syarat: "SSW Makanan + JFT/N4",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Bekerja di pabrik pengolahan/pengemasan makanan berstandar higienis Jepang.",
        "Lingkungan kerja indoor dengan suhu ruangan terkontrol."
      ],
      jamKerja: "8 jam kerja/hari (shift pagi/siang menyesuaikan lini produksi), libur sesuai kalender perusahaan.",
      gajiRinci: "Estimasi gaji pokok ¥180.000 – ¥200.000/bulan (belum termasuk lembur).",
      asrama: "Tersedia apartemen/asrama perusahaan yang dibantu pengurusannya oleh TSK Job Team.",
      syaratLengkap: "Memiliki sertifikat SSW Pengolahan Makanan + JFT-Basic A2 / JLPT N4 (atau Ex-Magang bidang terkait)."
    }
  },
  {
    id: "Perawat Lansia (Kaigo)",
    kode: "Contoh Kyujin",
    kategori: "indo",
    gambar: "./images/kyujin-kaigo.jpg",
    status: "Buka Mensetsu",
    prefektur: "Pref. [Isi Prefektur]",
    judul: "Perawat Lansia (Kaigo)",
    deskripsi: "Pendampingan lansia di fasilitas panti modern dengan tunjangan shift lengkap.",
    gaji: "¥190.000 – ¥220.000",
    syarat: "SSW Kaigo + JFT/N4",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Fasilitas panti lansia modern dengan dukungan tim & tunjangan shift malam.",
        "Peluang karier jangka panjang hingga jenjang Kaigo Fukushishi."
      ],
      jamKerja: "Sistem shift (pagi, siang, malam) dengan hari libur teratur setiap bulan.",
      gajiRinci: "Estimasi gaji pokok ¥190.000 – ¥220.000/bulan (belum termasuk tunjangan shift & lembur).",
      asrama: "Apartemen disediakan dekat lokasi fasilitas kerja, dibantu pengurusan oleh TSK Job Team.",
      syaratLengkap: "Memiliki sertifikat SSW Kaigo + JFT-Basic A2 / JLPT N4 + Sertifikat Bahasa Jepang Kaigo."
    }
  }
];

// DAFTAR KYUJIN YANG TELAH DITUTUP (Kuota Terpenuhi) — untuk bukti rekam jejak di kyujin.html
const CLOSED_KYUJIN_LIST = [
  {
    id: "#00185 - Pengolahan Hasil Laut (Shizuoka)",
    kode: "Kyujin #00185",
    gambar: "./images/kyujin-seafood.jpg",
    status: "Ditutup • Kuota Terpenuhi",
    prefektur: "Yaizu-shi, Shizuoka",
    judul: "Pengolahan Hasil Laut (Suisan Kakou)",
    deskripsi: "Pengolahan & pengemasan ikan di pabrik modern dekat pelabuhan Yaizu.",
    gaji: "¥195.000 (Bersih ~¥155.000)",
    syarat: "SSW Pengolahan Makanan + JFT/N4",
    target: "Kandidat Indonesia (2 Orang)",
    closedDate: "Ditutup: November 2026"
  },
  {
    id: "#00178 - Perawat Lansia Kaigo (Aichi)",
    kode: "Kyujin #00178",
    gambar: "./images/kyujin-kaigo-nagoya.jpg",
    status: "Ditutup • Kuota Terpenuhi",
    prefektur: "Nagoya-shi, Aichi",
    judul: "Perawat Lansia (Kaigo)",
    deskripsi: "Fasilitas panti lansia modern di area Nagoya dengan tunjangan shift & asrama.",
    gaji: "¥215.000 (Bersih ~¥172.000)",
    syarat: "SSW Kaigo + JFT/N4",
    target: "Indo & Jepang (3 Orang)",
    closedDate: "Ditutup: Oktober 2026"
  }
];
