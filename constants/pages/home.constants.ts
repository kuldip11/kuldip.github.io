import { yearsOfExperience } from '@/constants/data/experience.constants';
import { ROUTES } from '@/constants/routes';
import { siteConfig } from '@/constants/site';

export const HOME_PAGE_CONTENT = {
  expertiseLabel: 'Core expertise',
  hero: {
    eyebrow: siteConfig.role,
    title: 'Building frontend systems that scale with the product.',
    description:
      'I design and build scalable React and Next.js products, from frontend architecture and design systems to performance, testing and delivery.',
    primaryAction: { label: 'View projects', href: ROUTES.projects },
    secondaryAction: { label: 'Download résumé', href: ROUTES.resumeDownload },
    tertiaryAction: { label: 'GitHub', href: siteConfig.github },
    portraitAlt: `${siteConfig.name}, ${siteConfig.role}`,
    locationLabel: `Based in ${siteConfig.location}`,
  },
  about: {
    title: 'Clear interfaces for complex workflows.',
    actionLabel: 'Read more about me',
  },
  capabilities: {
    sectionLabel: 'Capabilities',
    eyebrow: 'What I do',
    title: 'Engineering products beyond the component layer.',
    description:
      'I work across architecture, product delivery and quality so interfaces stay maintainable as products grow.',
  },
  technology: {
    eyebrow: 'Technology',
    title: 'Frontend technology stack',
  },
  featured: {
    eyebrow: 'Featured Projects',
    title: 'Products built with architecture in mind.',
    viewAllLabel: 'View all projects',
    projectActionLabel: 'View case study',
    liveActionLabel: 'Open live product',
  },
  experience: {
    title: `${yearsOfExperience} years of frontend engineering.`,
    actionLabel: 'Full experience in the résumé',
    actionHref: ROUTES.resumeDownload,
  },
  approach: {
    eyebrow: 'How I work',
    title: 'Build for change, not just for launch.',
    description:
      'I make ownership explicit, keep business rules out of presentation code, and treat accessibility, performance and testing as product work.',
    actionLabel: 'More about my approach',
    actionHref: ROUTES.about,
  },
} as const;

export const HOME_EXPERTISE = [
  { label: `${yearsOfExperience} years of experience`, icon: 'experience' },
  { label: 'React / Next.js', icon: 'react' },
  { label: 'Product architecture', icon: 'architecture' },
] as const;

export type ExpertiseIconName = (typeof HOME_EXPERTISE)[number]['icon'];

export const HOME_CAPABILITIES = [
  {
    id: 'frontend-architecture',
    icon: 'architecture',
    title: 'Frontend architecture',
    description: 'Scalable application structures, reusable component systems and maintainable boundaries.',
  },
  {
    id: 'product-engineering',
    icon: 'code',
    title: 'Product engineering',
    description: 'React, Next.js and TypeScript features taken from product requirement through production.',
  },
  {
    id: 'performance-quality',
    icon: 'performance',
    title: 'Performance & quality',
    description: 'Accessibility, testing, performance and delivery discipline built into the product workflow.',
  },
] as const;

export const HOME_PRINCIPLES = [
  {
    title: 'Make ownership explicit.',
    description:
      'Critical decisions should have one clear authority, whether that is pricing on the server, route data in a typed model, or presentation inside a focused component.',
  },
  {
    title: 'Design for change.',
    description:
      'Good architecture should make the next product change easier instead of only making the current implementation look organized.',
  },
  {
    title: 'Treat quality as product work.',
    description:
      'Accessibility, performance, testing and failure states belong in the product workflow rather than being deferred to a cleanup phase.',
  },
] as const;

export const HOME_TOOL_GROUPS = [
  {
    label: 'Frontend',
    icon: 'code',
    items: ['React', 'Next.js', 'TypeScript', 'JavaScript', 'Tailwind CSS'],
  },
  {
    label: 'State, routing & forms',
    icon: 'architecture',
    items: ['Redux Toolkit', 'TanStack Query', 'TanStack Router', 'React Hook Form'],
  },
  {
    label: 'Testing & delivery',
    icon: 'testing',
    items: ['Vitest', 'Playwright', 'GitHub Actions'],
  },
] as const;
