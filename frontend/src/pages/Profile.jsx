import { useState } from "react";
import AppLayout from "../components/AppLayout";
import PageHeader from "../components/PageHeader";
import { userApi } from "../api/endpoints";
import { useAuth } from "../context/AuthContext";

const CURRENCIES = ["INR", "USD", "EUR", "GBP"];

export default function Profile() {
  const { user, setUser } = useAuth();
  const [fullName, setFullName] = useState(user?.full_name || "");
  const [currency, setCurrency] = useState(user?.currency || "INR");
  const [country, setCountry] = useState(user?.country || "");
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    setSaved(false);
    try {
      const res = await userApi.update({ full_name: fullName, currency, country: country || null });
      setUser(res.data);
      setSaved(true);
    } catch {
      setError("Couldn't save your profile.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AppLayout>
      <PageHeader title="Profile" subtitle="Your account details." />

      <form
        onSubmit={handleSubmit}
        className="max-w-md space-y-4 rounded-lg border border-line bg-surface px-6 py-5 shadow-sm"
      >
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-soft">Full name</label>
          <input
            type="text"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-md border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-gold"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-soft">Email</label>
          <input
            type="email"
            disabled
            value={user?.email || ""}
            className="w-full cursor-not-allowed rounded-md border border-line bg-paper px-3 py-2 text-sm text-muted"
          />
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-soft">Currency</label>
          <select
            value={currency}
            onChange={(e) => setCurrency(e.target.value)}
            className="w-full rounded-md border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-gold"
          >
            {CURRENCIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="mb-1 block text-xs font-medium text-ink-soft">Country (optional)</label>
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="w-full rounded-md border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-gold"
          />
        </div>

        {error && <p className="text-sm text-rust">{error}</p>}
        {saved && <p className="text-sm text-gold">Saved.</p>}

        <button
          type="submit"
          disabled={submitting}
          className="rounded-md bg-ink px-5 py-2 text-sm font-medium text-paper hover:opacity-90 disabled:opacity-60"
        >
          {submitting ? "Saving…" : "Save changes"}
        </button>
      </form>
    </AppLayout>
  );
}
