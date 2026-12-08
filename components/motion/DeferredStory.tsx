'use client';

import { useEffect, useRef, useState } from 'react';

import { motionTokens } from './tokens';

import type { ComponentType } from 'react';

export const DeferredStory = ({ kind }: { kind: 'architecture' | 'experience' }) => {
  const marker = useRef<HTMLSpanElement>(null);
  const [scene, setScene] = useState<{
    Component: ComponentType<{ root: HTMLElement; kind: typeof kind }>;
    root: HTMLElement;
  }>();

  useEffect(() => {
    const root = marker.current?.closest<HTMLElement>('[data-scroll-story]');
    if (!root || !window.matchMedia || !window.IntersectionObserver) return;
    const preference = window.matchMedia(
      kind === 'experience'
        ? `${motionTokens.motionAllowed} and (min-width: 1024px) and (min-height: 720px)`
        : motionTokens.motionAllowed,
    );
    let generation = 0;
    let observer: IntersectionObserver | undefined;
    const sync = () => {
      observer?.disconnect();
      const current = ++generation;
      if (!preference.matches) {
        setScene(undefined);
        return;
      }
      observer = new IntersectionObserver(
        ([entry]) => {
          if (!entry?.isIntersecting) return;
          observer?.disconnect();
          void import('./ScrollStory')
            .then(({ ScrollStory }) => {
              if (generation === current) setScene({ Component: ScrollStory, root });
            })
            .catch(() => {});
        },
        { rootMargin: '160px 0px' },
      );
      observer.observe(root);
    };
    sync();
    preference.addEventListener('change', sync);
    return () => {
      generation++;
      observer?.disconnect();
      preference.removeEventListener('change', sync);
    };
  }, [kind]);

  return (
    <>
      <span ref={marker} hidden />
      {scene ? <scene.Component root={scene.root} kind={kind} /> : null}
    </>
  );
};
