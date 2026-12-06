import { describe, expect, it } from 'vitest';

import { seoCopy } from '@/constants/seo';

describe('SEO constants', () => {
  it('contains SEO copy for every top-level content page', () => {
    expect(Object.keys(seoCopy)).toEqual(['about', 'projects', 'articles', 'resume']);
  });
});
