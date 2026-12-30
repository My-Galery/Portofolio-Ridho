// PUSAT TEKS WEBSITE. Edit tulisan di dalam tanda kutip, lalu simpan.
// Logo: taruh file di public/images/logos/ lalu isi misalnya logo: '/images/logos/nama.png'
import { aboutContent } from './aboutContent.js';

export const siteContent = {
  nav: { brand: 'RIDHO', home: 'Home', about: 'About', introduction: 'Perkenalan', experience: 'Experience', education: 'Education', portfolio: 'Portofolio' },
  home: {
    greeting: 'Halo, saya Ridho.',
    name: 'RIDHO',
    fullName: 'Ahmad Ridho Agustian',
    role: 'PORTOFOLIO',
    description: 'Siswa SMK jurusan Desain Komunikasi Visual.',
    badges: ['DESIGN', 'CREATIVE'],
    decorativeText: 'DEVELOPMENT',
    cta: { primary: 'Salin nama', copied: 'Nama disalin', failed: 'Gagal menyalin', secondary: 'Experience' },
  },
  // Teks About tetap diedit di aboutContent.js (tidak diubah).
  about: aboutContent,
  experience: {
    title: 'Experience',
    subtitle: '',
    items: [
      { 
        logo: '/images/logos/pyx screen.png', 
        initials: '', 
        company: 'Pyx Screen', 
        position: 'Example Position', 
        period: '1 Bulan', 
        location: '',
        description: 'Saya diberi kesempatan untuk Magang di perusahaan ini selama 1 bulan.', 
        contributionTitle:'Hal yang saya kerjakan',
        responsibilities: ['Input data', 'Mencatat kode barang'] 
      },
      { 
        logo: '/images/logos/Logo Aqil Solution.png', 
        initials: '', 
        company: 'Aqil Solution', 
        position: 'Graphic Designer', 
        period: '8 Bulan', 
        location: '',
        description: 'Saya berkesempatan melaksanakan Praktik Kerja Lapangan (PKL) di perusahaan ini selama 8 bulan.', 
        contributionTitle:'Hal yang saya kerjakan',
        responsibilities: ['Membuat Desain Feed Instagram', 'Membuat Desain Customer'] 
      },
      { 
        logo: '/images/logos/dicoding.png', 
        initials: '', 
        company: 'Dicoding x Dbs Foundation', 
        position: 'Fullstack Web Developer', 
        period: '5 Bulan', 
        location: '',
        description: 'Saya mengikuti program codingcamp dari dicoding x dbs foundation selama 5 bulan.', 
        contributionTitle:'Hal yang saya pelajari',
        responsibilities: ['Mempelajari Dasar Pemrograman', 'Membuat Website tugas akhir'] 
      },
      { 
        logo: '/images/logos/dicoding.png', 
        initials: '', 
        company: 'Dicoding x Dbs Foundation', 
        position: 'AI Engineer', 
        period: '5 Bulan', 
        location: '',
        description: 'Saya mengikuti program codingcamp dari dicoding x dbs foundation selama 5 bulan.', 
        responsibilities: ['Example contribution 1', ''] 
      },
    ],
  },
  portfolio: {
    title: 'Portofolio',
    words: ['PORTO', 'FOLIO'], // tulisan besar pada transisi
    note: 'Halaman ini masih placeholder untuk menguji transisi.',
    slots: ['Slot proyek 01', 'Slot proyek 02', 'Slot proyek 03'],
  },
  education: {
    title: 'Education',
    subtitle: '',
    items: [
      {
        logo: '/images/logos/SMKN49.png',
        initials: '',
        institution: 'SMKN 49 Jakarta',
        major: 'Desain Komunikasi Visual',
        period: '2024–2027',
        location: 'Kecamatan Cilincing, Kota Administrasi Jakarta Utara, DKI Jakarta 14150',
        description: ''
      },
      {
        logo: '/images/logos/SMPN279.png',
        initials: '',
        institution: 'SMPN 279 Jakarta',
        major: '',
        period: '2021–2024',
        location: 'Kecamatan Koja, Kota Administrasi Jakarta Utara, DKI Jakarta 14270',
        description: ''
      },
    ],
  },
};
