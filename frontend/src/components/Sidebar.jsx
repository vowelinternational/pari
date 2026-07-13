import { NavLink } from "react-router-dom";
import { LayoutDashboard, Wallet, Receipt, Users, UserCircle, LogOut, Sparkles } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/income", label: "Income", icon: Wallet },
  { to: "/expenses", label: "Expenses", icon: Receipt },
  { to: "/insights", label: "AI Insights", icon: Sparkles },
  { to: "/family", label: "Family", icon: Users },
  { to: "/profile", label: "Profile", icon: UserCircle },
];

export default function Sidebar() {
  const { user, logout } = useAuth();

  return (
    <aside className="flex h-screen w-60 shrink-0 flex-col border-r border-line bg-surface">
      <div className="px-6 py-7">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-semibold text-ink">PARI</span>
          <span className="text-[11px] uppercase tracking-wider text-muted">v0.2</span>
        </div>
        <p className="mt-1 text-xs text-muted">Financial home assistant</p>
      </div>

      <nav className="flex-1 space-y-1 px-3">
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors ${
                isActive
                  ? "bg-ink text-paper"
                  : "text-ink-soft hover:bg-paper hover:text-ink"
              }`
            }
          >
            <Icon size={17} strokeWidth={1.75} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="ledger-rule mx-3" />

      <div className="px-3 py-4">
        <div className="mb-2 px-3">
          <p className="truncate text-sm font-medium text-ink">{user?.full_name}</p>
          <p className="truncate text-xs text-muted">{user?.email}</p>
        </div>
        <button
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-sm text-ink-soft transition-colors hover:bg-paper hover:text-rust"
        >
          <LogOut size={17} strokeWidth={1.75} />
          Log out
        </button>
      </div>
    </aside>
  );
}
