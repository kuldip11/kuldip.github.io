export type ExperienceEntry = {
  readonly period: string;
  readonly role: string;
  readonly company: string;
  readonly location: string;
  readonly summary: string;
  readonly current: boolean;
};

export const experience = [
  {
    period: 'Jun 2026 – Oct 2026',
    role: 'Senior Frontend Engineer',
    company: 'Software Workshop',
    location: 'Remote',
    summary:
      'Led enterprise workflow delivery, frontend architecture and performance across SaaS, fintech and proptech products.',
    current: false,
  },
  {
    period: 'Aug 2022 – Jun 2026',
    role: 'Associate Frontend Developer',
    company: 'Software Workshop',
    location: 'Remote',
    summary:
      'Built modular onboarding journeys, high-density map experiences and more than fifty reusable interface components.',
    current: false,
  },
  {
    period: '2021 — 2022',
    role: 'Frontend Developer',
    company: 'Eleva Infotech',
    location: 'Bangalore',
    summary: 'Developed role-based restaurant operations spanning order, billing, menu, outlet and kitchen workflows.',
    current: false,
  },
] as const satisfies readonly ExperienceEntry[];
