import crypto from "crypto";
import bcrypt from "bcryptjs";
import { and, desc, eq, isNull } from "drizzle-orm";
import { db } from "@/db";
import { emailVerificationCodes } from "@/db/schema";

export const OTP_COOLDOWN_SECONDS = 60;
const OTP_TTL_MINUTES = 10;
const MAX_ATTEMPTS = 5;

export type Purpose = "verify" | "reset";

export class CooldownError extends Error {
  constructor(public retryAfter: number) {
    super(`Please wait ${retryAfter}s before requesting another code`);
  }
}

/** Creates a fresh 6-digit OTP, stores only its bcrypt hash and returns the plain code. */
export async function issueOtp(userId: number, purpose: Purpose): Promise<string> {
  const [last] = await db
    .select()
    .from(emailVerificationCodes)
    .where(and(eq(emailVerificationCodes.userId, userId), eq(emailVerificationCodes.purpose, purpose)))
    .orderBy(desc(emailVerificationCodes.id))
    .limit(1);

  if (last) {
    const elapsed = (Date.now() - last.lastSentAt.getTime()) / 1000;
    if (elapsed < OTP_COOLDOWN_SECONDS) {
      throw new CooldownError(Math.ceil(OTP_COOLDOWN_SECONDS - elapsed));
    }
  }

  const code = crypto.randomInt(0, 1_000_000).toString().padStart(6, "0");
  const codeHash = await bcrypt.hash(code, 10);

  await db
    .delete(emailVerificationCodes)
    .where(and(eq(emailVerificationCodes.userId, userId), eq(emailVerificationCodes.purpose, purpose)));
  await db.insert(emailVerificationCodes).values({
    userId,
    purpose,
    codeHash,
    expiresAt: new Date(Date.now() + OTP_TTL_MINUTES * 60 * 1000),
  });
  return code;
}

export async function verifyOtp(
  userId: number,
  purpose: Purpose,
  code: string,
): Promise<{ ok: true } | { ok: false; error: string }> {
  const [row] = await db
    .select()
    .from(emailVerificationCodes)
    .where(
      and(
        eq(emailVerificationCodes.userId, userId),
        eq(emailVerificationCodes.purpose, purpose),
        isNull(emailVerificationCodes.consumedAt),
      ),
    )
    .orderBy(desc(emailVerificationCodes.id))
    .limit(1);

  if (!row) return { ok: false, error: "No active code. Please request a new one." };
  if (row.expiresAt.getTime() < Date.now()) return { ok: false, error: "Code expired. Please request a new one." };
  if (row.attempts >= MAX_ATTEMPTS) return { ok: false, error: "Too many attempts. Please request a new code." };

  const match = await bcrypt.compare(code, row.codeHash);
  if (!match) {
    await db
      .update(emailVerificationCodes)
      .set({ attempts: row.attempts + 1 })
      .where(eq(emailVerificationCodes.id, row.id));
    return { ok: false, error: `Incorrect code. ${MAX_ATTEMPTS - row.attempts - 1} attempts left.` };
  }
  await db
    .update(emailVerificationCodes)
    .set({ consumedAt: new Date() })
    .where(eq(emailVerificationCodes.id, row.id));
  return { ok: true };
}

/**
 * Delivers the OTP by email. SMTP is not bundled in this build, so the code is
 * written to the server log and, in demo mode, returned to the client.
 */
export function deliverOtp(email: string, code: string, purpose: Purpose) {
  console.log(`[SpendSmart] ${purpose} OTP for ${email}: ${code}`);
  const demo = process.env.OTP_DEMO_MODE !== "false";
  return demo ? { devOtp: code } : {};
}
