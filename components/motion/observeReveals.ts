import { inView } from 'motion';

import { motionTokens } from './tokens';

import type { animate } from 'motion/mini';

export const observeReveals = (main: HTMLElement, play: typeof animate) => {
  const reveal = (element: Element, delay = 0) => {
    const mask = element.querySelector(':scope > [data-reveal-mask]');
    play(
      mask ?? element,
      { transform: [`translateY(${mask ? 24 : 14}px)`, 'none'], opacity: [0.65, 1] },
      { duration: motionTokens.duration.standard, delay, ease: motionTokens.ease.out },
    );
  };

  return inView(
    main.querySelectorAll('h2:not([data-project-part]), [data-motion-reveal], [data-motion-stagger]'),
    (element) => {
      if (element.matches('[data-motion-stagger], [data-motion-reveal="stagger"]')) {
        Array.from(element.children).forEach((child, index) => {
          reveal(child, Math.min(index * motionTokens.stagger.item, motionTokens.stagger.maximum));
        });
      } else {
        reveal(element);
      }
    },
    { margin: motionTokens.viewportMargin },
  );
};
