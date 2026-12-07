'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef } from 'react';

import { motionTokens } from '@/components/motion/tokens';
import { completeRouteTransition, registerMotionNavigation } from '@/components/motion/TransitionLink';

export const PortfolioMotion = () => {
  const pathname = usePathname();
  const previous = useRef(pathname);
  const router = useRouter();

  useLayoutEffect(() => registerMotionNavigation((href, options) => router.push(href, options)), [router]);

  useLayoutEffect(() => {
    const changed = previous.current !== pathname;
    previous.current = pathname;
    if (completeRouteTransition(pathname) || !changed || !window.matchMedia?.(motionTokens.motionAllowed).matches)
      return;

    const animation = document.getElementById('main-content')?.animate?.(
      [
        { opacity: 0.65, transform: 'translateY(7px)' },
        { opacity: 1, transform: 'none' },
      ],
      { duration: motionTokens.duration.standard * 1000, easing: `cubic-bezier(${motionTokens.ease.out.join(',')})` },
    );
    const preference = window.matchMedia(motionTokens.motionAllowed);
    const stop = () => animation?.cancel();
    preference.addEventListener('change', stop);
    return () => {
      preference.removeEventListener('change', stop);
      stop();
    };
  }, [pathname]);

  useEffect(() => {
    if (!window.matchMedia) return;
    const preference = window.matchMedia(motionTokens.motionAllowed);
    const desktop = window.matchMedia(motionTokens.desktopPointer);
    let cleanup: (() => void) | undefined;
    let generation = 0;

    const syncMotion = async () => {
      const currentGeneration = ++generation;
      cleanup?.();
      cleanup = undefined;
      if (!preference.matches) return;

      try {
        const { startPortfolioMotion } = await import('./startPortfolioMotion');
        if (currentGeneration === generation) cleanup = startPortfolioMotion();
      } catch {
        // Server-rendered content remains visible if the animation chunk fails.
      }
    };

    let stopPointer: (() => void) | undefined;
    let pointerGeneration = 0;
    const syncPointer = () => {
      const current = ++pointerGeneration;
      stopPointer?.();
      stopPointer = undefined;
      if (!preference.matches || !desktop.matches) return;
      const main = document.getElementById('main-content');
      if (!main) return;
      void import('@/components/motion/startPointerEffects')
        .then(({ startPointerEffects }) => {
          if (current === pointerGeneration) stopPointer = startPointerEffects(main);
        })
        .catch(() => {});
    };

    preference.addEventListener('change', syncMotion);
    preference.addEventListener('change', syncPointer);
    desktop.addEventListener('change', syncPointer);
    void syncMotion();
    syncPointer();

    return () => {
      generation++;
      pointerGeneration++;
      preference.removeEventListener('change', syncMotion);
      preference.removeEventListener('change', syncPointer);
      desktop.removeEventListener('change', syncPointer);
      cleanup?.();
      stopPointer?.();
    };
  }, [pathname]);

  return null;
};
