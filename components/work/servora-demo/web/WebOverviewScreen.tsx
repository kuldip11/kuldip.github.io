import { posCopy as copy } from '@/content/servora-operations-demo';

export const WebOverviewScreen = () => (
  <div>
    <h4 className="text-lg font-bold">{copy.overviewTitle}</h4>
    <dl className="mt-3 grid grid-cols-3 gap-1.5">
      {copy.metrics.map(([label, value]) => (
        <div key={label} className="rounded-lg border border-demo-line bg-demo-card p-2 sm:p-3">
          <dt className="text-xs text-demo-muted">{label}</dt>
          <dd className="mt-1 text-sm font-bold sm:text-base">{value}</dd>
        </div>
      ))}
    </dl>
    <div className="mt-3 rounded-xl border border-demo-line bg-demo-card p-3">
      <h5 className="text-sm font-bold">{copy.chart}</h5>
      <div aria-hidden="true" className="mt-4 flex h-24 items-end gap-1.5">
        {copy.chartHeights.map((height) => (
          <span
            key={height}
            style={{ height: `${height}%` }}
            className="flex-1 rounded-t bg-demo-muted-surface nth-[3n]:bg-demo-brand"
          />
        ))}
      </div>
    </div>
  </div>
);
