import crypto from "crypto";
import fs from "fs/promises";
import path from "path";
import { CATEGORIES } from "./format";

export const UPLOAD_DIR = path.join(process.cwd(), "uploads");
export const MAX_RECEIPT_BYTES = 2 * 1024 * 1024;

export type ParsedExpense = {
  amount: string;
  category: string;
  description: string;
  expenseDate: string;
};

export function parseExpenseForm(
  form: FormData,
): { ok: true; value: ParsedExpense } | { ok: false; error: string } {
  const amountNum = Number(String(form.get("amount") ?? "").trim());
  const category = String(form.get("category") ?? "").trim();
  const description = String(form.get("description") ?? "").trim();
  const expenseDate = String(form.get("expenseDate") ?? "").trim();

  if (!Number.isFinite(amountNum) || amountNum <= 0) return { ok: false, error: "Enter an amount greater than ₹0" };
  if (amountNum > 9_999_999) return { ok: false, error: "Amount is too large" };
  if (!(CATEGORIES as readonly string[]).includes(category)) return { ok: false, error: "Choose a valid category" };
  if (description.length > 80) return { ok: false, error: "Description must be 80 characters or fewer" };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(expenseDate) || Number.isNaN(Date.parse(expenseDate))) {
    return { ok: false, error: "Choose a valid date" };
  }
  return {
    ok: true,
    value: { amount: amountNum.toFixed(2), category, description, expenseDate },
  };
}

function sniff(buf: Buffer): { ext: string; mime: string } | null {
  if (buf.length > 4 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) return { ext: "jpg", mime: "image/jpeg" };
  if (buf.length > 8 && buf.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])))
    return { ext: "png", mime: "image/png" };
  if (buf.length > 4 && buf.subarray(0, 4).toString("latin1") === "%PDF") return { ext: "pdf", mime: "application/pdf" };
  return null;
}

export const MIME_BY_EXT: Record<string, string> = {
  jpg: "image/jpeg",
  png: "image/png",
  pdf: "application/pdf",
};

/** Validates (size + magic bytes) and stores a receipt, returning its stored file name. */
export async function saveReceipt(
  file: File,
  userId: number,
): Promise<{ ok: true; name: string } | { ok: false; error: string }> {
  if (file.size > MAX_RECEIPT_BYTES) return { ok: false, error: "Receipt must be 2 MB or smaller" };
  const buf = Buffer.from(await file.arrayBuffer());
  const type = sniff(buf);
  if (!type) return { ok: false, error: "Receipt must be a JPG, PNG or PDF file" };
  await fs.mkdir(UPLOAD_DIR, { recursive: true });
  const name = `${userId}-${crypto.randomBytes(12).toString("hex")}.${type.ext}`;
  await fs.writeFile(path.join(UPLOAD_DIR, name), buf);
  return { ok: true, name };
}

export async function removeReceipt(name: string | null | undefined) {
  if (!name || !/^[\w.-]+$/.test(name)) return;
  await fs.rm(path.join(UPLOAD_DIR, name), { force: true });
}

export function serializeExpense(r: {
  id: number;
  amount: string;
  category: string;
  description: string;
  expenseDate: string;
  receiptPath: string | null;
}) {
  return {
    id: r.id,
    amount: Number(r.amount),
    category: r.category,
    description: r.description,
    expenseDate: r.expenseDate,
    receiptPath: r.receiptPath,
  };
}
