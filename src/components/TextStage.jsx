import { useEdgeInView } from '../hooks/useEdgeInView.js';

const enter = { duration: 0.45, ease: [0.22, 1, 0.36, 1] };
const leave = { duration: 0.22, ease: 'easeIn' };
const line = (from, to) => ({ in: { opacity: 1, x: 0, y: 0, transition: enter }, out: { opacity: 0, ...from, ...to, transition: leave } });

// Satu keluarga, dua karakter: Experience menggeser dari garis waktu, Education naik seperti membalik kartu.
export const slide = line({ x: -18 });
export const rise = line({ y: 14 });
export const group = { in: { transition: { staggerChildren: 0.05 } }, out: { transition: { staggerChildren: 0.02, staggerDirection: -1 } } };

// Elemen pembungkus ini tidak ikut bergerak; hanya anak-anaknya, agar pemicunya stabil.
export default function TextStage({ as: Tag, reduced, stagger = 0.07, delay = 0, children, ...props }) {
  const [ref, inView] = useEdgeInView();
  return (
    <Tag ref={ref} initial={reduced ? false : 'out'} animate={reduced || inView ? 'in' : 'out'}
      variants={{ in: { transition: { staggerChildren: stagger, delayChildren: delay } }, out: group.out }} {...props}>
      {children}
    </Tag>
  );
}
