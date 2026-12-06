import Image from 'next/image';

import { ActionLink, PageContainer, Section, TextLink } from '@/components/ui';
import { CONTACT_CTA } from '@/constants/data/contact.constants';
import { HOME_HERO, HOME_LABELS } from '@/constants/pages/home.constants';
import { ROUTES } from '@/constants/routes';
import { siteConfig } from '@/constants/site';

export const LandingHero = () => (
  <Section className="relative" id="top" aria-labelledby="home-heading">
    <PageContainer className="grid items-center gap-10 lg:grid-cols-[1.15fr_.85fr] lg:gap-14">
      <div>
        <p className="text-xs font-bold tracking-[.16em] text-primary">{HOME_HERO.eyebrow}</p>
        <h1
          id="home-heading"
          className="mt-5 text-[clamp(2.25rem,5.6vw,5rem)] leading-[1.02] font-semibold tracking-[-.06em]"
        >
          {HOME_HERO.title}
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-foreground-secondary sm:text-lg">
          {HOME_HERO.description}
        </p>
        <p className="mt-5 inline-flex max-w-full items-center gap-2 rounded-full bg-primary-soft px-3 py-2 text-xs font-semibold text-foreground">
          <span className="size-2 shrink-0 rounded-full bg-primary" aria-hidden="true" />
          {HOME_HERO.status}
        </p>
        <div className="mt-7 flex flex-wrap items-center gap-3">
          <ActionLink href={ROUTES.projects}>{HOME_LABELS.viewProjects}</ActionLink>
          <ActionLink href={ROUTES.resumeDownload} variant="secondary" download>
            {CONTACT_CTA.resumeLabel}
          </ActionLink>
          <TextLink href={siteConfig.contactHref}>{CONTACT_CTA.emailLabel}</TextLink>
        </div>
      </div>
      <figure className="relative m-0 mx-auto w-full max-w-[480px]">
        <div className="relative aspect-[4/4.5] overflow-hidden rounded-feature bg-surface-muted shadow-feature">
          <Image
            src="/kuldip-hero-composite-v4.png"
            alt={HOME_HERO.portraitAlt}
            fill
            sizes="(max-width: 520px) calc(100vw - 40px), (max-width: 1023px) 480px, (max-width: 1240px) 39vw, 480px"
            priority
            quality={85}
            className="object-cover object-[54%_top]"
          />
        </div>
        <figcaption
          className="relative mx-2 -mt-6 flex flex-wrap justify-center gap-2 sm:mx-4"
          data-testid="hero-chips"
        >
          {HOME_HERO.chips.map((chip) => (
            <span
              key={chip}
              className="rounded-full border border-border bg-surface px-3 py-2 text-xs font-semibold whitespace-nowrap text-foreground shadow-card"
            >
              {chip}
            </span>
          ))}
        </figcaption>
      </figure>
    </PageContainer>
  </Section>
);
