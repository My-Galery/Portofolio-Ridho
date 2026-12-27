# Home dan About — Visual Refinement

## Audit video

Video referensi berdurasi sekitar 36,57 detik dengan resolusi 1918 × 820. Frame sepanjang video diperiksa setiap 0,5 detik, kemudian fase awal transformasi diperiksa lebih rapat setiap 0,1 detik.

Pada awal rekaman portrait tampil normal. Sekitar 6,5 detik warna dan bentuk karakter mulai terlihat di dekat kepala, lalu meluas atau bergeser mengikuti gerak cursor. Sekitar 7,8–8,3 detik kepala karakter tampak jelas. Sekitar 8,5–9,3 detik bagian yang berubah bergerak ke bahu dan kembali ke foto. Pengulangan sekitar 26–30 detik memperlihatkan batas perubahan yang lembut pada wajah dan bahu. Gerakan cursor dan lokasi batas terlihat berkaitan. Rekaman tidak memastikan apakah situs memakai CSS mask, canvas, shader, atau teknik lain, maupun nilai easing persisnya.

## Home

Audit browser menunjukkan ruang kosong di atas headline dan artwork yang terpisah. Komposisi baru menambahkan jalur grafis putus-putus, badge pena, bintang, dan garis bawah dekat headline. Badge serta bintang bergerak ringan dengan arah berbeda saat cursor bergerak dan memiliki gerak mengambang terbatas saat masuk. Dekorasi muncul setelah Opening selesai dan tidak menerima input pointer. Elemen atas disembunyikan pada landscape pendek agar konten tetap terbaca.

## About

Implementasi sebelumnya mengganti opacity seluruh gambar dan memakai clip dari atas jika aset Iron Man tersedia. Implementasi baru memakai mask radial bertepi lembut dengan pusat yang mengikuti cursor. Radius membesar selama 1,05 detik dan menyusut selama 0,75 detik. Foto dasar tetap terlihat selama pembukaan mask, lalu memudar saat ilustrasi menutup bidang. Tap dan keyboard memakai pusat portrait. Reduced Motion mengganti state secara instan tanpa mask.

`public/images/about/portrait-iron-man.webp` belum tersedia saat pengujian. Preview menggunakan ilustrasi pop-art yang sudah ada, dengan label tetap sesuai aset. Kualitas keselarasan wajah dan armor Iron Man belum dapat dinilai. Aset yang dibutuhkan adalah cutout transparan dengan pose, skala, dan posisi kepala selaras dengan `portrait-original.webp`.

## Validasi

Production build berhasil. Chrome diuji pada 1440 × 900, 768 × 1024, 375 × 812, 320 × 700, dan 667 × 375. Tidak ditemukan overflow horizontal. Cursor tracking, masuk dan keluar mask, keyboard, touch emulation, serta Reduced Motion berhasil diuji. Opening penuh, pemulihan scroll saat refresh, dan drag/reset Footer juga berhasil. Tidak ada console error atau warning pada pengujian tersebut.

Screenshot tersimpan di `home-playground-desktop.png`, `home-playground-mobile.png`, `about-radial-preview-mid.png`, `about-radial-preview-complete.png`, dan `about-radial-preview-return.png` dalam direktori ini. Preview About menampilkan pop-art yang tersedia.
