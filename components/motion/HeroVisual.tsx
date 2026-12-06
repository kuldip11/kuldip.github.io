'use client';

import { m, useMotionValue, useReducedMotion, useSpring } from 'motion/react';
import { useEffect, useRef } from 'react';

import type { PointerEvent, ReactNode } from 'react';

const spring = { stiffness: 160, damping: 24, mass: 0.6 };

/** Pointer-only depth: the portrait's initial paint is never animated or hidden. */
export const HeroVisual = ({ children }: { children: ReactNode }) => {
  const reduced = useReducedMotion();
  const bounds = useRef<DOMRect | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, spring);
  const rotateY = useSpring(y, spring);
  const reset = () => {
    x.set(0);
    y.set(0);
    bounds.current = null;
  };
  useEffect(() => {
    if (reduced) {
      rotateX.jump(0);
      rotateY.jump(0);
    }
  }, [reduced, rotateX, rotateY]);
  const move = (event: PointerEvent<HTMLDivElement>) => {
    if (reduced !== false || event.pointerType !== 'mouse') return;
    const rect = bounds.current ?? event.currentTarget.getBoundingClientRect();
    bounds.current = rect;
    const horizontal = Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5));
    const vertical = Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5));
    x.set(-vertical * 5);
    y.set(horizontal * 7);
  };
  return (
    <m.div
      className="hero-visual"
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onPointerEnter={(event) => {
        if (!reduced && event.pointerType === 'mouse') bounds.current = event.currentTarget.getBoundingClientRect();
      }}
      onPointerMove={move}
      onPointerLeave={reset}
      onPointerCancel={reset}
    >
      {children}
    </m.div>
  );
};
