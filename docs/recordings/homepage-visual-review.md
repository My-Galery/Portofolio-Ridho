# Visual Quality Review — Portfolio Ridho V2

## 1. Penilaian Opening

Opening menampilkan Hello, sapaan, To My Portfolio, lalu AHMAD → RIDHO → AGUSTIAN. Timeline konfigurasi berlangsung 7,8 detik. Pada Chromium desktop, nama lengkap terlihat jelas dengan teks terang di atas latar gelap. Jeda baca nama penuh sekitar satu detik setelah stagger terakhir cukup untuk membaca komposisinya.

Pergantian latar terang dan gelap terhubung dengan pergantian adegan. Di batas sapaan menuju To My, satu tangkapan memperlihatkan latar tanpa teks. Sampel DOM sekitar 2,55 detik juga menunjukkan opacity sapaan hampir nol sebelum To My mulai terlihat pada sampel berikutnya. Durasi tepat keadaan kosong tidak dapat dipastikan dari screenshot.

Pada morph, AHMAD memudar, RIDHO bergerak menuju headline, dan AGUSTIAN menyusut ke bawah headline. Navbar, ilustrasi, deskripsi, dan CTA terlihat bertahap. Penyusutan AGUSTIAN sempat menghasilkan tulisan kecil yang terpisah dari headline.

## 2. Penilaian Hero

RIDHO menjadi fokus utama melalui ukuran dan bobot huruf. Ilustrasi geometris berada di sisi kanan pada desktop dan cukup terpisah dari judul. Soft Ivory menjadi dasar, Deep Ink menjaga kontras, Lime menonjolkan ilustrasi dan CTA, Blue memberi lapisan pada ilustrasi, dan Coral muncul sebagai aksen kecil.

Deskripsi terbaca dengan jelas dan CTA Salin nama berada di sisi berlawanan pada desktop. Pada tangkapan desktop, kata terakhir deskripsi jatuh sendiri ke baris kedua. Hover ilustrasi memutar bintang dan orbit secara ringan tanpa menggeser layout. CTA menggunakan perubahan warna dan bayangan saat hover.

## 3. Konsistensi visual

Tipografi display yang berat dan jarak huruf yang rapat menyambungkan Opening dan Hero. Latar Opening masih monokrom, sedangkan aksen warna muncul pada Hero. Perubahan ini terasa paling jelas saat ilustrasi masuk. Kesamaan tipografi membantu kontinuitas, walaupun AGUSTIAN menyusut karena Hero hanya memakai RIDHO.

## 4. Penilaian responsive

| Viewport | Temuan |
| --- | --- |
| 1440 × 900 | Judul dominan, ilustrasi dan CTA terpisah dengan jelas. |
| 768 × 1024 | Judul serta ilustrasi tetap berdampingan. Ruang kosong vertikal di atas dan bawah komposisi cukup besar. |
| 375 × 812 | Ilustrasi berada di atas judul, deskripsi dan CTA tersusun vertikal. RIDHO terbaca tanpa terpotong. |
| 320 × 568 | Judul hampir memenuhi lebar konten. Deskripsi membungkus dan CTA tetap terlihat. |
| 667 × 375 | Komposisi horizontal tetap terbaca dengan ilustrasi lebih kecil dan jarak vertikal ringkas. |

Nama Opening lengkap terlihat pada keempat viewport kecil yang diperiksa. Lebar dokumen tidak melebihi viewport dalam pengujian. Pengujian menggunakan viewport Chromium, sehingga perilaku pada perangkat fisik belum terukur.

## 5. Masalah terpenting

1. Batas sapaan dan To My sesekali memperlihatkan latar tanpa teks. Ini dapat terasa seperti jeda kosong.
2. Saat morph, AGUSTIAN terlihat sebentar sebagai teks kecil di bawah RIDHO, sehingga fokus visual terbagi.
3. Deskripsi desktop menyisakan satu kata pada baris kedua dalam viewport 1440 px yang diuji.
4. Tablet memiliki ruang vertikal kosong yang cukup besar dibanding ukuran komposisi.
5. Aksen warna baru muncul saat Hero; transisi dari Opening monokrom dapat terasa lebih terpisah dibanding kontinuitas tipografinya.

## 6. Rekomendasi

1. Tinjau overlap opacity di batas sapaan–To My agar selalu ada petunjuk visual selama perpindahan.
2. Evaluasi titik tujuan atau cara keluarnya AGUSTIAN agar tidak terbaca sebagai label kecil terpisah saat morph.
3. Uji lebar maksimum deskripsi yang memungkinkan satu baris pada desktop, atau gunakan pembungkusan seimbang.
4. Uji posisi vertikal komposisi tablet agar ruang kosong lebih proporsional.
5. Pertimbangkan aksen warna yang sangat halus ketika Hero mulai masuk, jika kontinuitas warna masih terasa lemah saat review langsung.

## 7. Kesimpulan

Desain sudah kuat untuk review akhir. Disarankan refinement kecil pada jeda antarfase dan penyelesaian AGUSTIAN sebelum finalisasi visual. Tidak ada perubahan aplikasi dilakukan dalam audit ini.

### Bukti visual dan metode

Screenshot Chromium tersimpan di [homepage-visual-review](./homepage-visual-review/). Lihat [nama lengkap](./homepage-visual-review/opening-name.png), [batas sapaan](./homepage-visual-review/opening-boundary.png), [morph tengah](./homepage-visual-review/opening-morph-mid.png), [desktop](./homepage-visual-review/desktop-1440.png), [tablet](./homepage-visual-review/tablet-768.png), [mobile 375](./homepage-visual-review/mobile-375.png), [mobile 320](./homepage-visual-review/mobile-320.png), [landscape](./homepage-visual-review/landscape-667.png), dan [hover](./homepage-visual-review/desktop-art-hover.png).

Evaluasi memakai screenshot beberapa fase, sampel keadaan DOM sekitar setiap 100 ms, dan pemeriksaan hover di browser. Sampel membantu menilai urutan dan perubahan opacity, tetapi belum menggantikan penilaian kelancaran pada perangkat fisik atau playback berkecepatan penuh.
