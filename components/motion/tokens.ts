export const motionTokens = {
  duration: { micro: 0.18, standard: 0.4, large: 0.72 },
  ease: { out: [0.2, 0.75, 0.3, 1], inOut: [0.45, 0, 0.55, 1] },
  spring: { tension: 260, friction: 24 },
  stagger: { word: 0.045, item: 0.065, maximum: 0.28 },
  viewportMargin: '0px 0px -24px 0px',
  desktopPointer: '(hover: hover) and (pointer: fine) and (min-width: 768px)',
  motionAllowed: '(prefers-reduced-motion: no-preference)',
} as const;

export const motionCSS = {
  '--motion-micro': `${motionTokens.duration.micro}s`,
  '--motion-standard': `${motionTokens.duration.standard}s`,
  '--motion-large': `${motionTokens.duration.large}s`,
  '--motion-out': `cubic-bezier(${motionTokens.ease.out.join(',')})`,
  '--motion-in-out': `cubic-bezier(${motionTokens.ease.inOut.join(',')})`,
};
