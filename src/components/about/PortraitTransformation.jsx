import { useLayoutEffect, useRef } from 'react';
import { animate, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ImagePlus } from 'lucide-react';
import { ease, smooth } from '../../animations/openingVariants.js';

export default function PortraitTransformation({ original, illustration, label, active, onActiveChange, reducedMotion, onError }) {
  const button = useRef(null);
  const animation = useRef(null);
  const pointerType = useRef(null);
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, { stiffness: 900, damping: 36, mass: 0.3 });
  const y = useSpring(targetY, { stiffness: 900, damping: 36, mass: 0.3 });
  const radius = useMotionValue(0);
  const feather = useMotionValue(24);
  const overlayOpacity = useTransform(radius, [0, 8], [0, 1]);
  const mask = useTransform([x, y, radius, feather], ([cx, cy, r, f]) => {
    if (r < 1) return 'radial-gradient(circle, transparent, transparent)';
    return `radial-gradient(circle at ${cx}px ${cy}px, #000 0px, #000 ${Math.max(0, r - f)}px, transparent ${r}px)`;
  });
  const canPreview = Boolean(original && illustration);

  function positionAt(clientX, clientY, jump = false) {
    const rect = button.current?.getBoundingClientRect();
    if (!rect) return;
    const px = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const py = Math.max(0, Math.min(rect.height, clientY - rect.top));
    targetX.set(px);
    targetY.set(py);
    if (jump) { x.jump(px); y.jump(py); }
  }

  function centerPosition() {
    const rect = button.current?.getBoundingClientRect();
    if (rect) positionAt(rect.left + rect.width / 2, rect.top + rect.height / 2, true);
  }

  useLayoutEffect(() => {
    if (!button.current) return;
    function updateRadius() {
      const rect = button.current.getBoundingClientRect();
      const localRadius = Math.min(rect.width, rect.height) * 0.27;
      feather.set(Math.max(14, Math.min(36, localRadius * 0.2)));
      animation.current?.stop();
      const end = active && canPreview ? localRadius : 0;
      if (reducedMotion) radius.jump(end);
      else animation.current = animate(radius, end, { duration: active ? 0.42 : 0.5, ease: active ? ease : smooth });
    }
    updateRadius();
    const observer = new ResizeObserver(updateRadius);
    observer.observe(button.current);
    return () => { observer.disconnect(); animation.current?.stop(); };
  }, [active, canPreview, reducedMotion, feather, radius]);

  function handleClick(event) {
    if (!canPreview || (event.detail > 0 && pointerType.current === 'mouse')) return;
    if (!active && pointerType.current !== 'touch') centerPosition();
    onActiveChange(!active);
  }

  function handleKeyDown(event) {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    event.preventDefault();
    if (event.repeat || !canPreview) return;
    if (!active) centerPosition();
    onActiveChange(!active);
  }

  return (
    <button ref={button} type="button" className="about-portrait-trigger" disabled={!canPreview}
      aria-label={`${label} — tampilkan ilustrasi`} aria-pressed={canPreview && active}
      onPointerDown={(event) => {
        pointerType.current = event.pointerType;
        if (event.pointerType === 'touch') positionAt(event.clientX, event.clientY, true);
      }}
      onPointerEnter={(event) => {
        if (!canPreview || event.pointerType !== 'mouse') return;
        positionAt(event.clientX, event.clientY, true);
        onActiveChange(true);
      }}
      onPointerMove={(event) => {
        if (canPreview && event.pointerType === 'mouse' && !reducedMotion) positionAt(event.clientX, event.clientY);
      }}
      onPointerLeave={(event) => { if (event.pointerType === 'mouse') onActiveChange(false); }}
      onKeyDown={handleKeyDown} onClick={handleClick}>
      {original ? (
        <span className="about-portrait-images">
          <img className="about-portrait-original" src={original} alt={label} draggable="false" onError={() => onError('original')}
            style={{ opacity: reducedMotion && active ? 0 : 1 }} />
          {illustration && <motion.span className="about-portrait-reveal" aria-hidden="true"
            style={{ opacity: reducedMotion ? (active ? 1 : 0) : overlayOpacity,
              maskImage: reducedMotion ? 'none' : mask, WebkitMaskImage: reducedMotion ? 'none' : mask }}>
            <img className="about-portrait-illustration" src={illustration} alt="" draggable="false" onError={() => onError('illustration')} />
          </motion.span>}
        </span>
      ) : (
        <span className="about-portrait-placeholder"><ImagePlus size={36} strokeWidth={1.5} aria-hidden="true" />
          <span>Portrait belum tersedia</span>
        </span>
      )}
    </button>
  );
}
