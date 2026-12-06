import Image from 'next/image';
import Link from 'next/link';

import { HeroVisual } from '@/components/motion/HeroVisual';
import { CountUp, FloatingChip, MotionCard, Reveal } from '@/components/motion/PortfolioMotion';
import { AppIcon } from '@/components/portfolio/AppIcon';
import { ExternalArrow } from '@/components/portfolio/ExternalArrow';
import { StackSkillIcon } from '@/components/portfolio/StackSkillIcon';
import { ProductFrame } from '@/components/visuals/ProductGallery';
import { AbstractInterface, ProjectDiagram } from '@/components/visuals/ProjectDiagram';
import { FEATURE_FLAGS } from '@/constants/config/feature-flags.constants';
import { articles } from '@/constants/data/articles.constants';
import { education, experience } from '@/content/experience';
import { workProjects } from '@/content/projects';
import { servoraScreenshots } from '@/content/screenshots';
import { portfolio } from '@/content/site';
import { isPublished } from '@/content/visibility';
import { visualCopy } from '@/content/visuals';
import portrait from '@/public/kuldip-hero-composite-v4.png';

import type { CSSProperties } from 'react';

const capabilityIcons = ['architecture', 'refresh', 'apps', 'performance'] as const;
const stackIcons = ['code', 'testing', 'architecture', 'plus'] as const;

export const PortfolioHome = () => (
  <main id="main-content" tabIndex={-1}>
    <section className="pitch-hero pitch-container" id="top">
      <div className="hero-grid">
        <div className="hero-copy">
          <p className="pitch-eyebrow">{portfolio.hero.eyebrow}</p>
          <h1>{portfolio.hero.title}</h1>
          <Reveal delay={0.04}>
            <p className="pitch-bio">{portfolio.hero.bio}</p>
            <p className="pitch-availability">{portfolio.hero.availability}</p>
          </Reveal>
          <div className="pitch-actions">
            <a className="pitch-button" href="#work">
              {portfolio.hero.primary}
              <ExternalArrow />
            </a>
            <a className="pitch-button pitch-button-secondary" href="/resume.pdf" download>
              {portfolio.hero.secondary}
              <AppIcon name="arrow-down" />
            </a>
          </div>
        </div>
        <HeroVisual>
          <div className="hero-photo-accent" aria-hidden="true" />
          <figure className="hero-photo-frame">
            <Image
              src={portrait}
              alt={visualCopy.portrait.alt}
              priority
              quality={85}
              placeholder={portrait.blurDataURL ? 'blur' : 'empty'}
              sizes="(max-width: 767px) 260px, (max-width: 1100px) 42vw, (max-width: 1264px) 40vw, 450px"
              className="hero-photo"
            />
            <figcaption>{visualCopy.portrait.caption}</figcaption>
          </figure>
          {visualCopy.portrait.chips.map((chip, index) => (
            <FloatingChip key={chip} index={index}>
              {chip}
            </FloatingChip>
          ))}
        </HeroVisual>
      </div>
      <ul className="pitch-proof" aria-label={portfolio.proofLabel}>
        {portfolio.proof
          .filter((fact) => isPublished(fact.value))
          .map((fact) => (
            <li key={fact.label}>
              <Link href={`/work/${fact.slug}`} prefetch={false}>
                <CountUp value={fact.value} />
                <span>{fact.label}</span>
                <small>{fact.context}</small>
              </Link>
            </li>
          ))}
      </ul>
    </section>

    <section className="pitch-section pitch-container" aria-labelledby="deliver-title">
      <Reveal className="section-heading">
        <p className="pitch-eyebrow">{portfolio.deliver.eyebrow}</p>
        <h2 id="deliver-title">{portfolio.deliver.title}</h2>
        <p className="pitch-section-intro">{portfolio.deliver.note}</p>
      </Reveal>
      <div className="pitch-deliver-grid">
        {portfolio.deliver.cards.map((card, index) => (
          <MotionCard className="pitch-deliver-card" key={card.title} delay={index * 0.07}>
            <span className="capability-icon">
              <AppIcon name={capabilityIcons[index]} />
            </span>
            <h3>{card.title}</h3>
            <p>{card.copy}</p>
            <Link className="pitch-text-link" href={`/work/${card.slug}`}>
              {card.proof}
              <ExternalArrow />
            </Link>
          </MotionCard>
        ))}
      </div>
    </section>

    <section className="pitch-section pitch-work" id="work" aria-labelledby="work-title">
      <div className="pitch-container">
        <Reveal className="section-heading">
          <p className="pitch-eyebrow">{portfolio.work.eyebrow}</p>
          <h2 id="work-title">{portfolio.work.title}</h2>
          <p className="pitch-section-intro">{portfolio.work.intro}</p>
        </Reveal>
        <div className="pitch-work-grid">
          {workProjects.map((project, index) => (
            <MotionCard
              className={`pitch-work-card ${project.compact ? 'pitch-work-compact' : ''} ${index < 2 ? 'work-featured' : project.slug === 'servora' ? 'work-product-wide' : project.slug === 'homesharp-terrasharp' ? 'work-map-wide' : ''}`}
              key={project.slug}
              delay={(index % 2) * 0.06}
            >
              <div className="work-card-link">
                <div className="project-card-visual">
                  {project.slug === 'kotak-811' ? (
                    <ProjectDiagram kind="kotak" compact />
                  ) : project.slug === 'assivo' ? (
                    <ProjectDiagram kind="assivo" compact />
                  ) : project.slug === 'servora' ? (
                    <div className="servora-card-preview">
                      <ProductFrame shot={servoraScreenshots[0]} compact />
                      <div className="servora-card-diagrams">
                        <ProjectDiagram kind="servora" compact />
                        <ProjectDiagram kind="concierge" compact />
                      </div>
                    </div>
                  ) : (
                    <AbstractInterface kind={project.slug === 'tallylite' ? 'ledger' : 'map'} />
                  )}
                </div>
                <div className="work-card-copy">
                  <div className="pitch-card-top">
                    <span>{project.category}</span>
                    <span className="work-card-indicator" aria-hidden="true">
                      <ExternalArrow />
                    </span>
                  </div>
                  <p className="pitch-project-label">{project.label}</p>
                  <h3>{project.name}</h3>
                  <p className="pitch-project-summary">{project.summary}</p>
                  <p className="pitch-project-role">{project.role}</p>
                  {isPublished(project.result) ? <p className="pitch-result">{project.result}</p> : null}
                  <p className="pitch-project-stack">{project.stack.join(' · ')}</p>
                  <Link
                    className="pitch-text-link pitch-case-link"
                    href={`/work/${project.slug}`}
                    prefetch={false}
                    aria-label={`Read the ${project.name} case study`}
                  >
                    {portfolio.work.action}
                    <AppIcon name="arrow-right" />
                  </Link>
                </div>
              </div>
            </MotionCard>
          ))}
        </div>
        <p className="pitch-note work-client-note">{portfolio.work.clientNote}</p>
      </div>
    </section>

    <section className="pitch-section pitch-container" id="experience" aria-labelledby="experience-title">
      <Reveal className="section-heading">
        <p className="pitch-eyebrow">{portfolio.experience.eyebrow}</p>
        <h2 id="experience-title">{portfolio.experience.title}</h2>
      </Reveal>
      <div className="pitch-timeline">
        {experience.map((job, index) => (
          <MotionCard className="pitch-job" key={job.company} delay={index * 0.06}>
            <div className="job-heading">
              <span className="timeline-point" aria-hidden="true" />
              <p className="pitch-job-period">{job.period}</p>
              <h3>{job.company}</h3>
              <p className="pitch-note">{job.location}</p>
            </div>
            <div>
              <div className="pitch-job-roles">
                {job.roles.map((role) => (
                  <p key={role}>{role}</p>
                ))}
              </div>
              <ul>
                {job.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </MotionCard>
        ))}
      </div>
      <Reveal>
        <div className="pitch-education">
          <p className="pitch-eyebrow">{portfolio.experience.education}</p>
          <p>{education}</p>
        </div>
        <a className="pitch-text-link" href="/resume.pdf" download>
          {portfolio.experience.resume}
          <AppIcon name="arrow-down" />
        </a>
      </Reveal>
    </section>

    <section className="pitch-section pitch-container" aria-labelledby="stack-title">
      <Reveal className="section-heading">
        <p className="pitch-eyebrow">{portfolio.stack.eyebrow}</p>
        <h2 id="stack-title">{portfolio.stack.title}</h2>
      </Reveal>
      <dl className="pitch-stack">
        {portfolio.stack.groups.map((group, index) => (
          <Reveal key={group.label} delay={index * 0.04}>
            <dt>
              <AppIcon name={stackIcons[index]} />
              {group.label}
            </dt>
            <dd>
              <ul className="stack-chips">
                {group.items.map((item, chipIndex) => (
                  <li key={item} style={{ '--chip-index': chipIndex } as CSSProperties}>
                    <StackSkillIcon skill={item} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </Reveal>
        ))}
      </dl>
      <p className="pitch-note">{portfolio.stack.backend}</p>
    </section>

    {FEATURE_FLAGS.articles && articles.length >= 2 ? (
      <section className="pitch-section pitch-container" aria-labelledby="writing-title">
        <Reveal className="section-heading">
          <p className="pitch-eyebrow">{portfolio.writing.eyebrow}</p>
          <h2 id="writing-title">{portfolio.writing.title}</h2>
        </Reveal>
        <div className="pitch-writing">
          {[...articles]
            .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
            .slice(0, 3)
            .map((article, index) => (
              <MotionCard key={article.slug} delay={index * 0.05}>
                <p className="pitch-note">{article.readingTime}</p>
                <h3>
                  <Link href={`/articles/${article.slug}`}>{article.title}</Link>
                </h3>
                <p>{article.description}</p>
                <Link
                  className="pitch-text-link"
                  href={`/articles/${article.slug}`}
                  aria-label={`Read article: ${article.title}`}
                >
                  {portfolio.writing.read}
                  <ExternalArrow />
                </Link>
              </MotionCard>
            ))}
        </div>
        <Link className="pitch-text-link" href="/articles">
          {portfolio.writing.all}
          <AppIcon name="arrow-right" />
        </Link>
      </section>
    ) : null}
  </main>
);
