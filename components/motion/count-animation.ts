import { animate } from 'motion/react';

/** Load the numeric animation engine only when a proof statistic enters view. */
export const countTo = (element: HTMLSpanElement, number: number) => {
  const control = animate(0, number, {
    duration: 0.6,
    ease: 'easeOut',
    onUpdate: (current) => {
      element.textContent = String(Math.round(current));
    },
  });
  return () => control.stop();
};
