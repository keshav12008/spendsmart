"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { AlertTriangle, CheckCircle2, Plus, Target, Trash2 } from "lucide-react";
import { api, post } from "@/lib/client-api";
import { formatDate, formatINR } from "@/lib/format";
import type { DashboardData } from "@/lib/insights";
import { Modal, PageHeader, Spinner, useToast } from "./ui";

type Goal = { id: number; title: string; targetAmount: number; savedAmount: number; targetDate: string | null };

export default function BudgetGoals() {
  const toast = useToast();
  const [dash, setDash] = useState<DashboardData | null>(null);
  const [goals, setGoals] = useState<Goal[] | null>(null);
  const [budgetInput, setBudgetInput] = useState("");
  const [savingBudget, setSavingBudget] = useState(false);
  const [title, setTitle] = useState("");
  const [target, setTarget] = useState("");
  const [saved, setSaved] = useState("");
  const [targetDate, setTargetDate] = useState("");
  const [addAmt, setAddAmt] = useState<Record<number, string>>({});
  const [deleting, setDeleting] = useState<Goal | null>(null);

  const load = useCallback(async () => {
    try {
      const [d, g] = await Promise.all([
        api<{ dashboard: DashboardData }>("/api/dashboard"),
        api<{ goals: Goal[] }>("/api/goals"),
      ]);
      setDash(d.dashboard);
      setBudgetInput((cur) => cur || String(d.dashboard.budget));
      setGoals(g.goals);
    } catch (e) {
      toast(e instanceof Error ? e.message : "Failed to load", "error");
    }
  }, [toast]);

  useEffect(() => {
    load();
  }, [load]);

  async function saveBudget(e: FormEvent) {
    e.preventDefault();
    setSavingBudget(true);
    try {
      await api("/api/budget", { method: "PUT", body: JSON.stringify({ monthlyBudget: Number(budgetInput) }) });
      toast(`Monthly budget set to ${formatINR(Number(budgetInput))}`, "success");
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Could not save budget", "error");
    } finally {
      setSavingBudget(false);
    }
  }

  async function addGoal(e: FormEvent) {
    e.preventDefault();
    try {
      await post("/api/goals", { title, targetAmount: Number(target), savedAmount: saved ? Number(saved) : 0, targetDate: targetDate || null });
      setTitle("");
      setTarget("");
      setSaved("");
      setTargetDate("");
      toast("Savings goal created", "success");
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Could not create goal", "error");
    }
  }

  async function contribute(g: Goal, sign: 1 | -1) {
    const n = Number(addAmt[g.id]);
    if (!Number.isFinite(n) || n <= 0) return toast("Enter an amount first", "warn");
    try {
      const r = await api<{ goal: Goal }>(`/api/goals/${g.id}`, { method: "PUT", body: JSON.stringify({ addAmount: sign * n }) });
      setAddAmt((s) => ({ ...s, [g.id]: "" }));
      if (r.goal.savedAmount >= r.goal.targetAmount) toast(`🎉 Goal reached: ${g.title}!`, "success");
      else toast(sign > 0 ? `Added ${formatINR(n)} to ${g.title}` : `Withdrew ${formatINR(n)}`, "success");
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Update failed", "error");
    }
  }

  async function removeGoal() {
    if (!deleting) return;
    try {
      await api(`/api/goals/${deleting.id}`, { method: "DELETE" });
      toast("Goal deleted", "success");
      setDeleting(null);
      await load();
    } catch (err) {
      toast(err instanceof Error ? err.message : "Delete failed", "error");
    }
  }

  if (!dash || !goals) return <Spinner />;

  const pct = dash.percentUsed;
  const color = pct >= 100 ? "#DC2626" : pct >= 80 ? "#F59E0B" : "#13B89A";

  return (
    <div className="fade-in">
      <PageHeader title="Budget & Goals" subtitle="Set a monthly limit and save towards what matters." />

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="card p-6">
          <h2 className="mb-1 font-bold text-[#0D1E36]">Monthly budget</h2>
          <p className="mb-4 text-sm text-slate-500">You&apos;ll be warned at 80% and alerted at 100%.</p>

          <div className="mb-1 flex items-baseline justify-between">
            <span className="text-3xl font-extrabold text-[#0D1E36]">{formatINR(dash.spent)}</span>
            <span className="text-sm text-slate-500">of {formatINR(dash.budget)}</span>
          </div>
          <div className="relative mt-3 h-4 overflow-hidden rounded-full bg-slate-100">
            <div className="h-full rounded-full transition-all duration-700" style={{ width: `${Math.min(pct, 100)}%`, background: color }} />
            <span className="absolute inset-y-0 left-[80%] w-px bg-slate-400/70" title="80% warning" />
          </div>
          <div className="mt-1 flex justify-between text-[11px] text-slate-400">
            <span>₹0</span>
            <span className="ml-[55%]">80%</span>
            <span>100%</span>
          </div>

          <div
            className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3 text-sm ${
              pct >= 100 ? "border-red-200 bg-red-50 text-red-800" : pct >= 80 ? "border-amber-200 bg-amber-50 text-amber-900" : "border-emerald-200 bg-emerald-50 text-emerald-900"
            }`}
          >
            {pct >= 80 ? <AlertTriangle size={18} className="mt-0.5 shrink-0" /> : <CheckCircle2 size={18} className="mt-0.5 shrink-0" />}
            <span>
              {pct >= 100
                ? `Budget exceeded by ${formatINR(dash.spent - dash.budget)}.`
                : pct >= 80
                  ? `${pct.toFixed(0)}% used — only ${formatINR(dash.remaining)} left this month.`
                  : `${pct.toFixed(0)}% used — ${formatINR(dash.remaining)} still available.`}
            </span>
          </div>

          <form onSubmit={saveBudget} className="mt-5 flex gap-3">
            <input className="input" type="number" min="100" step="100" value={budgetInput} onChange={(e) => setBudgetInput(e.target.value)} required aria-label="Monthly budget in rupees" />
            <button className="btn btn-primary shrink-0" disabled={savingBudget}>
              {savingBudget ? "Saving…" : "Update"}
            </button>
          </form>
          <div className="mt-3 flex flex-wrap gap-2">
            {[5000, 8000, 10000, 15000].map((v) => (
              <button key={v} type="button" onClick={() => setBudgetInput(String(v))} className="rounded-full border border-[#d7dfeb] px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50">
                {formatINR(v)}
              </button>
            ))}
          </div>
        </section>

        <section className="card p-6">
          <h2 className="mb-1 font-bold text-[#0D1E36]">New savings goal</h2>
          <p className="mb-4 text-sm text-slate-500">A laptop, headphones, a trip — name it and track it.</p>
          <form onSubmit={addGoal} className="space-y-3">
            <input className="input" placeholder="Goal name (e.g. Laptop)" maxLength={80} value={title} onChange={(e) => setTitle(e.target.value)} required />
            <div className="grid grid-cols-2 gap-3">
              <input className="input" type="number" min="1" placeholder="Target (₹)" value={target} onChange={(e) => setTarget(e.target.value)} required />
              <input className="input" type="number" min="0" placeholder="Already saved (₹)" value={saved} onChange={(e) => setSaved(e.target.value)} />
            </div>
            <label className="block text-xs font-semibold text-slate-500">
              Target date (optional)
              <input className="input mt-1" type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} />
            </label>
            <button className="btn btn-primary w-full">
              <Plus size={16} /> Create goal
            </button>
          </form>
        </section>
      </div>

      <h2 className="mb-3 mt-8 flex items-center gap-2 text-lg font-bold text-[#0D1E36]">
        <Target size={20} className="text-[#13B89A]" /> Your savings goals
      </h2>
      {goals.length === 0 ? (
        <div className="card p-10 text-center text-sm text-slate-400">No goals yet — create your first one above.</div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {goals.map((g) => {
            const p = Math.min((g.savedAmount / g.targetAmount) * 100, 100);
            const done = p >= 100;
            const daysLeft = g.targetDate ? Math.ceil((new Date(g.targetDate).getTime() - Date.now()) / 86400000) : null;
            const need = g.targetAmount - g.savedAmount;
            return (
              <div key={g.id} className="card p-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-[#0D1E36]">{g.title}</h3>
                    <p className="text-xs text-slate-500">
                      {g.targetDate ? `Target ${formatDate(g.targetDate)}${daysLeft !== null && daysLeft >= 0 ? ` · ${daysLeft} days left` : " · date passed"}` : "No deadline"}
                    </p>
                  </div>
                  <button onClick={() => setDeleting(g)} className="rounded-lg p-2 text-slate-400 hover:bg-red-50 hover:text-red-600" aria-label={`Delete ${g.title}`}>
                    <Trash2 size={16} />
                  </button>
                </div>
                <div className="mt-4 flex items-baseline justify-between text-sm">
                  <b className="text-lg text-slate-900">{formatINR(g.savedAmount)}</b>
                  <span className="text-slate-500">of {formatINR(g.targetAmount)}</span>
                </div>
                <div className="mt-2 h-3 overflow-hidden rounded-full bg-slate-100">
                  <div className="h-full rounded-full bg-gradient-to-r from-[#2764D8] to-[#13B89A] transition-all duration-700" style={{ width: `${p}%` }} />
                </div>
                <p className="mt-1.5 text-xs text-slate-500">
                  {done ? "🎉 Goal achieved!" : `${p.toFixed(0)}% — ${formatINR(need)} to go${daysLeft && daysLeft > 30 ? ` (≈ ${formatINR(need / Math.ceil(daysLeft / 30))}/month)` : ""}`}
                </p>
                {!done && (
                  <div className="mt-4 flex gap-2">
                    <input className="input" type="number" min="1" placeholder="Amount (₹)" value={addAmt[g.id] ?? ""} onChange={(e) => setAddAmt((s) => ({ ...s, [g.id]: e.target.value }))} aria-label="Amount to add" />
                    <button className="btn btn-primary shrink-0" onClick={() => contribute(g, 1)}>
                      Add
                    </button>
                    <button className="btn btn-ghost shrink-0" onClick={() => contribute(g, -1)} title="Withdraw">
                      −
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      <Modal open={!!deleting} onClose={() => setDeleting(null)} title="Delete this goal?">
        <p className="text-sm text-slate-600">
          “{deleting?.title}” and its saved progress ({formatINR(deleting?.savedAmount ?? 0)}) will be removed.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <button className="btn btn-ghost" onClick={() => setDeleting(null)}>
            Cancel
          </button>
          <button className="btn btn-danger" onClick={removeGoal}>
            Delete goal
          </button>
        </div>
      </Modal>
    </div>
  );
}
