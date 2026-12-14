import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { savingsGoals } from "@/db/schema";
import { err, getCurrentUser, unauthorized } from "@/lib/auth";

export const dynamic = "force-dynamic";

function serializeGoal(g: typeof savingsGoals.$inferSelect) {
  return {
    id: g.id,
    title: g.title,
    targetAmount: Number(g.targetAmount),
    savedAmount: Number(g.savedAmount),
    targetDate: g.targetDate,
  };
}

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return unauthorized();
  const rows = await db
    .select()
    .from(savingsGoals)
    .where(eq(savingsGoals.userId, user.id))
    .orderBy(desc(savingsGoals.id));
  return Response.json({ ok: true, goals: rows.map(serializeGoal) });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return unauthorized();
  const b = (await req.json().catch(() => ({}))) as Record<string, unknown>;
  const title = typeof b.title === "string" ? b.title.trim() : "";
  const target = Number(b.targetAmount);
  const saved = b.savedAmount === undefined || b.savedAmount === "" ? 0 : Number(b.savedAmount);
  const targetDate = typeof b.targetDate === "string" && /^\d{4}-\d{2}-\d{2}$/.test(b.targetDate) ? b.targetDate : null;
  if (title.length < 2 || title.length > 80) return err("Goal name must be 2–80 characters");
  if (!Number.isFinite(target) || target <= 0 || target > 99_999_999) return err("Enter a valid target amount");
  if (!Number.isFinite(saved) || saved < 0 || saved > target) return err("Saved amount must be between ₹0 and the target");
  const [row] = await db
    .insert(savingsGoals)
    .values({
      userId: user.id,
      title,
      targetAmount: target.toFixed(2),
      savedAmount: saved.toFixed(2),
      targetDate,
    })
    .returning();
  return Response.json({ ok: true, goal: serializeGoal(row) }, { status: 201 });
}
