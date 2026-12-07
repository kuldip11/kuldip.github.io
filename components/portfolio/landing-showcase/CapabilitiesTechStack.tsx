import { GlyphIcon } from '@/components/portfolio/GlyphIcon';
import { TechnologyGroups } from '@/components/portfolio/TechnologyGroups';
import { PageContainer } from '@/components/ui';
import { HOME_CAPABILITIES, HOME_PAGE_CONTENT, HOME_TOOL_GROUPS } from '@/constants/pages/home.constants';

export const LandingCapabilities = () => (
  <section className="border-y border-border bg-surface-muted" aria-label={HOME_PAGE_CONTENT.capabilities.sectionLabel}>
    <div className="mx-auto w-full max-w-[1280px] px-5 py-20 sm:px-8 sm:py-24 desktop:px-10">
      <div>
        <p className="text-[12px] font-bold tracking-[.16em] text-primary uppercase">
          {HOME_PAGE_CONTENT.capabilities.eyebrow}
        </p>
        <h2 className="mt-3 max-w-[620px] text-[clamp(1.75rem,3vw,2.625rem)] leading-[1.05] font-semibold tracking-[-.05em] text-foreground">
          {HOME_PAGE_CONTENT.capabilities.title}
        </h2>
        <p className="mt-5 max-w-[620px] text-[15px] leading-[1.7] text-foreground-secondary sm:text-[16px]">
          {HOME_PAGE_CONTENT.capabilities.description}
        </p>

        <div className="mt-10 grid gap-7 sm:grid-cols-3" data-motion-stagger="">
          {HOME_CAPABILITIES.map((capability, index) => (
            <article className="border-t border-border pt-5" key={capability.id}>
              <div className="flex items-center justify-between gap-4">
                <span
                  className="grid size-10 place-items-center rounded-xl bg-primary-soft text-primary"
                  aria-hidden="true"
                >
                  <GlyphIcon glyph={capability.icon} className="size-5" />
                </span>
                <span className="text-[11px] font-semibold tracking-[.12em] text-foreground-muted">0{index + 1}</span>
              </div>
              <h3 className="mt-5 text-[17px] font-semibold tracking-[-.025em] text-foreground">{capability.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.65] text-foreground-secondary">{capability.description}</p>
            </article>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export const LandingTechnology = () => (
  <section aria-labelledby="technology-title" className="border-t border-border bg-surface py-16 sm:py-24">
    <PageContainer>
      <p className="flex items-center gap-3 text-xs font-bold tracking-[.12em] text-primary uppercase">
        <span aria-hidden="true" className="h-px w-8 bg-primary" />
        {HOME_PAGE_CONTENT.technology.eyebrow}
      </p>
      <h2
        id="technology-title"
        className="mt-5 text-[clamp(1.75rem,3vw,2.625rem)] leading-[1.08] font-semibold tracking-[-.05em] text-foreground"
      >
        {HOME_PAGE_CONTENT.technology.title}
      </h2>
      <TechnologyGroups groups={HOME_TOOL_GROUPS} />
    </PageContainer>
  </section>
);
