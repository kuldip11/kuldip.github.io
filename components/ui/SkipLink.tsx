'use client';

import { ACCESSIBILITY_COPY } from '@/constants/ui/accessibility.constants';

export const SkipLink = () => (
  <a className="skip-link" href="#main-content" onClick={() => document.getElementById('main-content')?.focus()}>
    {ACCESSIBILITY_COPY.skipToContentLabel}
  </a>
);
