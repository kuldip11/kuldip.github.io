import { Reveal } from '@/components/motion/PortfolioMotion';
import { ExternalArrow } from '@/components/portfolio/ExternalArrow';
import { siteConfig } from '@/constants/site';
import { portfolio } from '@/content/site';

export const Footer = () => (
  <footer className="pitch-footer">
    <section className="pitch-container pitch-contact" id="contact" aria-labelledby="contact-title">
      <Reveal className="contact-content">
        <p className="pitch-eyebrow">{portfolio.contact.eyebrow}</p>
        <h2 id="contact-title">{portfolio.contact.title}</h2>
        <p>{portfolio.contact.description}</p>
        <a className="pitch-contact-email" href={siteConfig.contactHref}>
          {portfolio.contact.email}
          <ExternalArrow />
        </a>
        <div className="pitch-contact-social">
          {portfolio.contact.links.map((link) => (
            <a
              className="pitch-text-link"
              href={link.href}
              key={link.label}
              target="_blank"
              rel="me noopener noreferrer"
            >
              {link.label}
              <ExternalArrow />
            </a>
          ))}
        </div>
      </Reveal>
    </section>
    <div className="pitch-container pitch-footer-bottom">
      <p>
        © {new Date().getFullYear()} {siteConfig.name}
      </p>
      <p>{portfolio.footer.built}</p>
    </div>
  </footer>
);
