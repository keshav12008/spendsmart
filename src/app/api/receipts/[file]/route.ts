import fs from "fs/promises";
import path from "path";
import { and, eq } from "drizzle-orm";
import { db } from "@/db";
import { expenses } from "@/db/schema";
import { err, getCurrentUser, unauthorized } from "@/lib/auth";
import { MIME_BY_EXT, UPLOAD_DIR } from "@/lib/expenses";

export const dynamic = "force-dynamic";

export async function GET(_req: Request, { params }: { params: Promise<{ file: string }> }) {
  const user = await getCurrentUser();
  if (!user) return unauthorized();
  const { file } = await params;
  if (!/^[\w-]+\.(jpg|png|pdf)$/.test(file)) return err("Not found", 404);

  // Private record isolation: the receipt must belong to one of this user's expenses.
  const [owned] = await db
    .select({ id: expenses.id })
    .from(expenses)
    .where(and(eq(expenses.userId, user.id), eq(expenses.receiptPath, file)))
    .limit(1);
  if (!owned) return err("Not found", 404);

  try {
    const data = await fs.readFile(path.join(UPLOAD_DIR, file));
    const ext = file.split(".").pop() as string;
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": MIME_BY_EXT[ext],
        "Cache-Control": "private, max-age=3600",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return err("Not found", 404);
  }
}
