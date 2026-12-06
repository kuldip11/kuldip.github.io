export const yearsOfExperience = '5+';

export const experience = [
  {
    company: 'Software Workshop',
    location: 'Mumbai (Remote)',
    period: 'Aug 2022–Oct 2026',
    roles: [
      {
        title: 'Senior Frontend Engineer',
        period: 'Jun 2026–Oct 2026',
        highlights: [
          'Owned frontend architecture for Assivo, a six-module enterprise workflow platform.',
          'Reduced unnecessary and duplicate API calls by 40% using TanStack Query caching, background refetching and optimistic updates.',
          'Defined frontend conventions, reviewed code and supported production issue resolution.',
        ],
      },
      {
        title: 'Associate Frontend Developer',
        period: 'Aug 2022–May 2026',
        highlights: [
          'Re-architected Kotak 811 onboarding into modular Next.js App Router applications and built 50+ reusable banking UI components.',
          'Improved initial load times and achieved Lighthouse scores above 90.',
          'Worked on HomeSharp and TerraSharp across proptech and geospatial workflows.',
        ],
      },
    ],
  },
  {
    company: 'Eleva Infotech',
    location: 'Bangalore',
    period: 'Jul 2021–Jul 2022',
    roles: [
      {
        title: 'Frontend Developer',
        period: 'Jul 2021–Jul 2022',
        highlights: [
          'Built role-based React workflows for Postik, a restaurant POS supporting 20+ tables.',
          'Managed restaurant operations state with Redux and helped develop Express.js REST endpoints.',
        ],
      },
    ],
  },
] as const;
