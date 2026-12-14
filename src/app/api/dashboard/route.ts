import { and, desc, eq, gte } from "drizzle-orm";
import { db } from "@/db";
import { budgets, expenses } from "@/db/schema";
import { getCurrentUser, unauthorized } from "@/lib/auth";
import { serializeExpense } from "@/lib/expenses";
import { CATEGORIES, DEFAULT_BUDGET } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return unauthorized();

  // "Today" in India Standard Time (UTC+5:30)
  const ist = new Date(Date.now() + 5.5 * 3600 * 1000);
  const year = ist.getUTCFullYear();
  const month = ist.getUTCMonth(); // 0-based
  const today = ist.getUTCDate();
  const pad = (n: number) => String(n).padStart(2, "0");
  const monthPrefix = `${year}-${pad(month + 1)}`;
  const prevDate = new Date(Date.UTC(year, month - 1, 1));
  const prevPrefix = `${prevDate.getUTCFullYear()}-${pad(prevDate.getUTCMonth() + 1)}`;
  const daysInMonth = new Date(Date.UTC(year, month + 1, 0)).getUTCDate();

  const [budgetRow] = await db.select().from(budgets).where(eq(budgets.userId, user.id)).limit(1);
  const budget = budgetRow ? Number(budgetRow.monthlyBudget) : DEFAULT_BUDGET;

  const rows = await db
    .select()
    .from(expenses)
    .where(and(eq(expenses.userId, user.id), gte(expenses.expenseDate, `${prevPrefix}-01`)))
    .orderBy(desc(expenses.expenseDate), desc(expenses.id));

  const current = rows.filter((r) => r.expenseDate.startsWith(monthPrefix));
  const previous = rows.filter((r) => r.expenseDate.startsWith(prevPrefix));

  const spent = current.reduce((s, r) => s + Number(r.amount), 0);
  const prevMonthSpent = previous.reduce((s, r) => s + Number(r.amount), 0);

  const categoryTotals = CATEGORIES.map((category) => ({
    category,
    total: current.filter((r) => r.category === category).reduce((s, r) => s + Number(r.amount), 0),
  }));

  const daily = Array.from({ length: daysInMonth }, (_, i) => ({ day: i + 1, total: 0 }));
  for (const r of current) {
    const d = Number(r.expenseDate.slice(8, 10));
    if (daily[d - 1]) daily[d - 1].total += Number(r.amount);
  }

  const dailyAverage = spent / Math.max(today, 1);

  return Response.json({
    ok: true,
    userName: user.name,
    dashboard: {
      budget,
      spent,
      remaining: budget - spent,
      percentUsed: budget > 0 ? (spent / budget) * 100 : 0,
      dailyAverage,
      daysElapsed: today,
      daysInMonth,
      projected: dailyAverage * daysInMonth,
      prevMonthSpent,
      categoryTotals,
      daily,
      recent: current.slice(0, 5).map(serializeExpense),
      expenseCount: current.length,
    },
  });
}
