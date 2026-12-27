# Signature Footer — Interactive Technology Logos

## Audit dan arah visual

Footer sebelumnya memiliki simbol pen/code dan enam stiker generik dengan batas gerak 14px. Pemeriksaan ulang [footer Eka Wahyu](https://ekawahyu-portofolio.vercel.app/#Contact) menunjukkan panel biru, wordmark besar di dasar, stiker beragam ukuran, reveal saat masuk viewport, serta hover yang mengangkat stiker. Referensi juga mendukung drag dan reset. Komposisi Ridho mempertahankan warna dan wordmark sendiri.

## Perubahan visual

Wordmark RIDHO kini berada di tengah bidang interaksi. Dua belas logo mengelilingi dan sebagian melintasi tepi huruf dengan ukuran dan rotasi ringan yang bervariasi. Posisi awal diatur tersendiri untuk desktop, tablet, dan mobile. Header sosial tetap berada di luar bidang drag. Wordmark tidak menangkap input pointer sehingga logo dapat melewatinya.

## Daftar dan sumber SVG

| Logo | Aset lokal | Sumber |
| --- | --- | --- |
| React | `react.svg` | Devicon `react-original.svg` |
| Node.js | `nodejs.svg` | Devicon `nodejs-original-wordmark.svg` |
| Vite | `vite.svg` | Devicon `vitejs-original.svg` |
| JavaScript | `javascript.svg` | Devicon `javascript-original.svg` |
| HTML5 | `html5.svg` | Devicon `html5-original.svg` |
| Tailwind CSS | `tailwindcss.svg` | Devicon `tailwindcss-original.svg` |
| Visual Studio Code | `vscode.svg` | Devicon `vscode-original.svg` |
| Adobe Illustrator | `illustrator.svg` | Devicon `illustrator-original.svg` |
| Adobe Photoshop | `photoshop.svg` | Devicon `photoshop-original.svg` |
| CorelDRAW | `coreldraw.svg` | Simple Icons `coreldraw.svg` |
| Canva | `canva.svg` | Devicon `canva-original.svg` |
| Figma | `figma.svg` | Devicon `figma-original.svg` |

Semua aset berada di `public/assets/footer-logos/`. Sumber Devicon dipatok pada [revisi ini](https://github.com/devicons/devicon/tree/32fe1d3b3f36ad11f90ab94f7db59738139c2bf6/icons) dan CorelDRAW pada [revisi Simple Icons ini](https://github.com/simple-icons/simple-icons/blob/bdb4f106a53f2468024038146b41b590200caa87/icons/coreldraw.svg). Aset berasal dari koleksi ikon pihak ketiga yang mereproduksi identitas merek. Lisensi koleksi dan disclaimer disertakan di direktori aset. Hak merek tetap pada pemiliknya.

## Drag dan reset

Setiap logo menyimpan transform sendiri. Framer Motion membatasi drag berdasarkan ukuran tile dan bidang interaksi, tanpa momentum. Pengukuran diperbarui ketika bidang berubah ukuran. Logo yang dipilih naik ke atas selama drag dan tetap di posisi terakhir setelah dilepas.

Double-click atau double-tap mengembalikan satu logo ke posisi awal responsif dengan transisi 450ms. Enter dan Space melakukan reset yang sama. Tombol panah memindahkan logo yang fokus dalam batas bidang. Touch hanya mengambil gestur pada tile, sehingga area kosong tetap dapat dipakai untuk scroll.

## Motion

Hover mengangkat tile 4px, memperbesar hingga 1,1 kali, dan memutar bergantian hingga 7 derajat dengan spring. Bayangan memperjelas kedalaman. Transform hover diterapkan pada permukaan tile sehingga posisi drag tetap terpisah. Saat drag, tile berada di layer tertinggi. Reveal logo bertahap dan stagger wordmark tetap tersedia. Reduced Motion menghilangkan transform dekoratif serta mempercepat reset ke posisi awal.

## File

- `src/components/footer/SignatureFooter.jsx`
- `src/components/footer/FloatingStickers.jsx`
- `src/components/footer/signature-footer.css`
- `public/assets/footer-logos/` beserta lisensi sumber
- `docs/recordings/footer-redesign-report.md`

Opening, Hero, sistem warna global, social links, copyright, dan Back to Top tidak diubah.

## Pengujian

Production build berhasil. Pada Chrome headless, seluruh 12 SVG dimuat. Drag dan double-click diuji pada masing-masing logo. Batas tepi, reset keyboard, perpindahan dengan tombol panah, hover sebelum dan sesudah drag, serta drag dan double-tap melalui emulasi touch berhasil. Drag melintasi wordmark dan layer foreground juga diuji. Reduced Motion diuji dengan transform dekoratif nonaktif. Tidak ada runtime exception yang terdeteksi.

Viewport 1440×900, 768×1024, 375×812, 320×700, dan 667×375 diperiksa. Tidak ditemukan overflow horizontal atau tumpang tindih antartile pada susunan awal. Overlap dengan wordmark disengaja. Tampilan desktop dan mobile diperiksa melalui screenshot production preview.

## Batas evaluasi

Touch diuji dengan emulasi Chromium. Perangkat fisik masih perlu diperiksa untuk rasa gestur. Pengguna dapat sengaja menumpuk dua logo saat drag. Posisi hasil drag dipertahankan selama halaman aktif dan kembali ke susunan awal saat reload.
