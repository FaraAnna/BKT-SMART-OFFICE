/* SENARAI APLIKASI BKT SMART OFFICE
   Ini satu-satunya fail yang perlu diubah untuk menambah aplikasi.

   Cara tambah: salin satu blok { ... }, tampal selepas blok terakhir, tukar isinya.
   Pastikan setiap blok berakhir dengan koma  },

   nama      Nama aplikasi
   untuk     Satu ayat: apa yang aplikasi ini buat
   perlu     Apa yang pengguna perlu sediakan
   dapat     Apa yang pengguna akan dapat
   kategori  Butang tapisan dibuat sendiri daripada nilai ini
   pautan    Alamat aplikasi. Biarkan "" jika belum siap; kad akan bertanda "Akan datang"
   gambar    Pilih satu: "minit", "jadual", "memo", "borang", "carta", "surat"
   warna     Warna kad, contoh "#22d3ee"
   cari      Perkataan lain yang mungkin ditaip orang semasa mencari

   drama     (pilihan) Cerita pendek di bahagian atas portal. Tanpa drama, aplikasi tetap dipaparkan.
     pilihan   Tulisan pada butang "Apa drama anda hari ini?"
     tajuk     Tajuk episod
     umpan     Ayat pendek pada kad drama di telefon
     babak     Senarai baris [siapa, teks]. siapa:
               "masa"  waktu kejadian        "aku"   Aina bercakap (kanan)
               "bos"   Ketua bercakap         "din"   Din, rakan sekerja, bercakap
               "hati"  suara hati Aina        "fail"  nama fail yang dihantar Aina
               "magik" adegan magik (teks kosong)
     tamat     Ayat penutup
*/
window.APLIKASI = [
  {
    nama: "Penjana Minit Mesyuarat Senat",
    untuk: "Khas untuk Mesyuarat Senat BKT sahaja. Transkrip disusun menjadi minit rasmi dengan Perkara bernombor dan Tindakan.",
    perlu: "Transkrip Mesyuarat Senat dan senarai kehadiran",
    dapat: "Minit Senat dalam Word",
    kategori: "Mesyuarat Senat",
    pautan: "https://faraanna.github.io/penjana-minit-senat/",
    gambar: "minit",
    warna: "#2dd4bf",
    cari: "senat transkrip rakaman teams",
    drama: {
      pilihan: "Bos minta minit",
      tajuk: "Rakaman 2 Jam",
      umpan: "Minit nak esok pagi. Rakaman 2 jam. 😭",
      babak: [
        ["masa", "Khamis, 4.45 petang"],
        ["bos", "Aina, minit Senat hari tu boleh bagi esok pagi?"],
        ["aku", "Boleh, puan 😊"],
        ["hati", "Rakaman: 2 jam. Minit: 0 muka surat."],
        ["fail", "Rakaman_Senat.mp3"],
        ["hati", "Minit ke-47. Siapa pula yang batuk ni?"],
        ["din", "Eh, tak balik lagi?"],
        ["aku", "Dah sembilan kali ulang bahagian yang sama 😭"],
        ["din", "Laa. Guna Penjana Minit. Tampal transkrip, semak, siap."],
        ["magik", ""],
        ["aku", "Din! Kenapa baru sekarang bagitahu?"],
        ["din", "Awak tak tanya 😌"]
      ],
      tamat: "Aina balik ikut waktu. Siapa yang batuk, kekal misteri."
    }
  },
  {
    nama: "Penjana Kertas Kerja",
    untuk: "Sediakan kertas kerja IBC ikut format jadual 11 perkara, dengan kos dikira automatik.",
    perlu: "Butiran program dan kos",
    dapat: "Kertas kerja dalam Word atau PDF",
    kategori: "Kelulusan dan peruntukan",
    pautan: "https://faraanna.github.io/penjana-kertas-kerja/",
    gambar: "jadual",
    warna: "#ffc53d",
    cari: "ibc paperwork proposal bajet kursus penceramah pertandingan perolehan",
    drama: {
      pilihan: "Kos tak sama",
      tajuk: "FINAL_betul2_final",
      umpan: "FINAL, FINAL2, FINAL_betul2. Yang mana satu? 😵",
      babak: [
        ["masa", "Isnin, 9.10 pagi"],
        ["bos", "Aina, kertas kerja program dah siap?"],
        ["aku", "Dah, puan. Kejap saya hantar."],
        ["fail", "KertasKerja_FINAL.docx"],
        ["fail", "KertasKerja_FINAL2.docx"],
        ["fail", "KertasKerja_FINAL_betul2_final.docx"],
        ["bos", "Dalam jadual RM4,000. Dalam ayat, Empat Ribu Empat Ratus?"],
        ["hati", "Kalkulator pun dah minta cuti."],
        ["din", "Guna Penjana Kertas Kerja. Isi kos sekali, jumlah dia kira sendiri."],
        ["magik", ""],
        ["aku", "Angka dengan ayat dah sama! 🥹"],
        ["din", "Bagus. Sekarang padam semua FINAL yang lain tu."]
      ],
      tamat: "Satu fail. Satu final. Satu Aina yang tenang."
    }
  },
  {
    nama: "Penjana Memo",
    untuk: "Sediakan memo pelepasan staf dan jemputan kursus, dengan lampiran nama.",
    perlu: "Butiran acara dan senarai nama",
    dapat: "Memo dalam Word atau PDF",
    kategori: "Surat dan memo",
    pautan: "https://faraanna.github.io/penjana-memo-BKT/",
    gambar: "memo",
    warna: "#ff9a8b",
    cari: "pelepasan jemputan ajk mesyuarat makluman arahan memograf",
    drama: {
      pilihan: "Memo sebelum lunch",
      tajuk: "Memo Kena Keluar Hari Ini",
      umpan: "34 nama. 8 minit lagi sebelum lunch. 😶",
      babak: [
        ["masa", "Rabu, 11.52 pagi"],
        ["bos", "Memo pelepasan AJK keluar sebelum lunch ya."],
        ["aku", "Baik, puan."],
        ["hati", "Lunch: 8 minit lagi. Nama AJK: 34 orang."],
        ["fail", "Memo_tahun_lepas.docx"],
        ["hati", "Salin memo lama. Tukar tarikh. Hantar. Apa sangat."],
        ["din", "Aina, memo tulis 14 hb hari Jumaat. 14 hb tu Rabu."],
        ["aku", "😶"],
        ["din", "Guna Penjana Memo. Hari salah pun dia tegur."],
        ["magik", ""],
        ["aku", "34 nama, sekali tampal. Jom makan!"],
        ["din", "Awak belanja."]
      ],
      tamat: "Memo keluar. Aina pun keluar, pergi makan."
    }
  },
];
