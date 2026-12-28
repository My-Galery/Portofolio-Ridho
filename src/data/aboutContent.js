// Edit these fields in VS Code to update the About section.
export const aboutContent = {
  label: 'ABOUT',
  headline: 'Tentang Saya',
  description: 'Siswa SMK jurusan Desain Komunikasi Visual yang memiliki minat di bidang FullStack Web Developer. Saya memiliki pengetahuan dan pengalaman dibidang desain grafis dan pengembangan web. Saya selalu berusaha untuk terus belajar dan mengembangkan keterampilan saya dalam bidang ini.',
  categoriesLabel: 'Keahlian',
  categories: ['Desain Grafis', 'UI/UX Design', 'FullStack Web Developer'],
  portraitAlt: 'Ridho',
};

// Add the two transparent, identically framed WebP files to public/images/about/.
// The glob detects them when Vite starts or builds.
const portraitFiles = import.meta.glob('/public/images/about/portrait-*.webp', {
  eager: true, query: '?url', import: 'default',
});

export const aboutImages = {
  original: portraitFiles['/public/images/about/portrait-original.webp'] ?? null,
  illustration: portraitFiles['/public/images/about/portrait-pop-art.webp'] ?? null,
  ironMan: portraitFiles['/public/images/about/portrait-iron-man.webp'] ?? null,
};
