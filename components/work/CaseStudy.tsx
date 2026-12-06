import Link from 'next/link';

import { Reveal } from '@/components/motion/PortfolioMotion';
import { ExternalArrow } from '@/components/portfolio/ExternalArrow';
import { ProductGallery } from '@/components/visuals/ProductGallery';
import { ProjectDiagram } from '@/components/visuals/ProjectDiagram';
import { FEATURE_FLAGS } from '@/constants/config/feature-flags.constants';
import { articles } from '@/constants/data/articles.constants';
import { workProjects, type WorkProject } from '@/content/projects';
import { servoraDemo } from '@/content/servora-demo';
import { portfolio } from '@/content/site';
import { isPublished, published } from '@/content/visibility';

import { ServoraDemoSection } from './servora-demo/ServoraDemoSection';

const copy = portfolio.caseStudy;

export const CaseStudy = ({ project }: { project: WorkProject }) => {
  const index = workProjects.findIndex((item) => item.slug === project.slug);
  const previous = workProjects[(index - 1 + workProjects.length) % workProjects.length];
  const next = workProjects[(index + 1) % workProjects.length];
  const related =
    FEATURE_FLAGS.articles && articles.length >= 2
      ? articles.filter((article) => project.articleSlugs.includes(article.slug))
      : [];
  const facts = project.facts.filter((fact) => isPublished(fact.value) && isPublished(fact.label));
  const approach = project.approach.filter((step) => isPublished(step.title) && isPublished(step.detail));
  return (
    <main id="main-content" tabIndex={-1} className="pitch-case pitch-container">
      <article>
        <header className="pitch-case-header">
          <Link className="pitch-text-link" href="/#work">
            <span aria-hidden="true">← </span>
            {copy.back}
          </Link>
          <p className="pitch-eyebrow">{project.category}</p>
          <h1>{project.name}</h1>
          <p className="pitch-case-summary">{project.summary}</p>
          <p className="pitch-project-label">{project.label}</p>
          <dl className="pitch-case-meta">
            <div>
              <dt>{copy.role}</dt>
              <dd>{project.role}</dd>
            </div>
            {isPublished(project.timeframe) ? (
              <div>
                <dt>{copy.timeframe}</dt>
                <dd>{project.timeframe}</dd>
              </div>
            ) : null}
          </dl>
          <ul className="pitch-chips">
            {published(project.stack).map((tech) => (
              <li key={tech}>{tech}</li>
            ))}
          </ul>
          {project.slug === 'servora' ? (
            <a href={`#${servoraDemo.id}`} className="pitch-button mb-4">
              {servoraDemo.action}
            </a>
          ) : null}
          {project.links.length ? (
            <div className="pitch-case-links">
              {project.links.map((link) => (
                <a
                  className="pitch-text-link"
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                  <ExternalArrow />
                </a>
              ))}
            </div>
          ) : (
            <p className="pitch-note">{copy.clientNote}</p>
          )}
        </header>
        {facts.length ? (
          <section className="pitch-case-section" aria-labelledby="snapshot-title">
            <h2 id="snapshot-title">{copy.snapshot}</h2>
            <dl className="pitch-snapshot">
              {facts.map((fact) => (
                <div key={fact.label}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        ) : null}
        {project.slug === 'servora' ? <ServoraDemoSection /> : null}
        {isPublished(project.problem) ? (
          <section className="pitch-case-section" aria-labelledby="problem-title">
            <h2 id="problem-title">{copy.problem}</h2>
            <p>{project.problem}</p>
            {isPublished(project.origin) ? <p className="pitch-note">{project.origin}</p> : null}
          </section>
        ) : null}
        <section className="pitch-case-section" aria-labelledby="decisions-title">
          <h2 id="decisions-title">{copy.decisions}</h2>
          <ul className="pitch-decision-list">
            {published(project.decisions).map((decision) => (
              <li key={decision}>{decision}</li>
            ))}
          </ul>
        </section>
        {approach.length ? (
          <section className="pitch-case-section" aria-labelledby="approach-title">
            <h2 id="approach-title">{copy.approach}</h2>
            {project.slug === 'servora' ? <ProductGallery /> : null}
            {project.slug === 'kotak-811' ? (
              <Reveal>
                <ProjectDiagram kind="kotak" />
              </Reveal>
            ) : project.slug === 'assivo' ? (
              <Reveal>
                <ProjectDiagram kind="assivo" />
              </Reveal>
            ) : project.slug === 'servora' ? (
              <div className="case-diagram-grid">
                <Reveal>
                  <ProjectDiagram kind="servora" />
                </Reveal>
                <Reveal delay={0.06}>
                  <ProjectDiagram kind="concierge" />
                </Reveal>
              </div>
            ) : null}
            <ol className="pitch-approach">
              {approach.map((step) => (
                <li key={step.title}>
                  <h3>{step.title}</h3>
                  <p>{step.detail}</p>
                </li>
              ))}
            </ol>
          </section>
        ) : null}
        <section className="pitch-case-section" aria-labelledby="results-title">
          <h2 id="results-title">{copy.results}</h2>
          <ul className="pitch-decision-list">
            {published(project.outcomes).map((outcome) => (
              <li key={outcome}>{outcome}</li>
            ))}
          </ul>
        </section>
        {isPublished(project.nextTime) ? (
          <section className="pitch-case-section" aria-labelledby="next-time-title">
            <h2 id="next-time-title">{copy.nextTime}</h2>
            <p>{project.nextTime}</p>
          </section>
        ) : null}
        {related.length ? (
          <section className="pitch-case-section" aria-labelledby="related-title">
            <h2 id="related-title">{copy.related}</h2>
            <ul className="pitch-related">
              {related.map((article) => (
                <li key={article.slug}>
                  <Link className="pitch-text-link" href={`/articles/${article.slug}`}>
                    {article.title}
                    <ExternalArrow />
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </article>
      <nav className="pitch-case-navigation" aria-label={portfolio.work.title}>
        <Link href={`/work/${previous.slug}`}>
          <small>← {copy.previous}</small>
          <strong>{previous.name}</strong>
        </Link>
        <Link href={`/work/${next.slug}`}>
          <small>{copy.next} →</small>
          <strong>{next.name}</strong>
        </Link>
        <Link className="pitch-text-link" href="/#work">
          {copy.back}
        </Link>
      </nav>
    </main>
  );
};
