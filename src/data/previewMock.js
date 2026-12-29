// Preview transisi. Semua angka dan lagu dibaca dari portfolioContent.js: edit di sana.
import { portfolioContent } from './portfolioContent.js';

const { projects, certificates, works, music } = portfolioContent;

export const previewMock = {
  projects: { value: String(projects.length), label: 'Projects' },
  stats: [
    { value: String(certificates.length), label: 'Certificates' },
    { value: String(works.length), label: 'Karya Pilihan' },
    { value: 'CV', label: 'Curriculum Vitae' },
  ],
  player: {
    badge: 'Preview',
    title: music.heading,
    artist: music.tracks[0]?.artist ?? 'Playlist masih kosong',
    tracks: music.tracks.slice(0, 5),
  },
};
