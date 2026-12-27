# Portfolio Ridho V2

Portfolio Ridho V2 menggunakan React, Vite, Tailwind CSS, Framer Motion, dan Lucide React.

Signature Footer berada di `src/components/footer`. Tautan sosial dikonfigurasi di `src/data/socialLinks.js`. URL Instagram diambil dari konfigurasi portofolio lama dan masih perlu dikonfirmasi pemiliknya. Tautan GitHub dan LinkedIn lama mengarah ke beranda layanan sehingga tidak disertakan.

## Opening Experience dan Hero

Opening menggunakan konsep **Kinetic Identity Experience** dengan durasi sekitar 7,8 detik. Nama **AHMAD RIDHO AGUSTIAN** ditampilkan secara bertahap sebelum bertransisi dengan morph menuju Hero.

Tombol Skip Intro tidak ditampilkan pada UI. Pengguna dapat menekan **Escape** untuk langsung melewati Opening. Session Storage memastikan Opening tampil sekali per sesi tab browser.

Hero menampilkan nama utama **RIDHO** dengan konsep visual **Modern Retro Playful**, terinspirasi oleh Eka Wahyu × Juan. Tata letak mendukung desktop, tablet, dan mobile. Jika preferensi Reduced Motion aktif, Hero langsung tersedia tanpa Opening. Jika Opening mengalami error, Hero tetap ditampilkan.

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
- `src/sections` untuk bagian halaman, termasuk Hero.
- `src/layouts` dan `src/pages` untuk tata letak dan halaman.
- `src/hooks` untuk custom hooks.
- `src/animations` untuk konfigurasi animasi.
- `src/styles` untuk stylesheet global.
- `src/data` untuk data yang telah disetujui.
- `src/utils` untuk fungsi bantu.
- `docs/asset-inventory.md` mencatat aset lama tanpa memindahkannya.

Direktori yang masih kosong disimpan dengan berkas `.gitkeep`. Opening berada di `src/components/opening`, dengan timeline di `src/animations/openingVariants.js`. Token dasar dan tipografi berada di `src/styles/index.css`, sementara gaya khusus Hero berada di `src/styles/homepage.css`.
