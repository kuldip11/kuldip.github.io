export const visualCopy = {
  portrait: {
    alt: 'Kuldip Kumar Sah, Senior Frontend Engineer',
    caption: 'React · Next.js · TypeScript',
    chips: ['Kotak 811', 'Led team of 3', 'Lighthouse performance'],
  },
  diagrams: {
    kotak: {
      label: 'Kotak 811 modular frontend approach',
      caption: 'A shared UI layer across six onboarding journeys.',
      description:
        'A Next.js App Router shell connects ACQI, NTB, ETB, Standalone, KYC and VKYC journeys to a shared layer of 50+ reusable components, REST APIs and CMS workflows.',
      shell: 'Next.js App Router',
      modules: ['ACQI', 'NTB', 'ETB', 'Standalone', 'KYC', 'VKYC'],
      shared: '50+ reusable components',
      services: ['REST APIs', 'CMS workflows'],
    },
    assivo: {
      label: 'Assivo server-state data flow',
      caption: 'Six modules. One consistent server-state layer.',
      description:
        'Six business modules share components and a TanStack Query cache for caching, background refetch and optimistic updates, connected to a REST API. This reduced unnecessary and duplicate API calls.',
      modules: '6 business modules',
      components: 'Shared React components',
      cache: 'TanStack Query cache',
      operations: ['Caching', 'Background refetch', 'Optimistic updates'],
      api: 'REST API',
    },
    servora: {
      label: 'Servora applications and shared packages',
      caption: 'Role-focused apps. Shared frontend foundations.',
      description:
        'Admin/POS, Kitchen Display, Waiter, Customer QR Ordering, Marketing Website and API sit on UI, types, validation, API clients, realtime and config packages in a monorepo with 12 workspaces and 9 system roles.',
      apps: ['Admin / POS', 'Kitchen Display', 'Waiter', 'Customer QR', 'Marketing', 'API'],
      shared: 'Shared internal packages',
      packages: ['UI', 'Types', 'Validation', 'API clients', 'Realtime', 'Config'],
      facts: '12 workspaces · 9 system roles',
    },
    concierge: {
      label: 'Servora Concierge read-only interaction flow',
      caption: 'A menu conversation that returns to the existing ordering flow.',
      description:
        'A diner question goes through an LLM tool call using Vercel AI SDK, returns up to four live dish cards and opens the existing customization flow. The assistant is read-only.',
      steps: ['Diner question', 'LLM tool call', 'Up to 4 dish cards', 'Customization'],
      details: ['Menu questions', 'Vercel AI SDK', 'Live menu data', 'Existing flow'],
      note: 'Read-only · session-scoped · cancels on close',
    },
  },
  abstract: {
    map: 'Abstract geospatial interface illustration; no client screens or map data.',
    mapCaption: 'Proptech / geospatial interfaces',
    ledger: 'Abstract business records illustration.',
    ledgerCaption: 'Browser-first business tools',
  },
  screenshots: {
    title: 'Inside Servora',
    demo: 'Servora demo data',
    public: 'Public entry screen',
  },
  diagramHint: 'Scroll to explore the diagram',
} as const;

export type DiagramKind = keyof typeof visualCopy.diagrams;
