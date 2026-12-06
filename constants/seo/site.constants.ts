import { seoCopy } from './seo.constants';

const configuredSiteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, '');

export const siteConfig = {
  name: 'Kuldip Kumar Sah',
  shortName: 'Kuldip Sah',
  role: 'Senior Frontend Engineer',

  description: seoCopy.home.description,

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

  url: configuredSiteUrl || 'https://kuldip-portfolio-alpha.vercel.app',

  personId: '#person',
} as const;

export { servoraLinks } from '@/constants/data/projects/servora.constants';
