# Signature Footer Redesign — Portfolio Ridho V2

## 1. Observasi referensi

Footer [Eka Wahyu](https://ekawahyu-portofolio.vercel.app/) menampilkan panel biru, wordmark besar di dasar panel, stiker teknologi di atas wordmark, dan tautan sosial di kanan atas. Pada desktop 1440px dan mobile 375px, stiker menyesuaikan susunan dengan lebar panel. Saat panel masuk viewport, bidang muncul lebih dulu, disusul ikon dan huruf. Hover stiker mengangkat dan membesarkan ikon. Tautan sosial berubah warna saat diarahkan. Stiker juga dapat digeser.

Perubahan saat scroll dan hover diperiksa melalui browser. Durasi referensi tidak diukur dengan rekaman per frame. [Referensi Library](https://chatgpt.com/library/share/libfile_fde3_f-b6767dc3de648191be77bfd95ec39f4c_13ec05f4a0c481919c8f57b8d6dbad6e?account_id=personal&native_sharing=1) meminta login sehingga isi visualnya belum dapat diverifikasi.

## 2. Adaptasi dan struktur

Panel memakai shade biru dari arah warna homepage, teks ivory, serta aksen lime dan coral. Label Digital Creative dan tautan Instagram berada di bagian atas. Simbol identitas dan stiker teknologi berada di atas wordmark RIDHO. Baris bawah mempertahankan copyright dinamis dan Back to Top. Pada mobile, stiker disusun tiga kolom dan simbol ditempatkan di atasnya.

## 3. Simbol dan ikon

Simbol SVG orisinal menggabungkan kurung kode dan ujung pena dengan titik vektor. Simbol juga mengembalikan pengguna ke atas. Stiker berlabel HTML, CSS, JavaScript, React, Vite, dan Tailwind CSS memakai simbol generik Lucide. Teknologi tersebut terlihat pada sumber dan konfigurasi proyek. Tidak ada aset logo merek resmi di direktori aset proyek, sehingga ikon generik digunakan dan tidak diklaim sebagai logo resmi.

## 4. Motion dan interaksi

Wordmark masuk per huruf dengan stagger 45ms. Stiker masuk bertahap selama 550ms dengan selang 55ms. Hover memberi skala pada stiker, rotasi ringan pada simbol, dan perubahan warna pada tautan sosial. Stiker dapat digeser dalam batas 14px, dipindahkan dengan tombol panah, atau diatur ulang dengan menekan tombolnya. Reduced Motion menampilkan konten langsung dan menonaktifkan gerakan dekoratif.

## 5. File yang diubah

- `src/components/footer/SignatureFooter.jsx`
- `src/components/footer/FloatingStickers.jsx`
- `src/components/footer/signature-footer.css` (baru)
- `src/styles/index.css` (menghapus aturan footer lama)
- `docs/recordings/footer-redesign-report.md` (baru)

Opening, Hero, data sosial, dan dependency tidak diubah.

## 6. Validasi

- `npm run build` berhasil dan `git diff --check` lulus.
- Build diuji pada Chrome headless dengan viewport 1440×900, 768×1024, 375×812, 320×700, dan 667×375. Tidak ditemukan overflow horizontal atau runtime exception.
- Frame awal, tengah, dan akhir reveal diperiksa secara visual. Hover menghasilkan skala 1,1; drag mempertahankan posisi setelah dilepas, dan tombol panah menggeser stiker. Back to Top dan Reduced Motion diuji.
- Tautan Instagram tetap `https://instagram.com/galeryoftrue`. Pemeriksaan eksternal tidak dapat memastikan halaman tujuan karena akses Instagram dibatasi. URL tidak diganti.

## 7. Batas evaluasi

Pengujian memakai emulasi Chromium. Perilaku sentuhan pada perangkat fisik dan akses profil Instagram perlu diperiksa langsung. Referensi Library masih memerlukan screenshot atau akses yang tersedia untuk perbandingan visual tambahan.
