import { useEffect, useState } from "react";
import AppLayout from "../components/AppLayout";
import PageHeader from "../components/PageHeader";
import { familyApi } from "../api/endpoints";
import { useAuth } from "../context/AuthContext";

export default function Family() {
  const { refreshUser } = useAuth();
  const [family, setFamily] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [familyName, setFamilyName] = useState("");
  const [inviteCode, setInviteCode] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function load() {
    setLoading(true);
    familyApi
      .me()
      .then((res) => setFamily(res.data))
      .catch(() => setFamily(null))
      .finally(() => setLoading(false));
  }

  useEffect(load, []);

  async function handleCreate(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await familyApi.create({ name: familyName });
      await refreshUser();
      load();
    } catch (err) {
      setError(err.response?.data?.detail || "Couldn't create the family.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleJoin(e) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    try {
      await familyApi.join({ invite_code: inviteCode });
      await refreshUser();
      load();
    } catch (err) {
      setError(err.response?.data?.detail || "Couldn't join with that invite code.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AppLayout>
      <PageHeader title="Family" subtitle="Share income and expenses with your household." />

      {loading ? (
        <p className="text-sm text-muted">Loading…</p>
      ) : family ? (
        <div className="rounded-lg border border-line bg-surface px-6 py-5 shadow-sm">
          <h2 className="font-display text-lg font-semibold text-ink">{family.name}</h2>
          <p className="mt-1 text-sm text-muted">
            Invite code: <span className="font-mono font-medium text-ink">{family.invite_code}</span> — share this
            with anyone who should see your household's finances.
          </p>

          <div className="ledger-rule mt-5 pb-5">
            <h3 className="mb-2 text-xs font-medium uppercase tracking-wider text-muted">Members</h3>
            <ul className="space-y-1.5">
              {family.members.map((m) => (
                <li key={m.id} className="text-sm text-ink-soft">
                  {m.full_name} <span className="text-muted">· {m.email}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          <form
            onSubmit={handleCreate}
            className="space-y-3 rounded-lg border border-line bg-surface px-6 py-5 shadow-sm"
          >
            <h2 className="font-display text-base font-semibold text-ink">Start a family</h2>
            <p className="text-sm text-muted">Create a household and invite others to join it.</p>
            <input
              type="text"
              required
              placeholder="e.g. Anton Household"
              value={familyName}
              onChange={(e) => setFamilyName(e.target.value)}
              className="w-full rounded-md border border-line bg-paper px-3 py-2 text-sm outline-none focus:border-gold"
            />
            <button
              type="submit"
              disabled={submitting}
              className="rounded-md bg-ink px-4 py-2 text-sm font-medium text-paper hover:opacity-90 disabled:opacity-60"
            >
              Create family
            </button>
          </form>

          <form
            onSubmit={handleJoin}
            className="space-y-3 rounded-lg border border-line bg-surface px-6 py-5 shadow-sm"
          >
            <h2 className="font-display text-base font-semibold text-ink">Join a family</h2>
            <p className="text-sm text-muted">Have an invite code? Join an existing household.</p>
            <input
              type="text"
              required
              placeholder="Invite code"
              value={inviteCode}
              onChange={(e) => setInviteCode(e.target.value)}
              className="w-full rounded-md border border-line bg-paper px-3 py-2 text-sm uppercase outline-none focus:border-gold"
            />
            <button
              type="submit"
              disabled={submitting}
              className="rounded-md bg-gold px-4 py-2 text-sm font-medium text-ink hover:opacity-90 disabled:opacity-60"
            >
              Join family
            </button>
          </form>
        </div>
      )}

      {error && <p className="mt-4 text-sm text-rust">{error}</p>}
    </AppLayout>
  );
}
