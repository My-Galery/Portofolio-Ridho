export const ease = [0.22, 1, 0.36, 1];
export const smooth = [0.65, 0, 0.35, 1];
export const morphEase = [0.4, 0, 0.2, 1];
export const openingDuration = 7000;

export const timeline = [
  { at: 0, scene: 'hello', tone: 'light' },
  { at: 1000, scene: 'greeting', tone: 'dark' },
  { at: 2100, scene: 'portfolio', tone: 'light' },
  { at: 2530, scene: 'portfolioFull', tone: 'light' },
  { at: 3500, scene: 'identity', tone: 'dark' },
  { at: 5300, scene: 'morph', tone: 'light' },
];

export const reveal = {
  hidden: ({ x = '0%', y = '105%', fromScale = 1 } = {}) => ({
    x, y, scale: fromScale, opacity: 0,
  }),
  visible: ({ delay = 0 } = {}) => ({
    x: '0%', y: '0%', scale: 1, opacity: 1,
    transition: { duration: 0.4, delay, ease },
  }),
  exit: { y: '-100%', opacity: 0, transition: { duration: 0.24, ease: smooth } },
};

export const identityWords = [
  { text: 'AHMAD', y: '105%', x: '0%', delay: 0 },
  { text: 'RIDHO', y: '-105%', x: '-4%', delay: 0.26 },
  { text: 'AGUSTIAN', y: '105%', x: '4%', delay: 0.52 },
];

export const sceneEntrance = {
  opacity: 0, y: '7%', scale: 0.985,
};
export const sceneRest = {
  opacity: 1, y: '0%', scale: 1,
  transition: { duration: 0.38, ease },
};
export const sceneExit = {
  opacity: 0, y: '-8%', scale: 1.015,
  transition: { duration: 0.26, ease: smooth },
};
export const identityRest = {
  opacity: 1, y: ['4%', '0%', '0%'], scale: [0.985, 1.008, 1],
  transition: { duration: 1.1, times: [0, 0.6, 1], ease },
};
