const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '');

export const siteConfig = {
  name: 'Kuldip Kumar Sah',
  shortName: 'Kuldip Sah',
  role: 'Senior Frontend Engineer',

  description:
    'Kuldip Kumar Sah, Senior Frontend Engineer building React and Next.js products for banking onboarding, enterprise workflows and multi-tenant SaaS.',

  socialDescription:
    'Senior Frontend Engineer · React, Next.js, TypeScript · Banking onboarding, enterprise workflows and multi-tenant SaaS · Pune, India · Available immediately.',

  email: 'kuldipkumarsah112@gmail.com',

  contactHref: `mailto:kuldipkumarsah112@gmail.com?subject=${encodeURIComponent(
    'Portfolio enquiry',
  )}&body=${encodeURIComponent(
    `Hi Kuldip,

I came across your portfolio and wanted to get in touch.

`,
  )}`,

  github: 'https://github.com/kuldip11',
  linkedin: 'https://linkedin.com/in/kuldip-kumar-sah',
  location: 'Pune, India',

  // Current public origin from the updated résumé; deployment env can override it.
  url: configuredSiteUrl || 'https://kuldip-portfolio-alpha.vercel.app',

  image: '/og.jpg',
  personId: '#person',
} as const;

export const socialImage = {
  url: siteConfig.image,
  width: 1200,
  height: 630,
  // type: 'image/jpeg',
  alt: `${siteConfig.name} — ${siteConfig.role}`,
} as const;

export { servoraLinks } from '@/constants/data/projects/servora.constants';
