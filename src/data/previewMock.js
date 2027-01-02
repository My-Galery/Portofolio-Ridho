// Preview transisi. Semua angka dibaca dari portfolioContent.js: edit di sana.
import { portfolioContent } from './portfolioContent.js';

const { projects, certificates, works } = portfolioContent;

export const previewMock = {
  projects: { value: String(projects.length), label: 'Projects' },
  stats: [
    { value: String(certificates.length), label: 'Certificates' },
    { value: String(works.length), label: 'Karya Pilihan' },
    { value: 'CV', label: 'Curriculum Vitae' },
  ],
};
