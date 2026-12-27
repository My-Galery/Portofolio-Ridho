# Portfolio Ridho V2

Fondasi proyek portofolio terpisah. Halaman sengaja belum menampilkan konten.

## Menjalankan

Gunakan Node.js 20.19+ atau 22.12+ dan npm.

```sh
npm ci
npm run dev
```

Untuk membangun dan memeriksa hasil produksi

```sh
npm run build
npm run preview
```

## Struktur

- `public/assets` untuk berkas statis yang disajikan langsung.
- `src/assets` untuk aset yang diimpor oleh modul.
- `src/components` untuk komponen yang dapat digunakan ulang.
- `src/sections` untuk bagian halaman setelah desain disepakati.
- `src/layouts` dan `src/pages` untuk tata letak dan halaman.
- `src/hooks` untuk custom hooks.
- `src/animations` untuk konfigurasi animasi.
- `src/styles` untuk stylesheet global.
- `src/data` untuk data yang telah disetujui.
- `src/utils` untuk fungsi bantu.
- `docs/asset-inventory.md` mencatat aset lama tanpa memindahkannya.

Direktori yang masih kosong disimpan dengan berkas `.gitkeep`. Framer Motion dan Lucide React tersedia untuk tahap berikutnya dan belum digunakan dalam tampilan.
