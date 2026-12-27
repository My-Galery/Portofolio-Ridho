import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ImagePlus } from 'lucide-react';
import { aboutContent, aboutImages } from '../../data/aboutContent.js';
import { ease } from '../../animations/openingVariants.js';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference.js';
import { CollageBackground, CollageForeground } from './AboutCollage.jsx';

export default function AboutPortrait() {
  const reducedMotion = useReducedMotionPreference();
  const pointerType = useRef(null);
  const [active, setActive] = useState(false);
  const [failed, setFailed] = useState({});
  const original = !failed.original && aboutImages.original;
  const ironMan = !failed.ironMan && aboutImages.ironMan;
  const illustration = !failed.illustration && (ironMan || aboutImages.illustration);
  const canPreview = Boolean(original && illustration);
  const transition = { duration: reducedMotion ? 0 : ironMan ? 0.85 : 0.55, ease };
  const illustrationName = ironMan ? 'Iron Man' : 'ilustrasi pop-art';

  function imageFailed(key) {
    setFailed((previous) => ({ ...previous, [key]: true }));
    setActive(false);
  }

  function handleClick(event) {
    if (!canPreview) return;
    if (event.detail > 0 && pointerType.current === 'mouse') setActive(true);
    else setActive((previous) => !previous);
  }

  function handleKeyDown(event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    if (!event.repeat && canPreview) setActive((previous) => !previous);
  }

  return (
    <motion.figure className="about-figure" initial={reducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reducedMotion ? 0 : 0.7, ease }}>
      <div className="about-art">
        <CollageBackground />
        <button type="button" className="about-portrait-trigger" disabled={!canPreview}
          aria-label={`${aboutContent.portraitAlt} — tampilkan ${illustrationName}`} aria-pressed={canPreview && active}
          onPointerDown={(event) => { pointerType.current = event.pointerType; }}
          onPointerEnter={(event) => { if (canPreview && event.pointerType === 'mouse') setActive(true); }}
          onPointerLeave={(event) => { if (event.pointerType === 'mouse') setActive(false); }}
          onKeyDown={handleKeyDown}
          onClick={handleClick}>
          {original ? (
            <motion.span className="about-portrait-images" animate={{ scale: active && canPreview && !reducedMotion ? 1.035 : 1 }} transition={transition}>
              <motion.img src={original} alt={aboutContent.portraitAlt} draggable="false" onError={() => imageFailed('original')}
                animate={{ opacity: active && canPreview ? 0 : 1, filter: active && canPreview ? 'saturate(1.5) contrast(1.12)' : 'saturate(1) contrast(1)' }}
                transition={transition} />
              {illustration && <motion.img src={illustration} alt="" draggable="false" initial={false}
                onError={() => imageFailed(ironMan ? 'ironMan' : 'illustration')}
                animate={{ opacity: active && canPreview ? 1 : 0,
                  ...(ironMan && { clipPath: active && canPreview ? 'inset(0% 0% 0% 0%)' : 'inset(0% 0% 100% 0%)' }) }}
                transition={transition} />}
            </motion.span>
          ) : (
            <span className="about-portrait-placeholder"><ImagePlus size={36} strokeWidth={1.5} aria-hidden="true" />
              <span>Portrait belum tersedia</span>
            </span>
          )}
        </button>
        <CollageForeground active={active && canPreview} reducedMotion={reducedMotion} />
      </div>
      <figcaption className="about-portrait-caption">
        <span>{canPreview ? (active ? (ironMan ? 'Iron Man' : 'Ilustrasi pop-art') : 'Foto asli') : 'Portrait'}</span>
        <span>{canPreview ? 'Arahkan atau tekan untuk berganti' : 'Tambahkan aset portrait'}</span>
      </figcaption>
    </motion.figure>
  );
}
