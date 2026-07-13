import { formatMoney } from "../utils/format";

export default function CategoryBars({ breakdown, currency }) {
  if (!breakdown || breakdown.length === 0) {
    return <p className="text-sm text-muted">No expenses logged yet.</p>;
  }

  const max = Math.max(...breakdown.map((b) => b.total));

  return (
    <div className="space-y-3">
      {breakdown.map((item) => (
        <div key={item.category}>
          <div className="mb-1 flex items-baseline justify-between text-sm">
            <span className="text-ink-soft">{item.category}</span>
            <span className="tabular text-ink">{formatMoney(item.total, currency)}</span>
          </div>
          <div className="h-2 w-full rounded-full bg-paper">
            <div
              className="h-2 rounded-full bg-gold"
              style={{ width: `${Math.max((item.total / max) * 100, 4)}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
