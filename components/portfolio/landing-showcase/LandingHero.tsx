import Image from 'next/image';

import { MagneticButton } from '@/components/motion/MagneticButton';
import { SplitHeading } from '@/components/motion/SplitHeading';
import { ExpertiseIcon } from '@/components/portfolio/ExpertiseIcon';
import { ActionLink, PageContainer, Section, TextLink } from '@/components/ui';
import { HOME_EXPERTISE, HOME_PAGE_CONTENT } from '@/constants/pages/home.constants';

import { LandingBackground } from './LandingBackground';

const hero = HOME_PAGE_CONTENT.hero;

export const LandingHero = () => (
  <Section
    className="relative isolate overflow-hidden bg-surface-muted pt-12 pb-16 sm:pt-16 sm:pb-20 desktop:pt-20 desktop:pb-24"
    id="top"
  >
    <LandingBackground />
    <PageContainer>
      <div className="grid gap-10 wide:grid-cols-[minmax(0,1.08fr)_minmax(320px,.92fr)] wide:grid-rows-[auto_auto] wide:gap-x-10 wide:gap-y-8 desktop:grid-cols-[minmax(0,1.12fr)_minmax(420px,.88fr)] desktop:gap-x-16">
        <div className="relative z-10 max-w-[760px] wide:col-start-1 wide:row-start-1">
          <p className="mb-5 inline-flex items-center gap-2 text-[12px] font-bold tracking-[.16em] text-primary uppercase">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <SplitHeading
            text={hero.title}
            className="max-w-[780px] text-[clamp(2.25rem,5.25vw,4rem)] leading-[1.04] font-semibold tracking-[-.05em] text-foreground"
          />
          <p className="mt-6 max-w-[680px] text-[16px] leading-[1.7] text-foreground-secondary sm:text-[18px]">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3" data-motion-press-group="">
            <MagneticButton>
              <ActionLink className="min-h-12 px-5" href={hero.primaryAction.href}>
                {hero.primaryAction.label}
              </ActionLink>
            </MagneticButton>
            <MagneticButton>
              <ActionLink className="min-h-12 px-5" href={hero.secondaryAction.href} variant="secondary" download>
                {hero.secondaryAction.label}
              </ActionLink>
            </MagneticButton>
            <TextLink className="min-h-12 px-2" href={hero.tertiaryAction.href} external>
              {hero.tertiaryAction.label}
            </TextLink>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[520px] wide:col-start-2 wide:row-span-2 wide:row-start-1 wide:self-center">
          <div className="absolute -inset-5 -z-10 rounded-[40px] bg-primary-soft/70" aria-hidden="true" />
          <figure
            data-motion-entrance=""
            data-motion-preview=""
            className="relative m-0 aspect-[4/4.7] overflow-hidden rounded-feature bg-surface-muted shadow-feature"
          >
            <Image
              data-motion-preview-art=""
              src="/kuldip-hero-composite-v4.png"
              alt={hero.portraitAlt}
              fill
              priority
              sizes="(max-width: 899px) 92vw, (max-width: 1099px) 40vw, 42vw"
              className="object-cover object-[54%_top]"
            />
            <figcaption className="absolute right-5 bottom-5 rounded-xl border border-border bg-surface/90 px-4 py-3 text-[12px] font-semibold text-foreground shadow-card backdrop-blur-md">
              <span className="mr-2 inline-block size-2 rounded-full bg-primary" aria-hidden="true" />
              {hero.locationLabel}
            </figcaption>
          </figure>
        </div>

        <ul
          className="grid max-w-[680px] list-none gap-5 border-t border-border pt-6 sm:grid-cols-3 wide:col-start-1 wide:row-start-2"
          aria-label={HOME_PAGE_CONTENT.expertiseLabel}
          data-motion-stagger=""
        >
          {HOME_EXPERTISE.map(({ label, icon }) => (
            <li className="flex items-center gap-3" key={label}>
              <span
                className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary"
                aria-hidden="true"
              >
                <ExpertiseIcon icon={icon} className="size-6" />
              </span>
              <span className="text-[13px] leading-[1.35] font-semibold text-foreground-secondary">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </PageContainer>
  </Section>
);
