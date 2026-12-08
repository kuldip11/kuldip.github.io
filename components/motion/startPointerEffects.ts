import { Controller } from '@react-spring/web';

import { motionTokens } from './tokens';

export const startPointerEffects = (main: HTMLElement) => {
  const cleanup = [...main.querySelectorAll<HTMLElement>('[data-magnetic-button]')].map((target) => {
    const content = target.querySelector<HTMLElement>('[data-magnetic-content]');
    if (!content) return () => {};
    const spring = new Controller({
      x: 0,
      y: 0,
      config: motionTokens.spring,
      onChange: ({ value }) => {
        content.style.transform = `translate3d(${value.x}px,${value.y}px,0)`;
      },
    });
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = target.getBoundingClientRect();
      void spring.start({
        x: (event.clientX - rect.left - rect.width / 2) * 0.14,
        y: (event.clientY - rect.top - rect.height / 2) * 0.19,
      });
    };
    const reset = () => {
      void spring.start({ x: 0, y: 0 });
    };
    target.addEventListener('pointermove', move);
    target.addEventListener('pointerleave', reset);
    return () => {
      target.removeEventListener('pointermove', move);
      target.removeEventListener('pointerleave', reset);
      spring.stop(true);
      content.style.removeProperty('transform');
    };
  });

  const cursor = document.createElement('span');
  cursor.className = 'portfolio-pointer';
  cursor.setAttribute('aria-hidden', 'true');
  document.body.append(cursor);
  const spring = new Controller({
    x: 0,
    y: 0,
    config: motionTokens.spring,
    onChange: ({ value }) => {
      cursor.style.transform = `translate3d(${value.x}px,${value.y}px,0)`;
    },
  });
  const hide = () => {
    cursor.style.opacity = '0';
  };
  const follow = (event: PointerEvent) => {
    const interactive = event.target instanceof Element && event.target.closest('main a, main button');
    if (event.pointerType !== 'mouse' || !interactive) {
      hide();
      return;
    }
    const immediate = cursor.style.opacity !== '1';
    cursor.style.opacity = '1';
    void spring.start({ x: event.clientX, y: event.clientY, immediate });
  };

  window.addEventListener('pointermove', follow, { passive: true });
  document.documentElement.addEventListener('pointerleave', hide);
  window.addEventListener('blur', hide);
  window.addEventListener('scroll', hide, { passive: true });
  return () => {
    cleanup.forEach((stop) => stop());
    window.removeEventListener('pointermove', follow);
    document.documentElement.removeEventListener('pointerleave', hide);
    window.removeEventListener('blur', hide);
    window.removeEventListener('scroll', hide);
    spring.stop(true);
    cursor.remove();
  };
};
