import { yearsOfExperience } from '@/constants/data/experience.constants';

export const RESUME_PAGE_CONTENT = {
  eyebrow: 'Professional profile',
  title: 'Senior frontend engineering across product, architecture and delivery.',
  intro:
    'I build scalable React and TypeScript products, design maintainable frontend systems and stay close to the details that shape performance, accessibility and user experience.',
  summary: `Senior Frontend Engineer with ${yearsOfExperience} years of experience building and supporting React, Next.js and TypeScript applications across fintech, proptech, geospatial products and enterprise SaaS. My work includes frontend architecture, reusable components, REST API integration, performance, accessibility and automated testing.`,
  beyondWork:
    'I enjoy exploring new technologies, writing technical notes and building side projects that turn architectural ideas into working products.',
  education: {
    degree: 'B.Tech in Applied Electronics and Instrumentation Engineering',
    detail: 'Asansol Engineering College, Asansol, West Bengal · 2017–2021',
  },
  metricsLabel: 'Career highlights',
  actions: {
    downloadLabel: 'Download PDF',
    linkedinLabel: 'LinkedIn',
    contactLabel: "Let's connect",
  },
  sections: {
    summaryEyebrow: 'Overview',
    summaryTitle: 'Professional summary',
    highlightsEyebrow: 'Selected impact',
    highlightsTitle: 'What I bring to a product team',
    experienceEyebrow: 'Experience',
    experienceTitle: 'Career timeline',
    skillsEyebrow: 'Technical expertise',
    educationLabel: 'Education',
    selectedProjectEyebrow: 'Selected project',
    beyondEyebrow: 'Beyond the résumé',
    beyondTitle: 'I keep learning by building.',
  },
} as const;

export const RESUME_SKILLS = {
  Frontend: [
    'React',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Redux Toolkit',
    'TanStack Query',
    'TanStack Router',
    'React Hook Form',
    'HTML5',
    'CSS3',
    'Tailwind CSS',
  ],
  'APIs & backend': ['REST APIs', 'JWT Authentication', 'Node.js', 'Bun', 'Elysia.js', 'PostgreSQL', 'Redis'],
  Architecture: ['Frontend Architecture', 'Reusable Component Libraries', 'Turborepo', 'SSR/SSG', 'RBAC'],
  'Performance & accessibility': ['Code Splitting', 'Lazy Loading', 'React Optimization', 'Lighthouse', 'WCAG', 'ARIA'],
  Testing: ['Vitest', 'Playwright', 'Unit Testing', 'End-to-End Testing'],
  'Production & deployment': [
    'Production Troubleshooting',
    'Production Deployments',
    'Cloud Deployment',
    'Release Support',
    'Git',
    'GitHub Actions',
    'CI/CD',
  ],
  'AI integration': ['Vercel AI SDK', 'LLM Tool Calling'],
  'Maps & CMS': ['Mapbox', 'Directus', 'Prismic'],
} as const;

export const RESUME_METRICS = [
  { value: yearsOfExperience, label: 'Years experience' },
  { value: '40%', label: 'Fewer unnecessary and duplicate API calls on Assivo' },
  { value: '50+', label: 'Reusable banking UI components' },
  { value: '90+', label: 'Lighthouse scores' },
] as const;

export const RESUME_NAVIGATION = [
  { label: 'Overview', href: '#overview' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Education', href: '#education' },
] as const;

export const RESUME_TRAITS = ['Problem Solver', 'Team Player', 'Fast Learner', 'Product Mindset'] as const;
export const RESUME_HIGHLIGHTS = [
  'Built and shipped real-world products across SaaS, fintech, proptech and restaurant operations.',
  'Designed reusable frontend systems for dense, role-based and multi-surface workflows.',
  'Strong focus on performance, accessibility, testing and maintainable product architecture.',
  'Collaborated closely with product, design and backend teams from discovery through delivery.',
] as const;
