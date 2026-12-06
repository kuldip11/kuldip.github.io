import Image from 'next/image';

import { PageContainer, Section, SurfaceCard, TextLink } from '@/components/ui';
import { HOME_PROJECTS } from '@/constants/pages/home.constants';
import { ROUTES } from '@/constants/routes';
import { getProjectBySlug } from '@/lib/projects/getProjectBySlug';

const ProjectDiagram = ({ stages }: { stages: readonly string[] }) => (
  <ol className="m-0 grid min-h-52 list-none content-center gap-0 bg-primary-soft px-4 py-4 text-center text-xs font-semibold text-foreground">
    {stages.map((stage, index) => (
      <li className="grid justify-items-center" key={stage}>
        {index > 0 && (
          <svg
            aria-hidden="true"
            viewBox="0 0 16 16"
            className="size-4 text-primary"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
          >
            <path d="M8 0v13m-4-4 4 4 4-4" />
          </svg>
        )}
        <span className="rounded-lg border border-primary-muted bg-surface px-3 py-1.5">{stage}</span>
      </li>
    ))}
  </ol>
);

export const FeaturedWork = () => (
  <Section id="work" className="border-y border-border bg-surface-muted" aria-labelledby="featured-heading">
    <PageContainer>
      <h2 id="featured-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
        Featured projects
      </h2>
      <div className="mt-7 grid gap-5 lg:grid-cols-3">
        {HOME_PROJECTS.map((project) => {
          const caseStudy = getProjectBySlug(project.slug);
          return (
            <SurfaceCard className="flex min-w-0 flex-col overflow-hidden" key={project.slug}>
              {'diagram' in project ? (
                <ProjectDiagram stages={project.diagram} />
              ) : (
                <Image
                  src="/images/projects/servora/01-servora-admin-tables-qr.png"
                  alt="Servora Admin POS tables screen with a table-scoped customer QR code"
                  width={1600}
                  height={830}
                  sizes="(max-width: 640px) calc(100vw - 40px), (max-width: 1023px) calc(100vw - 64px), 390px"
                  className="h-52 w-full bg-primary-soft object-contain"
                />
              )}
              <div className="flex flex-1 flex-col border-t border-border p-5 sm:p-6">
                <h3 className="text-xl font-semibold tracking-tight">{project.title}</h3>
                <p className="mt-2 text-sm leading-6 text-foreground-secondary">{project.description}</p>
                <dl className="mt-5 grid gap-3 text-sm leading-6 text-foreground-secondary">
                  <div>
                    <dt className="font-semibold text-foreground">Role</dt>
                    <dd>{project.role}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground">Outcome</dt>
                    <dd>{project.outcome}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-foreground">Stack</dt>
                    <dd>{project.stack}</dd>
                  </div>
                </dl>
                <div className="mt-auto pt-4">
                  <TextLink href={caseStudy ? ROUTES.project(project.slug) : ROUTES.projects}>
                    {caseStudy ? project.link : 'See all projects'}
                  </TextLink>
                </div>
              </div>
            </SurfaceCard>
          );
        })}
      </div>
      <TextLink className="mt-5" href={ROUTES.projects}>
        See all projects
      </TextLink>
    </PageContainer>
  </Section>
);
