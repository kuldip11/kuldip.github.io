import { siteConfig } from '@/constants/site';

import { pageImageMetadata } from './pageImage';

import type { Metadata } from 'next';

type StaticPageMetadataOptions = Readonly<{
  title: string;
  description: string;
  path: string;
  type?: 'website' | 'profile';
  imageTitle?: string;
}>;

export const createStaticPageMetadata = ({
  title,
  description,
  path,
  type = 'website',
  imageTitle,
}: StaticPageMetadataOptions): Metadata => {
  const image = pageImageMetadata(path, imageTitle ?? title);

  return {
    title: imageTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      url: path,
      siteName: siteConfig.name,
      title,
      description,
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
  };
};
