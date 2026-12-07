import { animateSingleValue, inView, scroll } from 'motion';
import { animate } from 'motion/mini';

import { observeReveals } from '@/components/motion/observeReveals';
import { motionTokens } from '@/components/motion/tokens';

const {
  duration,
  ease: { out: ease },
  stagger,
} = motionTokens;

export const startPortfolioMotion = () => {
  const main = document.getElementById('main-content');
  if (!main) return;

  const animations = new Set<ReturnType<typeof animate>>();
  const play: typeof animate = (element, keyframes, options) => {
    const animation = animate(element, keyframes, options);
    animations.add(animation);
    void animation.then(() => animations.delete(animation));
    return animation;
  };

  main.querySelectorAll('[data-motion-entrance]').forEach((element) => {
    play(element, { transform: ['translateY(12px)', 'none'] }, { duration: duration.standard, ease });
  });
  if (window.scrollY < 80) {
    main.querySelectorAll('[data-hero-word]').forEach((word, index) => {
      play(
        word,
        { transform: ['translateY(105%)', 'none'], opacity: [0.25, 1] },
        {
          duration: duration.large,
          delay: Math.min(index * stagger.word, stagger.maximum),
          ease,
        },
      );
    });
  }
  const stopObserving = observeReveals(main, play);

  const background = main.querySelector('[data-hero-parallax]');
  const desktop = window.matchMedia(motionTokens.desktopPointer);
  let stopParallax: (() => void) | undefined;
  const syncParallax = () => {
    stopParallax?.();
    stopParallax = undefined;
    if (!background?.parentElement || !desktop.matches) return;

    const animation = animate(background, { transform: ['translateY(0)', 'translateY(40px)'] }, { ease: 'linear' });
    const unbind = scroll(animation, { target: background.parentElement });
    stopParallax = () => {
      // Motion detaches timelines by stopping them. Cancel first so it never
      // tries to commit styles on a route or header already hidden by navigation.
      animation.cancel();
      unbind();
    };
  };
  syncParallax();
  desktop.addEventListener('change', syncParallax);

  const counters = new Map<HTMLElement, { stop: () => void; value: string }>();
  const stopCounters = inView(main.querySelectorAll<HTMLElement>('[data-motion-count]'), (element) => {
    const visual = element.firstElementChild;
    const value = element.getAttribute('data-motion-count');
    if (!(visual instanceof HTMLElement) || !value) return;

    const end = Number.parseInt(value, 10);
    const suffix = value.replace(/^\d+/, '');
    const counter = animateSingleValue(Math.max(0, end - 24), end, {
      duration: duration.large,
      ease,
      onUpdate: (current) => {
        const next = `${Math.round(current)}${suffix}`;
        if (visual.textContent !== next) visual.textContent = next;
      },
    });
    counters.set(visual, { stop: () => counter.stop(), value });
    void counter.then(() => {
      visual.textContent = value;
      counters.delete(visual);
    });
  });

  const progress = document.querySelector<HTMLElement>('[data-motion-progress]');
  const progressAnimation =
    progress && animate(progress, { transform: ['scaleX(0)', 'scaleX(1)'] }, { ease: 'linear' });
  const stopProgress = progressAnimation && scroll(progressAnimation);

  return () => {
    stopObserving();
    stopParallax?.();
    desktop.removeEventListener('change', syncParallax);
    stopCounters();
    for (const [visual, counter] of counters) {
      counter.stop();
      visual.textContent = counter.value;
    }
    counters.clear();
    progressAnimation?.cancel();
    stopProgress?.();
    for (const animation of animations) animation.cancel();
    animations.clear();
  };
};
