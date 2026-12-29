// Teks dan playlist section Music. Cover/audio ditulis tanpa "public", contoh '/audio/lagu.mp3'.
import { portfolioContent } from './portfolioContent.js';

export const musicContent = {
  navLabel: 'Music',
  title: 'Ruang Dengar',
  intro: 'Sisi lain dari portofolio: pilih rak, ambil satu lagu, lalu dengarkan.',
  playlists: [
    // Lagu rak pertama tetap diedit di portfolioContent.js (music.tracks).
    { name: 'Rak utama', description: 'Playlist pilihan.', cover: '', tracks: portfolioContent.music.tracks },
    // Contoh lagu: { title: '', artist: '', cover: '', audio: '', duration: '' }
    { name: 'Rak kedua', description: 'Belum ada lagu.', cover: '', tracks: [] },
  ],
};
