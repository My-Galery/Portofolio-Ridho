import { useReplayInView } from '../hooks/useReplayInView.js';

// Reveal yang bisa diputar ulang. Kembali ke posisi awal tanpa animasi karena terjadi di luar layar.
export default function Reveal({ as: Tag, amount, reduced, hidden, visible, ...props }) {
  const [ref, inView] = useReplayInView(amount);
  return (
    <Tag ref={ref} initial={reduced ? false : 'hidden'} animate={reduced || inView ? 'visible' : 'hidden'}
      variants={{ hidden: { ...hidden, transition: { duration: 0 } }, visible }} {...props} />
  );
}
