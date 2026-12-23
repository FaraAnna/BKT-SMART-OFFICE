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
    cari: "senat transkrip rakaman teams"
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
    cari: "ibc paperwork proposal bajet kursus penceramah pertandingan perolehan"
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
    cari: "pelepasan jemputan ajk mesyuarat makluman arahan memograf"
  },
];
