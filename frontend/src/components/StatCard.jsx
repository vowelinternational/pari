export default function StatCard({ label, value, tone = "ink", sub }) {
  const toneClass = {
    ink: "text-ink",
    gold: "text-gold",
    rust: "text-rust",
  }[tone];

  return (
    <div className="rounded-lg border border-line bg-surface px-5 py-4 shadow-sm">
      <p className="text-xs font-medium uppercase tracking-wider text-muted">{label}</p>
      <p className={`tabular font-display mt-1 text-3xl font-semibold ${toneClass}`}>{value}</p>
      {sub && <p className="mt-1 text-xs text-muted">{sub}</p>}
    </div>
  );
}
