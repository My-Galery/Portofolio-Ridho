export const ease = [0.22, 1, 0.36, 1];
export const smooth = [0.65, 0, 0.35, 1];
export const morphEase = [0.4, 0, 0.2, 1];
export const openingDuration = 7800;
// These levels match --paper and --ink in the shared stylesheet.
export const paperLevel = 250;
export const inkLevel = 10;

export const timeline = [
  { at: 0, scene: 'hello', tone: 'light' },
  { at: 1000, scene: 'greeting', tone: 'dark' },
  { at: 2200, scene: 'greetingOut', tone: 'light' },
  { at: 2450, scene: 'portfolio', tone: 'light' },
  { at: 2700, scene: 'portfolioFull', tone: 'light' },
  { at: 3250, scene: 'portfolioFull', tone: 'dark' },
  { at: 3450, scene: 'portfolioOut', tone: 'dark' },
  { at: 3650, scene: 'identity', tone: 'dark' },
  { at: 5800, scene: 'morph', tone: 'light' },
];

export const reveal = {
  hidden: ({ x = '0%', y = '105%', fromScale = 1, solid = false } = {}) => ({
    x, y, scale: fromScale, opacity: solid ? 1 : 0,
  }),
  visible: ({ delay = 0 } = {}) => ({
    x: '0%', y: '0%', scale: 1, opacity: 1,
    transition: { duration: 0.4, delay, ease },
  }),
  exit: { y: '-100%', opacity: 0, transition: { duration: 0.24, ease: smooth } },
};

export const identityWords = [
  { text: 'AHMAD', y: '105%', x: '0%', delay: 0, solid: true },
  { text: 'RIDHO', y: '-105%', x: '-4%', delay: 0.32, solid: true },
  { text: 'AGUSTIAN', y: '105%', x: '4%', delay: 0.64, solid: true },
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
  transition: { duration: 0.2, ease: smooth },
};
export const identityEntrance = { opacity: 1, y: '4%', scale: 0.985 };
export const identityRest = {
  opacity: 1, y: ['4%', '0%', '0%'], scale: [0.985, 1.008, 1],
  transition: { duration: 1.1, times: [0, 0.6, 1], ease },
};
