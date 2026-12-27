import AboutContent from '../components/about/AboutContent.jsx';
import AboutPortrait from '../components/about/AboutPortrait.jsx';
import '../styles/about.css';

export default function About() {
  return (
    <section id="introduction" className="about-section" aria-labelledby="about-heading">
      <div className="about-grid">
        <AboutContent />
        <AboutPortrait />
      </div>
    </section>
  );
}
