'use client';

import Link from 'next/link';

import { motionTokens } from './tokens';

import type { ComponentProps } from 'react';

let pending: { pathname: string; complete: () => void; transition: ViewTransition } | undefined;

let navigate: ((href: string, options: { scroll?: boolean }) => void) | undefined;

export const registerMotionNavigation = (push: NonNullable<typeof navigate>) => {
  navigate = push;
  return () => {
    if (navigate === push) navigate = undefined;
  };
};

export const completeRouteTransition = (pathname: string) => {
  if (pending?.pathname !== pathname) return false;
  pending.complete();
  return true;
};

export const TransitionLink = ({
  href,
  ...props
}: Omit<ComponentProps<typeof Link>, 'href' | 'onNavigate'> & { href: string }) => {
  return (
    <Link
      {...props}
      href={href}
      onNavigate={(event) => {
        const push = navigate;
        if (!push || !document.startViewTransition || !window.matchMedia(motionTokens.motionAllowed).matches) return;

        const target = new URL(href, location.href);
        if (target.pathname === location.pathname || target.hash) return;
        event.preventDefault();
        pending?.transition.skipTransition();
        pending?.complete();

        const root = document.documentElement;
        root.dataset.routeTransition = '';
        let timer: ReturnType<typeof setTimeout>;
        let complete = () => {};
        const motion = window.matchMedia(motionTokens.motionAllowed);
        const transition = document.startViewTransition(
          () =>
            new Promise<void>((resolve) => {
              complete = () => {
                clearTimeout(timer);
                resolve();
              };
              timer = setTimeout(() => {
                transition.skipTransition();
                complete();
              }, 600);
              push(href, { scroll: props.scroll });
            }),
        );
        const cancelOnPreferenceChange = () => {
          if (!motion.matches) transition.skipTransition();
        };
        motion.addEventListener('change', cancelOnPreferenceChange);
        pending = { pathname: target.pathname, complete: () => complete(), transition };
        const clear = () => {
          motion.removeEventListener('change', cancelOnPreferenceChange);
          if (pending?.transition !== transition) return;
          pending = undefined;
          delete root.dataset.routeTransition;
        };
        void transition.finished.then(clear, clear);
        void transition.ready.catch(() => {});
      }}
    />
  );
};
