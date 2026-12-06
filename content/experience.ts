export type Experience = Readonly<{
  company: string;
  location: string;
  period: string;
  roles: readonly string[];
  bullets: readonly string[];
}>;

export const experience: readonly Experience[] = [
  {
    company: 'Software Workshop',
    location: 'Remote',
    period: 'Aug 2022 – Oct 2026',
    roles: ['Senior Frontend Engineer · Jun 2026 – Oct 2026', 'Associate Frontend Developer · Aug 2022 – May 2026'],
    bullets: [
      'Led a frontend team of 3: defined architecture and coding conventions, ran code reviews, and broke down requirements with product and backend teams.',
      'Owned the frontend architecture of Assivo, a six-module enterprise workflow platform; its TanStack Query layer cut unnecessary and duplicate API calls.',
      'Re-architected Kotak 811 digital-banking onboarding into modular Next.js App Router applications; built 50+ reusable components; improved Lighthouse scores.',
      'Built SEO-friendly, server-rendered Mumbai property collections for HomeSharp / TerraSharp and integrated 15+ Mapbox layers with filters and hover tooltips.',
    ],
  },
  {
    company: 'Eleva Infotech',
    location: 'Bangalore',
    period: 'Jul 2021 – Jul 2022',
    roles: ['Frontend Developer · Postik restaurant POS'],
    bullets: [
      'Built role-based interfaces for Owners, Managers, Waiters and Chefs across ordering, billing, kitchen and outlet operations.',
      'Developed reusable React components with Redux state management across order, billing, menu and outlet modules.',
    ],
  },
];

export const education =
  'B.Tech, Applied Electronics and Instrumentation Engineering · Asansol Engineering College · 2017–2021';
