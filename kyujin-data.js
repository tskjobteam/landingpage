// GANTI NOMOR WHATSAPP DI SINI (format 628xxx tanpa tanda + atau spasi)
const ADMIN_WHATSAPP = "6281916252230";

// DAFTAR KYUJIN AKTIF — satu sumber data untuk index.html dan kyujin.html
const KYUJIN_LIST = [
  {
    id: "Perawatan Lansia / Kaigo (Kodaira, Tokyo)",
    kode: "Kyujin Custom",
    kategori: "indo",
    gambar: "./images/kyujin-kaigo.jpg",
    status: "Open • Tokyo (Khusus Wanita)",
    prefektur: "Kodaira, Tokyo",
    judul: "Perawatan Lansia / Kaigo (Kodaira, Tokyo)",
    deskripsi: "Perawatan lansia (Kaigo) di Hanamonogatari Kodaira, Tokyo. Kontrak langsung, gaji ¥1.280/jam (bersih ~¥182.451/bln + tunjangan shift malam ¥6.000/shift).",
    gaji: "¥1.280/jam (Bersih ~¥182.451)",
    syarat: "SSW Kaigo + JFT/N4",
    gender: "Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Fasilitas perawatan lansia Hanamonogatari Kodaira (Japan Amenity Life Association Co., Ltd.) di Kodaira-shi, Tokyo.",
        "Kontrak kerja langsung (Chokusetsu Koyou) 1 tahun dengan perpanjangan otomatis hingga total maksimal 5 tahun.",
        "Tunjangan shift malam ¥6.000/shift (~15 jam) dan tunjangan akhir pekan/hari libur ¥30/jam (di luar gaji pokok).",
        "Terdaftar lengkap asuransi sosial & ketenagakerjaan (Kousei Nenkin, Kenko Hoken, Koyo Hoken, dan Rosai Hoken)."
      ],
      jamKerja: "Sistem 4 shift: (1) 07:00–16:00, (2) 08:30–17:30, (3) 11:00–20:00 (kerja 8 jam, istirahat 60 menit), dan (4) Shift malam 17:00–10:00 (kerja 15 jam, istirahat 120 menit). Rata-rata 40 jam/minggu (172 jam/bulan, 2.064 jam/tahun). Libur 107 hari/tahun (Minggu, hari libur nasional, + 2 hari tidak tetap/minggu). Cuti berbayar (Yukyu) 10 hari setelah 6 bulan.",
      gajiRinci: "Upah per jam ¥1.280 (estimasi kotor ¥220.160/bulan). Potongan wajib ~¥37.709/bulan (pajak ~¥5.480, asuransi sosial ~¥31.129, asuransi ketenagakerjaan ~¥1.100) → estimasi gaji bersih ~¥182.451/bulan (belum termasuk lembur +25%/+50%, tunjangan shift malam ¥6.000/shift, & tunjangan akhir pekan ¥30/jam). Gajian tanggal 25 via transfer bank. Kenaikan gaji & bonus: Tidak ada.",
      asrama: "Biaya tempat tinggal & utilitas belum dirinci di slip potongan (informasi asrama dikonfirmasi saat proses seleksi).",
      syaratLengkap: "Khusus kandidat wanita bidang Tokutei Ginou (SSW) Perawatan Lansia / Kaigo (JFT Basic A2 / JLPT N4 + sertifikat SSW Kaigo), baik yang berada di Indonesia maupun di Jepang. Tugas utama meliputi perawatan fisik lansia (Shintai Kaigo) dan pendampingan aktivitas harian."
    }
  },
  {
    id: "Manufaktur Machining Center (Nagano)",
    kode: "Kyujin Custom",
    kategori: "indo",
    gambar: "./images/kyujin-machining-nagano.jpg",
    status: "Open • Kuota 1 Pria (Segera)",
    prefektur: "Nagano",
    judul: "Pemesinan & Machining Center (Manufaktur)",
    deskripsi: "Operator Machining Center di Nagano (tanpa pengalaman OK, max 25 thn). Libur 116 hari/thn, asrama ¥20.000/bln, lembur ±30 jam/bln.",
    gaji: "¥1.117/jam (Est. ~¥219rb/bln)",
    syarat: "Tanpa syarat (Lebih bagus ada JFT)",
    gender: "Pria",
    target: "Indonesia (Online Mensetsu)",
    presetLokasi: "Di Indonesia",
    detail: {
      poinUnggulan: [
        "Bidang Pemesinan (Kikai Kakou) — pengoperasian mesin Machining Center di perusahaan area Nagano.",
        "Terbuka untuk kandidat asal Indonesia (tanpa pengalaman OK), wawancara online (Video Call), masuk kerja segera setelah lolos.",
        "Tato diperbolehkan di bagian tubuh yang tidak terlihat (tertutup seragam).",
        "Terdaftar lengkap asuransi sosial (Koyo Hoken, Rosai, Kenko Hoken, dan Kousei Nenkin)."
      ],
      jamKerja: "08:20 – 17:00 JST (7 jam 40 menit/hari; istirahat total 60 menit: 12:00–12:50 & 15:00–15:10). Lembur rata-rata ±30 jam/bulan. Libur Sabtu, Minggu, Tahun Baru, Obon & kalender perusahaan (total 116 hari/tahun).",
      gajiRinci: "Upah per jam ¥1.117 (jam kerja normal 1.910 jam/tahun ≈ ¥177.800/bulan + estimasi lembur 30 jam/bulan ≈ ¥41.800 → estimasi kotor ±¥219.600/bulan). Kenaikan gaji & bonus: Tidak ada. Tutup buku tgl 20, gajian akhir bulan berikutnya.",
      asrama: "Tersedia tempat tinggal dengan biaya sewa ¥20.000/bulan. Biaya listrik, air, gas, dan WiFi dibayar sesuai pemakaian aktual.",
      syaratLengkap: "Tanpa syarat khusus (lebih bagus jika ada JFT). Pria warga negara Indonesia, maksimal usia 25 tahun, minimal lulusan SMA/SMK (tanpa pengalaman OK). Diutamakan menguasai hitungan dasar (penjumlahan, perkalian, pembagian) serta pernah mempelajari trigonometri. Menyiapkan CV berfoto dan hasil ujian seleksi."
    }
  },
  {
    id: "#13476 - Konstruksi Waterproofing & Pengecatan (Kanagawa)",
    kode: "Kyujin #13476",
    kategori: "indo",
    gambar: "./images/kyujin-13476-waterproof-paint-kanagawa.jpg",
    status: "Open • Tiket Pesawat Ditanggung",
    prefektur: "Kanagawa",
    judul: "Waterproofing & Pengecatan (Bousui & Tosou)",
    deskripsi: "Pekerjaan waterproofing, pengecatan eksterior/atap & sealing (80%) di Kanagawa. Gaji ¥295.000/bln + tiket pesawat & alat kerja ditanggung.",
    gaji: "¥295.000 (Bersih ~¥214.000)",
    syarat: "SSW Konstruksi + JFT/N4",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan waterproofing, sealing (80%), dan pengecatan dinding luar/atap untuk apartemen, rumah tinggal, pabrik, dan sekolah di Kanagawa.",
        "Terbuka untuk kandidat dari Indonesia dengan tiket pesawat keberangkatan ditanggung perusahaan.",
        "Seluruh alat dan seragam kerja disediakan perusahaan, serta tersedia kenaikan gaji tahunan.",
        "Terdaftar lengkap asuransi sosial (Kenko Hoken, Kousei Nenkin, Koyo Hoken, Rosai)."
      ],
      jamKerja: "08:00 – 17:00 JST (istirahat 90 menit). Libur hari Minggu dan sesuai kalender tahunan (87 hari/tahun).",
      gajiRinci: "Gaji pokok ¥290.000/bulan + tunjangan rajin ¥5.000/bulan (jika tidak terlambat/absen 1 bulan). Total gaji kotor ¥295.000/bulan (gaji bersih ±¥214.000/bulan).",
      asrama: "Tersedia tempat tinggal bersama. Biaya air dan listrik sesuai pemakaian aktual.",
      syaratLengkap: "Kandidat dengan sertifikat/pengalaman SSW Konstruksi (Waterproofing / Pengecatan). Tidak ada syarat lisensi khusus."
    }
  },
  {
    id: "#13385 - Konstruksi Alat Berat (Hokkaido)",
    kode: "Kyujin #13385",
    kategori: "indo",
    gambar: "./images/kyujin-13385-machinery-hokkaido.jpg",
    status: "Open • Bonus & Tunjangan Musim Dingin",
    prefektur: "Hokkaido",
    judul: "Konstruksi Alat Berat & Sipil (Kensetsu Kikai)",
    deskripsi: "Pekerjaan fondasi & perbaikan tanah (jalan, pabrik, gudang) di Hokkaido. Gaji ¥280.000 + tunjangan lapangan, bonus & tunjangan musim dingin ¥50rb.",
    gaji: "¥280.000 (Bersih ~¥202.306)",
    syarat: "SSW Konstruksi + JFT/N4",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan teknik sipil & alat berat (fondasi, perbaikan tanah) di proyek jalan, gudang, dan pabrik di Hokkaido.",
        "Terbuka untuk kandidat dari Indonesia dengan tiket pesawat ditanggung perusahaan, kenaikan gaji, bonus, dan tunjangan pensiun.",
        "Tersedia tunjangan musim dingin (Kanreichi Teate) ¥50.000 setiap Desember + tunjangan lapangan ¥1.000–¥3.000/hari.",
        "Seluruh alat & seragam kerja disediakan perusahaan serta terdaftar asuransi sosial lengkap."
      ],
      jamKerja: "08:00 – 17:00 JST (istirahat 120 menit). Libur Minggu, Sabtu berselang, tanggal merah, dan kalender perusahaan (105 hari/tahun).",
      gajiRinci: "Gaji pokok ¥280.000/bulan (bersih ±¥202.306/bulan), belum termasuk tunjangan lapangan ¥1.000–¥3.000/hari, dinas luar ¥1.000–¥2.500/hari, dan tunjangan musim dingin ¥50.000/tahun.",
      asrama: "Tersedia asrama perusahaan (rencana rumah tapak). Biaya listrik, gas, dan air sesuai pemakaian aktual.",
      syaratLengkap: "Kandidat dengan sertifikat/pengalaman SSW Konstruksi (Alat Berat / Teknik Sipil / Tobi). Tidak ada syarat lisensi khusus."
    }
  },
  {
    id: "#15133 - Pemasangan Keramik (Tokyo & Kanagawa)",
    kode: "Kyujin #15133",
    kategori: "indo",
    gambar: "./images/kyujin-15133-tile-tokyo.jpg",
    status: "Open • Tiket Pesawat Ditanggung",
    prefektur: "Tokyo, Kanagawa",
    judul: "Pemasangan Keramik & Dinding Luar (Tile)",
    deskripsi: "Pekerjaan 100% pemasangan keramik & pelapis dinding luar (siding) untuk rumah baru, apartemen, dan toko di Tokyo & Kanagawa. Gaji kotor ¥300.000/bln.",
    gaji: "¥300.000 (Bersih ~¥220.630)",
    syarat: "SSW Konstruksi + JFT/N4",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan 100% pemasangan keramik & pelapis dinding luar (siding) untuk rumah baru, apartemen, dan toko di Tokyo & Kanagawa.",
        "Tim kerja muda & ramah, seluruh alat dan seragam kerja disediakan perusahaan.",
        "Terbuka untuk kandidat dari Indonesia dengan tiket pesawat ditanggung perusahaan & kenaikan gaji tahunan.",
        "Terdaftar jaminan sosial (Kousei Nenkin, Koyo Hoken, Rosai)."
      ],
      jamKerja: "08:00 – 17:00 JST (istirahat 120 menit). Estimasi lembur ±10 jam/bulan. Libur Minggu, Golden Week, Tahun Baru, dan Obon (68 hari/tahun).",
      gajiRinci: "Gaji pokok ¥300.000/bulan (gaji bersih ±¥220.630/bulan). Bonus: Tidak ada.",
      asrama: "Tersedia asrama perusahaan (hunian bersama). Biaya air dan listrik sesuai pemakaian aktual.",
      syaratLengkap: "Kandidat dengan sertifikat/pengalaman SSW Konstruksi (Pemasangan Keramik / Tile). Tidak ada syarat lisensi khusus."
    }
  },
  {
    id: "#14228 - Konstruksi Scaffolding (Chiba)",
    kode: "Kyujin #14228",
    kategori: "indo",
    gambar: "./images/kyujin-14228-tobi-chiba.jpg",
    status: "Open • Libur 105 Hari/Thn",
    prefektur: "Chiba",
    judul: "Konstruksi Scaffolding (Tobi)",
    deskripsi: "Perakitan & pembongkaran scaffolding (rumah & apartemen rendah) di Chiba. Sudah ada pekerja Indonesia + bonus & tiket pesawat ditanggung.",
    gaji: "¥270.000 – ¥280.000",
    syarat: "SSW Konstruksi + JFT/N4",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan perakitan (50%) & pembongkaran (50%) scaffolding tipe kusabi untuk rumah tinggal dan apartemen rendah di Chiba (minim kerja ketinggian ekstrem).",
        "Sudah ada pekerja SSW dan pemagang asal Indonesia di perusahaan.",
        "Terbuka untuk kandidat dari Indonesia dengan tiket pesawat ditanggung perusahaan, kenaikan gaji & bonus.",
        "Seluruh alat & seragam kerja disediakan perusahaan serta terdaftar asuransi sosial lengkap."
      ],
      jamKerja: "08:00 – 17:00 JST (istirahat 60 menit). Estimasi lembur ±10 jam/bulan. Libur setiap Minggu, tanggal merah, dan hari libur perusahaan (105 hari/tahun).",
      gajiRinci: "Gaji pokok ¥250.000 – ¥260.000/bulan + tunjangan jabatan ¥20.000/bulan. Total gaji kotor ¥270.000 – ¥280.000/bulan (bersih ±¥194.900 – ¥204.900/bulan).",
      asrama: "Tersedia asrama perusahaan (hunian bersama). Biaya asrama/utilitas sekitar ¥7.000/bulan (detail dikonfirmasi saat mensetsu).",
      syaratLengkap: "Kandidat dengan sertifikat/pengalaman SSW Konstruksi (Scaffolding / Tobi). Tidak ada syarat lisensi khusus."
    }
  },
  {
    id: "#13510 - Tukang Kayu Finishing & Renovasi (Tokyo)",
    kode: "Kyujin #13510",
    kategori: "indo",
    gambar: "./images/kyujin-13510-daiku-tokyo.jpg",
    status: "Open • Tiket Pesawat Ditanggung",
    prefektur: "Tokyo",
    judul: "Tukang Kayu Finishing & Renovasi (Zousaku Daiku)",
    deskripsi: "Renovasi & perbaikan interior apartemen (ganti lantai, lemari/oshiire, finishing kayu) 100% di Tokyo. Gaji ¥285.000 + tanpa lembur.",
    gaji: "¥285.000 (Bersih ~¥207.235)",
    syarat: "SSW Konstruksi + JFT/N4",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan 100% renovasi & perbaikan interior apartemen/kondominium di Tokyo (penggantian lantai, pembuatan lemari/oshiire, Zousaku Daiku).",
        "Jam kerja teratur tanpa lembur (rata-rata lembur 0 jam).",
        "Terbuka untuk kandidat dari Indonesia dengan tiket pesawat ditanggung perusahaan.",
        "Diutamakan yang berpengalaman pertukangan kayu (Zousaku Daiku) dan siap mengurus SIM Jepang setelah bekerja."
      ],
      jamKerja: "08:30 – 17:00 JST (istirahat 120 menit). Rata-rata lembur 0 jam. Libur setiap Minggu, Golden Week, Tahun Baru, libur musim panas/dingin, dan tanggal merah (80 hari/tahun).",
      gajiRinci: "Gaji pokok ¥245.000/bulan + tunjangan lembur tetap ¥40.000 (20 jam). Total gaji kotor ¥285.000/bulan (gaji bersih ±¥207.235/bulan).",
      asrama: "Tersedia hunian bersama (detail biaya diinformasikan saat mensetsu).",
      syaratLengkap: "Kandidat dengan sertifikat/pengalaman SSW Konstruksi (Tukang Kayu / Zousaku Daiku) dan mampu berkomuter naik kereta secara mandiri."
    }
  },
  {
    id: "#14401 - Konstruksi Waterproofing (Kanagawa)",
    kode: "Kyujin #14401",
    kategori: "indo",
    gambar: "./images/kyujin-14401-waterproof-kanagawa.jpg",
    status: "Open • Tiket Pesawat Ditanggung",
    prefektur: "Kanagawa",
    judul: "Konstruksi Waterproofing & Sealing (Bousui)",
    deskripsi: "Pekerjaan sealing (80%) & aspal/waterproofing (20%) di Kanagawa. Sudah ada pekerja Indonesia + bonus & tiket pesawat ditanggung.",
    gaji: "¥290.000 (Bersih ~¥209.500)",
    syarat: "SSW Konstruksi + JFT/N4",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan kedap air: sealing (80%) dan waterproofing aspal/urethane/PVC (20%) pada gedung baru maupun renovasi di Kanagawa.",
        "Sudah ada rekan kerja asal Indonesia di perusahaan. Alat & seragam kerja disediakan seluruhnya.",
        "Terbuka untuk kandidat dari Indonesia dengan tiket pesawat ditanggung perusahaan, kenaikan gaji & bonus.",
        "Terdaftar lengkap asuransi sosial (Kousei Nenkin, Kenko Hoken, Koyo Hoken, Rosai)."
      ],
      jamKerja: "08:00 – 17:00 JST (istirahat 120 menit). Libur hari Minggu dan hari libur perusahaan (68 hari/tahun).",
      gajiRinci: "Gaji pokok ¥280.000/bulan + tunjangan rajin ¥10.000/bulan (jika tidak terlambat/absen 1 bulan). Total gaji kotor ¥290.000/bulan (gaji bersih ±¥209.500/bulan).",
      asrama: "Tersedia asrama perusahaan (hunian bersama). Biaya air dan listrik sesuai pemakaian aktual.",
      syaratLengkap: "Kandidat dengan sertifikat/pengalaman SSW Konstruksi (Waterproofing / Sealing). Tidak ada syarat lisensi khusus."
    }
  },
  {
    id: "Pengolahan & Produksi Makanan (Ibaraki)",
    kode: "Kyujin Custom",
    kategori: "indo",
    gambar: "./images/kyujin-food-ibaraki.jpg",
    status: "Open • Kuota 2 (Pria & Wanita)",
    prefektur: "Ibaraki",
    judul: "Pengolahan & Produksi Makanan (Ibaraki)",
    deskripsi: "Pengolahan & pemotongan sayuran (kubis), pengemasan, dan pengangkutan di Ibaraki. Gaji Pria ¥196.922 / Wanita ¥201.922, libur Sabtu & Minggu (105 hari/thn), asrama tersedia.",
    gaji: "Pria ¥196.922 • Wanita ¥201.922",
    syarat: "JFT A2/N4 + Pengalaman Makanan",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan: Pengolahan makanan, memotong sayuran (contoh: kubis), pengemasan, dan pengangkutan.",
        "Kuota 2 orang (terbuka untuk Pria & Wanita, usia 22–35 tahun).",
        "Libur Sabtu & Minggu (total 105 hari/tahun; jika masuk Sabtu dihitung lembur).",
        "Tersedia kelas Bahasa Jepang online 1×/minggu serta asuransi sosial lengkap."
      ],
      jamKerja: "08:30 – 18:00 JST (8 jam kerja efektif/hari, istirahat total 90 menit: 10:00 15 mnt, siang 60 mnt, 15:00 15 mnt). 260 hari kerja/tahun. Libur Sabtu & Minggu (105 hari/tahun).",
      gajiRinci: "Gaji Pria ¥196.922/bulan • Gaji Wanita ¥201.922/bulan. Bonus umumnya tidak ada (tersedia uang apresiasi/sunshi ¥10.000–¥20.000 tergantung kinerja perusahaan). Asuransi sosial lengkap (Kesehatan, Pensiun, Ketenagakerjaan & Kecelakaan Kerja).",
      asrama: "Asrama tersedia (biaya sewa Pria ¥15.000/bulan, Wanita ¥10.000/bulan; air, listrik, dan gas ditanggung sendiri sesuai pemakaian).",
      syaratLengkap: "Warga Negara Indonesia, usia 22–35 tahun, memiliki pengalaman kerja pengolahan makanan dan terbiasa menggunakan pisau, fisik kuat, sehat jasmani & rohani. Minimal JFT-Basic A2 / JLPT N4 serta lulus SSW Pengolahan Makanan (atau lulus magang terkait). Terbuka untuk kandidat di Indonesia maupun di Jepang."
    }
  },
  {
    id: "Budidaya Tomat Greenhouse (Aomori)",
    kode: "Kyujin Custom",
    kategori: "indo",
    gambar: "./images/kyujin-tomat-aomori.jpg",
    status: "Open • Kuota 2 Wanita",
    prefektur: "Aomori, Jepang",
    judul: "Pertanian Budidaya Tomat (Greenhouse)",
    deskripsi: "Budidaya tomat di greenhouse (Aomori). Gaji pokok ¥188.934/bln (bersih ~¥142.292), upah ¥1.090/jam. Mensetsu offline 19 Desember (CV maks 17 Desember).",
    gaji: "¥188.934 (Bersih ~¥142.292)",
    syarat: "Usia 22–28 th • B. Inggris dasar",
    gender: "Wanita",
    target: "Di Indonesia",
    presetLokasi: "Di Indonesia",
    detail: {
      poinUnggulan: [
        "Pekerjaan budidaya tomat di dalam greenhouse (ハウス内でトマトの栽培) di Prefektur Aomori, Jepang.",
        "Kuota 2 orang wanita; kontrak kerja resmi 5 tahun (rencana masuk Jepang April 2027).",
        "Terdaftar asuransi sosial lengkap (Shakai Hoken: Kesehatan, Pensiun, Ketenagakerjaan, Kecelakaan Kerja).",
        "Mensetsu Offline tanggal 19 Desember (penerimaan CV paling lambat 17 Desember)."
      ],
      jamKerja: "08:00 – 17:00 JST (jam kerja efektif 8 jam/hari, istirahat 90 menit dengan istirahat siang 60 menit). Lembur 10–30 jam/bulan. Libur tidak tetap (sistem shift), total 107 hari/tahun (belum termasuk cuti berbayar).",
      gajiRinci: "Upah per jam ¥1.090. Gaji pokok (Kihonkyu) ¥188.934/bulan (gaji kotor). Perkiraan gaji bersih (Tedori) ¥142.292/bulan (belum termasuk lemburan).",
      asrama: "Tersedia tempat tinggal / asrama (biaya sewa ¥15.000/bulan; listrik, air, dan gas sesuai pemakaian aktual).",
      syaratLengkap: "Wanita usia 22–28 tahun, tinggi badan minimal 160 cm, berat badan minimal 55 kg, memiliki sikap yang bertanggung jawab, mampu bekerja sama dengan baik, memiliki kemampuan dasar Bahasa Inggris dan memahami kosakata sederhana, sehat jasmani dan rohani, serta bersedia bekerja sesuai ketentuan perusahaan."
    }
  },
  {
    id: "#00193 - Peternakan Sapi Perah (Hokkaido)",
    kode: "Kyujin #00193",
    urgent: true,
    kategori: "jepang",
    gambar: "./images/kyujin-rakunou.jpg",
    status: "🔥 URGENT • Kuota 2 Pria",
    prefektur: "Kamikawa-gun, Hokkaido",
    judul: "Peternakan Sapi Perah (Rakunou)",
    deskripsi: "Peternakan modern (900 ekor sapi, mesin perah & robot). Asrama ¥5.000/bln (include listrik/air/gas) + support SSW 2.",
    gaji: "¥260.000 (Bersih ~¥210.000)",
    syarat: "N4 + B. Inggris dasar",
    gender: "Pria",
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
    id: "#14784 - Sopir Truk / Transportasi (Miyagi)",
    kode: "Kyujin #14784",
    kategori: "jepang",
    gambar: "./images/kyujin-14784-truck-miyagi.jpg",
    status: "Open • Khusus di Jepang",
    prefektur: "Miyagi",
    judul: "Sopir Truk / Transportasi (Miyagi)",
    deskripsi: "Sopir Truk (Direct Employment) di Miyagi. Gaji kotor ¥284.386/bln (bersih ~¥237.414), bonus 2×/tahun, kenaikan gaji & pesangon, libur 106 hari/tahun.",
    gaji: "¥284.386 (Bersih ~¥237.414)",
    syarat: "SSW Transportasi + Kokunai",
    gender: "Pria / Wanita",
    target: "Sudah di Jepang (Kokunai)",
    presetLokasi: "Sudah di Jepang (Tenshoku)",
    detail: {
      poinUnggulan: [
        "Posisi Sopir Truk (Truck) dengan kontrak kerja langsung (Direct Employment) di Miyagi / area Tohoku.",
        "Gaji pokok ¥178.707/bulan + tunjangan lembur tetap ¥105.679/bulan (71 jam) = Total ¥284.386/bulan (estimasi bersih ¥237.414/bulan).",
        "Bonus 2× setahun, kenaikan gaji 1×/tahun, serta tersedia uang pesangon sesuai ketentuan perusahaan.",
        "Asuransi sosial lengkap (Kesehatan, Pensiun Karyawan, Ketenagakerjaan, Kecelakaan Kerja); gaji dibayarkan setiap tanggal 22."
      ],
      jamKerja: "Shift tetap 8 jam/hari (istirahat 60 menit) — dapat memilih salah satu: ① 03:00–12:00, ② 08:00–17:00, ③ 15:00–00:00, ④ 18:00–03:00, atau ⑤ 22:00–07:00 JST. Libur 2 hari/minggu (106 hari/tahun).",
      gajiRinci: "Gaji pokok ¥178.707/bulan (¥1.034/jam) + tunjangan lembur tetap ¥105.679/bulan (71 jam, termasuk kerja malam 55 jam). Total gaji kotor ¥284.386/bulan (estimasi gaji bersih ¥237.414/bulan). Bonus 2×/tahun, kenaikan gaji 1×/tahun, dan uang pesangon.",
      asrama: "Tersedia pengaturan tempat tinggal (sekitar ¥30.000/bulan + utilitas ¥15.000/bulan di cabang terkait; biaya listrik, air, gas & makan ditanggung sesuai pemakaian aktual).",
      syaratLengkap: "Kandidat bidang Tokutei Ginou (SSW) Transportasi / Sopir Truk yang saat ini sudah berada di Jepang / Kokunai (ID Lowongan: 14784)."
    }
  },
  {
    id: "#14880 - Pemasangan Ubin / Keramik Tairu (Gifu, Aichi, Mie)",
    kode: "Kyujin #14880",
    kategori: "indo",
    gambar: "./images/kyujin-14880-tairu-chubu.jpg",
    status: "Open • Bisa dari Indonesia",
    prefektur: "Gifu, Aichi, Mie",
    judul: "Konstruksi Pemasangan Ubin / Keramik (Tairu)",
    deskripsi: "Pemasangan ubin/keramik dinding luar (100% ubin) & kedap air di Gifu, Aichi, Mie. Gaji pokok ¥270.000/bln (bersih ~¥190.223), asrama ¥5.000/bln (1 kamar/orang).",
    gaji: "¥270.000 (Bersih ~¥190.223)",
    syarat: "SSW Konstruksi + JFT/N4",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan pemasangan ubin / pelapis keramik dinding luar (100% ubin) dan konstruksi kedap air.",
        "Proyek meliputi konstruksi baru, perbaikan (renovasi), kondominium, ruang penyewa, dan toko di Gifu, Aichi, Mie.",
        "Asrama sangat hemat: biaya sewa hanya ¥5.000/bulan dengan fasilitas 1 kamar per orang.",
        "Terdaftar Asosiasi Asuransi Kesehatan Jepang (Kesehatan, Pensiun Karyawan, Ketenagakerjaan, Kecelakaan Kerja)."
      ],
      jamKerja: "08:00 – 17:00 JST (istirahat 60 menit). Libur hari Minggu, hari libur nasional, Golden Week, liburan musim panas, Obon, dan Tahun Baru (total 105 hari/tahun).",
      gajiRinci: "Gaji pokok ¥270.000/bulan (estimasi gaji bersih ¥190.223/bulan). Terdaftar asuransi lengkap.",
      asrama: "Asrama tersedia dengan biaya sewa ¥5.000/bulan, 1 kamar per orang.",
      syaratLengkap: "Kandidat bidang Tokutei Ginou (SSW) Konstruksi — Pemasangan Ubin / Keramik (Tairu) (ID Lowongan: 14880). Terbuka untuk Pria & Wanita dari Indonesia maupun Jepang."
    }
  },
  {
    id: "#15119 - Pembuatan Kapal & Pengelasan Pipa (Nagasaki)",
    kode: "Kyujin #15119",
    kategori: "indo",
    gambar: "./images/kyujin-14884-shipbuilding-nagasaki.jpg",
    status: "NEW! • Bisa dari Indonesia",
    prefektur: "Nagasaki",
    judul: "Pembuatan Kapal & Pengelasan Pipa",
    deskripsi: "Pekerjaan pembuatan kapal di Nagasaki: 60% pengelasan pipa semi-otomatis, 30% pekerjaan besi, 10% pengangkatan derek. Gaji ¥207.675/bln (bersih ~¥144.497).",
    gaji: "¥207.675 (Bersih ~¥144.497)",
    syarat: "SSW Perkapalan + JFT/N4",
    gender: "Pria",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Bidang Pembuatan Kapal & Industri Kelautan: 60% pengelasan pipa (100% semi-otomatis), 30% pekerjaan besi, dan 10% pengangkatan di bawah derek.",
        "Lingkungan kerja nyaman dengan rekan-rekan senior dari Indonesia.",
        "Semua peralatan dan pakaian kerja disediakan oleh perusahaan.",
        "Terbuka untuk kandidat dari Indonesia maupun yang sudah berada di Jepang."
      ],
      jamKerja: "08:00 – 17:00 JST (istirahat 95 menit). Libur setiap hari Minggu sesuai kalender tahunan (total 85 hari/tahun).",
      gajiRinci: "Gaji pokok ¥207.675/bulan (estimasi gaji bersih ¥144.497/bulan). Terdaftar asuransi pensiun karyawan, kesehatan, ketenagakerjaan, dan kompensasi pekerja.",
      asrama: "Pengaturan tempat tinggal bersama tersedia. Biaya air dan listrik ditanggung sesuai pemakaian aktual. Semua peralatan dan pakaian kerja disediakan.",
      syaratLengkap: "Kandidat bidang Tokutei Ginou (SSW) Pembuatan Kapal & Kelautan — Pembuatan Kapal & Pengelasan Pipa (ID Lowongan: 15119)."
    }
  },
  {
    id: "#15125 - Pengecatan Bangunan (Saitama)",
    kode: "Kyujin #15125",
    kategori: "indo",
    gambar: "./images/kyujin-14518-construction-saitama.jpg",
    status: "Open • Bisa dari Indonesia",
    prefektur: "Saitama",
    judul: "Konstruksi Pengecatan Bangunan",
    deskripsi: "Pekerjaan pengecatan bangunan 100% (proyek baru & renovasi rumah, gedung, pabrik, sekolah) di Saitama. Total gaji ¥306.000/bln (bersih ~¥209.534).",
    gaji: "¥306.000 (Bersih ~¥209.534)",
    syarat: "SSW Konstruksi + JFT/N4 + SIM AT",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan pengecatan bangunan (100% cat) untuk konstruksi baru dan renovasi di Prefektur Saitama.",
        "Mencakup rumah tinggal, apartemen, kondominium, gedung, pabrik, gudang, dan sekolah.",
        "Gaji pokok ¥286.000 + tunjangan pengemudi ¥10.000 + tunjangan kehadiran penuh ¥10.000 (total ¥306.000/bulan, bersih ~¥209.534).",
        "Tersedia kenaikan gaji; seluruh peralatan dan pakaian kerja disediakan."
      ],
      jamKerja: "08:00 – 17:00 JST (istirahat 120 menit). Libur setiap hari Minggu sesuai jadwal perusahaan (total 68 hari/tahun).",
      gajiRinci: "Gaji pokok ¥286.000/bulan + tunjangan pengemudi ¥10.000/bulan + tunjangan kehadiran penuh ¥10.000/bulan. Total gaji ¥306.000/bulan (estimasi gaji bersih ¥209.534/bulan). Tersedia kenaikan gaji.",
      asrama: "Pengaturan tempat tinggal bersama tersedia. Biaya air dan listrik ditanggung sesuai pemakaian aktual. Semua peralatan dan pakaian kerja disediakan.",
      syaratLengkap: "Kandidat bidang Tokutei Ginou (SSW) Konstruksi — Pengecatan Bangunan, memiliki SIM standar Jepang AT (ID Lowongan: 15125)."
    }
  },
  {
    id: "#15109 - Pembongkaran Bangunan (Area Kanto)",
    kode: "Kyujin #15109",
    kategori: "indo",
    gambar: "./images/kyujin-14770-demolition-kyoto.jpg",
    status: "Open • Bisa dari Indonesia",
    prefektur: "Saitama, Chiba, Tokyo, Kanagawa",
    judul: "Konstruksi Pembongkaran Bangunan",
    deskripsi: "Pekerjaan pembongkaran bangunan (100%) di area Kanto. Gaji ¥300.000/bln (bersih ~¥219.580), libur Sabtu–Minggu & hari nasional (126 hari/tahun).",
    gaji: "¥300.000 (Bersih ~¥219.580)",
    syarat: "SSW Konstruksi + JFT/N4",
    gender: "Pria",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan pembongkaran bangunan (100%) di area Kanto (Saitama, Chiba, Tokyo, Kanagawa).",
        "Hari libur sangat banyak: total 126 hari/tahun (Sabtu, Minggu, hari libur nasional, dan Tahun Baru).",
        "Gaji pokok ¥300.000/bulan (estimasi gaji bersih ¥219.580/bulan) dengan kesempatan kenaikan gaji.",
        "Seluruh peralatan dan pakaian kerja disediakan oleh perusahaan."
      ],
      jamKerja: "08:00 – 17:00 JST (istirahat 120 menit). Libur hari Sabtu, Minggu, hari libur nasional, serta akhir tahun dan Tahun Baru (total 126 hari/tahun).",
      gajiRinci: "Gaji pokok ¥300.000/bulan (estimasi gaji bersih ¥219.580/bulan). Tersedia kenaikan gaji. Terdaftar asuransi pensiun, kesehatan, ketenagakerjaan, dan kompensasi pekerja.",
      asrama: "Pengaturan tempat tinggal bersama tersedia. Biaya air dan listrik ditanggung sesuai pemakaian aktual. Semua peralatan dan pakaian kerja disediakan.",
      syaratLengkap: "Kandidat bidang Tokutei Ginou (SSW) Konstruksi — Pembongkaran Bangunan (ID Lowongan: 15109)."
    }
  },
  {
    id: "#15122 - Pembongkaran Bangunan Gaji Tinggi (Tokyo & Kanagawa)",
    kode: "Kyujin #15122",
    kategori: "jepang",
    gambar: "./images/kyujin-15026-construction-highpay.jpg",
    status: "Open • Khusus di Jepang",
    prefektur: "Tokyo & Kanagawa",
    judul: "Konstruksi Pembongkaran (Gaji Tinggi)",
    deskripsi: "Pekerjaan pembongkaran bangunan (100%) di Tokyo & Kanagawa khusus kandidat di Jepang. Total gaji ¥330.000/bln (bersih ~¥242.480).",
    gaji: "¥330.000 (Bersih ~¥242.480)",
    syarat: "SSW Konstruksi + Kokunai",
    gender: "Pria",
    target: "Sudah di Jepang (Kokunai)",
    presetLokasi: "Sudah di Jepang (Tenshoku)",
    detail: {
      poinUnggulan: [
        "Pekerjaan pembongkaran bangunan (100%) di Tokyo dan Kanagawa untuk rumah, apartemen, gedung, pabrik, dan gudang.",
        "Gaji pokok ¥300.000/bulan + tunjangan pengemudi ¥30.000/bulan (atau ¥50.000 untuk SIM ukuran sedang). Total gaji ¥330.000/bulan.",
        "Estimasi gaji bersih (Tedori) mencapai ±¥242.480/bulan.",
        "Semua peralatan dan pakaian kerja disediakan oleh perusahaan."
      ],
      jamKerja: "08:00 – 17:00 JST (istirahat 120 menit). Libur hari Minggu, hari libur nasional, dan hari libur perusahaan (total 77 hari/tahun).",
      gajiRinci: "Gaji pokok ¥300.000/bulan + tunjangan pengemudi ¥30.000/bulan (SIM semi-menengah) atau ¥50.000/bulan (SIM ukuran sedang). Total gaji ¥330.000/bulan (estimasi bersih ¥242.480/bulan).",
      asrama: "Pengaturan tempat tinggal bersama tersedia. Biaya air dan listrik ditanggung sesuai pemakaian aktual. Semua peralatan dan pakaian kerja disediakan.",
      syaratLengkap: "Kandidat bidang Tokutei Ginou (SSW) Konstruksi yang saat ini sudah berada di Jepang / Kokunai (ID Lowongan: 15122)."
    }
  },
  {
    id: "#15115 - Konstruksi Eksterior (Chiba & Tokyo)",
    kode: "Kyujin #15115",
    kategori: "indo",
    gambar: "./images/kyujin-15115-exterior-chiba-tokyo.jpg",
    status: "Open • Bisa dari Indonesia",
    prefektur: "Chiba & Tokyo",
    judul: "Pekerja Konstruksi Eksterior",
    deskripsi: "Pekerjaan konstruksi eksterior (100%) untuk bangunan baru & renovasi di Chiba & Tokyo. Total gaji ¥300.000/bulan (bersih ~¥219.490), libur 105 hari/tahun.",
    gaji: "¥300.000 (Bersih ~¥219.490)",
    syarat: "SSW Konstruksi + JFT/N4",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan konstruksi eksterior (100%) meliputi proyek pembangunan baru serta perbaikan/renovasi bangunan.",
        "Jenis bangunan meliputi rumah tinggal, apartemen bertingkat rendah, kondominium, dan bangunan komersial di Chiba dan Tokyo.",
        "Gaji pokok ¥280.000/bulan + tunjangan SIM ¥20.000/bulan (khusus pemilik SIM domestik). Total gaji ¥300.000/bulan (estimasi bersih ¥219.490/bulan).",
        "Total hari libur tahunan mencapai 105 hari (Minggu, Golden Week, Tahun Baru, dan ketentuan perusahaan)."
      ],
      jamKerja: "08:00 – 17:00 JST (istirahat 60 menit). Libur setiap hari Minggu, Golden Week, Libur Tahun Baru, dan hari libur perusahaan (total 105 hari/tahun).",
      gajiRinci: "Gaji pokok ¥280.000/bulan + tunjangan SIM ¥20.000/bulan (khusus pemegang SIM domestik sesuai ketentuan perusahaan). Total gaji ¥300.000/bulan (estimasi gaji bersih ¥219.490/bulan).",
      asrama: "Biaya air dan listrik dibebankan sesuai pemakaian aktual.",
      syaratLengkap: "Kandidat bidang Tokutei Ginou (SSW) Konstruksi — Pekerja Konstruksi Eksterior (ID Lowongan: 15115)."
    }
  },
  {
    id: "#14623 - Perawatan Lansia / Kaigo (Seluruh Jepang)",
    kode: "Kyujin #14623",
    kategori: "jepang",
    gambar: "./images/kyujin-14623-kaigo-japan.jpg",
    status: "Open • Khusus di Jepang",
    prefektur: "Kanagawa / Seluruh Jepang",
    judul: "Perawatan Lansia (Kaigo)",
    deskripsi: "Bidang Perawatan Lansia (Kaigo) khusus kandidat yang sudah berada di Jepang (Kokunai/Tenshoku). Total gaji ¥241.440/bln (bersih ~¥151.543).",
    gaji: "¥241.440 (Bersih ~¥151.543)",
    syarat: "SSW Kaigo + JFT/N4",
    gender: "Pria / Wanita",
    target: "Sudah di Jepang (Kokunai)",
    presetLokasi: "Sudah di Jepang (Tenshoku)",
    detail: {
      poinUnggulan: [
        "Bidang Perawatan Lansia (Kaigo) dengan penempatan di seluruh Jepang (informasi lokasi rinci diberikan saat proses).",
        "Total gaji kotor ¥241.440/bulan (gaji pokok ¥209.740/bulan + tunjangan sesuai lampiran perusahaan) dengan estimasi gaji bersih ¥151.543/bulan.",
        "Menggunakan sistem jam kerja variabel berdasarkan periode satu bulan dengan pembagian shift teratur.",
        "Terbuka untuk kandidat pemegang visa Tokutei Ginou (SSW) Kaigo."
      ],
      jamKerja: "Sistem jam kerja variabel bulanan (Henkei Roudou Jikansei). Contoh shift: Shift 1 (08:00–17:00), Shift 2 (09:00–18:00), Shift 3 (09:30–18:30) sesuai ketentuan perusahaan.",
      gajiRinci: "Gaji pokok ¥209.740/bulan + tunjangan sesuai rincian lampiran perusahaan. Total gaji ¥241.440/bulan (estimasi gaji bersih ¥151.543/bulan).",
      asrama: "Biaya asrama dan utilitas belum dirinci dalam informasi lowongan.",
      syaratLengkap: "Kandidat bidang Tokutei Ginou (SSW) Perawatan Lansia / Kaigo (ID Lowongan: 14623)."
    }
  },
  {
    id: "#14770 - Pembongkaran Bangunan, Pengelasan & Konstruksi (Kyoto)",
    kode: "Kyujin #14770",
    kategori: "indo",
    gambar: "./images/kyujin-14770-demolition-kyoto.jpg",
    status: "Open • Bisa dari Indonesia",
    prefektur: "Kyoto",
    judul: "Pembongkaran Bangunan, Pengelasan & Konstruksi",
    deskripsi: "Pembongkaran bangunan kayu, RC & interior (90%), scaffolding (10%), dan pengelasan di Kyoto. Gaji ¥285.000/bulan (bersih ~¥203.780).",
    gaji: "¥285.000 (Bersih ~¥203.780)",
    syarat: "SSW Konstruksi + JFT/N4",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Jenis pekerjaan meliputi pemasangan/pembongkaran scaffolding (10%), pembongkaran bangunan kayu, beton bertulang (RC), interior (90%), serta pengelasan (welding).",
        "Jenis proyek berupa rumah tinggal dan apartemen bertingkat rendah di Prefektur Kyoto.",
        "Gaji pokok ¥285.000/bulan dengan estimasi gaji bersih ¥203.780/bulan.",
        "Terbuka untuk kandidat pemegang visa Tokutei Ginou (SSW) Konstruksi."
      ],
      jamKerja: "08:30 – 17:00 JST (istirahat 90 menit). Rata-rata lembur: 0 jam/bulan (sesuai informasi perusahaan).",
      gajiRinci: "Gaji pokok ¥285.000/bulan (tunjangan: tidak ada). Total gaji ¥285.000/bulan (estimasi gaji bersih ¥203.780/bulan).",
      asrama: "Biaya asrama, air, dan listrik belum dicantumkan secara terperinci dalam informasi lowongan.",
      syaratLengkap: "Kandidat bidang Tokutei Ginou (SSW) Konstruksi — Pembongkaran Bangunan, Pengelasan & Konstruksi (ID Lowongan: 14770)."
    }
  },
  {
    id: "#14103 - Konstruksi Pembongkaran Bekisting (Chiba)",
    kode: "Kyujin #14103",
    kategori: "indo",
    gambar: "./images/kyujin-14103-bekisting-chiba.jpg",
    status: "Open • Bisa dari Indonesia",
    prefektur: "Chiba",
    judul: "Konstruksi: Pembongkaran Bekisting",
    deskripsi: "Pekerjaan pembongkaran bekisting (100%) pada proyek apartemen, gedung, dan fasilitas umum di Chiba. Total gaji ¥280.000/bulan.",
    gaji: "¥280.000 (Bersih ~¥199.890)",
    syarat: "SSW Konstruksi + JFT/N4",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan pembongkaran bekisting (100%) pada proyek apartemen, gedung, serta fasilitas umum (sekolah & rumah sakit) di Chiba.",
        "Total gaji kotor ¥280.000/bulan dengan estimasi gaji bersih ¥199.890/bulan.",
        "Tersedia tunjangan kehadiran ¥5.000, tunjangan kinerja ¥5.000–¥30.000, dan tunjangan lembur tetap ¥36.300 (20 jam).",
        "Terbuka untuk kandidat pemegang visa Tokutei Ginou (SSW) Konstruksi."
      ],
      jamKerja: "08:00 – 17:00 JST (istirahat 140 menit). Libur hari Minggu dan hari libur ketentuan perusahaan (total 75 hari/tahun).",
      gajiRinci: "Gaji pokok ¥233.700/bulan + tunjangan kehadiran ¥5.000 + tunjangan kinerja ¥5.000–¥30.000 + tunjangan lembur tetap ¥36.300 (20 jam). Total gaji ¥280.000/bulan (estimasi gaji bersih ¥199.890/bulan).",
      asrama: "Biaya asrama belum dicantumkan. Biaya air, listrik, gas, dan komunikasi dipotong sesuai pemakaian aktual.",
      syaratLengkap: "Kandidat bidang Tokutei Ginou (SSW) Konstruksi — Pekerja Pembongkaran Bekisting (ID Lowongan: 14103)."
    }
  },
  {
    id: "#14639 - Restoran & Jasa Makanan (Gifu)",
    kode: "Kyujin #14639",
    kategori: "indo",
    gambar: "./images/kyujin-14639-restaurant-gifu.jpg",
    status: "Open • Tanpa Pengalaman OK",
    prefektur: "Gifu",
    judul: "Restoran & Jasa Makanan (Gaishoku)",
    deskripsi: "Kerja di restoran di Gifu tanpa syarat pengalaman (Mikeiken OK). Makan karyawan ¥100 (kari/gyudon sapi Hida A5) + bonus.",
    gaji: "¥260.000 (Bersih ~¥216.500)",
    syarat: "SSW Restoran + JFT/N4",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Bidang Jasa Makanan / Restoran (Gaishoku) di Prefektur Gifu — terbuka tanpa pengalaman (Mikeiken OK).",
        "Tersedia makan karyawan hanya ¥100/porsi (menu spesial kari & gyudon daging sapi Hida Grade A5), tingkat retensi karyawan >90%.",
        "Setiap toko didampingi 4 karyawan tetap; gaya kerja fleksibel (work-life balance atau jenjang karier).",
        "Terbuka untuk kandidat dari Indonesia dengan kenaikan gaji, bonus, dan asuransi sosial lengkap (tiket pesawat ditanggung mandiri)."
      ],
      jamKerja: "10:00 – 23:00 JST (sistem shift per toko, istirahat 60 menit). Libur 105 hari/tahun.",
      gajiRinci: "Gaji pokok ¥202.980 – ¥221.870/bulan + tunjangan lembur tetap ¥38.130 – ¥57.020 (23,8–38,9 jam). Total gaji kotor ¥260.000/bulan (gaji bersih ±¥216.500/bulan).",
      asrama: "Tersedia asrama perusahaan (detail biaya diinformasikan saat mensetsu).",
      syaratLengkap: "Kandidat Indonesia dengan sertifikat SSW Jasa Makanan (Gaishoku). Tanpa syarat pengalaman dan tanpa lisensi khusus."
    }
  },
  {
    id: "#15026 - Konstruksi Tukang Kayu 2x4 (Kanto & Tohoku)",
    kode: "Kyujin #15026",
    kategori: "indo",
    gambar: "./images/kyujin-15026-construction-highpay.jpg",
    status: "Open • Gaji Tinggi ¥372rb",
    prefektur: "Tokyo, Saitama, Chiba, Kanagawa & Tohoku",
    judul: "Konstruksi Tukang Kayu 2×4 (Daiku)",
    deskripsi: "Konstruksi bangunan metode 2×4 (100%) di Kanto/Tohoku. Gaji kotor ¥372.000/bln, libur 119 hari/thn, tiket pesawat ditanggung.",
    gaji: "¥372.000 (Bersih ~¥277.702)",
    syarat: "SSW Konstruksi + JFT/N4",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan konstruksi rangka bangunan metode 2×4 (100%) untuk gedung baru, apartemen rendah, sekolah, dan rumah sakit.",
        "Sudah ada pekerja asal Indonesia dan Vietnam di perusahaan. Alat & seragam kerja dipinjamkan seluruhnya.",
        "Terbuka dari Indonesia dengan tiket pesawat ditanggung perusahaan, kenaikan gaji, serta tunjangan pensiun.",
        "Sistem penilaian berbasis kinerja (peluang karier hingga penghasilan tinggi) dan asuransi sosial lengkap."
      ],
      jamKerja: "08:00 – 18:00 JST (istirahat 120 menit). Estimasi lembur 0–20 jam/bulan. Libur hari Minggu & kalender perusahaan (119 hari/tahun).",
      gajiRinci: "Gaji pokok ¥183.000 + tunjangan evaluasi ¥89.000 + tunjangan penempatan asrama ¥40.000 + tunjangan jabatan ¥10.000 + lembur tetap ¥50.000 (20 jam). Total gaji kotor ¥372.000/bulan (gaji bersih ±¥277.702/bulan).",
      asrama: "Tersedia asrama perusahaan (hunian bersama). Biaya sewa asrama ¥30.000/bulan.",
      syaratLengkap: "Kandidat Indonesia bidang SSW Konstruksi (Tukang Kayu / Daiku). Tidak ada syarat lisensi khusus."
    }
  },
  {
    id: "#14518 - Konstruksi Pembongkaran & Scaffolding (Saitama)",
    kode: "Kyujin #14518",
    kategori: "indo",
    gambar: "./images/kyujin-14518-construction-saitama.jpg",
    status: "Open • Bisa dari Indonesia",
    prefektur: "Saitama",
    judul: "Pembongkaran & Scaffolding (Kaitai & Tobi)",
    deskripsi: "Tim pembongkaran dan scaffolding (Waku-shiki) di Saitama. Gaji ¥330rb–¥350rb/bln + bonus + tiket pesawat ditanggung.",
    gaji: "¥330.000 – ¥350.000",
    syarat: "SSW Konstruksi + JFT/N4",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Lowongan untuk 2 tim terpisah di Saitama: tim pembongkaran (Kaitai) dan tim scaffolding (Waku-shiki Ashiba).",
        "Sudah ada pekerja asal Indonesia di perusahaan. Alat kerja & seragam disediakan seluruhnya.",
        "Terbuka untuk kandidat dari Indonesia dengan tiket pesawat ditanggung perusahaan.",
        "Tersedia kenaikan gaji, bonus tahunan, dan asuransi sosial lengkap (Kousei Nenkin, Kenko Hoken, Koyo Hoken, Rosai)."
      ],
      jamKerja: "08:00 – 17:00 JST (istirahat 120 menit). Libur setiap hari Minggu dan kalender tahunan perusahaan (85 hari/tahun).",
      gajiRinci: "Gaji pokok ¥330.000 – ¥350.000/bulan (gaji bersih ±¥237.543 – ¥253.967/bulan).",
      asrama: "Tersedia tempat tinggal bersama. Biaya asrama ¥30.000/bulan; biaya air dan listrik sesuai pemakaian aktual.",
      syaratLengkap: "Kandidat Indonesia bidang SSW Konstruksi (Pembongkaran / Scaffolding). Tidak ada syarat lisensi khusus."
    }
  },
  {
    id: "#14884 - Perkapalan & Pengecatan Kapal (Nagasaki)",
    kode: "Kyujin #14884",
    kategori: "indo",
    gambar: "./images/kyujin-14884-shipbuilding-nagasaki.jpg",
    status: "Open • Bisa dari Indonesia",
    prefektur: "Nagasaki",
    judul: "Perkapalan: Pengecatan & Las Kapal (Zousen)",
    deskripsi: "Pengecatan & sandblasting kapal (70%) serta kerja pendukung/las (30%) di Nagasaki. Tiket pesawat & alat kerja ditanggung.",
    gaji: "¥240.000 (Bersih ~¥174.748)",
    syarat: "SSW Perkapalan + JFT/N4",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Industri Perkapalan & Kelautan di Nagasaki: pengecatan & blasting kapal (70%) serta pengelasan/pekerjaan pendukung (30%).",
        "Terbuka untuk pelamar dari Indonesia dengan tiket pesawat ditanggung perusahaan.",
        "Seluruh alat kerja & seragam disediakan perusahaan, ada kenaikan gaji & acara makan malam rutin bersama tim.",
        "Terdaftar lengkap asuransi sosial (Kenko Hoken, Kousei Nenkin, Koyo Hoken, Rosai)."
      ],
      jamKerja: "08:00 – 17:00 JST (istirahat 120 menit). Estimasi lembur ±20 jam/bulan. Libur Minggu, Golden Week, Tahun Baru, dan Obon (68 hari/tahun).",
      gajiRinci: "Gaji pokok ¥240.000/bulan (gaji bersih ±¥174.748/bulan). Bonus: Tidak ada.",
      asrama: "Tersedia asrama perusahaan (hunian bersama; detail biaya diinformasikan saat mensetsu).",
      syaratLengkap: "Kandidat dengan sertifikat/pengalaman SSW Perkapalan (Zousen). Tidak ada syarat lisensi khusus."
    }
  },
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
    syarat: "SSW Konstruksi + JFT/N4",
    gender: "Pria / Wanita",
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
    syarat: "SSW Konstruksi + JFT/N4",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan pembongkaran bangunan (kayu, beton/RC, interior) 50% dan pekerjaan eksterior/alat berat 50%.",
        "Lokasi kerja di area Kanto (Saitama, Chiba, Tokyo, Kanagawa). Sudah ada rekan kerja asal Indonesia, Filipina, dan Vietnam.",
        "Terbuka untuk kandidat dari Indonesia dengan tiket pesawat ditanggung perusahaan.",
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
    syarat: "SSW Konstruksi + Full Harness",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan 100% pelapisan kedap air (rubber sheet, PVC sheet, urethane) & sealing pada gedung, apartemen, pabrik, dan fasilitas umum.",
        "Sudah ada pekerja Indonesia dan Vietnam di perusahaan. Alat kerja & seragam disediakan seluruhnya.",
        "Terbuka untuk pelamar dari Indonesia dengan tiket pesawat ditanggung perusahaan.",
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
    syarat: "SSW Konstruksi + JFT/N4",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan pembesian/perakitan besi beton (80%) dan pengelasan (20%) di proyek gedung baru, apartemen, dan gudang di Tokyo.",
        "Sudah ada pekerja Indonesia di perusahaan. Seluruh alat kerja & seragam disediakan perusahaan.",
        "Terbuka untuk kandidat dari Indonesia dengan tiket pesawat ditanggung perusahaan.",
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
    syarat: "SSW Konstruksi + JFT/N4",
    gender: "Pria / Wanita",
    target: "Indo & Jepang",
    presetLokasi: "",
    detail: {
      poinUnggulan: [
        "Pekerjaan pertukangan kayu (Daiku) dan pekerjaan tanah/sipil pada rumah tinggal, apartemen, dan toko di Hokkaido.",
        "Terbuka untuk kandidat dari Indonesia dengan tiket pesawat ditanggung perusahaan.",
        "Fasilitas lengkap: kenaikan gaji, bonus, tunjangan pensiun (Taishokukin), serta alat & seragam disediakan.",
        "Terdaftar lengkap asuransi sosial (Kenko Hoken, Kousei Nenkin, Koyo Hoken, Rosai)."
      ],
      jamKerja: "07:00 – 17:00 JST (istirahat 120 menit). Libur Sabtu, Minggu, dan sesuai kalender perusahaan (114 hari/tahun).",
      gajiRinci: "Gaji pokok ¥270.000/bulan + tunjangan mengemudi ¥15.000/bulan (jika menyetir ke lokasi kerja). Total gaji kotor ¥285.000/bulan (bersih ±¥203.078/bulan).",
      asrama: "Tersedia asrama lajang (rumah kayu perusahaan). Biaya air dan listrik sesuai pemakaian aktual.",
      syaratLengkap: "Kandidat dengan sertifikat/pengalaman SSW Konstruksi (Tukang Kayu / Daiku atau Pekerjaan Tanah / Dokou). Tidak ada syarat lisensi khusus."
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
