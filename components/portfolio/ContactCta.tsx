import { ActionLink, PageContainer, Section, SocialLink } from '@/components/ui';
import { CONTACT_CTA } from '@/constants/data/contact.constants';
import { ROUTES } from '@/constants/routes';
import { siteConfig } from '@/constants/site';

export const ContactCta = () => (
  <Section className="border-t border-border bg-surface-muted" aria-labelledby="contact-heading">
    <PageContainer>
      <h2 id="contact-heading" className="text-[clamp(2rem,5vw,4rem)] leading-tight font-semibold tracking-[-.05em]">
        {CONTACT_CTA.title}
      </h2>
      <p className="mt-4 text-base leading-7 text-foreground-secondary">{CONTACT_CTA.description}</p>
      <div className="mt-7 flex flex-wrap gap-3">
        <ActionLink href={siteConfig.contactHref}>{CONTACT_CTA.emailLabel}</ActionLink>
        <ActionLink href={ROUTES.resumeDownload} variant="secondary" download>
          {CONTACT_CTA.resumeLabel}
        </ActionLink>
        <SocialLink href={siteConfig.linkedin}>{CONTACT_CTA.linkedinLabel}</SocialLink>
        <SocialLink href={siteConfig.github}>{CONTACT_CTA.githubLabel}</SocialLink>
      </div>
    </PageContainer>
  </Section>
);
