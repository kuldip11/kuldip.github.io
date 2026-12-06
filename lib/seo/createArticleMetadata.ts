import { ROUTES } from '@/constants/routes';
import { siteConfig } from '@/constants/site';
import type { ArticleDefinition } from '@/types/article.types';

import { pageImageMetadata } from './pageImage';

import type { Metadata } from 'next';

export const createArticleMetadata = (article: ArticleDefinition): Metadata => {
  const path = ROUTES.article(article.slug);
  const image = pageImageMetadata(path, article.title);

  return {
    title: article.title,
    description: article.description,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      siteName: siteConfig.name,
      url: path,
      title: article.title,
      description: article.description,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      authors: [siteConfig.name],
      images: [image],
    },
    twitter: {
      card: 'summary_large_image',
      title: article.title,
      description: article.description,
      images: [image],
    },
  };
};
