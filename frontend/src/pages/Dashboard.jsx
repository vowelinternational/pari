import { useEffect, useState } from "react";
import AppLayout from "../components/AppLayout";
import PageHeader from "../components/PageHeader";
import StatCard from "../components/StatCard";
import CategoryBars from "../components/CategoryBars";
import TransactionList from "../components/TransactionList";
import { dashboardApi } from "../api/endpoints";
import { useAuth } from "../context/AuthContext";
import { formatMoney } from "../utils/format";

export default function Dashboard() {
  const { user } = useAuth();
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    dashboardApi
      .summary()
      .then((res) => setSummary(res.data))
      .catch(() => setError("Couldn't load your dashboard right now."))
      .finally(() => setLoading(false));
  }, []);

  const currency = user?.currency || "INR";
  const firstName = user?.full_name?.split(" ")[0];

  return (
    <AppLayout>
      <PageHeader title={`Welcome back, ${firstName || ""}`} subtitle="Here's where your household stands." />

      {loading && <p className="text-sm text-muted">Loading your numbers…</p>}
      {error && <p className="text-sm text-rust">{error}</p>}

      {summary && (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <StatCard label="Total income" value={formatMoney(summary.total_income, currency)} tone="gold" />
            <StatCard label="Total expenses" value={formatMoney(summary.total_expenses, currency)} tone="rust" />
            <StatCard
              label="Balance"
              value={formatMoney(summary.balance, currency)}
              tone={summary.balance >= 0 ? "ink" : "rust"}
              sub={`${formatMoney(summary.month_income, currency)} in / ${formatMoney(
                summary.month_expenses,
                currency
              )} out this month`}
            />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-5">
            <div className="rounded-lg border border-line bg-surface px-6 py-5 shadow-sm lg:col-span-2">
              <h2 className="ledger-double-rule pb-2 font-display text-base font-semibold text-ink">
                Spending by category
              </h2>
              <div className="mt-4">
                <CategoryBars breakdown={summary.expense_breakdown} currency={currency} />
              </div>
            </div>

            <div className="rounded-lg border border-line bg-surface px-6 py-5 shadow-sm lg:col-span-3">
              <h2 className="ledger-double-rule pb-2 font-display text-base font-semibold text-ink">
                Recent activity
              </h2>
              <div className="mt-2">
                <TransactionList transactions={summary.recent_transactions} currency={currency} />
              </div>
            </div>
          </div>
        </>
      )}
    </AppLayout>
  );
}
