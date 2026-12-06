import Link from 'next/link';

import { PageContainer, SocialLink } from '@/components/ui';
import { FOOTER_CONTENT, footerSocialLinks } from '@/constants/data/footer.constants';
import { footerNavigation } from '@/constants/data/navigation.constants';
import { siteConfig } from '@/constants/site';

export const Footer = () => (
  <footer className="border-t border-border bg-surface">
    <PageContainer className="grid gap-6 py-10 md:grid-cols-[1fr_auto]">
      <p className="max-w-md text-sm leading-6 text-foreground-secondary">{FOOTER_CONTENT.intro}</p>
      <nav className="flex flex-wrap gap-x-5 gap-y-1" aria-label={FOOTER_CONTENT.navigationLabel}>
        {footerNavigation.map(({ href, label }) => (
          <Link
            className="inline-flex min-h-11 items-center text-sm font-medium text-foreground-secondary hover:text-primary"
            href={href}
            key={href}
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="flex flex-wrap gap-3">
        {footerSocialLinks.map(({ href, label }) => (
          <SocialLink href={href} key={label}>
            {label}
          </SocialLink>
        ))}
      </div>
      <p className="self-center text-xs text-foreground-muted">© {new Date().getFullYear()} {siteConfig.name}</p>
    </PageContainer>
  </footer>
);
