import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import React from 'react';
import { afterEach, vi } from 'vitest';

// Browser-only APIs used by the real Motion components. Browser tests cover
// animation/reduced-motion behavior; component tests use deterministic visibility.
if (typeof window !== 'undefined') {
  window.matchMedia = (query: string) => ({
    matches: query.includes('prefers-reduced-motion'),
    media: query,
    onchange: null,
    addListener() {},
    removeListener() {},
    addEventListener() {},
    removeEventListener() {},
    dispatchEvent() {
      return true;
    },
  });
  class VisibleObserver {
    constructor(private callback: IntersectionObserverCallback) {}
    observe(target: Element) {
      this.callback(
        [{ isIntersecting: true, target, intersectionRatio: 1 } as IntersectionObserverEntry],
        this as unknown as IntersectionObserver,
      );
    }
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return [];
    }
    root = null;
    rootMargin = '';
    thresholds = [0];
  }
  vi.stubGlobal('IntersectionObserver', VisibleObserver);
}

vi.mock('next/font/local', () => ({ default: () => ({ variable: 'local-font-variable', className: 'local-font' }) }));

afterEach(() => {
  cleanup();
});

vi.mock('next/image', () => ({
  default: ({
    fill,
    priority,
    blurDataURL,
    ...props
  }: React.ImgHTMLAttributes<HTMLImageElement> & {
    fill?: boolean;
    priority?: boolean;
    blurDataURL?: string;
  }) => {
    void fill;
    void priority;
    void blurDataURL;

    return React.createElement('img', props);
  },
}));
