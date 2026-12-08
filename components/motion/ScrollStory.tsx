'use client';

import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { motionTokens } from './tokens';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const { duration, ease } = motionTokens;
const curve = (position: number) => {
  // Solve the x coordinate before sampling y on the shared CSS bezier curve.
  const [x1, y1, x2, y2] = ease.out;
  const cubic = (t: number, a: number, b: number) => 3 * (1 - t) ** 2 * t * a + 3 * (1 - t) * t ** 2 * b + t ** 3;
  let low = 0;
  let high = 1;
  for (let i = 0; i < 10; i++) {
    const middle = (low + high) / 2;
    if (cubic(middle, x1, x2) < position) low = middle;
    else high = middle;
  }
  return cubic((low + high) / 2, y1, y2);
};

export const ScrollStory = ({ root, kind }: { root: HTMLElement; kind: 'architecture' | 'experience' }) => {
  useGSAP(
    () => {
      if (kind === 'architecture') {
        const line = root.querySelector('[data-architecture-line]');
        const nodes = root.querySelectorAll('[data-architecture-node]');
        if (!line) return;
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: root, start: 'top 82%', once: true },
          defaults: { ease: curve },
        });
        timeline.fromTo(line, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: duration.large });
        timeline.fromTo(
          nodes,
          { scale: 1 },
          {
            scale: 1.1,
            duration: duration.micro,
            repeat: 1,
            yoyo: true,
            stagger: duration.large / Math.max(nodes.length, 1),
          },
          0.12,
        );
        return;
      }

      const progress = root.querySelector('[data-experience-progress]');
      if (progress) {
        gsap.fromTo(
          progress,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: { trigger: root, start: 'top center', end: 'bottom center', scrub: true },
          },
        );
      }
      root.querySelectorAll('[data-experience-role]').forEach((role) => {
        gsap.fromTo(
          role,
          { y: 16, opacity: 0.72 },
          {
            y: 0,
            opacity: 1,
            duration: duration.standard,
            ease: curve,
            immediateRender: false,
            scrollTrigger: { trigger: role, start: 'top 87%', once: true },
          },
        );
      });
    },
    { scope: root, dependencies: [root, kind], revertOnUpdate: true },
  );
  return null;
};
