import { useLayoutEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue } from 'framer-motion';
import { ease } from '../../animations/openingVariants.js';

// Coordinates are percentages of the collage at desktop, tablet and mobile sizes.
const logos = [
  { name: 'React', file: 'react', positions: [[8, 27], [9, 20], [15, 12]] },
  { name: 'Node.js', file: 'nodejs', positions: [[24, 13], [27, 10], [47, 7]] },
  { name: 'Vite', file: 'vite', positions: [[41, 28], [46, 25], [81, 15]] },
  { name: 'JavaScript', file: 'javascript', positions: [[60, 11], [65, 12], [33, 28]] },
  { name: 'HTML5', file: 'html5', positions: [[78, 24], [83, 24], [65, 29]] },
  { name: 'Tailwind CSS', file: 'tailwindcss', positions: [[93, 36], [94, 43], [91, 38]] },
  { name: 'Visual Studio Code', file: 'vscode', positions: [[7, 65], [7, 66], [9, 59]] },
  { name: 'Adobe Illustrator', file: 'illustrator', positions: [[21, 83], [22, 82], [25, 76]] },
  { name: 'Adobe Photoshop', file: 'photoshop', positions: [[38, 73], [40, 73], [47, 67]] },
  { name: 'CorelDRAW', file: 'coreldraw', positions: [[54, 90], [57, 90], [57, 91]] },
  { name: 'Canva', file: 'canva', positions: [[72, 72], [74, 73], [79, 75]] },
  { name: 'Figma', file: 'figma', positions: [[91, 81], [90, 86], [91, 92]] },
];

function LogoSticker({ logo, index, boundary, raised, onRaise, active, reducedMotion }) {
  const element = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const animations = useRef([]);
  const pointer = useRef(null);
  const lastTap = useRef(0);
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [limits, setLimits] = useState({ left: 0, right: 0, top: 0, bottom: 0 });

  function stopAnimations() {
    animations.current.forEach((animation) => animation.stop());
  }

  function moveTo(nextX, nextY) {
    stopAnimations();
    animations.current = [
      animate(x, nextX, { duration: reducedMotion ? 0 : 0.45, ease }),
      animate(y, nextY, { duration: reducedMotion ? 0 : 0.45, ease }),
    ];
  }

  function measureLimits() {
    if (!element.current || !boundary) return { left: 0, right: 0, top: 0, bottom: 0 };
    const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = element.current;
    const { clientWidth, clientHeight } = boundary;
    // The CSS anchor is the centre of the tile. Leave room for its shadow and hover.
    const inset = 16;
    return {
      left: Math.min(0, inset - (offsetLeft - offsetWidth / 2)),
      right: Math.max(0, clientWidth - inset - (offsetLeft + offsetWidth / 2)),
      top: Math.min(0, inset - (offsetTop - offsetHeight / 2)),
      bottom: Math.max(0, clientHeight - inset - (offsetTop + offsetHeight / 2)),
    };
  }

  function boundedPosition(nextX, nextY) {
    const bounds = measureLimits();
    return [Math.max(bounds.left, Math.min(bounds.right, nextX)),
      Math.max(bounds.top, Math.min(bounds.bottom, nextY))];
  }

  useLayoutEffect(() => {
    if (!boundary) return;
    const constrain = () => {
      const nextLimits = measureLimits();
      setLimits((previous) => Object.keys(nextLimits).every((key) => previous[key] === nextLimits[key]) ? previous : nextLimits);
      const [nextX, nextY] = boundedPosition(x.get(), y.get());
      if (Math.abs(nextX - x.get()) > 0.5 || Math.abs(nextY - y.get()) > 0.5) {
        stopAnimations();
        x.set(nextX);
        y.set(nextY);
      }
    };
    const observer = new ResizeObserver(constrain);
    observer.observe(boundary);
    constrain();
    return () => { observer.disconnect(); stopAnimations(); };
  }, [boundary, x, y]);

  function reset() {
    onRaise(index);
    moveTo(0, 0);
  }

  function handleKey(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      reset();
      return;
    }
    const directions = { ArrowLeft: [-8, 0], ArrowRight: [8, 0], ArrowUp: [0, -8], ArrowDown: [0, 8] };
    const direction = directions[event.key];
    if (!direction) return;
    event.preventDefault();
    onRaise(index);
    moveTo(...boundedPosition(x.get() + direction[0], y.get() + direction[1]));
  }

  const [desktop, tablet, mobile] = logo.positions;
  const position = {
    '--logo-x': `${desktop[0]}%`, '--logo-y': `${desktop[1]}%`,
    '--tablet-x': `${tablet[0]}%`, '--tablet-y': `${tablet[1]}%`,
    '--mobile-x': `${mobile[0]}%`, '--mobile-y': `${mobile[1]}%`,
    x, y, zIndex: dragging ? 30 : hovered ? 25 : raised ? 20 : 2 + index % 3,
  };

  return (
    <motion.button ref={element} type="button" className={`signature-logo signature-logo-${index}`}
      style={position} drag dragConstraints={limits} dragElastic={0} dragMomentum={false}
      onDragStart={() => {
        stopAnimations();
        setDragging(true);
        onRaise(index);
        lastTap.current = 0;
        if (pointer.current) pointer.current.moved = true;
      }}
      onDragEnd={() => setDragging(false)}
      onHoverStart={() => setHovered(true)} onHoverEnd={() => setHovered(false)}
      onPointerDown={(event) => { pointer.current = { type: event.pointerType, moved: false }; onRaise(index); }}
      onPointerUp={() => {
        if (pointer.current?.type === 'touch' && !pointer.current.moved) {
          const now = performance.now();
          if (now - lastTap.current < 320) { reset(); lastTap.current = 0; }
          else lastTap.current = now;
        }
        pointer.current = null;
      }}
      onPointerCancel={() => { pointer.current = null; }}
      onDoubleClick={reset}
      onFocus={() => onRaise(index)} onKeyDown={handleKey}
      aria-label={`${logo.name}. Geser dengan tombol panah. Enter atau Space untuk kembali ke posisi awal.`}
      title={`${logo.name} — klik dua kali untuk mengatur ulang`}>
      <motion.span className="signature-logo-face"
        animate={reducedMotion ? { scale: 1, rotate: 0, y: 0 } : dragging
          ? { scale: 1.04, rotate: 0, y: 0 }
          : hovered ? { scale: 1.1, rotate: index % 2 ? 7 : -7, y: -4 }
            : { scale: 1, rotate: index % 2 ? 3 : -3, y: 0 }}
        transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 340, damping: 25, mass: 0.7 }}>
        <motion.img src={`${import.meta.env.BASE_URL}assets/footer-logos/${logo.file}.svg`} alt="" draggable="false"
          initial={false} animate={{ opacity: active || reducedMotion ? 1 : 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : index * 0.035 }} />
      </motion.span>
    </motion.button>
  );
}

export default function FloatingStickers({ active, reducedMotion, children }) {
  const [boundary, setBoundary] = useState(null);
  const [raised, setRaised] = useState(null);
  return (
    <div className="signature-stickers" ref={setBoundary} aria-label="Logo teknologi dan desain">
      {children}
      {logos.map((logo, index) => (
        <LogoSticker key={logo.file} logo={logo} index={index} boundary={boundary} raised={raised === index}
          onRaise={setRaised} active={active} reducedMotion={reducedMotion} />
      ))}
    </div>
  );
}
