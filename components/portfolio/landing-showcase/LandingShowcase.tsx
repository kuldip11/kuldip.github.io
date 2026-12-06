import Link from 'next/link';

import { PageContainer, Section, SurfaceCard, TextLink } from '@/components/ui';
import { FEATURE_FLAGS } from '@/constants/config/feature-flags.constants';
import { articles } from '@/constants/data/articles.constants';
import { HOME_EXPERIENCE, HOME_LABELS, HOME_SERVICES, HOME_STATS } from '@/constants/pages/home.constants';
import { ROUTES } from '@/constants/routes';
import type { ArticleDefinition } from '@/types/article.types';

import { FeaturedWork } from './FeaturedWork';
import { LandingBackground } from './LandingBackground';
import { LandingHero } from './LandingHero';

const featuredArticles: readonly ArticleDefinition[] = [articles[0], articles[1], articles[4]];

const readingTime = ({ description, takeaways, sections }: ArticleDefinition) => {
  const body = sections.flatMap(({ title, paragraphs, bullets, callout }) => [
    title,
    ...paragraphs,
    ...(bullets ?? []),
    callout ?? '',
  ]);
  const words = [description, ...takeaways, ...body].join(' ').trim().split(/\s+/).length;
  return `${Math.ceil(words / 225)} min read`;
};

export const LandingShowcase = () => (
  <main id="main-content" tabIndex={-1} className="relative bg-page text-foreground">
    <LandingBackground />
    <LandingHero />
    <section className="border-y border-border bg-surface" aria-labelledby="stats-heading">
      <PageContainer className="py-8">
        <h2 id="stats-heading" className="sr-only">
          Stats
        </h2>
        <ul className="grid list-none grid-cols-2 gap-5 p-0 lg:grid-cols-4 lg:gap-8">
          {HOME_STATS.map(([value, label]) => (
            <li key={label} className="border-l border-border-strong pl-3 sm:pl-5">
              <span className="block text-3xl font-semibold tracking-tight text-primary sm:text-4xl">{value}</span>
              <span className="mt-1 block text-sm leading-5 text-foreground-secondary">{label}</span>
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
    <Section id="approach" aria-labelledby="services-heading">
      <PageContainer>
        <h2 id="services-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {HOME_LABELS.services}
        </h2>
        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {HOME_SERVICES.map(({ title, description }) => (
            <SurfaceCard className="p-5 sm:p-6" key={title}>
              <h3 className="text-xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-3 text-sm leading-6 text-foreground-secondary">{description}</p>
            </SurfaceCard>
          ))}
        </div>
      </PageContainer>
    </Section>
    <FeaturedWork />
    {FEATURE_FLAGS.articles && (
      <Section aria-labelledby="writing-heading">
        <PageContainer>
          <h2 id="writing-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
            {HOME_LABELS.writing}
          </h2>
          <div className="mt-7 grid gap-5 md:grid-cols-3">
            {featuredArticles.map((article) => (
              <SurfaceCard className="p-5 sm:p-6" key={article.slug}>
                <p className="text-xs font-semibold text-foreground-secondary">
                  {article.category} · {readingTime(article)}
                </p>
                <h3 className="mt-3 text-xl font-semibold tracking-tight">
                  <Link className="hover:text-primary hover:underline" href={ROUTES.article(article.slug)}>
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-6 text-foreground-secondary">{article.description}</p>
              </SurfaceCard>
            ))}
          </div>
          <TextLink className="mt-5" href={ROUTES.articles}>
            {HOME_LABELS.allArticles}
          </TextLink>
        </PageContainer>
      </Section>
    )}
    <Section id="experience" className="border-t border-border" aria-labelledby="experience-heading">
      <PageContainer>
        <h2 id="experience-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">
          {HOME_LABELS.experience}
        </h2>
        <ul className="mt-5 max-w-3xl list-none divide-y divide-border border-y border-border p-0">
          {HOME_EXPERIENCE.map((entry) => (
            <li key={entry} className="py-4 text-base leading-7 text-foreground-secondary">
              {entry}
            </li>
          ))}
        </ul>
        <TextLink className="mt-5" href={ROUTES.about}>
          {HOME_LABELS.about}
        </TextLink>
      </PageContainer>
    </Section>
  </main>
);
