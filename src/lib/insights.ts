import { formatINR } from "./format";

export type Expense = {
  id: number;
  amount: number;
  category: string;
  description: string;
  expenseDate: string;
  receiptPath: string | null;
};

export type DashboardData = {
  budget: number;
  spent: number;
  remaining: number;
  percentUsed: number;
  dailyAverage: number;
  daysElapsed: number;
  daysInMonth: number;
  projected: number;
  prevMonthSpent: number;
  categoryTotals: { category: string; total: number }[];
  daily: { day: number; total: number }[];
  recent: Expense[];
  expenseCount: number;
};

export type Insight = { tone: "good" | "warn" | "danger" | "info"; text: string };

/** Smart Spending Insights engine: turns metrics into behavioural nudges. */
export function generateSmartInsights(d: DashboardData): Insight[] {
  const out: Insight[] = [];
  if (d.expenseCount === 0) {
    return [
      {
        tone: "info",
        text: "No expenses recorded this month yet. Add your first expense to unlock personalised insights.",
      },
    ];
  }
  if (d.percentUsed >= 100) {
    out.push({
      tone: "danger",
      text: `You have exceeded your monthly budget by ${formatINR(d.spent - d.budget)}. Avoid non-essential spending for the rest of the month.`,
    });
  } else if (d.percentUsed >= 80) {
    out.push({
      tone: "warn",
      text: `You have used ${d.percentUsed.toFixed(0)}% of your budget. Only ${formatINR(d.remaining)} is left — slow down.`,
    });
  } else {
    out.push({
      tone: "good",
      text: `Great control! You have used ${d.percentUsed.toFixed(0)}% of your budget with ${formatINR(d.remaining)} remaining.`,
    });
  }

  const top = [...d.categoryTotals].sort((a, b) => b.total - a.total)[0];
  if (top && top.total > 0 && d.spent > 0) {
    const share = (top.total / d.spent) * 100;
    out.push({
      tone: share > 45 ? "warn" : "info",
      text: `${top.category} is your biggest category at ${formatINR(top.total)} (${share.toFixed(0)}% of spending).`,
    });
  }

  if (d.projected > d.budget && d.percentUsed < 100) {
    out.push({
      tone: "warn",
      text: `At ${formatINR(d.dailyAverage)}/day you are projected to spend ${formatINR(d.projected)} this month — above your ${formatINR(d.budget)} budget.`,
    });
  } else if (d.percentUsed < 100) {
    const daysLeft = Math.max(d.daysInMonth - d.daysElapsed, 1);
    out.push({
      tone: "info",
      text: `You can safely spend about ${formatINR(Math.max(d.remaining, 0) / daysLeft)} per day for the remaining ${daysLeft} days.`,
    });
  }

  if (d.prevMonthSpent > 0) {
    const diff = ((d.spent - d.prevMonthSpent) / d.prevMonthSpent) * 100;
    if (Math.abs(diff) >= 5) {
      out.push({
        tone: diff > 0 ? "warn" : "good",
        text: `Spending is ${Math.abs(diff).toFixed(0)}% ${diff > 0 ? "higher" : "lower"} than last month (${formatINR(d.prevMonthSpent)}).`,
      });
    }
  }
  return out;
}

export type SortKey = "date-desc" | "date-asc" | "amount-desc" | "amount-asc";

export function filterAndSortExpenses(
  list: Expense[],
  opts: { q: string; category: string; from: string; to: string; sort: SortKey },
): Expense[] {
  const q = opts.q.trim().toLowerCase();
  const res = list.filter((e) => {
    if (opts.category && e.category !== opts.category) return false;
    if (opts.from && e.expenseDate < opts.from) return false;
    if (opts.to && e.expenseDate > opts.to) return false;
    if (q) {
      const hay = `${e.description} ${e.category} ${e.amount}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  res.sort((a, b) => {
    switch (opts.sort) {
      case "date-asc":
        return a.expenseDate.localeCompare(b.expenseDate) || a.id - b.id;
      case "amount-desc":
        return b.amount - a.amount;
      case "amount-asc":
        return a.amount - b.amount;
      default:
        return b.expenseDate.localeCompare(a.expenseDate) || b.id - a.id;
    }
  });
  return res;
}

export function exportToCSV(list: Expense[]): string {
  const esc = (v: string | number) => `"${String(v).replace(/"/g, '""')}"`;
  const rows = [["Date", "Category", "Description", "Amount (INR)", "Receipt"]];
  for (const e of list) {
    rows.push([
      e.expenseDate,
      e.category,
      e.description,
      e.amount.toFixed(2),
      e.receiptPath ? "Yes" : "No",
    ]);
  }
  return "\uFEFF" + rows.map((r) => r.map(esc).join(",")).join("\r\n");
}
