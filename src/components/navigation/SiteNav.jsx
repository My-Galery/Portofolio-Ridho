import { useEffect, useId, useState } from 'react';
import { motion } from 'framer-motion';
import { BriefcaseBusiness, GraduationCap, House, Images, Mail, Music2, UserRound } from 'lucide-react';
import { contactContent } from '../../data/contactContent.js';
import { musicContent } from '../../data/musicContent.js';
import { siteContent } from '../../data/siteContent.js';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference.js';
import '../../styles/navigation.css';

const sections = ['introduction', 'experience', 'education'];
const { nav } = siteContent;
const items = [
  ['home', nav.home, House],
  ['introduction', nav.introduction, UserRound],
  ['experience', nav.experience, BriefcaseBusiness],
  ['education', nav.education, GraduationCap],
  ['portfolio', nav.portfolio, Images],
  ['music', musicContent.navLabel, Music2],
  ['contact', contactContent.navLabel, Mail],
];

export function NavMenu() {
  const [current, setCurrent] = useState('home');
  const [dismissed, setDismissed] = useState(false);
  const reducedMotion = useReducedMotionPreference();
  const indicator = useId();

  useEffect(() => {
    function update() {
      let next = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= window.innerHeight * 0.4) next = id;
      }
      // Navbar pindah ke Portfolio saat tulisan besar mulai tampil.
      const transition = document.getElementById('portfolio-transition')?.getBoundingClientRect();
      const portfolio = document.getElementById('portfolio')?.getBoundingClientRect();
      if ((transition && -transition.top >= (transition.height - window.innerHeight) * 0.66)
        || (portfolio && portfolio.top <= window.innerHeight * 0.4)) next = 'portfolio';
      if (document.getElementById('music')?.getBoundingClientRect().top <= window.innerHeight * 0.4) next = 'music';
      if (document.getElementById('contact')?.getBoundingClientRect().top <= window.innerHeight * 0.4) next = 'contact';
      setCurrent(next);
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <motion.nav layoutRoot className="dock" aria-label="Navigasi utama" data-dismissed={dismissed}
      onKeyDown={(e) => { if (e.key === 'Escape') setDismissed(true); }}
      onPointerLeave={() => setDismissed(false)} onBlur={() => setDismissed(false)}>
      {items.map(([id, label, Icon]) => {
        const active = current === id;
        return (
          <a key={id} className="dock-link" href={`#${id}`} aria-label={label}
            aria-current={active ? (id === 'home' ? 'page' : 'location') : undefined}>
            {active && (
              <motion.span className="dock-indicator" layoutId={indicator} aria-hidden="true"
                transition={reducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 420, damping: 34 }} />
            )}
            <Icon aria-hidden="true" />
            {active ? <span className="dock-label">{label}</span> : <span className="dock-tip" aria-hidden="true">{label}</span>}
          </a>
        );
      })}
    </motion.nav>
  );
}

// Dock mengambang muncul setelah dock di Home terlewati, agar tidak tampil ganda.
export function FloatingNav() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const update = () => {
      const dock = document.querySelector('#home .dock');
      setShow(Boolean(dock) && dock.getBoundingClientRect().bottom <= 0);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, []);
  if (!show) return null;
  return <div className="floating-dock"><NavMenu /></div>;
}
