// PUSAT KONTEN HALAMAN PORTFOLIO. Edit di sini, lalu simpan.
// Taruh file di folder public/, lalu tulis path-nya tanpa "public", contoh: '/audio/lagu.mp3'
export const portfolioContent = {
  intro: 'Kumpulan proyek, sertifikat, dan karya pilihan.',

  // Contoh isian: { title: '', category: '', year: '', thumbnail: '/images/projects/a.webp', description: '', detail: '', link: '' },
  projects: [],

  // Contoh isian: { title: '', issuer: '', date: '', image: '/images/certificates/a.webp' },
  certificates: [],

  // Contoh isian: { title: '', category: '', thumbnail: '/images/works/a.webp', description: '' },
  works: [],

  // Contoh: file: '/files/cv.pdf'
  cv: { file: '', title: 'Curriculum Vitae', note: 'Unduh atau baca CV dalam format PDF.' },

  // Isi audio: '/audio/nama.mp3' dan cover: '/images/music/nama.jpg'. duration boleh kosong.
  music: {
    heading: 'Ruang Dengar',
    tracks: [
      { title: 'Judul lagu 1', artist: 'Nama artis', cover: '', audio: '', duration: '' },
      { title: 'Judul lagu 2', artist: 'Nama artis', cover: '', audio: '', duration: '' },
      { title: 'Judul lagu 3', artist: 'Nama artis', cover: '', audio: '', duration: '' },
    ],
  },
};
