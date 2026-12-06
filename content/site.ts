import { siteConfig } from '@/constants/site';

export const portfolio = {
  hero: {
    eyebrow: 'Senior Frontend Engineer · Pune, India',
    title:
      'Senior Frontend Engineer building complex React and Next.js products: banking onboarding, enterprise workflows and multi-tenant SaaS.',
    bio: 'I turn complex workflows into clear, responsive interfaces, with shared components, efficient data handling and accessible interactions.',
    availability: 'Open to Senior Frontend roles · Available immediately · Remote / Hybrid / On-site',
    primary: 'View work',
    secondary: 'Download résumé',
  },
  proofLabel: 'Selected outcomes',
  proof: [
    {
      value: '40%',
      label: 'Fewer unnecessary / duplicate API calls',
      context: 'Assivo · TanStack Query',
      slug: 'assivo',
    },
    { value: '90+', label: 'Lighthouse scores', context: 'Kotak 811 · onboarding journeys', slug: 'kotak-811' },
    {
      value: '6',
      label: 'Business modules, one shared frontend',
      context: 'Assivo · enterprise workflows',
      slug: 'assivo',
    },
    { value: '50+', label: 'Reusable responsive components', context: 'Digital-banking onboarding', slug: 'kotak-811' },
  ],
  deliver: {
    eyebrow: '01 / What I deliver',
    title: 'Complex products. Clear interfaces.',
    note: 'Shared conventions, documented decisions and code reviews keep the next change manageable.',
    cards: [
      {
        title: 'Frontend architecture for multi-module apps',
        copy: 'Monorepo structure, shared component libraries, conventions and docs that keep related products consistent.',
        proof: 'Assivo · 6 business modules',
        slug: 'assivo',
      },
      {
        title: 'Fast, efficient data layers',
        copy: 'TanStack Query caching, background refetch and optimistic updates that keep server state responsive.',
        proof: 'Assivo · Fewer duplicate API calls',
        slug: 'assivo',
      },
      {
        title: 'Role-based, validation-heavy interfaces',
        copy: 'RBAC-driven UIs, multi-tenant isolation and KYC flows shaped around each user’s task.',
        proof: 'Kotak 811 · onboarding and KYC',
        slug: 'kotak-811',
      },
      {
        title: 'Performance and quality built in',
        copy: 'SSR, code splitting, semantic HTML, keyboard support and ARIA, with Vitest and Playwright for automated checks.',
        proof: 'Kotak 811 · Lighthouse performance',
        slug: 'kotak-811',
      },
    ],
  },
  work: {
    eyebrow: '02 / Selected work',
    title: 'The work behind the claims.',
    intro: 'Client products and my own, with what I did and what changed.',
    action: 'Read case study',
    clientNote:
      'Client studies use public, high-level descriptions. No confidential screens, client URLs or internal implementation details.',
  },
  experience: {
    eyebrow: '03 / Experience',
    title: 'Five years of frontend delivery.',
    resume: 'Full experience in the résumé',
    education: 'Education',
  },
  stack: {
    eyebrow: '04 / Stack',
    title: 'Tools I’ve shipped with.',
    groups: [
      {
        label: 'Frontend',
        items: [
          'React',
          'Next.js (App Router)',
          'TypeScript',
          'Redux Toolkit',
          'TanStack Query / Router',
          'React Hook Form',
          'Tailwind CSS',
        ],
      },
      { label: 'Quality', items: ['Vitest', 'Playwright', 'Lighthouse', 'WCAG / ARIA'] },
      { label: 'Architecture', items: ['Turborepo monorepos', 'Shared component libraries', 'SSR / SSG', 'RBAC'] },
      { label: 'Also', items: ['Mapbox', 'Directus', 'Prismic', 'Vercel AI SDK'] },
    ],
    backend: 'Comfortable integrating with and contributing to Node.js/PostgreSQL backends.',
  },
  writing: {
    eyebrow: '05 / Writing',
    title: 'Notes from building these products.',
    all: 'All articles',
    read: 'Read article',
  },
  contact: {
    eyebrow: 'Let’s talk',
    title: 'Looking for a Senior Frontend Engineer?',
    description: 'Available immediately · Pune, India · Remote / Hybrid / On-site',
    email: 'Email me',
    links: [
      { label: 'LinkedIn', href: siteConfig.linkedin },
      { label: 'GitHub', href: siteConfig.github },
    ],
  },
  footer: { built: 'Built with Next.js & TypeScript' },
  navigation: {
    mark: 'KS',
    resume: 'Résumé',
    label: 'Main navigation',
    open: 'Open navigation menu',
    close: 'Close navigation menu',
    mobile: 'Mobile navigation',
  },
  caseStudy: {
    back: 'Back to selected work',
    role: 'My role',
    timeframe: 'Timeframe',
    snapshot: 'Snapshot',
    problem: 'The problem',
    decisions: 'What I did',
    approach: 'Architecture / approach',
    results: 'Result',
    nextTime: 'What I’d do differently',
    related: 'Related articles',
    previous: 'Previous case study',
    next: 'Next case study',
    clientNote:
      'Client project: public summary only. Screens, client URLs and confidential implementation details are intentionally omitted.',
  },
} as const;
