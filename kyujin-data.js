// GANTI NOMOR WHATSAPP DI SINI (format 628xxx tanpa tanda + atau spasi)
const ADMIN_WHATSAPP = "6281234567890";

// DAFTAR KYUJIN AKTIF — satu sumber data untuk index.html dan kyujin.html
const KYUJIN_LIST = [
  {
    id: "#14403 - Konstruksi Waterproofing (Bousui)",
    kode: "Kyujin #14403",
    kategori: "indo",
    gambar: "./images/kyujin-14403-waterproofing.jpg",
    status: "Open • Tiket Pesawat Ditanggung",
    prefektur: "Jepang (Info Lokasi saat Mensetsu)",
    judul: "Konstruksi Kedap Air / Waterproofing (Bousui)",
    deskripsi: "Pekerjaan waterproofing, FRP, dan sealing bangunan. Gaji kotor ¥302.000/bln (bersih ~¥221.083) + kenaikan gaji & bonus.",
    gaji: "¥302.000 (Bersih ~¥221.083)",
    syarat: "SSW Konstruksi • Indonesia",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Bidang Konstruksi Bangunan: pekerjaan kedap air (Waterproofing / Bousui), FRP, dan sealing.",
        "Tiket pesawat keberangkatan dari luar Jepang (Indonesia) ditanggung perusahaan.",
        "Tersedia kenaikan gaji dan bonus tahunan.",
        "Terdaftar lengkap asuransi sosial (Kousei Nenkin, Kenko Hoken, Koyo Hoken, dan Rosai)."
      ],
      jamKerja: "08:00 – 17:00 JST (istirahat 120 menit). Libur hari Minggu dan hari libur kalender perusahaan (68 hari/tahun).",
      gajiRinci: "Gaji pokok ¥280.000/bulan + tunjangan mengemudi ¥10.000 (jika menyetir ≥10 hari/bln) + tunjangan rajin ¥10.000 + tunjangan masuk hari libur ¥2.000. Total gaji kotor ¥302.000/bulan (gaji bersih ±¥221.083/bulan).",
      asrama: "Biaya air dan listrik dibebankan sesuai pemakaian aktual (detail tempat tinggal diinformasikan saat mensetsu).",
      syaratLengkap: "Kandidat Indonesia dengan visa/sertifikat Tokutei Ginou (SSW) Konstruksi (Waterproofing). Tidak ada syarat lisensi khusus."
    }
  },
  {
    id: "#14889 - Konstruksi Alat Berat & Pembongkaran (Kanto)",
    kode: "Kyujin #14889",
    kategori: "indo",
    gambar: "./images/kyujin-14889-demolition-machinery.jpg",
    status: "Open • Bisa dari Indonesia",
    prefektur: "Saitama, Chiba, Tokyo, Kanagawa",
    judul: "Alat Berat & Pembongkaran (Kaitai)",
    deskripsi: "Pekerjaan pembongkaran bangunan (50%) & eksterior alat berat (50%) di area Kanto. Tiket pesawat & seragam/alat kerja ditanggung.",
    gaji: "¥270.000 (Bersih ~¥196.640)",
    syarat: "SSW Konstruksi • Indo & Jepang",
    target: "Indo & Jepang (国外OK)",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan pembongkaran bangunan (kayu, beton/RC, interior) 50% dan pekerjaan eksterior/alat berat 50%.",
        "Lokasi kerja di area Kanto (Saitama, Chiba, Tokyo, Kanagawa). Sudah ada rekan kerja asal Indonesia, Filipina, dan Vietnam.",
        "Terbuka untuk kandidat dari Indonesia (国外OK) dengan tiket pesawat ditanggung perusahaan.",
        "Seluruh peralatan dan seragam kerja dipinjamkan/disediakan perusahaan, serta ada kenaikan gaji & bonus."
      ],
      jamKerja: "08:00 – 17:00 JST (istirahat 120 menit). Estimasi lembur ±10 jam/bulan. Libur Minggu, Golden Week, Tahun Baru, dan Obon (68 hari/tahun).",
      gajiRinci: "Gaji pokok ¥270.000/bulan (gaji bersih ±¥196.640/bulan). Terdaftar asuransi sosial lengkap (Doken Kokuho, Kousei Nenkin, Koyo Hoken, Rosai).",
      asrama: "Tersedia asrama perusahaan (kamar/hunian bersama). Biaya air dan listrik sesuai pemakaian aktual.",
      syaratLengkap: "Kandidat Indonesia yang memiliki sertifikat/pengalaman SSW Konstruksi (Alat Berat / Pembongkaran). Tidak ada syarat lisensi khusus."
    }
  },
  {
    id: "#15137 - Konstruksi Waterproofing (Tokyo & Kanagawa)",
    kode: "Kyujin #15137",
    kategori: "indo",
    gambar: "./images/kyujin-15137-waterproofing-tokyo.jpg",
    status: "Open • Libur 105 Hari/Thn",
    prefektur: "Tokyo, Kanagawa",
    judul: "Konstruksi Waterproofing & Sealing (Bousui)",
    deskripsi: "Pekerjaan pelapisan kedap air & sealing (100%) gedung/apartemen di Tokyo & Kanagawa. Libur 105 hari/tahun + tiket pesawat ditanggung.",
    gaji: "¥299.000 (Bersih ~¥213.211)",
    syarat: "SSW Konstruksi • Full Harness",
    target: "Indo & Jepang (国外OK)",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan 100% pelapisan kedap air (rubber sheet, PVC sheet, urethane) & sealing pada gedung, apartemen, pabrik, dan fasilitas umum.",
        "Sudah ada pekerja Indonesia dan Vietnam di perusahaan. Alat kerja & seragam disediakan seluruhnya.",
        "Terbuka untuk pelamar dari Indonesia (国外OK) dengan tiket pesawat ditanggung perusahaan.",
        "Tersedia kenaikan gaji dan bonus tahunan serta jaminan asuransi sosial lengkap."
      ],
      jamKerja: "08:00 – 18:00 JST (istirahat 120 menit). Libur Sabtu, Minggu, Golden Week, Tahun Baru, dan libur musim panas (105 hari/tahun).",
      gajiRinci: "Gaji pokok ¥294.000/bulan + tunjangan komunikasi ¥5.000/bulan (wajib memiliki HP untuk telepon). Total gaji kotor ¥299.000/bulan (bersih ±¥213.211/bulan).",
      asrama: "Tersedia asrama perusahaan (hunian bersama; detail biaya diinformasikan saat mensetsu).",
      syaratLengkap: "Kandidat Indonesia bidang SSW Konstruksi (Waterproofing) dan wajib memiliki sertifikat pelatihan khusus Full Harness (sabuk pengaman seluruh tubuh)."
    }
  },
  {
    id: "#14971 - Konstruksi Pembesian & Las (Tokyo)",
    kode: "Kyujin #14971",
    kategori: "indo",
    gambar: "./images/kyujin-14971-rebar-welding.jpg",
    status: "Open • Asrama Ditanggung",
    prefektur: "Tokyo",
    judul: "Konstruksi Pembesian & Pengelasan (Tekkin & Yosetsu)",
    deskripsi: "Pekerjaan pembesian (80%) & las (20%) proyek gedung/apartemen baru di Tokyo. Biaya asrama & tiket pesawat ditanggung perusahaan.",
    gaji: "¥300.000 (Bersih ~¥219.310)",
    syarat: "SSW Konstruksi • Indonesia",
    target: "Indo & Jepang (国外OK)",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan pembesian/perakitan besi beton (80%) dan pengelasan (20%) di proyek gedung baru, apartemen, dan gudang di Tokyo.",
        "Sudah ada pekerja Indonesia di perusahaan. Seluruh alat kerja & seragam disediakan perusahaan.",
        "Terbuka untuk kandidat dari Indonesia (国外OK) dengan tiket pesawat ditanggung perusahaan.",
        "Tersedia kenaikan gaji tahunan dan asuransi sosial lengkap (Kenko Hoken, Kousei Nenkin, Koyo Hoken, Rosai)."
      ],
      jamKerja: "08:00 – 17:00 JST (istirahat 120 menit). Estimasi lembur sangat ringan (±5 jam/bulan). Libur Minggu, tanggal merah, Tahun Baru, dan Obon (77 hari/tahun).",
      gajiRinci: "Gaji pokok ¥300.000/bulan (gaji bersih ±¥219.310/bulan). Bonus: Tidak ada.",
      asrama: "Tersedia asrama perusahaan dan biaya asrama ditanggung oleh perusahaan.",
      syaratLengkap: "Kandidat Indonesia dengan sertifikat/pengalaman SSW Konstruksi (Pembesian / Pekerjaan Besi / Pengelasan). Tidak ada syarat lisensi khusus."
    }
  },
  {
    id: "#13611 - Pekerjaan Tanah & Tukang Kayu (Hokkaido)",
    kode: "Kyujin #13611",
    kategori: "indo",
    gambar: "./images/kyujin-13611-carpentry-hokkaido.jpg",
    status: "Open • Libur 114 Hari/Thn",
    prefektur: "Hokkaido",
    judul: "Pekerjaan Tanah & Tukang Kayu (Dokou & Daiku)",
    deskripsi: "Konstruksi rumah kayu, apartemen & toko di Hokkaido. Libur 114 hari/thn, ada bonus, tunjangan pensiun & tiket pesawat ditanggung.",
    gaji: "¥285.000 (Bersih ~¥203.078)",
    syarat: "SSW Konstruksi • All OK",
    target: "Indo & Jepang (国外OK)",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan pertukangan kayu (Daiku) dan pekerjaan tanah/sipil pada rumah tinggal, apartemen, dan toko di Hokkaido.",
        "Terbuka untuk kandidat dari Indonesia (国外OK) dengan tiket pesawat ditanggung perusahaan.",
        "Fasilitas lengkap: kenaikan gaji, bonus, tunjangan pensiun (Taishokukin), serta alat & seragam disediakan.",
        "Terdaftar lengkap asuransi sosial (Kenko Hoken, Kousei Nenkin, Koyo Hoken, Rosai)."
      ],
      jamKerja: "07:00 – 17:00 JST (istirahat 120 menit). Libur Sabtu, Minggu, dan sesuai kalender perusahaan (114 hari/tahun).",
      gajiRinci: "Gaji pokok ¥270.000/bulan + tunjangan mengemudi ¥15.000/bulan (jika menyetir ke lokasi kerja). Total gaji kotor ¥285.000/bulan (bersih ±¥203.078/bulan).",
      asrama: "Tersedia asrama lajang (rumah kayu perusahaan). Biaya air dan listrik sesuai pemakaian aktual.",
      syaratLengkap: "Kandidat dengan sertifikat/pengalaman SSW Konstruksi (Tukang Kayu / Daiku atau Pekerjaan Tanah / Dokou). Tidak ada syarat lisensi khusus."
    }
  },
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
