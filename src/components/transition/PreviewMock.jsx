import { motion, useTransform } from 'framer-motion';
import { Award, Code2, FileText, Music2, Palette, Play, SkipBack, SkipForward } from 'lucide-react';
import { previewMock } from '../../data/previewMock.js';

const icons = [Award, Palette, FileText];

// Muncul bertahap di antara progress "start" dan "start + 0.07".
function Panel({ p, start, x = 0, y = 40, className, children }) {
  const range = [0, start, start + 0.07, 1];
  const opacity = useTransform(p, range, [0, 0, 1, 1]);
  const moveX = useTransform(p, range, [x, x, 0, 0]);
  const moveY = useTransform(p, range, [y, y, 0, 0]);
  return <motion.div className={className} style={{ opacity, x: moveX, y: moveY }}>{children}</motion.div>;
}

export default function PreviewMock({ p }) {
  const { projects, stats, player } = previewMock;
  return (
    <>
      <div className="pm-bar"><i /><i /><i /></div>
      <Panel p={p} start={0.17} className="pm-projects">
        <Code2 /><p><strong>{projects.value}</strong> {projects.label}</p>
      </Panel>
      {stats.map((stat, i) => {
        const Icon = icons[i];
        return (
          <Panel key={stat.label} p={p} start={0.2 + i * 0.03} className="pm-stat">
            <Icon /><p><strong>{stat.value}</strong>{stat.label}</p>
          </Panel>
        );
      })}
      <Panel p={p} start={0.3} x={80} y={0} className="pm-player">
        <div className="pm-now">
          <span className="pm-cover"><Music2 /></span>
          <p><small>{player.badge}</small><strong>{player.title}</strong>{player.artist}</p>
        </div>
        <div className="pm-controls"><SkipBack /><span><Play /></span><SkipForward /></div>
        <ol>{player.tracks.map((track, i) => <li key={i}><span>{track.title}<small>{track.artist}</small></span>{track.duration || '–:––'}</li>)}</ol>
      </Panel>
    </>
  );
}
