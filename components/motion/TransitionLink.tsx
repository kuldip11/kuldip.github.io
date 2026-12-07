'use client';

import Link from 'next/link';

import { motionTokens } from './tokens';

import type { ComponentProps } from 'react';

let pending: { pathname: string; complete: () => void; transition: ViewTransition } | undefined;

type MotionNavigation = {
  push: (href: string, options: { scroll?: boolean }) => void;
  prefetch: (href: string) => void;
};

let navigation: MotionNavigation | undefined;

export const registerMotionNavigation = (router: MotionNavigation) => {
  navigation = router;
  return () => {
    if (navigation === router) navigation = undefined;
  };
};

export const completeRouteTransition = (pathname: string) => {
  if (pending?.pathname !== pathname) return false;
  pending.complete();
  return true;
};

export const TransitionLink = ({
  href,
  onMouseEnter,
  onFocus,
  prefetch = false,
  ...props
}: Omit<ComponentProps<typeof Link>, 'href' | 'onNavigate'> & { href: string }) => {
  const warmRoute = () => {
    const target = new URL(href, location.href);
    if (
      prefetch === false &&
      target.origin === location.origin &&
      target.pathname !== location.pathname &&
      !target.hash
    ) {
      navigation?.prefetch(href);
    }
  };

  return (
    <Link
      {...props}
      href={href}
      prefetch={prefetch}
      onMouseEnter={(event) => {
        onMouseEnter?.(event);
        if (!event.defaultPrevented) warmRoute();
      }}
      onFocus={(event) => {
        onFocus?.(event);
        if (!event.defaultPrevented) warmRoute();
      }}
      onNavigate={(event) => {
        const router = navigation;
        if (!router || !document.startViewTransition || !window.matchMedia?.(motionTokens.motionAllowed).matches)
          return;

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
              router.push(href, { scroll: props.scroll });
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
