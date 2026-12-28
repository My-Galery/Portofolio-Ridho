// PUSAT TEKS WEBSITE. Edit tulisan di dalam tanda kutip, lalu simpan.
// Logo: taruh file di public/images/logos/ lalu isi misalnya logo: '/images/logos/nama.png'
import { aboutContent } from './aboutContent.js';

export const siteContent = {
  nav: { brand: 'RIDHO.', home: 'Home', about: 'About', introduction: 'Perkenalan', experience: 'Experience', education: 'Education', portfolio: 'Portfolio' },
  home: {
    greeting: 'Halo, saya Ridho Agustian.',
    name: 'RIDHO',
    fullName: 'Ridho Agustian',
    role: 'PORTFOLIO',
    description: 'Selamat datang di portofolio saya.',
    badges: ['DESIGN', 'CREATIVE'],
    decorativeText: 'DEVELOPMENT',
    cta: { primary: 'Salin nama', copied: 'Nama disalin', failed: 'Gagal menyalin', secondary: 'Lihat Experience' },
  },
  // Teks About tetap diedit di aboutContent.js (tidak diubah).
  about: aboutContent,
  experience: {
    title: 'Experience',
    subtitle: 'Arsip karier. Semua isian di bawah masih contoh.',
    responsibilitiesLabel: 'Kontribusi',
    items: [
      { logo: '', initials: 'EO', company: 'Example Organization', position: 'Example Position', period: '2024–2025', location: 'Example City',
        description: 'Dummy description untuk peran ini.', responsibilities: ['Example responsibility 1', 'Example responsibility 2'] },
      { logo: '', initials: 'EC', company: 'Example Community', position: 'Example Volunteer', period: '2023–2024', location: 'Example City',
        description: 'Dummy description untuk peran ini.', responsibilities: ['Example contribution 1', 'Example contribution 2'] },
    ],
  },
  portfolio: {
    title: 'Portfolio',
    words: ['PORT', 'FOLIO'], // tulisan besar pada transisi
    note: 'Halaman ini masih placeholder untuk menguji transisi.',
    slots: ['Slot proyek 01', 'Slot proyek 02', 'Slot proyek 03'],
  },
  education: {
    title: 'Education',
    subtitle: 'Arsip belajar. Semua isian di bawah masih contoh.',
    items: [
      { logo: '', initials: 'ES', institution: 'Example School', major: 'Example Major', period: '2021–2024', location: 'Example City', description: 'Dummy description pendidikan.' },
      { logo: '', initials: 'EA', institution: 'Example Academy', major: 'Example Course', period: '2024–2025', location: 'Example City', description: 'Dummy description pelatihan.' },
    ],
  },
};
