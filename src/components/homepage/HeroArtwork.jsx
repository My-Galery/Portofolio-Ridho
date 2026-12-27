export default function HeroArtwork() {
  return (
    <svg className="hero-artwork" viewBox="0 0 320 320" fill="none" aria-hidden="true">
      <g className="hero-artwork-orbit">
        <ellipse cx="160" cy="160" rx="151" ry="64" transform="rotate(-35 160 160)"
          stroke="currentColor" strokeWidth="2" />
        <ellipse cx="160" cy="160" rx="151" ry="64" transform="rotate(42 160 160)"
          stroke="currentColor" strokeWidth="2" />
      </g>
      <circle cx="168" cy="169" r="91" fill="var(--home-blue)" stroke="currentColor" strokeWidth="3" />
      <circle cx="158" cy="156" r="91" fill="var(--home-lime)" stroke="currentColor" strokeWidth="3" />
      <path className="hero-artwork-star" d="M158 91c8 38 24 54 64 65-40 9-56 26-64 65-10-39-26-56-65-65 39-11 55-27 65-65Z"
        fill="var(--home-ink)" />
      <circle cx="48" cy="220" r="9" fill="var(--home-coral)" stroke="currentColor" strokeWidth="2.5" />
      <circle cx="270" cy="86" r="6" fill="var(--home-ink)" />
    </svg>
  );
}
