import { siteConfig } from '@/constants/site';

export const pageImageSize = { width: 1200, height: 630 } as const;

export const pageImagePath = (path: string) => `${path === '/' ? '' : path}/opengraph-image`;

export const pageImageMetadata = (path: string, title: string) => ({
  url: pageImagePath(path),
  ...pageImageSize,
  type: 'image/png',
  alt: `${title} · ${siteConfig.name}`,
});
