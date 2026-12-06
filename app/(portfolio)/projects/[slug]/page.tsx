import { notFound } from 'next/navigation';

import { ProjectCaseStudy as ProjectCaseStudyContent } from '@/components/projects/case-study/ProjectCaseStudy';
import { getProjectBySlug } from '@/lib/projects/getProjectBySlug';
import { getProjectStaticParams } from '@/lib/projects/getProjectStaticParams';
import { createProjectMetadata } from '@/lib/seo/createProjectMetadata';

import type { Metadata } from 'next';

type Params = Promise<{ slug: string }>;

export const dynamicParams = false;

export const generateStaticParams = () => getProjectStaticParams();

export const generateMetadata = async ({ params }: { params: Params }): Promise<Metadata> => {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  return project ? createProjectMetadata(project) : {};
};

const ProjectCaseStudy = async ({ params }: { params: Params }) => {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) notFound();

  return (
    <>
      <ProjectCaseStudyContent project={project} />
    </>
  );
};

export default ProjectCaseStudy;
