export const ease = [0.22, 1, 0.36, 1];
export const smooth = [0.65, 0, 0.35, 1];

export const timeline = [
  { at: 0, scene: 'hello', tone: 'light' },
  { at: 800, scene: 'greeting', tone: 'dark' },
  { at: 1800, scene: 'portfolio', tone: 'light' },
  { at: 2350, scene: 'portfolioFull', tone: 'light' },
  { at: 3700, scene: 'identity', tone: 'dark' },
  { at: 4250, scene: 'identityFull', tone: 'dark' },
  { at: 4800, scene: 'morph', tone: 'light' },
];

export const reveal = {
  hidden: { y: '110%', opacity: 0 },
  visible: { y: '0%', opacity: 1, transition: { duration: 0.42, ease } },
  exit: { y: '-105%', opacity: 0, transition: { duration: 0.2, ease: smooth } },
};
