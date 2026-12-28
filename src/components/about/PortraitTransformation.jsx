import { useEffect, useLayoutEffect, useRef } from 'react';
import { animate, motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ImagePlus } from 'lucide-react';
import { ease, smooth } from '../../animations/openingVariants.js';

export default function PortraitTransformation({ original, illustration, aligned, label, active, onActiveChange, reducedMotion, onError }) {
  const button = useRef(null);
  const stack = useRef(null);
  const mouse = useRef(null);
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
  // Kebalikan dari mask di atas: foto asli disembunyikan tepat di area yang menampilkan ilustrasi.
  const originalMask = useTransform([x, y, radius, feather], ([cx, cy, r, f]) => {
    if (r < 1) return 'none';
    const hole = `radial-gradient(circle at ${cx}px ${cy}px, transparent 0px, transparent ${Math.max(0, r - f)}px, #000 ${r}px)`;
    // Armor berakhir di atas lengan, jadi bagian bawah foto asli dimunculkan kembali secara bertahap.
    return aligned ? `${hole}, linear-gradient(transparent 77%, #000 94%)` : hole;
  });
  const canPreview = Boolean(original && illustration);

  function positionAt(clientX, clientY, jump = false) {
    const rect = button.current?.getBoundingClientRect();
    const layer = stack.current?.getBoundingClientRect();
    if (!rect || !layer) return;
    // Batasi ke area portrait, lalu ubah ke koordinat lapisan gambar (lebih lebar dari tombol).
    const px = Math.max(rect.left, Math.min(rect.right, clientX)) - layer.left;
    const py = Math.max(rect.top, Math.min(rect.bottom, clientY)) - layer.top;
    targetX.set(px);
    targetY.set(py);
    if (jump) { x.jump(px); y.jump(py); }
  }

  function centerPosition() {
    const rect = button.current?.getBoundingClientRect();
    // Mulai dari area wajah, bukan tengah badan.
    if (rect) positionAt(rect.left + rect.width / 2, rect.top + rect.height * 0.25, true);
  }

  // Saat halaman di-scroll tanpa menggerakkan mouse, mask tetap berada di bawah cursor.
  useEffect(() => {
    if (!active || reducedMotion) return;
    function handleScroll() {
      if (mouse.current) positionAt(mouse.current.x, mouse.current.y, true);
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [active, reducedMotion]);

  useLayoutEffect(() => {
    if (!button.current) return;
    function updateRadius() {
      const rect = button.current.getBoundingClientRect();
      const localRadius = Math.min(rect.width, rect.height) * 0.28;
      feather.set(localRadius * 0.38);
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
    if (!active && (!pointerType.current || pointerType.current === 'mouse')) centerPosition();
    onActiveChange(!active);
  }

  function handleKeyDown(event) {
    const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
    if (step && active && !reducedMotion) {
      event.preventDefault();
      const rect = button.current.getBoundingClientRect();
      const layer = stack.current.getBoundingClientRect();
      positionAt(
        layer.left + targetX.get() + step[0] * rect.width * 0.08,
        layer.top + targetY.get() + step[1] * rect.height * 0.08,
      );
      return;
    }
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
        if (event.pointerType !== 'mouse' && !active) positionAt(event.clientX, event.clientY, true);
      }}
      onPointerEnter={(event) => {
        if (!canPreview || event.pointerType !== 'mouse') return;
        mouse.current = { x: event.clientX, y: event.clientY };
        positionAt(event.clientX, event.clientY, true);
        onActiveChange(true);
      }}
      onPointerMove={(event) => {
        if (!canPreview || reducedMotion) return;
        if (event.pointerType === 'mouse') {
          mouse.current = { x: event.clientX, y: event.clientY };
          positionAt(event.clientX, event.clientY);
        } else if (active) positionAt(event.clientX, event.clientY);
      }}
      onPointerLeave={(event) => {
        if (event.pointerType !== 'mouse') return;
        mouse.current = null;
        onActiveChange(false);
      }}
      onKeyDown={handleKeyDown} onClick={handleClick}>
      {original ? (
        <span ref={stack} className="about-portrait-images">
          <motion.span className="about-portrait-layer"
            style={{ opacity: reducedMotion && active ? 0 : 1,
              maskImage: reducedMotion ? 'none' : originalMask, WebkitMaskImage: reducedMotion ? 'none' : originalMask }}>
            <span className="about-portrait-stage">
              <img className="about-portrait-original" src={original} alt={label} draggable="false" onError={() => onError('original')} />
            </span>
          </motion.span>
          {illustration && <motion.span className="about-portrait-layer about-portrait-reveal" aria-hidden="true"
            style={{ opacity: reducedMotion ? (active ? 1 : 0) : overlayOpacity,
              maskImage: reducedMotion ? 'none' : mask, WebkitMaskImage: reducedMotion ? 'none' : mask }}>
            <span className="about-portrait-stage">
              <img className="about-portrait-illustration" data-aligned={aligned} src={illustration} alt="" draggable="false" onError={() => onError('illustration')} />
            </span>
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
