import { GlyphIcon } from '@/components/portfolio/GlyphIcon';

type TechnologyGroup = {
  readonly label: string;
  readonly icon: string;
  readonly items: readonly string[];
};

const toolLogos = new Map<string, { slug: string; monochrome?: boolean }>([
  ['React', { slug: 'react' }],
  ['Next.js', { slug: 'nextdotjs', monochrome: true }],
  ['TypeScript', { slug: 'typescript' }],
  ['JavaScript', { slug: 'javascript' }],
  ['Tailwind CSS', { slug: 'tailwindcss' }],
  ['GitHub Actions', { slug: 'github', monochrome: true }],
  ['Git', { slug: 'git' }],
  ['Node.js', { slug: 'nodedotjs' }],
  ['PostgreSQL', { slug: 'postgresql' }],
]);

export const TechnologyGroups = ({ groups }: { groups: readonly TechnologyGroup[] }) => (
  <div className="mt-8 divide-y divide-border border-y border-border sm:mt-10">
    {groups.map((group) => (
      <div
        className="grid items-start gap-4 py-5 sm:grid-cols-[minmax(13rem,1fr)_3fr] sm:gap-6 sm:py-6"
        key={group.label}
      >
        <h3 className="flex min-h-9 items-center gap-3 text-sm font-semibold text-foreground">
          <span
            aria-hidden="true"
            className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary"
          >
            <GlyphIcon glyph={group.icon} className="size-4" />
          </span>
          {group.label}
        </h3>
        <ul data-motion-stagger="" className="flex min-w-0 list-none flex-wrap gap-2 p-0">
          {group.items.map((name) => {
            const logo = toolLogos.get(name);
            return (
              <li className="max-w-full" key={name}>
                <span
                  data-motion-tilt=""
                  className="inline-flex min-h-9 max-w-full items-center gap-2 rounded-lg border border-border bg-page px-3 py-1.5 text-sm font-medium text-foreground"
                >
                  {logo &&
                    (logo.monochrome ? (
                      <span
                        aria-hidden="true"
                        className="size-4 shrink-0 bg-foreground mask-contain mask-center mask-no-repeat"
                        style={{ maskImage: `url(/tech-icons/${logo.slug}.svg)` }}
                      />
                    ) : (
                      <img
                        src={`/tech-icons/${logo.slug}.svg`}
                        alt=""
                        width="16"
                        height="16"
                        loading="lazy"
                        className="size-4 shrink-0 object-contain"
                      />
                    ))}
                  {name}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    ))}
  </div>
);
