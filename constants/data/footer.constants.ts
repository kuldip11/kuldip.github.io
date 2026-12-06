import { siteConfig } from '@/constants/site';

export const footerSocialLinks = [
  { href: siteConfig.github, label: 'GitHub', icon: 'github' },
  { href: siteConfig.linkedin, label: 'LinkedIn', icon: 'linkedin' },
  { href: siteConfig.contactHref, label: 'Email', icon: 'mail' },
] as const;

export const FOOTER_CONTENT = {
  intro: 'Senior Frontend Engineer building React and Next.js products. Pune, India · Available immediately.',
  navigationLabel: 'Footer navigation',
} as const;
