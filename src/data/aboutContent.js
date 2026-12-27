// Edit these fields in VS Code to update the About section.
export const aboutContent = {
  label: 'ABOUT / 02',
  headline: 'Tentang Saya.',
  description: 'Tulis deskripsi singkat tentang diri Anda di sini.',
  categoriesLabel: 'Kategori',
  categories: ['Kategori 01', 'Kategori 02', 'Kategori 03'],
  portraitAlt: 'Potret Ridho',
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
