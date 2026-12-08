import { DeferredStory } from '@/components/motion/DeferredStory';
import { AppIcon } from '@/components/portfolio/AppIcon';
import { PROJECT_DETAIL_CONTENT } from '@/constants/pages/projects.constants';
import type { ProjectCaseStudyDefinition } from '@/types/project.types';

export const ProjectArchitecture = ({ caseStudy }: { caseStudy: ProjectCaseStudyDefinition }) => (
  <section
    className="scroll-mt-32 border-y border-border bg-surface-muted py-16 sm:py-20"
    id="architecture"
    data-scroll-story=""
  >
    <DeferredStory kind="architecture" />
    <div className="grid gap-10 lg:grid-cols-[.72fr_1.28fr] lg:items-start lg:gap-16">
      <div>
        <p className="text-[12px] font-bold tracking-[.14em] text-secondary uppercase">
          {PROJECT_DETAIL_CONTENT.architectureTitle}
        </p>
        <h2 className="mt-3 text-[clamp(1.75rem,3vw,2.625rem)] leading-[1.03] font-semibold tracking-[-.05em] text-foreground">
          {caseStudy.architectureTitle}
        </h2>
        <p className="mt-5 text-[15px] leading-[1.75] text-foreground-secondary">{caseStudy.architectureCopy}</p>
      </div>
      <div className="relative">
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-6 left-[23px] h-[calc(100%-48px)] w-0.5 overflow-visible text-primary-muted"
          viewBox="0 0 2 100"
          preserveAspectRatio="none"
        >
          <path
            d="M 1 0 V 100"
            pathLength="1"
            strokeDasharray="1"
            stroke="currentColor"
            vectorEffect="non-scaling-stroke"
            data-architecture-line=""
          />
        </svg>
        <ol className="relative m-0 grid list-none gap-3 p-0">
          {caseStudy.architecture.map((node, index) => (
            <li className="relative grid grid-cols-[48px_1fr] items-center gap-4" key={node.label}>
              <span
                data-architecture-node=""
                title={node.label}
                className="grid size-12 place-items-center rounded-2xl border border-border bg-surface text-primary shadow-card"
              >
                <AppIcon
                  name={index === caseStudy.architecture.length - 1 ? 'cloud' : index === 0 ? 'apps' : 'architecture'}
                  className="size-5"
                />
              </span>
              <div className="rounded-[18px] border border-border bg-surface p-4">
                <strong className="text-[14px] font-semibold text-foreground">{node.label}</strong>
                <span className="mt-1 block text-[12px] leading-[1.6] text-foreground-muted">{node.detail}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);
