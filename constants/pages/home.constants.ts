export const HOME_HERO = {
  eyebrow: 'SENIOR FRONTEND ENGINEER · PUNE, INDIA',
  title: 'Senior Frontend Engineer building complex React and Next.js products.',
  description:
    'Banking onboarding, enterprise workflows and multi-tenant SaaS. 5+ years, a frontend team of three led, and a focus on architecture, performance and accessibility.',
  status: 'Available immediately · Remote / Hybrid / On-site',
  portraitAlt: 'Kuldip Kumar Sah, Senior Frontend Engineer based in Pune',
  chips: ['Kotak 811', 'Led a team of 3', 'Lighthouse 90+'],
} as const;

export const HOME_STATS = [
  ['5+', 'Years building production frontends'],
  ['40%', 'Fewer duplicate API calls, Assivo (TanStack Query layer)'],
  ['90+', 'Lighthouse scores, Kotak 811 onboarding'],
  ['50+', 'Reusable responsive components, digital-banking onboarding'],
] as const;

export const HOME_SERVICES = [
  {
    title: 'Frontend architecture for multi-module apps',
    description:
      'Monorepo structure, shared component libraries and written conventions that keep related products consistent as they grow.',
  },
  {
    title: 'Fast, predictable data layers',
    description:
      'Server-state design with caching, background refetch and optimistic updates, so screens stay responsive and APIs stay quiet.',
  },
  {
    title: 'Role-based, validation-heavy interfaces',
    description:
      'RBAC-driven UIs, field-level validation and multi-step KYC flows shaped around what each user needs to do.',
  },
] as const;

export const HOME_PROJECTS = [
  {
    slug: 'kotak-811',
    title: 'Kotak 811 Digital Onboarding',
    description: 'Modular Next.js onboarding journeys, from account opening to video KYC.',
    role: 'Frontend lead',
    outcome: 'Re-architected into modular App Router apps; 50+ reusable components; Lighthouse 90+',
    stack: 'Next.js App Router · React · TypeScript · REST APIs · CMS',
    link: 'Read the Kotak 811 case study',
    diagram: ['ACQI · NTB · ETB · Standalone · KYC · VKYC', 'Shared components', 'REST APIs and CMS'],
  },
  {
    slug: 'assivo',
    title: 'Assivo',
    description: 'An enterprise workflow platform with six business modules on one shared frontend.',
    role: 'Frontend architecture owner',
    outcome: 'TanStack Query layer cut duplicate API calls by 40%',
    stack: 'React · TypeScript · Redux Toolkit · TanStack Router and Query · Tailwind · monorepo',
    link: 'Read the Assivo case study',
    diagram: ['Six modules', 'Shared component library', 'TanStack Query cache', 'REST API'],
  },
  {
    slug: 'servora',
    title: 'Servora',
    imageAlt: 'Servora Admin POS tables screen with a table-scoped customer QR code',
    description: 'A multi-app restaurant SaaS and POS, with an AI menu assistant.',
    role: 'Solo developer: frontend, shared UI, product flows',
    outcome: 'Six deployed apps, 12 workspaces, 9 system roles; Servora Concierge for diners',
    stack: 'React · Next.js · TypeScript · Turborepo · Vercel AI SDK · Vitest · Playwright',
    link: 'Read the Servora case study',
  },
] as const;

export const HOME_EXPERIENCE = [
  'Software Workshop (Remote) · Aug 2022 – Oct 2026 · Associate Frontend Developer, then Senior Frontend Engineer (Jun 2026). Led a frontend team of 3.',
  'Eleva Infotech, Bangalore · Jul 2021 – Jul 2022 · Frontend Developer, Postik restaurant POS.',
] as const;

export const HOME_LABELS = {
  viewProjects: 'View projects',
  stats: 'Stats',
  services: 'What I do',
  projects: 'Featured projects',
  allProjects: 'See all projects',
  writing: 'Notes from building these products',
  allArticles: 'All articles',
  experience: 'Experience snapshot',
  about: 'More about me',
} as const;
