import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { contactContent } from '../../data/contactContent.js';
import { musicContent } from '../../data/musicContent.js';
import { siteContent } from '../../data/siteContent.js';

const sections = ['introduction', 'experience', 'education'];
const { nav } = siteContent;

export function NavMenu() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('home');
  const root = useRef(null);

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
    return () => window.removeEventListener('scroll', update);
  }, []);

  useEffect(() => {
    if (!open) return;
    const outside = (e) => { if (!root.current.contains(e.target)) setOpen(false); };
    const escape = (e) => {
      if (e.key !== 'Escape') return;
      setOpen(false);
      root.current.querySelector('button').focus();
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => { document.removeEventListener('pointerdown', outside); document.removeEventListener('keydown', escape); };
  }, [open]);

  return (
    <nav aria-label="Navigasi utama">
      <a className="hero-nav-link" href="#home" aria-current={current === 'home' ? 'page' : undefined}>{nav.home}</a>
      <div className="nav-about" ref={root} onBlur={(e) => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
        <button type="button" className="hero-nav-link" data-active={sections.includes(current)} aria-expanded={open} onClick={() => setOpen(!open)}>
          {nav.about} <ChevronDown size={16} aria-hidden="true" />
        </button>
        {open && (
          <ul>
            {sections.map((id) => (
              <li key={id}><a href={`#${id}`} aria-current={current === id ? 'location' : undefined} onClick={() => setOpen(false)}>{nav[id]}</a></li>
            ))}
          </ul>
        )}
      </div>
      <a className="hero-nav-link" href="#portfolio" aria-current={current === 'portfolio' ? 'page' : undefined}>{nav.portfolio}</a>
      <a className="hero-nav-link" href="#music" aria-current={current === 'music' ? 'page' : undefined}>{musicContent.navLabel}</a>
      <a className="hero-nav-link" href="#contact" aria-current={current === 'contact' ? 'page' : undefined}>{contactContent.navLabel}</a>
    </nav>
  );
}

// Navbar yang muncul setelah header Home terlewati.
export function FloatingNav() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const update = () => setShow(window.scrollY > 110);
    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);
  if (!show) return null;
  return <div className="floating-nav"><a className="hero-brand" href="#home">{nav.brand}</a><NavMenu /></div>;
}
