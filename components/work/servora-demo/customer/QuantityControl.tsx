import { AppIcon } from '@/components/portfolio/AppIcon';
import { guestMenu as copy } from '@/content/servora-demo';

import { DemoGlyph } from '../DemoGlyph';

export const QuantityControl = ({ value, onChange }: { value: number; onChange: (value: number) => void }) => (
  <div className="inline-flex shrink-0 items-center gap-1 rounded-lg bg-demo-muted-surface text-sm font-semibold">
    <button
      type="button"
      aria-label={copy.decrease}
      disabled={value <= 1}
      onClick={() => onChange(value - 1)}
      className="grid size-9 place-items-center disabled:opacity-35"
    >
      <DemoGlyph icon="minus" />
    </button>
    <span>{value}</span>
    <button
      type="button"
      aria-label={copy.increase}
      onClick={() => onChange(value + 1)}
      className="grid size-9 place-items-center"
    >
      <AppIcon name="plus" />
    </button>
  </div>
);
