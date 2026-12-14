"use client";

import { useEffect, useMemo, useState } from "react";
import type { ChartConfiguration } from "chart.js/auto";
import {
  AlertTriangle,
  CalendarDays,
  Lightbulb,
  PiggyBank,
  Receipt,
  Target,
  TrendingDown,
  Wallet,
} from "lucide-react";
import { api } from "@/lib/client-api";
import { CATEGORY_COLORS, formatDate, formatINR } from "@/lib/format";
import { generateSmartInsights, type DashboardData } from "@/lib/insights";
import { ChartCanvas, PageHeader, Spinner, useToast } from "./ui";

const toneStyles = {
  good: "border-emerald-200 bg-emerald-50 text-emerald-900",
  warn: "border-amber-200 bg-amber-50 text-amber-900",
  danger: "border-red-200 bg-red-50 text-red-900",
  info: "border-blue-200 bg-blue-50 text-blue-900",
} as const;

function SummaryCard({
  label,
  value,
  sub,
  icon,
  accent,
}: {
  label: string;
  value: string;
  sub: string;
  icon: React.ReactNode;
  accent: string;
}) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between">
        <span className="text-sm font-medium text-slate-500">{label}</span>
        <span className="grid h-10 w-10 place-items-center rounded-xl text-white" style={{ background: accent }}>
          {icon}
        </span>
      </div>
      <div className="mt-3 text-2xl font-extrabold tracking-tight text-[#0D1E36]">{value}</div>
      <div className="mt-1 text-xs text-slate-500">{sub}</div>
    </div>
  );
}

export default function Dashboard({ userName, go }: { userName: string; go: (v: "add" | "expenses" | "budget") => void }) {
  const toast = useToast();
  const [data, setData] = useState<DashboardData | null>(null);

  useEffect(() => {
    api<{ dashboard: DashboardData }>("/api/dashboard")
      .then((r) => setData(r.dashboard))
      .catch((e) => toast(e.message, "error"));
  }, [toast]);

  const insights = useMemo(() => (data ? generateSmartInsights(data) : []), [data]);

  const doughnut = useMemo<ChartConfiguration | null>(() => {
    if (!data) return null;
    const cats = data.categoryTotals.filter((c) => c.total > 0);
    return {
      type: "doughnut",
      data: {
        labels: cats.map((c) => c.category),
        datasets: [
          {
            data: cats.map((c) => c.total),
            backgroundColor: cats.map((c) => CATEGORY_COLORS[c.category]),
            borderWidth: 2,
            borderColor: "#fff",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: "62%",
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 10, usePointStyle: true } },
          tooltip: { callbacks: { label: (c) => ` ${c.label}: ${formatINR(c.parsed as number)}` } },
        },
      },
    };
  }, [data]);

  const bars = useMemo<ChartConfiguration | null>(() => {
    if (!data) return null;
    const dailyBudget = data.budget / data.daysInMonth;
    return {
      type: "bar",
      data: {
        labels: data.daily.map((d) => String(d.day)),
        datasets: [
          {
            type: "bar",
            label: "Daily spend",
            data: data.daily.map((d) => d.total),
            backgroundColor: data.daily.map((d) => (d.total > dailyBudget ? "#EF4444" : "#2764D8")),
            borderRadius: 4,
          },
          {
            type: "line",
            label: "Daily budget pace",
            data: data.daily.map(() => dailyBudget),
            borderColor: "#13B89A",
            borderDash: [6, 4],
            pointRadius: 0,
            borderWidth: 2,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: { beginAtZero: true, ticks: { callback: (v) => formatINR(Number(v)) } },
          x: { grid: { display: false }, title: { display: true, text: "Day of month" } },
        },
        plugins: {
          legend: { position: "bottom", labels: { boxWidth: 10, usePointStyle: true } },
          tooltip: { callbacks: { label: (c) => ` ${c.dataset.label}: ${formatINR(c.parsed.y ?? 0)}` } },
        },
      },
    };
  }, [data]);

  if (!data) return <Spinner />;

  const pct = data.percentUsed;
  const barColor = pct >= 100 ? "#DC2626" : pct >= 80 ? "#F59E0B" : "#13B89A";
  const maxCat = Math.max(...data.categoryTotals.map((c) => c.total), 1);
  const monthName = new Date().toLocaleDateString("en-IN", { month: "long", year: "numeric" });

  return (
    <div className="fade-in">
      <PageHeader
        title={`Hi ${userName.split(" ")[0]}, here's ${monthName}`}
        subtitle="Your spending at a glance."
        action={
          <button className="btn btn-primary" onClick={() => go("add")}>
            + Add expense
          </button>
        }
      />

      {pct >= 80 && (
        <div
          role="alert"
          className={`mb-6 flex items-start gap-3 rounded-2xl border p-4 text-sm ${
            pct >= 100 ? "border-red-200 bg-red-50 text-red-900" : "border-amber-200 bg-amber-50 text-amber-900"
          }`}
        >
          <AlertTriangle size={20} className="mt-0.5 shrink-0" />
          <div>
            <b>{pct >= 100 ? "Budget exceeded." : "Heads up — 80% of your budget is gone."}</b>{" "}
            You&apos;ve spent {formatINR(data.spent)} of {formatINR(data.budget)}.{" "}
            <button className="font-semibold underline" onClick={() => go("budget")}>
              Adjust budget
            </button>
          </div>
        </div>
      )}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard label="Spent this month" value={formatINR(data.spent)} sub={`${data.expenseCount} transactions`} icon={<Wallet size={20} />} accent="#2764D8" />
        <SummaryCard
          label="Remaining budget"
          value={formatINR(data.remaining)}
          sub={data.remaining < 0 ? "Over budget" : `of ${formatINR(data.budget)} monthly budget`}
          icon={<PiggyBank size={20} />}
          accent={data.remaining < 0 ? "#DC2626" : "#13B89A"}
        />
        <SummaryCard label="Budget used" value={`${pct.toFixed(0)}%`} sub={pct >= 100 ? "Limit crossed" : pct >= 80 ? "Approaching limit" : "On track"} icon={<Target size={20} />} accent={barColor} />
        <SummaryCard label="Daily average" value={formatINR(data.dailyAverage)} sub={`Projected ${formatINR(data.projected)} this month`} icon={<CalendarDays size={20} />} accent="#173A60" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="card p-5 lg:col-span-2">
          <h2 className="mb-4 font-bold text-[#0D1E36]">Spending by category</h2>
          <div className="space-y-3.5">
            {data.categoryTotals.map((c) => {
              const share = data.spent > 0 ? (c.total / data.spent) * 100 : 0;
              return (
                <div key={c.category}>
                  <div className="mb-1 flex justify-between text-sm">
                    <span className="flex items-center gap-2 font-medium text-slate-700">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ background: CATEGORY_COLORS[c.category] }} />
                      {c.category}
                    </span>
                    <span className="text-slate-500">
                      <b className="text-slate-800">{formatINR(c.total)}</b> · {share.toFixed(0)}%
                    </span>
                  </div>
                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{ width: `${(c.total / maxCat) * 100}%`, background: CATEGORY_COLORS[c.category] }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="card p-5">
          <h2 className="mb-4 flex items-center gap-2 font-bold text-[#0D1E36]">
            <Lightbulb size={18} className="text-amber-500" /> Smart Spending Insights
          </h2>
          <ul className="space-y-2.5">
            {insights.map((i, idx) => (
              <li key={idx} className={`rounded-xl border px-3.5 py-2.5 text-sm leading-snug ${toneStyles[i.tone]}`}>
                {i.text}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="card p-5">
          <h2 className="mb-4 font-bold text-[#0D1E36]">Category split</h2>
          {data.spent > 0 && doughnut ? (
            <ChartCanvas config={doughnut} height={280} />
          ) : (
            <p className="grid h-[280px] place-items-center text-sm text-slate-400">No spending to chart yet</p>
          )}
        </section>
        <section className="card p-5 lg:col-span-2">
          <h2 className="mb-4 font-bold text-[#0D1E36]">Daily spending vs. budget pace</h2>
          {bars && <ChartCanvas config={bars} height={280} />}
        </section>
      </div>

      <section className="card mt-6 p-5">
        <div className="mb-3 flex items-center justify-between">
          <h2 className="font-bold text-[#0D1E36]">Recent transactions</h2>
          <button className="text-sm font-semibold text-[#2764D8]" onClick={() => go("expenses")}>
            View all →
          </button>
        </div>
        {data.recent.length === 0 ? (
          <div className="py-10 text-center text-sm text-slate-400">
            <TrendingDown className="mx-auto mb-2" /> No transactions this month yet.
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {data.recent.map((e) => (
              <li key={e.id} className="flex items-center gap-3 py-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-white" style={{ background: CATEGORY_COLORS[e.category] }}>
                  <Receipt size={18} />
                </span>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-sm font-semibold text-slate-800">{e.description || e.category}</div>
                  <div className="text-xs text-slate-500">
                    {e.category} · {formatDate(e.expenseDate)}
                  </div>
                </div>
                <div className="text-sm font-bold text-slate-900">−{formatINR(e.amount)}</div>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
