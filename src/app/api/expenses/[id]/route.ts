import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { expenses } from "@/db/schema";
import { err, getCurrentUser, unauthorized } from "@/lib/auth";
import { parseExpenseForm, removeReceipt, saveReceipt, serializeExpense } from "@/lib/expenses";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

async function loadOwned(idStr: string, userId: number) {
  const id = Number(idStr);
  if (!Number.isInteger(id)) return null;
  const [row] = await db
    .select()
    .from(expenses)
    .where(and(eq(expenses.id, id), eq(expenses.userId, userId)))
    .limit(1);
  return row ?? null;
}

export async function PUT(req: Request, { params }: Ctx) {
  const user = await getCurrentUser();
  if (!user) return unauthorized();
  const { id } = await params;
  const existing = await loadOwned(id, user.id);
  if (!existing) return err("Expense not found", 404);

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return err("Invalid form submission");
  }
  const parsed = parseExpenseForm(form);
  if (!parsed.ok) return err(parsed.error);

  let receiptPath = existing.receiptPath;
  const file = form.get("receipt");
  if (file instanceof File && file.size > 0) {
    const saved = await saveReceipt(file, user.id);
    if (!saved.ok) return err(saved.error);
    receiptPath = saved.name;
  } else if (form.get("removeReceipt") === "1") {
    receiptPath = null;
  }

  const [row] = await db
    .update(expenses)
    .set({ ...parsed.value, receiptPath })
    .where(and(eq(expenses.id, existing.id), eq(expenses.userId, user.id)))
    .returning();
  if (existing.receiptPath && existing.receiptPath !== receiptPath) await removeReceipt(existing.receiptPath);
  return Response.json({ ok: true, expense: serializeExpense(row) });
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const user = await getCurrentUser();
  if (!user) return unauthorized();
  const { id } = await params;
  const existing = await loadOwned(id, user.id);
  if (!existing) return err("Expense not found", 404);
  await db.delete(expenses).where(and(eq(expenses.id, existing.id), eq(expenses.userId, user.id)));
  await removeReceipt(existing.receiptPath);
  return Response.json({ ok: true });
}
