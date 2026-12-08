import { TransitionLink } from '@/components/motion/TransitionLink';
import { AppIcon } from '@/components/portfolio/AppIcon';
import { PageContainer } from '@/components/ui';
import { ABOUT_PAGE_CONTENT } from '@/constants/pages/about.constants';
import { HOME_PAGE_CONTENT } from '@/constants/pages/home.constants';
import { ROUTES } from '@/constants/routes';

export const LandingAbout = () => (
  <section aria-labelledby="about-title" className="scroll-mt-24 bg-surface py-16 sm:py-24" id="about">
    <PageContainer className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,.75fr)] lg:gap-20">
      <div>
        <p className="flex items-center gap-3 text-xs font-bold tracking-[.12em] text-primary uppercase">
          <span aria-hidden="true" className="h-px w-8 bg-primary" />
          {ABOUT_PAGE_CONTENT.eyebrow}
        </p>
        <h2
          className="mt-5 max-w-[580px] text-[clamp(1.75rem,3vw,2.625rem)] leading-[1.08] font-semibold tracking-[-.05em] text-balance"
          id="about-title"
        >
          {HOME_PAGE_CONTENT.about.title}
        </h2>
        <p className="mt-5 max-w-[600px] text-base leading-7 font-medium text-foreground sm:text-lg">
          {ABOUT_PAGE_CONTENT.intro}
        </p>
        <p className="mt-3 max-w-[600px] text-base leading-7 text-foreground-secondary">
          {ABOUT_PAGE_CONTENT.story[1]}
        </p>
        <TransitionLink
          className="group mt-6 inline-flex min-h-11 items-center gap-3 rounded-lg border border-border-strong px-4 text-sm font-semibold text-primary transition-colors hover:border-primary-muted hover:bg-primary-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          href={ROUTES.about}
        >
          {HOME_PAGE_CONTENT.about.actionLabel}
          <AppIcon name="arrow-right" className="size-4 transition-transform motion-safe:group-hover:translate-x-0.5" />
        </TransitionLink>
      </div>

      <div className="rounded-card border border-border bg-page p-5 sm:p-7">
        <h3 className="flex items-center gap-3 text-base font-semibold text-foreground">
          <span
            aria-hidden="true"
            className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary"
          >
            <AppIcon name="architecture" className="size-4" />
          </span>
          {ABOUT_PAGE_CONTENT.sections.focusLabel}
        </h3>
        <ul className="mt-3 list-none divide-y divide-border p-0" data-motion-stagger="">
          {ABOUT_PAGE_CONTENT.focus.map((focus) => (
            <li
              className="flex items-start gap-3 py-3 text-sm leading-6 text-foreground-secondary last:pb-0"
              key={focus}
            >
              <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-primary" />
              {focus}
            </li>
          ))}
        </ul>
      </div>
    </PageContainer>
  </section>
);
