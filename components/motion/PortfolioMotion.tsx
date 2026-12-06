'use client';

import { LazyMotion, m, MotionConfig, useAnimateMini, useInView, useReducedMotion } from 'motion/react';
import { usePathname } from 'next/navigation';
import { useEffect, useRef } from 'react';

import type { ReactNode } from 'react';

const loadFeatures = () => import('./motion-features').then((module) => module.default);
const entranceEase = [0.16, 1, 0.3, 1] as const;
const markVisible = (entry: IntersectionObserverEntry | null) => entry?.target.setAttribute('data-in-view', 'true');

export const PortfolioMotion = ({ children }: { children: ReactNode }) => (
  <LazyMotion features={loadFeatures} strict>
    <MotionConfig reducedMotion="user" transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </MotionConfig>
  </LazyMotion>
);

// Initial server output stays visible. The keyframes start only when in view,
// so slow JS and disabled JS never leave a blank section or delayed LCP text.
export const Reveal = ({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) => {
  const reduced = useReducedMotion();
  return (
    <m.div
      className={`motion-reveal ${className}`}
      initial={false}
      whileInView={reduced ? undefined : { opacity: [0.5, 1], y: [26, 0] }}
      viewport={{ once: true, amount: 0.3 }}
      onViewportEnter={markVisible}
      transition={{ duration: 0.55, delay, ease: entranceEase }}
    >
      {children}
    </m.div>
  );
};

export const MotionCard = ({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) => {
  const reduced = useReducedMotion();
  return (
    <m.article
      className={`motion-card ${className}`}
      initial={false}
      whileInView={reduced ? undefined : { opacity: [0.85, 1] }}
      viewport={{ once: true, amount: 0.3 }}
      onViewportEnter={markVisible}
      transition={{ duration: 0.35, delay, ease: entranceEase }}
    >
      {children}
    </m.article>
  );
};

export const FloatingChip = ({ children, index }: { children: ReactNode; index: number }) => {
  const reduced = useReducedMotion();
  return (
    <m.span
      className={`hero-proof-chip hero-proof-chip-${index + 1}`}
      initial={false}
      animate={
        reduced
          ? { y: 0, rotate: 0, opacity: 1 }
          : { y: [12, 0, -4, 0, -3, 0], rotate: [index % 2 ? 3 : -3, 0], opacity: [0.65, 1] }
      }
      transition={{
        duration: reduced ? 0 : 0.6,
        delay: reduced ? 0 : 0.12 + index * 0.1,
        ease: entranceEase,
        y: {
          duration: reduced ? 0 : 3.8,
          times: [0, 0.16, 0.35, 0.55, 0.78, 1],
          ease: 'easeInOut',
          delay: reduced ? 0 : 0.12 + index * 0.1,
        },
      }}
    >
      <span className="proof-chip-label">{children}</span>
    </m.span>
  );
};

export const CountUp = ({ value }: { value: string }) => {
  const ref = useRef<HTMLElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduced = useReducedMotion();
  const number = Number.parseInt(value, 10);
  const suffix = value.replace(/^\d+/, '');
  useEffect(() => {
    const element = numberRef.current;
    if (!element || !Number.isFinite(number)) return;
    element.textContent = String(number);
    if (!inView || reduced) return;
    let cancelled = false;
    let stop: (() => void) | undefined;
    void import('./count-animation').then(({ countTo }) => {
      if (!cancelled) stop = countTo(element, number);
    });
    return () => {
      cancelled = true;
      stop?.();
      element.textContent = String(number);
    };
  }, [inView, reduced, number]);
  return (
    <strong ref={ref} className="count-value" aria-label={value}>
      <span aria-hidden="true">
        <span ref={numberRef}>{number}</span>
        {suffix}
      </span>
    </strong>
  );
};

export const PageTransition = ({ children }: { children: ReactNode }) => {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const previousPath = useRef(pathname);
  const [scope, animate] = useAnimateMini<HTMLDivElement>();
  useEffect(() => {
    const changed = previousPath.current !== pathname;
    previousPath.current = pathname;
    const element = scope.current;
    // Route choreography starts on client navigation, never on the first paint.
    if (!changed || reduced || !element) return;
    const control = animate(
      element,
      { opacity: [0.8, 1], transform: ['translateY(12px)', 'translateY(0px)'] },
      { duration: 0.28, ease: entranceEase },
    );
    return () => {
      control.stop();
      element.style.opacity = '1';
      element.style.transform = 'none';
    };
  }, [animate, pathname, reduced, scope]);
  return (
    <div ref={scope} key={pathname} className="page-transition">
      {children}
    </div>
  );
};
