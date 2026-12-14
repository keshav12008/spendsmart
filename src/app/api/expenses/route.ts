import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { expenses } from "@/db/schema";
import { err, getCurrentUser, unauthorized } from "@/lib/auth";
import { parseExpenseForm, removeReceipt, saveReceipt, serializeExpense } from "@/lib/expenses";

export const dynamic = "force-dynamic";

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return unauthorized();
  const rows = await db
    .select()
    .from(expenses)
    .where(eq(expenses.userId, user.id))
    .orderBy(desc(expenses.expenseDate), desc(expenses.id));
  return Response.json({ ok: true, expenses: rows.map(serializeExpense) });
}

export async function POST(req: Request) {
  const user = await getCurrentUser();
  if (!user) return unauthorized();
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return err("Invalid form submission");
  }
  const parsed = parseExpenseForm(form);
  if (!parsed.ok) return err(parsed.error);

  let receiptPath: string | null = null;
  const file = form.get("receipt");
  if (file instanceof File && file.size > 0) {
    const saved = await saveReceipt(file, user.id);
    if (!saved.ok) return err(saved.error);
    receiptPath = saved.name;
  }
  try {
    const [row] = await db
      .insert(expenses)
      .values({ userId: user.id, ...parsed.value, receiptPath })
      .returning();
    return Response.json({ ok: true, expense: serializeExpense(row) }, { status: 201 });
  } catch (e) {
    await removeReceipt(receiptPath);
    console.error("[expenses:create]", e);
    return err("Could not save expense", 500);
  }
}
