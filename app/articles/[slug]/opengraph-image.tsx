import { notFound } from 'next/navigation';

import { FEATURE_FLAGS } from '@/constants/config/feature-flags.constants';
import { getArticleBySlug } from '@/lib/articles/getArticleBySlug';
import { renderPageImage } from '@/lib/seo/renderPageImage';

export const contentType = 'image/png';

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  if (!FEATURE_FLAGS.articles) notFound();
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  return renderPageImage(article.title);
}
