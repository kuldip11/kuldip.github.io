import { notFound } from 'next/navigation';

import { CaseStudy } from '@/components/work/CaseStudy';
import { getWorkProject, workProjects } from '@/content/projects';
import { createStaticPageMetadata } from '@/lib/seo/createStaticPageMetadata';

import type { Metadata } from 'next';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => workProjects.map(({ slug }) => ({ slug }));
export const generateMetadata = async ({ params }: Props): Promise<Metadata> => {
  const project = getWorkProject((await params).slug);
  return project
    ? createStaticPageMetadata({
        title: `${project.name} — Frontend Case Study`,
        description: project.summary,
        path: `/work/${project.slug}`,
      })
    : {};
};

export default async function WorkPage({ params }: Props) {
  const project = getWorkProject((await params).slug);
  if (!project) notFound();
  return <CaseStudy project={project} />;
}
