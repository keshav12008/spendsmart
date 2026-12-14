import { eq } from "drizzle-orm";
import { db } from "@/db";
import { budgets } from "@/db/schema";
import { err, getCurrentUser, unauthorized } from "@/lib/auth";
import { DEFAULT_BUDGET } from "@/lib/format";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return unauthorized();
  const [row] = await db.select().from(budgets).where(eq(budgets.userId, user.id)).limit(1);
  return Response.json({ ok: true, monthlyBudget: row ? Number(row.monthlyBudget) : DEFAULT_BUDGET });
}

export async function PUT(req: Request) {
  const user = await getCurrentUser();
  if (!user) return unauthorized();
  const b = (await req.json().catch(() => ({}))) as { monthlyBudget?: unknown };
  const amount = Number(b.monthlyBudget);
  if (!Number.isFinite(amount) || amount < 100 || amount > 9_999_999) {
    return err("Budget must be between ₹100 and ₹99,99,999");
  }
  await db
    .insert(budgets)
    .values({ userId: user.id, monthlyBudget: amount.toFixed(2) })
    .onConflictDoUpdate({
      target: budgets.userId,
      set: { monthlyBudget: amount.toFixed(2), updatedAt: new Date() },
    });
  return Response.json({ ok: true, monthlyBudget: amount });
}
