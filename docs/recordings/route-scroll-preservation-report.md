# Route & Scroll Preservation — Portfolio Ridho V2

## Audit routing

Implementasi saat ini menggunakan satu halaman React dengan anchor HTML `#home` dan `#introduction`. Tidak ada React Router, route Kontak, atau section Projects. Footer Signature memuat tautan sosial. Pengujian posisi non-Hero menggunakan scroll menuju footer yang sudah tersedia. Konten dan navigasi baru tidak ditambahkan.

Sebelumnya, `useOpeningSession` menyimpan penanda intro di Session Storage sehingga refresh dalam sesi yang sama melewati Opening. Browser juga dapat memulihkan scroll atau menavigasi ke hash ketika React sedang merender.

## Perubahan mekanisme

- Opening dimulai pada setiap mount aplikasi akibat pemuatan dokumen baru. Navigasi anchor tidak me-remount App. Durasi tetap 7,8 detik, Escape tetap melewati intro, dan Reduced Motion langsung menampilkan konten.
- URL tidak diubah atau diarahkan ke Home. `history.scrollRestoration` diatur ke `manual` sebelum React mount. Setiap entri riwayat memperoleh ID, dan posisi X/Y disimpan di Session Storage berdasarkan ID tersebut. Posisi disimpan saat scroll, sebelum navigasi anchor, dan saat `pagehide`.
- Posisi dipulihkan pada layout awal dan setelah `load` untuk menangani scroll hash yang terlambat. Jika belum ada posisi tersimpan, hash yang valid menjadi tujuan awal. Navigasi anchor baru tetap memakai perilaku browser. `popstate` memulihkan posisi entri yang sudah dikenal.
- Opening tetap berupa overlay. Untuk tujuan yang headline Hero-nya terlihat, morph memakai target Hero seperti sebelumnya. Untuk tujuan lain, konten tetap di posisi semula dan overlay memudar menjelang akhir agar tidak menampilkan perpindahan ke Home. Scroll melalui wheel, sentuhan, dan tombol navigasi scroll ditahan selama Opening.

## File

- `src/main.jsx`
- `src/App.jsx`
- `src/hooks/useScrollRestoration.js` (baru)
- `src/hooks/useOpeningSession.js` (dihapus)
- `src/components/opening/OpeningExperience.jsx`
- `docs/recordings/route-scroll-preservation-report.md` (baru)

## Hasil pengujian

Pengujian dilakukan dengan Chrome headless pada hasil Vite production preview.

| Skenario | Hasil |
| --- | --- |
| Refresh di Hero | Opening muncul kembali, scroll tetap di 0. |
| Refresh di Perkenalan | Anchor `#introduction` dan posisi 587px dipertahankan. |
| Refresh di Kontak | Tidak ada section Kontak pada baseline. Pengujian pengganti di footer mempertahankan posisi 692px sebelum dan sesudah refresh. |
| Hash dan query | `?view=profile#introduction` tetap utuh. |
| Home → Perkenalan → Home | Navigasi anchor berlangsung tanpa Opening. Route Kontak tidak tersedia untuk diuji. |
| Escape | Opening ditutup dan posisi dipertahankan. |
| Reduced Motion | Hero dan tujuan tersedia langsung tanpa Opening. |
| Refresh berulang | Opening muncul pada setiap refresh. |
| Morph non-Hero | Scroll tetap 692px selama morph dan setelah selesai. |

Opening penuh terukur sekitar 7,8 detik. `npm run build` berhasil dan tidak ada runtime exception yang terdeteksi dalam pengujian.

## Batas evaluasi

Pengujian mencakup Chromium lokal. Route terpisah dan pemulihan konten asinkron belum dapat diuji karena tidak digunakan pada baseline ini. Jika nanti ada route atau konten yang dimuat setelah render, pemulihan perlu menunggu konten tersebut siap. Jika penyimpanan browser diblokir, aplikasi mencoba menyimpan posisi di history state, dengan keterbatasan sesuai kebijakan browser.
