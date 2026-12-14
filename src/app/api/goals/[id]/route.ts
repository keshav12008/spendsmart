import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { savingsGoals } from "@/db/schema";
import { err, getCurrentUser, unauthorized } from "@/lib/auth";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

// PUT body: { addAmount: number } to contribute savings (negative withdraws)
export async function PUT(req: Request, { params }: Ctx) {
  const user = await getCurrentUser();
  if (!user) return unauthorized();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) return err("Goal not found", 404);
  const b = (await req.json().catch(() => ({}))) as { addAmount?: unknown };
  const delta = Number(b.addAmount);
  if (!Number.isFinite(delta) || delta === 0) return err("Enter a valid amount");

  const [goal] = await db
    .select()
    .from(savingsGoals)
    .where(and(eq(savingsGoals.id, id), eq(savingsGoals.userId, user.id)))
    .limit(1);
  if (!goal) return err("Goal not found", 404);

  const next = Math.min(Math.max(Number(goal.savedAmount) + delta, 0), Number(goal.targetAmount));
  const [row] = await db
    .update(savingsGoals)
    .set({ savedAmount: next.toFixed(2) })
    .where(eq(savingsGoals.id, goal.id))
    .returning();
  return Response.json({
    ok: true,
    goal: {
      id: row.id,
      title: row.title,
      targetAmount: Number(row.targetAmount),
      savedAmount: Number(row.savedAmount),
      targetDate: row.targetDate,
    },
  });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const user = await getCurrentUser();
  if (!user) return unauthorized();
  const id = Number((await params).id);
  if (!Number.isInteger(id)) return err("Goal not found", 404);
  const res = await db
    .delete(savingsGoals)
    .where(and(eq(savingsGoals.id, id), eq(savingsGoals.userId, user.id)))
    .returning({ id: savingsGoals.id });
  if (res.length === 0) return err("Goal not found", 404);
  return Response.json({ ok: true });
}
