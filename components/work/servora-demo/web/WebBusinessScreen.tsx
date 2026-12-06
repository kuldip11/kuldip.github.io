import { posCopy as copy } from '@/content/servora-operations-demo';

type Props = { franchiseCreated: boolean; onFranchiseCreate: () => void; onBranch: (branch: string) => void };

export const WebBusinessScreen = ({ franchiseCreated, onFranchiseCreate, onBranch }: Props) => (
  <div className="space-y-3">
    <h4 className="text-lg font-bold">{copy.businessTitle}</h4>
    <div className="rounded-xl border border-demo-line bg-demo-card p-3">
      <strong className="text-sm">{copy.business}</strong>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        <div className="rounded-lg bg-demo-muted-surface p-3 text-xs">
          <strong className="block text-demo-brand">{copy.franchise}</strong>
          <span className="text-demo-muted">{copy.businessDetails}</span>
        </div>
        <button
          type="button"
          disabled={franchiseCreated}
          onClick={onFranchiseCreate}
          className="min-h-11 rounded-lg border border-dashed border-demo-line p-3 text-left text-xs font-semibold text-demo-brand disabled:bg-demo-muted-surface"
        >
          {franchiseCreated ? copy.newFranchise : copy.createFranchise}
        </button>
      </div>
    </div>
    <div className="rounded-xl border border-demo-line bg-demo-card p-3">
      <h5 className="text-sm font-bold">{copy.branch}</h5>
      <div className="mt-2 flex flex-wrap gap-2">
        {copy.branches.map((branch) => (
          <button
            key={branch}
            type="button"
            onClick={() => onBranch(branch)}
            className="min-h-10 rounded-lg bg-demo-muted-surface px-2.5 text-xs font-semibold text-demo-brand"
          >
            {branch}
          </button>
        ))}
      </div>
    </div>
  </div>
);
