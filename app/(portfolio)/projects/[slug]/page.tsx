import { notFound, permanentRedirect } from 'next/navigation';

import { getWorkProject } from '@/content/projects';

export default async function LegacyProject({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (!getWorkProject(slug)) notFound();
  permanentRedirect(`/work/${slug}`);
}
