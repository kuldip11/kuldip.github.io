'use client';

import { useAnimateMini, useInView, useReducedMotion } from 'motion/react';
import { useEffect } from 'react';

import type { ReactNode } from 'react';

/** One observer per SVG; static server-rendered nodes do not each hydrate a motion component. */
export const DiagramMotion = ({ children }: { children: ReactNode }) => {
  const [scope, animate] = useAnimateMini<HTMLDivElement>();
  const visible = useInView(scope, { once: true, amount: 0.3 });
  const reduced = useReducedMotion();
  useEffect(() => {
    if (!visible || reduced || !scope.current) return;
    const paths = [...scope.current.querySelectorAll<SVGPathElement>('.diagram-connectors path')];
    const signals = [...scope.current.querySelectorAll<SVGPathElement>('.diagram-signals path')];
    const nodes = [...scope.current.querySelectorAll<SVGGElement>('.diagram-node')];
    const annotations = scope.current.querySelector<SVGGElement>('.diagram-annotations');
    const stageDelay = (element: Element) => Number(element.getAttribute('data-stage') ?? 0) * 0.09;
    const controls = [
      ...paths.map((path) =>
        animate(
          path,
          { strokeDashoffset: [1, 0], opacity: [0.3, 1] },
          { duration: 0.42, delay: stageDelay(path) + 0.05, ease: 'easeOut' },
        ),
      ),
      ...nodes.map((node) =>
        animate(
          node,
          { opacity: [0.3, 1], transform: ['translateY(7px)', 'translateY(0px)'] },
          { duration: 0.4, delay: stageDelay(node), ease: [0.16, 1, 0.3, 1] },
        ),
      ),
      ...signals.map((path) =>
        animate(
          path,
          { strokeDashoffset: [1, 0], opacity: [0, 0.9, 0] },
          { duration: 0.55, delay: stageDelay(path) + 0.25, ease: 'easeInOut' },
        ),
      ),
      ...(annotations ? [animate(annotations, { opacity: [0.45, 1] }, { duration: 0.35, delay: 0.4 })] : []),
    ];
    return () => {
      controls.forEach((control) => control.stop());
      // A preference change during the sequence must also restore the final state.
      paths.forEach((path) => {
        path.style.opacity = '1';
        path.style.strokeDashoffset = '0';
      });
      nodes.forEach((node) => {
        node.style.opacity = '1';
        node.style.transform = 'none';
      });
      signals.forEach((path) => {
        path.style.opacity = '0';
      });
      if (annotations) annotations.style.opacity = '1';
    };
  }, [animate, reduced, scope, visible]);
  return (
    <div ref={scope} className="diagram-animation">
      {children}
    </div>
  );
};
