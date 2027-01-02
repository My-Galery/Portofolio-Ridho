import { motion, useTransform } from 'framer-motion';
import { previewMock } from '../../data/previewMock.js';
import { siteContent } from '../../data/siteContent.js';
import CoverPlayer from './CoverPlayer.jsx';

const kinds = ['cv-certificates', 'cv-works', 'cv-cv'];

// Muncul bertahap di antara progress "start" dan "start + 0.07".
function Panel({ p, start, x = 0, y = 40, className, children }) {
  const range = [0, start, start + 0.07, 1];
  const opacity = useTransform(p, range, [0, 0, 1, 1]);
  const moveX = useTransform(p, range, [x, x, 0, 0]);
  const moveY = useTransform(p, range, [y, y, 0, 0]);
  // Kendali tak terlihat tidak boleh bisa diklik atau difokus.
  const visibility = useTransform(opacity, (v) => (v > 0.05 ? 'inherit' : 'hidden'));
  return <motion.div className={className} style={{ opacity, visibility, x: moveX, y: moveY }}>{children}</motion.div>;
}

export default function PreviewMock({ p }) {
  const { projects, stats } = previewMock;
  return (
    <>
      <p className="cv-mast display-name">{siteContent.portfolio.title}</p>
      <Panel p={p} start={0.17} className="cv-projects">
        <strong>{projects.value.padStart(2, '0')}</strong><span>{projects.label}</span>
      </Panel>
      {stats.map((stat, i) => (
        <Panel key={stat.label} p={p} start={0.2 + i * 0.03} className={kinds[i]}>
          <strong>{i < 2 ? stat.value.padStart(2, '0') : stat.value}</strong><span>{stat.label}</span>
        </Panel>
      ))}
      <Panel p={p} start={0.3} x={80} y={0} className="cv-player">
        <CoverPlayer />
      </Panel>
    </>
  );
}
