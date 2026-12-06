import { servoraLinks } from '@/constants/data/projects/servora.constants';
import { tallyLiteLinks } from '@/constants/data/projects/tallylite.constants';

export type WorkProject = Readonly<{
  slug: string;
  name: string;
  category: string;
  summary: string;
  label: string;
  role: string;
  timeframe: string;
  stack: readonly string[];
  result: string;
  facts: readonly { value: string; label: string }[];
  problem: string;
  decisions: readonly string[];
  approach: readonly { title: string; detail: string }[];
  outcomes: readonly string[];
  nextTime: string;
  origin?: string;
  links: readonly { label: string; href: string }[];
  articleSlugs: readonly string[];
  compact?: boolean;
}>;

export const workProjects: readonly WorkProject[] = [
  {
    slug: 'kotak-811',
    name: 'Kotak 811',
    category: 'Digital banking',
    summary: 'Modular onboarding journeys, from account acquisition to video KYC.',
    label: 'Client project, Software Workshop',
    role: 'Frontend lead · re-architected into modular Next.js apps',
    timeframe: 'During Software Workshop · Aug 2022 – Oct 2026',
    stack: ['Next.js App Router', 'React', 'TypeScript', 'REST APIs', 'CMS'],
    result: 'Improved Lighthouse scores across digital-banking onboarding journeys.',
    facts: [
      { value: '90+', label: 'Lighthouse scores' },
      { value: '50+', label: 'Reusable responsive components' },
      { value: '6', label: 'Onboarding journey types' },
      { value: '[FILL: Kotak Lighthouse before → after]', label: 'Lighthouse improvement' },
    ],
    problem:
      'ACQI, NTB, ETB, standalone, KYC and VKYC journeys combined field-level validation, permissions, API integration and CMS-driven workflows. The frontend needed clear module boundaries while keeping onboarding patterns consistent.',
    decisions: [
      'Reworked the platform into modular Next.js App Router applications to keep each journey focused and easier to maintain.',
      'Built 50+ reusable responsive components so forms and common onboarding patterns could be used across applications.',
      'Integrated REST APIs, RBAC, field-level validation and CMS-driven workflows to support the different onboarding requirements.',
      'Used SSR, optimized assets, memoization, route-level code splitting and dynamic loading to reduce initial loading work.',
    ],
    approach: [
      { title: 'Journey applications', detail: 'ACQI · NTB · ETB · standalone · KYC · VKYC' },
      { title: 'Reusable frontend layer', detail: 'Responsive components · field validation · role-based interfaces' },
      { title: 'Integration layer', detail: 'REST APIs · CMS-driven workflows' },
      { title: 'Delivery', detail: 'SSR · optimized assets · route-level splitting · dynamic loading' },
    ],
    outcomes: [
      'Achieved Lighthouse scores above 90 with frontend performance improvements.',
      'Delivered 50+ reusable responsive components for digital-banking onboarding applications.',
      '[FILL: Kotak initial load-time before and after, with measurement method]',
      '[FILL: Kotak users or onboarding completion-rate impact, if shareable]',
    ],
    nextTime:
      'For a future onboarding project, I would record per-journey performance baselines before changing the rendering and loading strategy, so the effect of each change is easier to explain.',
    links: [],
    articleSlugs: [],
  },
  {
    slug: 'assivo',
    name: 'Assivo',
    category: 'Enterprise workflows',
    summary: 'Six business modules with shared UI and a consistent server-state layer.',
    label: 'Client project, Software Workshop',
    role: 'Frontend ownership · shared UI and server state',
    timeframe: 'During Software Workshop · Aug 2022 – Oct 2026',
    stack: ['React', 'TypeScript', 'Redux Toolkit', 'TanStack Router', 'TanStack Query', 'Tailwind CSS'],
    result: 'Fewer unnecessary and duplicate API calls.',
    facts: [
      { value: '40%', label: 'Fewer unnecessary / duplicate API calls' },
      { value: '6', label: 'Business modules' },
      { value: 'Monorepo', label: 'Shared components and conventions' },
    ],
    problem:
      'An enterprise workflow platform with six business modules needed consistent shared components, role-based interfaces and predictable data handling. Repeated requests added unnecessary API traffic and server load.',
    decisions: [
      'Owned the React and TypeScript frontend structure in a monorepo, giving the modules shared conventions and component libraries.',
      'Designed a TanStack Query server-state layer with caching, background refetch and optimistic updates to reduce redundant requests while keeping interfaces responsive.',
      'Used Redux Toolkit alongside TanStack Query to separate application state from API-backed state.',
      'Built RBAC-driven workflow interfaces and used TanStack Router to organize navigation across the business modules.',
    ],
    approach: [
      { title: 'Business modules', detail: 'Six modules with role-based workflow interfaces' },
      { title: 'Shared frontend', detail: 'Component libraries · TypeScript · Tailwind CSS · conventions' },
      { title: 'State boundaries', detail: 'Redux Toolkit for application state · TanStack Query for server state' },
      {
        title: 'Data flow',
        detail: 'REST APIs → query cache → workflow interfaces · optimistic updates and background refetch',
      },
    ],
    outcomes: [
      'Reduced unnecessary and duplicate API calls, lowering server load.',
      'Established shared component libraries and RBAC-driven interfaces across six business modules.',
      '[FILL: Assivo user count, if shareable]',
      '[FILL: Assivo project team size and your responsibilities within it]',
      '[FILL: Assivo release-speed improvement, with a baseline if measured]',
    ],
    nextTime:
      'On a similar platform, I would define cache invalidation and optimistic-update rules with the workflow owners at the start, then measure request volume per workflow throughout delivery.',
    links: [],
    articleSlugs: [],
  },
  {
    slug: 'servora',
    name: 'Servora',
    category: 'Restaurant SaaS & POS',
    summary: 'Role-focused restaurant apps, shared realtime UI, and an AI menu concierge.',
    label: 'Solo project, pre-launch, deployed',
    role: 'Solo developer · frontend, shared UI and product flows',
    timeframe: '[FILL: Servora development timeframe]',
    stack: ['React', 'Next.js', 'TypeScript', 'Turborepo', 'Vercel AI SDK', 'Vitest', 'Playwright'],
    result: 'Six deployed applications with shared UI and nine system roles; pre-launch.',
    facts: [
      { value: '6', label: 'Applications' },
      { value: '9', label: 'System roles' },
      { value: '6', label: 'Shared internal packages' },
      { value: 'Up to 4', label: 'Live dish cards per Concierge response' },
    ],
    origin:
      'My earlier work on Postik at Eleva Infotech introduced the restaurant order lifecycle; Servora explores that domain as a solo project.',
    problem:
      'POS staff, kitchen teams, waiters and diners need different interfaces around the same orders. Shared UI, live updates and consistent tenant context must work across those surfaces without forcing every role into the same screen.',
    decisions: [
      'Split Admin/POS, Kitchen Display, Waiter and Customer QR Ordering into role-focused frontends, with separate marketing and API applications.',
      'Created shared UI, types, validation, API client, realtime and configuration packages in a Turborepo/Bun monorepo to keep cross-app contracts consistent.',
      'Built multi-tenant RBAC for nine system roles with route-level authorization, tenant and branch isolation, and hardened session controls.',
      'Built Servora Concierge with Vercel AI SDK tool calling: a read-only menu assistant returning up to four live dish cards that open the existing customization flow.',
      'Lazy-loaded the accessible Concierge chat sheet, scoped conversation state to the session and cancelled in-flight requests on close to avoid unnecessary work.',
    ],
    approach: [
      { title: 'Role-focused surfaces', detail: 'Admin/POS · Kitchen Display · Waiter · Customer QR · Marketing' },
      { title: 'Shared frontend packages', detail: 'UI · types · validation · API clients · realtime · configuration' },
      { title: 'Operational data', detail: 'API-backed order workflows · tenant and branch context · realtime events' },
      {
        title: 'Concierge interaction',
        detail: 'Menu question → read-only tools → live dish cards → existing customization flow',
      },
    ],
    outcomes: [
      'Deployed six applications in a monorepo with 12 workspaces and six shared internal packages.',
      'Connected a read-only AI menu assistant to the existing dish customization flow without introducing a separate ordering path.',
      'Pre-launch: no customer adoption or business-impact claims yet.',
      '[FILL: Servora client bundle size, route and measurement method]',
      '[FILL: Servora current passing unit and end-to-end test counts]',
    ],
    nextTime:
      'Before launch, I would validate the role-specific flows with restaurant staff and diners, then use those observations to prioritize UI changes and performance budgets.',
    links: servoraLinks.filter((link) => link.label !== 'API'),
    articleSlugs: [
      'react-monorepo-shared-contracts-not-shared-everything',
      'server-authoritative-business-rules-react-pos',
      'testing-the-seams-complex-react-products',
    ],
  },
  {
    slug: 'homesharp-terrasharp',
    name: 'HomeSharp / TerraSharp',
    category: 'Proptech & geospatial',
    summary: 'SEO-friendly Mumbai property collections and interactive geospatial maps built with Mapbox.',
    label: 'Client project, Software Workshop',
    role: 'Frontend development · proptech and geospatial interfaces',
    timeframe: 'During Software Workshop · Aug 2022 – Oct 2026',
    stack: ['Mapbox'],
    result: 'Shipped keyword-based property collections and integrated 15+ interactive Mapbox layers.',
    facts: [
      { value: 'Proptech', label: 'HomeSharp' },
      { value: 'Geospatial', label: 'TerraSharp' },
      { value: '15+', label: 'Mapbox data layers' },
    ],
    problem:
      'Property buyers searching for terms like “2 BHK flats in Mumbai” needed a landing page with relevant listings. The map needed to make multiple planning, property and infrastructure datasets explorable while keeping interactions responsive.',
    decisions: [
      'Designed and developed SEO-friendly collection pages for high-demand Mumbai property searches. Each collection had a dedicated URL slug, a title and description, and saved filters for the listings.',
      'Integrated 15+ real-estate layers in Mapbox, including CTSFP, NOC height, RRR (industrial, commercial and residential), metro, wards and tenders. Added layer filters and feature-level tooltips on hover.',
    ],
    approach: [
      {
        title: 'Server-rendered collection pages',
        detail:
          'The server resolved the URL slug and fetched the collection title, description and preset filters. The page passed those filters to the project search API. A collection configured for Mumbai and a ₹1–5 crore budget, for example, returned listings that matched those criteria.',
      },
      {
        title: 'Interactive Mapbox layers',
        detail:
          'Users could filter the available map data and hover over individual features to inspect their details. Map rendering and interactions stayed responsive while users explored multiple datasets.',
      },
    ],
    outcomes: [
      'Published collections targeting high-demand Mumbai property searches with relevant listings on arrival.',
      'Delivered a responsive, filterable map with hover details across 15+ data layers.',
    ],
    nextTime: '[FILL: HomeSharp and TerraSharp one frontend tradeoff or lesson you would apply differently]',
    links: [],
    articleSlugs: [],
  },
  {
    slug: 'tallylite',
    name: 'TallyLite',
    category: 'Browser-first business tools',
    summary: 'Customers, inventory, invoices and ledgers in a browser-first business app.',
    label: 'Solo project',
    role: 'Solo developer · business management interfaces',
    timeframe: '[FILL: TallyLite development timeframe]',
    stack: ['React', 'TypeScript'],
    result: 'GST and non-GST invoicing, inventory and reporting in one app.',
    facts: [
      { value: 'Browser-first', label: 'Business management' },
      { value: 'GST / non-GST', label: 'Invoicing' },
      { value: 'Import / export', label: 'Data portability and backups' },
    ],
    problem:
      'Customers, products, invoices, payments and stock all affect the same business records. The interface needs to make those connected workflows understandable in a browser-first application.',
    decisions: [
      'Built connected interfaces for customers, products, inventory, invoices, payments, returns, ledgers and reports so users can work through the business lifecycle.',
      'Supported GST and non-GST invoices to cover both invoicing workflows.',
      'Included import, export and backups so business records can be moved and retained.',
    ],
    approach: [
      { title: 'Business records', detail: 'Customers · products · inventory' },
      { title: 'Transactions', detail: 'Invoices · payments · returns' },
      { title: 'Review and portability', detail: 'Ledgers · reports · import/export · backups' },
    ],
    outcomes: [
      'Delivered a browser-first business app covering invoicing, inventory, payments, reporting and backups.',
    ],
    nextTime:
      'In a future iteration, I would prioritize observing complete invoice and return workflows before adding more reporting options.',
    links: tallyLiteLinks,
    articleSlugs: ['google-sheets-user-owned-database-architecture', 'money-gst-inventory-domain-modeling-typescript'],
    compact: true,
  },
];

export const getWorkProject = (slug: string) => workProjects.find((project) => project.slug === slug);
