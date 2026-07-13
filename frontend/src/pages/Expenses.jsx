import { useEffect, useState } from "react";
import { Plus, Trash2, X } from "lucide-react";
import AppLayout from "../components/AppLayout";
import PageHeader from "../components/PageHeader";
import { expenseApi } from "../api/endpoints";
import { useAuth } from "../context/AuthContext";
import { formatDate, formatMoney } from "../utils/format";

const todayISO = () => new Date().toISOString().slice(0, 10);

export default function Expenses() {
  const { user } = useAuth();
  const currency = user?.currency || "INR";

  const [entries, setEntries] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("");
  const [date, setDate] = useState(todayISO());
  const [description, setDescription] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function load() {
    setLoading(true);
    Promise.all([expenseApi.list(), expenseApi.categories()])
      .then(([listRes, catRes]) => {
        setEntries(listRes.data);
        setCategories(catRes.data);
        if (!category && catRes.data.length) setCategory(catRes.data[0]);
      })
      .catch(() => setError("Couldn't load your expense records."))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await expenseApi.create({ amount: parseFloat(amount), category, date, description: description || null });
      setAmount("");
      setDescription("");
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.response?.data?.detail || "Couldn't save that expense entry.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(id) {
    try {
      await expenseApi.remove(id);
      setEntries((prev) => prev.filter((e) => e.id !== id));
    } catch {
      setError("Couldn't delete that entry.");
    }
  }

  return (
    <AppLayout>
      <PageHeader
        title="Expenses"
        subtitle="Everything going out of the household."
        action={
          <button
            onClick={() => setShowForm((s) => !s)}
            className="flex items-center gap-1.5 rounded-md bg-ink px-4 py-2 text-sm font-medium text-paper hover:opacity-90"
          >
            {showForm ? <X size={16} /> : <Plus size={16} />}
            {showForm ? "Cancel" : "Add expense"}
          </button>
        }
      />

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="mb-6 grid grid-cols-1 gap-4 rounded-lg border border-line bg-surface p-5 shadow-sm sm:grid-cols-4"
        >
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-soft">Amount</label>
            <input
              type="number"
              step="0.01"
              min="0.01"
              required
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full rounded-md border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-soft">Category</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-md border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-gold"
            >
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-soft">Date</label>
            <input
              type="date"
              required
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full rounded-md border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium text-ink-soft">Note (optional)</label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full rounded-md border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-gold"
            />
          </div>
          <div className="sm:col-span-4">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-md bg-rust px-5 py-2 text-sm font-medium text-paper hover:opacity-90 disabled:opacity-60"
            >
              {submitting ? "Saving…" : "Save expense"}
            </button>
          </div>
        </form>
      )}

      {error && <p className="mb-4 text-sm text-rust">{error}</p>}

      <div className="rounded-lg border border-line bg-surface shadow-sm">
        {loading ? (
          <p className="p-5 text-sm text-muted">Loading…</p>
        ) : entries.length === 0 ? (
          <p className="p-5 text-sm text-muted">No expenses logged yet. Add your first entry above.</p>
        ) : (
          <ul className="divide-y divide-line">
            {entries.map((entry) => (
              <li key={entry.id} className="flex items-center justify-between px-5 py-3">
                <div>
                  <p className="text-sm font-medium text-ink">{entry.category}</p>
                  <p className="text-xs text-muted">
                    {formatDate(entry.date)}
                    {entry.description ? ` · ${entry.description}` : ""}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="tabular text-sm font-medium text-rust">
                    −{formatMoney(entry.amount, currency)}
                  </span>
                  {entry.user_id === user?.id && (
                    <button
                      onClick={() => handleDelete(entry.id)}
                      className="text-muted hover:text-rust"
                      title="Delete"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AppLayout>
  );
}
