import { AppIcon } from '@/components/portfolio/AppIcon';
import { PageContainer } from '@/components/ui';
import { experience } from '@/constants/data/experience.constants';
import { HOME_PAGE_CONTENT } from '@/constants/pages/home.constants';
import { RESUME_PAGE_CONTENT } from '@/constants/pages/resume.constants';

import styles from './LandingExperience.module.css';

const { education } = RESUME_PAGE_CONTENT;
const content = HOME_PAGE_CONTENT.experience;

export const LandingExperience = () => (
  <section
    aria-labelledby="experience-title"
    className="scroll-mt-24 border-t border-border bg-surface-muted py-20 sm:py-24"
    id="experience"
  >
    <PageContainer>
      <div className={styles.reveal}>
        <p className="flex items-center gap-3 text-[12px] font-bold tracking-[.12em] text-primary uppercase">
          <span aria-hidden="true" className="h-px w-8 bg-primary" />
          <span>
            <span aria-hidden="true">03 / </span>
            <span>{RESUME_PAGE_CONTENT.sections.experienceEyebrow}</span>
          </span>
        </p>
        <h2
          className="mt-5 text-[clamp(1.75rem,3vw,2.625rem)] leading-tight font-semibold tracking-[-.05em]"
          id="experience-title"
        >
          {content.title}
        </h2>
      </div>

      <div className={styles.timeline}>
        {experience.map(({ company, location, period, roles }) => (
          <article className={styles.job} key={company}>
            <div className={styles.jobHeading}>
              <span aria-hidden="true" className={styles.point} />
              <p className="text-sm text-foreground-secondary">{period}</p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">{company}</h3>
              <p className="mt-1 text-xs text-foreground-muted">{location}</p>
            </div>
            <div className={styles.reveal}>
              <ul className="space-y-2 text-[15px]">
                {roles.map(({ title, period: rolePeriod }, index) => (
                  <li className={index === 0 ? 'font-semibold' : 'text-foreground-secondary'} key={title}>
                    {title} · {rolePeriod}
                  </li>
                ))}
              </ul>
              <ul className="mt-5 list-disc space-y-4 pl-4 leading-7 text-foreground-secondary">
                {roles
                  .flatMap(({ highlights }) => highlights)
                  .map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      <div className={styles.reveal} id="education">
        <p className="mt-7 text-xs font-bold tracking-[.12em] text-primary uppercase">
          {RESUME_PAGE_CONTENT.sections.educationLabel}
        </p>
        <p className="mt-3 text-sm leading-6">
          {education.degree} · {education.detail}
        </p>
        <a
          className="group mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-primary hover:text-primary-hover"
          href={content.actionHref}
          download
        >
          {content.actionLabel}
          <AppIcon
            name="arrow-down"
            className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-y-1 motion-safe:group-focus-visible:translate-y-1"
          />
        </a>
      </div>
    </PageContainer>
  </section>
);
