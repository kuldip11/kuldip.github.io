import { describe, expect, it } from 'vitest';

import config from '@/next.config';

describe('legacy route redirects', () => {
  it('keeps former public URLs reachable without indexing duplicate pages', async () => {
    expect(await config.redirects!()).toEqual([
      { source: '/about', destination: '/', permanent: true },
      { source: '/resume', destination: '/resume.pdf', permanent: true },
      { source: '/projects', destination: '/#work', permanent: true },
      { source: '/projects/:slug', destination: '/work/:slug', permanent: true },
    ]);
  });
});
