import { ActionLink, PageContainer, Section, SocialLink } from '@/components/ui';
import { ROUTES } from '@/constants/routes';
import { siteConfig } from '@/constants/site';

export const ContactCta = () => (
  <Section className="border-t border-border bg-surface-muted" aria-labelledby="contact-heading">
    <PageContainer>
      <h2 id="contact-heading" className="text-[clamp(2rem,5vw,4rem)] leading-tight font-semibold tracking-[-.05em]">
        Hiring a Senior Frontend Engineer?
      </h2>
      <p className="mt-4 text-base leading-7 text-foreground-secondary">
        I&apos;m available immediately in Pune or remote, hybrid or on-site anywhere.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <ActionLink href={siteConfig.contactHref}>Email me</ActionLink>
        <ActionLink href={ROUTES.resumeDownload} variant="secondary" download>
          Download résumé
        </ActionLink>
        <SocialLink href={siteConfig.linkedin}>LinkedIn</SocialLink>
        <SocialLink href={siteConfig.github}>GitHub</SocialLink>
      </div>
    </PageContainer>
  </Section>
);
