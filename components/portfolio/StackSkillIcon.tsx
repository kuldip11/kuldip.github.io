import { AppIcon, type AppIconName } from '@/components/portfolio/AppIcon';
import type { portfolio } from '@/content/site';

type StackSkill = (typeof portfolio.stack.groups)[number]['items'][number];
type StackIcon = { asset: string; monochrome?: boolean } | { glyph: AppIconName; color: string };

// Brand assets are hosted locally. New artwork comes from SVG Logos, Simple Icons, and TanStack.
const icons: Record<StackSkill, StackIcon> = {
  React: { asset: 'react' },
  'Next.js (App Router)': { asset: 'nextdotjs', monochrome: true },
  TypeScript: { asset: 'typescript' },
  'Redux Toolkit': { asset: 'redux' },
  'TanStack Query / Router': { asset: 'tanstack' },
  'React Hook Form': { asset: 'reacthookform' },
  'Tailwind CSS': { asset: 'tailwindcss' },
  Vitest: { asset: 'vitest' },
  Playwright: { asset: 'playwright' },
  Lighthouse: { asset: 'lighthouse' },
  'WCAG / ARIA': { glyph: 'accessibility', color: 'text-info' },
  'Turborepo monorepos': { asset: 'turborepo' },
  'Shared component libraries': { glyph: 'apps', color: 'text-primary' },
  'SSR / SSG': { glyph: 'cloud', color: 'text-warning' },
  RBAC: { glyph: 'shield', color: 'text-danger' },
  Mapbox: { asset: 'mapbox' },
  Directus: { asset: 'directus' },
  Prismic: { asset: 'prismic' },
  'Vercel AI SDK': { asset: 'vercel', monochrome: true },
};

export const StackSkillIcon = ({ skill }: { skill: StackSkill }) => {
  const icon = icons[skill];

  return 'asset' in icon ? (
    <img
      src={`/tech-icons/${icon.asset}.svg`}
      width="16"
      height="16"
      alt=""
      loading="lazy"
      className={icon.monochrome ? 'stack-chip-icon stack-chip-icon--monochrome' : 'stack-chip-icon'}
    />
  ) : (
    <AppIcon name={icon.glyph} className={`stack-chip-icon ${icon.color}`} />
  );
};
