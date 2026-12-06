import { describe, expect, it } from 'vitest';

import { seoCopy } from '@/constants/seo';

describe('SEO constants', () => {
  it('defines metadata for the four top-level pages and both case studies', () => {
    expect(Object.keys(seoCopy)).toEqual(['home', 'projects', 'articles', 'about', 'servora', 'tallylite']);
  });
});
