import { notFound } from 'next/navigation';

import { getProjectBySlug } from '@/lib/projects/getProjectBySlug';
import { projectSeo } from '@/lib/seo/createProjectMetadata';
import { renderPageImage } from '@/lib/seo/renderPageImage';

export const contentType = 'image/png';

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return renderPageImage(projectSeo(project).title);
}
