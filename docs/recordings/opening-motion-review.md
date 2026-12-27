# Opening Motion Visual Audit — Portfolio Ridho V2

## 1. Informasi video

- Sumber: `docs/recordings/opening-motion-refinement.webm`, tersedia dan dibaca tanpa perubahan.
- Durasi: **6,9172 detik**. Resolusi: **960 × 600**. Codec: VP9.
- FPS tidak dideklarasikan sebagai nilai tetap. Dari 103 blok frame, rata-rata berdasarkan timestamp sekitar **14,75 frame/detik**. Median interval 33 ms, interval terpanjang 1,027 detik.
- FFmpeg dan FFprobe tidak ditemukan di PATH. Pemeriksaan memakai parser WebM berbasis Node.js, playback Chrome, dan decoder VP9 WebCodecs yang tersedia di Chrome. Tidak ada dependency yang dipasang.
- Contact sheet memakai frame terdekode pada atau tepat sebelum timestamp target. Interval 0,5 detik dilengkapi 2,1 dan 5,3 detik. Timestamp 7 detik berada di luar durasi video.

## 2. Ringkasan visual berdasarkan urutan waktu

| Waktu | Yang terlihat pada video |
| --- | --- |
| 0–1,35 s | Hello! membesar pada latar terang, kemudian relatif diam. |
| 1,36–2,15 s | Halo, apa kabar? dan NICE TO MEET YOU muncul pada latar gelap. |
| 2,16–3,95 s | To My disusul Portfolio. dengan ukuran lebih besar. Menjelang 3,5 s teks mulai memudar. |
| 3,7–4,2 s | AHMAD lalu RIDHO mulai terbaca, tetapi kontras turun tajam saat latar menggelap. |
| 4,21–5,53 s | Area tengah tampak hitam tanpa nama yang terbaca. Frame terakhir sebelum jeda memiliki timestamp 4,510 s. |
| 5,537–6,24 s | Nama lengkap kembali tampak, lalu AHMAD keluar dan RIDHO serta AGUSTIAN bergerak menuju komposisi Hero. |
| 6,24–6,917 s | Hero stabil. Deskripsi dan CTA muncul mendekati akhir. |

## 3. Evaluasi timing setiap fase

Hello! cukup terbaca, tetapi bagian akhir fase relatif diam. Greeting dan Portfolio memiliki urutan yang jelas. Portfolio. masih memiliki waktu baca sebelum transisi berikutnya.

Name Reveal merupakan masalah terbesar dalam rekaman. AHMAD dan RIDHO mulai muncul berurutan sekitar 3,7–4,1 s, tetapi nama kehilangan kontras. Frame pusat pada 4,213–4,510 s hampir seragam hitam dalam hasil dekode. Timestamp berikutnya baru 5,537 s. Akibatnya nama lengkap hanya terlihat singkat sebelum morph.

Morph terlihat terutama sekitar 5,8–6,24 s. Waktu yang terbaca jauh lebih singkat daripada alokasi desain 5,3–7,0 s. CTA baru jelas mendekati akhir.

## 4. Evaluasi kualitas motion dan transisi

Playback diperiksa bersama frame berurutan dan timestamp VP9. Hasil dekode langsung mengonfirmasi frame gelap pada fase nama, sehingga temuan ini bukan semata akibat seek thumbnail. Video memiliki cadence variabel dengan satu celah timestamp 1,027 s.

Perubahan skala Hello dan perbedaan ukuran Portfolio terlihat. Pada pergantian greeting ke To My sekitar 2,1 s, sisa teks pendukung sempat bertumpuk dengan awal teks berikutnya. Morph menunjukkan perubahan posisi serta ukuran, tetapi hilangnya nama sebelumnya membuat kesinambungannya lemah dalam video. Navbar terlihat lebih awal daripada deskripsi dan CTA.

Audit ini menilai rekaman. Penyebabnya di aplikasi belum dapat dipastikan dari video saja, termasuk kemungkinan pengaruh proses perekaman.

## 5. Masalah yang ditemukan

1. Name Reveal kehilangan kontras hingga area tengah menjadi hitam sekitar 4,21–5,53 s.
2. Celah timestamp hingga 1,027 s membuat gerakan pada rentang tersebut sulit dinilai secara kontinu.
3. Nama lengkap hanya terbaca jelas sesaat sebelum morph, sehingga highlight terasa terlambat.
4. Morph tampak cepat setelah jeda gelap; lintasan RIDHO dan AGUSTIAN sulit diikuti dari awal.
5. Teks pendamping greeting dan To My sempat bertumpuk sekitar 2,1 s.

## 6. Rekomendasi perbaikan konkret

- Periksa warna teks dan latar pada setiap frame Name Reveal. Pertahankan kontras tinggi selama pertukaran light/dark, termasuk ketika animasi sudah berhenti.
- Beri nama lengkap waktu baca sekitar 0,7–1,0 s setelah AGUSTIAN selesai muncul. Pastikan ketiga kata tampak sebelum morph dimulai.
- Periksa lintasan RIDHO dan AGUSTIAN dari posisi awal ke posisi Hero dengan sampel 0,1 s. Pertahankan gerak selama sekitar 1,2–1,4 s dan hindari perpindahan mendadak saat kata pertama keluar.
- Kurangi tumpang tindih greeting dan To My dengan mengakhiri teks pendamping sedikit sebelum teks berikutnya memasuki area yang sama.
- Rekam ulang untuk verifikasi terpisah dengan frame rate stabil, lalu periksa timestamp dan kontras. Tinjau jeda navbar, deskripsi, dan CTA pada playback tersebut.

## 7. Kesimpulan

**Masih perlu refinement dan rekaman verifikasi baru.** Urutan awal dan komposisi Hero terbaca, tetapi rentang gelap pada Name Reveal menghalangi penilaian morph yang benar-benar menyatu. Temuan ini berlaku untuk video yang diaudit. Perilaku aplikasi langsung perlu diuji terpisah sebelum menentukan penyebab teknisnya.
