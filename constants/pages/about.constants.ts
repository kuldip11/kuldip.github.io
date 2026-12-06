import { experience, yearsOfExperience } from '@/constants/data/experience.constants';

export const ABOUT_PAGE_CONTENT = {
  eyebrow: 'About',
  title: 'I build products where design, engineering and architecture meet.',
  intro: `I’m Kuldip Kumar Sah, a Senior Frontend Engineer with ${yearsOfExperience} years of experience in React, Next.js, TypeScript and frontend architecture.`,
  story: [
    'I work where product ambition meets technical complexity: changing requirements, dense data, role-based workflows and interfaces that need to remain understandable as the product grows.',
    'My experience spans fintech onboarding, proptech visualization, enterprise SaaS and restaurant operations. I collaborate closely with product, design and backend teams and enjoy both architecture work and detailed performance debugging.',
  ],
  principles: [
    {
      title: 'Design for change',
      copy: 'I prefer clear boundaries, typed contracts and reusable systems that make the next product change easier rather than more expensive.',
    },
    {
      title: 'Treat quality as product work',
      copy: 'Accessibility, testing, performance and observability are part of the product experience, not a cleanup phase after delivery.',
    },
    {
      title: 'Keep ownership explicit',
      copy: 'Components should own behavior, domain layers should own business rules, and content should come from deliberate data sources rather than scattered JSX.',
    },
  ],
  journey: experience.flatMap(({ company, roles }) =>
    roles.map(({ period, title, highlights }) => ({
      label: period,
      title: `${title} · ${company}`,
      copy: highlights[0],
    })),
  ),
  focus: [
    'Scalable React and Next.js architecture',
    'Design systems and reusable component boundaries',
    'Performance, accessibility and testing',
    'Cross-functional product engineering',
  ],
  locationPrefix: 'Based in',
  resumeLabel: 'View résumé',
  sections: {
    principlesEyebrow: 'How I work',
    principlesTitle: 'Engineering choices should make the product easier to evolve.',
    journeyLabel: 'Journey',
    focusLabel: 'Current focus',
  },
} as const;
