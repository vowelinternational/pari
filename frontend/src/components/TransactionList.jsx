import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { formatDate, formatMoney } from "../utils/format";

export default function TransactionList({ transactions, currency }) {
  if (!transactions || transactions.length === 0) {
    return <p className="text-sm text-muted">Nothing logged yet — add your first income or expense.</p>;
  }

  return (
    <ul className="divide-y divide-line">
      {transactions.map((t) => (
        <li key={`${t.type}-${t.id}`} className="flex items-center justify-between py-3">
          <div className="flex items-center gap-3">
            <span
              className={`flex h-8 w-8 items-center justify-center rounded-full ${
                t.type === "income" ? "bg-gold/15 text-gold" : "bg-rust/15 text-rust"
              }`}
            >
              {t.type === "income" ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
            </span>
            <div>
              <p className="text-sm font-medium text-ink">{t.label}</p>
              <p className="text-xs text-muted">{formatDate(t.date)}</p>
            </div>
          </div>
          <span className={`tabular text-sm font-medium ${t.type === "income" ? "text-gold" : "text-rust"}`}>
            {t.type === "income" ? "+" : "−"}
            {formatMoney(t.amount, currency)}
          </span>
        </li>
      ))}
    </ul>
  );
}
