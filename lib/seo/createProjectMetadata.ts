import { ROUTES } from '@/constants/routes';
import { seoCopy } from '@/constants/seo';
import { siteConfig } from '@/constants/site';
import type { ProjectDefinition } from '@/types/project.types';

import { pageImageMetadata } from './pageImage';

import type { Metadata } from 'next';

export const projectSeo = (project: ProjectDefinition) => {
  if (project.slug === 'servora') return seoCopy.servora;
  if (project.slug === 'tallylite') return seoCopy.tallylite;
  return { title: project.seoTitle, description: project.summary };
};

export const createProjectMetadata = (project: ProjectDefinition): Metadata => {
  const { title, description } = projectSeo(project);
  const path = ROUTES.project(project.slug);
  const image = pageImageMetadata(path, title);

  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'article',
      url: path,
      siteName: siteConfig.name,
      title,
      description,
      publishedTime: project.publishedAt,
      modifiedTime: project.updatedAt,
      authors: [siteConfig.name],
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
