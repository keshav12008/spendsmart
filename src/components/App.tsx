"use client";

import { useEffect, useState } from "react";
import { LayoutDashboard, ListOrdered, LogOut, Menu, PiggyBank, PlusCircle, X } from "lucide-react";
import { api } from "@/lib/client-api";
import AuthPortal, { type AppUser } from "./AuthPortal";
import Dashboard from "./Dashboard";
import AddExpense from "./AddExpense";
import Expenses from "./Expenses";
import BudgetGoals from "./BudgetGoals";
import { Logo, Spinner, ToastProvider } from "./ui";

type View = "dashboard" | "add" | "expenses" | "budget";

const NAV: { id: View; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "add", label: "Add Expense", icon: PlusCircle },
  { id: "expenses", label: "My Expenses", icon: ListOrdered },
  { id: "budget", label: "Budget & Goals", icon: PiggyBank },
];

function Shell({ user, onLogout }: { user: AppUser; onLogout: () => void }) {
  const [view, setView] = useState<View>("dashboard");
  const [open, setOpen] = useState(false);

  const go = (v: View) => {
    setView(v);
    setOpen(false);
    window.scrollTo({ top: 0 });
  };

  const sidebar = (
    <div className="flex h-full flex-col bg-gradient-to-b from-[#0D1E36] to-[#173A60] p-5 text-white">
      <div className="mb-8 mt-1 px-1">
        <Logo light />
      </div>
      <nav className="flex-1 space-y-1.5">
        {NAV.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => go(id)}
            aria-current={view === id ? "page" : undefined}
            className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-semibold transition ${
              view === id ? "bg-[#2764D8] text-white shadow-lg shadow-[#2764D8]/30" : "text-slate-300 hover:bg-white/10"
            }`}
          >
            <Icon size={19} /> {label}
          </button>
        ))}
      </nav>
      <div className="rounded-xl bg-white/10 p-3">
        <div className="flex items-center gap-3">
          <div className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#13B89A] text-sm font-bold">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="min-w-0">
            <div className="truncate text-sm font-semibold">{user.name}</div>
            <div className="truncate text-xs text-slate-300">{user.email}</div>
          </div>
        </div>
        <button onClick={onLogout} className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-white/10 py-2 text-sm font-semibold hover:bg-white/20">
          <LogOut size={16} /> Sign out
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 lg:block">{sidebar}</aside>

      <header className="sticky top-0 z-30 flex items-center justify-between bg-[#0D1E36] px-4 py-3 text-white lg:hidden">
        <Logo light />
        <button onClick={() => setOpen(true)} aria-label="Open menu" className="rounded-lg p-2 hover:bg-white/10">
          <Menu size={22} />
        </button>
      </header>

      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fade-in absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72 max-w-[85vw]">
            {sidebar}
            <button onClick={() => setOpen(false)} aria-label="Close menu" className="absolute right-3 top-4 rounded-lg p-1.5 text-white hover:bg-white/10">
              <X size={20} />
            </button>
          </div>
        </div>
      )}

      <main className="px-4 py-6 sm:px-8 sm:py-8 lg:ml-64">
        <div className="mx-auto max-w-6xl">
          {view === "dashboard" && <Dashboard userName={user.name} go={go} />}
          {view === "add" && <AddExpense onSaved={() => {}} />}
          {view === "expenses" && <Expenses go={go} />}
          {view === "budget" && <BudgetGoals />}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState<AppUser | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    api<{ user: AppUser | null }>("/api/auth/session")
      .then((r) => setUser(r.user))
      .catch(() => setUser(null))
      .finally(() => setChecking(false));
  }, []);

  async function logout() {
    try {
      await api("/api/auth/logout", { method: "POST" });
    } finally {
      setUser(null);
    }
  }

  return (
    <ToastProvider>
      {checking ? <Spinner /> : user ? <Shell key={user.id} user={user} onLogout={logout} /> : <AuthPortal onAuthed={setUser} />}
    </ToastProvider>
  );
}
