import { AppIcon } from '@/components/portfolio/AppIcon';
import { guestMenu as copy, menuItems, type MenuItem } from '@/content/servora-demo';

import { DemoGlyph } from '../DemoGlyph';

import { rupees } from './cart';

type Props = {
  query: string;
  category: (typeof copy.categories)[number];
  onSearch: (value: string) => void;
  onCategory: (value: (typeof copy.categories)[number]) => void;
  onCustomize: (item: MenuItem) => void;
};

export const CustomerMenuScreen = ({ query, category, onSearch, onCategory, onCustomize }: Props) => {
  const search = query.trim().toLowerCase();
  const filtered = menuItems.filter(
    (item) =>
      (category === 'Popular' || item.category === category) &&
      `${item.name} ${item.description}`.toLowerCase().includes(search),
  );
  const showFeatured = category === 'Popular' && !search;

  return (
    <>
      <header className="bg-demo-brand p-4 text-white sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-xs font-semibold tracking-widest text-white/75 uppercase">{copy.welcome}</p>
            <h3 className="mt-1 font-serif text-3xl font-bold">{copy.restaurant}</h3>
          </div>
          <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold">{copy.table}</span>
        </div>
        <p className="mt-2 text-sm text-white/85">{copy.welcomeNote}</p>
        <label className="mt-4 flex min-h-11 items-center gap-2 rounded-lg bg-demo-card px-3 text-demo-muted">
          <DemoGlyph icon="search" />
          <input
            type="search"
            value={query}
            onChange={(event) => onSearch(event.target.value)}
            aria-label={copy.search}
            placeholder={copy.search}
            className="min-w-0 flex-1 py-2 text-sm text-demo-ink placeholder:text-demo-muted"
          />
        </label>
      </header>
      <div className="p-3 sm:p-4">
        <div className="flex flex-wrap gap-1.5">
          {copy.categories.map((label) => (
            <button
              key={label}
              type="button"
              aria-pressed={label === category}
              onClick={() => onCategory(label)}
              className="min-h-9 rounded-full border border-demo-line bg-demo-card px-3 text-xs font-semibold aria-pressed:border-demo-brand aria-pressed:bg-demo-brand aria-pressed:text-white"
            >
              {label}
            </button>
          ))}
        </div>
        {filtered.length === 0 ? <p className="mt-5 py-3 text-sm text-demo-muted">{copy.noMatches}</p> : null}
        {showFeatured ? <h4 className="mt-4 font-serif text-xl font-bold">{copy.featured}</h4> : null}
        <ul className="mt-2 grid gap-2">
          {filtered.map((item, index) => {
            const featured = showFeatured && index === 0;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  className={
                    featured
                      ? 'flex min-h-32 w-full items-end justify-between gap-3 rounded-2xl bg-demo-feature p-4 text-left text-white'
                      : 'grid min-h-20 w-full grid-cols-[2.5rem_minmax(0,1fr)_1.75rem] items-center gap-2 rounded-xl border border-demo-line bg-demo-card p-2.5 text-left sm:grid-cols-[3rem_minmax(0,1fr)_2rem] sm:gap-3'
                  }
                  onClick={() => onCustomize(item)}
                >
                  {featured ? null : (
                    <span className="grid size-10 place-items-center rounded-lg bg-demo-warm text-demo-feature sm:size-12">
                      <AppIcon name={item.category === 'Coffee' ? 'cloud' : 'featured'} />
                    </span>
                  )}
                  <span>
                    <strong className={featured ? 'block font-serif text-2xl' : 'block text-sm'}>{item.name}</strong>
                    <span
                      className={featured ? 'mt-1 block text-sm text-white/85' : 'mt-0.5 block text-xs text-demo-muted'}
                    >
                      {item.description}
                    </span>
                    <span className="mt-1 block text-sm font-semibold">{rupees(item.price)}</span>
                  </span>
                  <span
                    className={
                      featured
                        ? 'grid size-9 shrink-0 place-items-center rounded-full bg-white text-demo-feature'
                        : 'grid size-7 place-items-center rounded-full bg-demo-brand text-white'
                    }
                  >
                    <AppIcon name="plus" />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
};
