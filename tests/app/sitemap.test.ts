import { describe, expect, it } from 'vitest';

import sitemap from '@/app/sitemap';

describe('sitemap', () => {
  it('contains all public portfolio routes', () => {
    const urls = sitemap().map((item) => item.url);
    expect(urls.some((url) => url.endsWith('/work/kotak-811'))).toBe(true);
    expect(urls.some((url) => url.endsWith('/articles'))).toBe(true);
    expect(urls.some((url) => url.endsWith('/about'))).toBe(false);
    expect(urls.some((url) => url.endsWith('/resume'))).toBe(false);
  });
});
