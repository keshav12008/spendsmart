import bcrypt from "bcryptjs";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { budgets, sessions, users } from "@/db/schema";
import {
  EMAIL_RE,
  createSession,
  destroySession,
  err,
  getCurrentUser,
} from "@/lib/auth";
import { CooldownError, OTP_COOLDOWN_SECONDS, deliverOtp, issueOtp, verifyOtp } from "@/lib/otp";
import { DEFAULT_BUDGET } from "@/lib/format";

export const dynamic = "force-dynamic";

// Used to keep login timing similar whether or not the account exists.
const DUMMY_HASH = "$2b$10$CwTycUXWue0Thq9StjUM0uJ8.2a1x1sV0z5Fh5y3kFQ0yVxYp5T6S";

type Ctx = { params: Promise<{ action: string }> };

async function body(req: Request): Promise<Record<string, unknown>> {
  try {
    const b = await req.json();
    return b && typeof b === "object" ? b : {};
  } catch {
    return {};
  }
}

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

async function sendCode(userId: number, email: string, purpose: "verify" | "reset") {
  try {
    const code = await issueOtp(userId, purpose);
    return { retryAfter: OTP_COOLDOWN_SECONDS, ...deliverOtp(email, code, purpose) };
  } catch (e) {
    if (e instanceof CooldownError) return { retryAfter: e.retryAfter, throttled: true };
    throw e;
  }
}

export async function GET(_req: Request, { params }: Ctx) {
  const { action } = await params;
  if (action !== "session") return err("Not found", 404);
  const user = await getCurrentUser();
  return Response.json({ ok: true, user });
}

export async function POST(req: Request, { params }: Ctx) {
  const { action } = await params;
  const b = await body(req);

  try {
    switch (action) {
      case "register": {
        const name = str(b.name);
        const email = str(b.email).toLowerCase();
        const password = typeof b.password === "string" ? b.password : "";
        if (name.length < 2 || name.length > 80) return err("Please enter your full name");
        if (!EMAIL_RE.test(email)) return err("Please enter a valid email address");
        if (password.length < 8) return err("Password must be at least 8 characters");

        const passwordHash = await bcrypt.hash(password, 10);
        const [existing] = await db.select().from(users).where(eq(users.email, email)).limit(1);
        let userId: number;
        if (existing) {
          if (existing.isVerified) return err("An account with this email already exists", 409);
          await db.update(users).set({ name, passwordHash }).where(eq(users.id, existing.id));
          userId = existing.id;
        } else {
          const [created] = await db
            .insert(users)
            .values({ name, email, passwordHash })
            .returning({ id: users.id });
          userId = created.id;
        }
        const sent = await sendCode(userId, email, "verify");
        return Response.json({ ok: true, email, ...sent }, { status: 201 });
      }

      case "verify-email": {
        const email = str(b.email).toLowerCase();
        const code = str(b.code);
        if (!/^\d{6}$/.test(code)) return err("Enter the 6-digit code");
        const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
        if (!user) return err("Invalid code", 400);
        const res = await verifyOtp(user.id, "verify", code);
        if (!res.ok) return err(res.error);
        await db.update(users).set({ isVerified: true }).where(eq(users.id, user.id));
        await db
          .insert(budgets)
          .values({ userId: user.id, monthlyBudget: DEFAULT_BUDGET.toFixed(2) })
          .onConflictDoNothing();
        await createSession(user.id);
        return Response.json({ ok: true, user: { id: user.id, name: user.name, email: user.email } });
      }

      case "resend-otp": {
        const email = str(b.email).toLowerCase();
        const purpose = b.purpose === "reset" ? "reset" : "verify";
        const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
        if (!user || (purpose === "verify" && user.isVerified)) {
          return Response.json({ ok: true, retryAfter: OTP_COOLDOWN_SECONDS });
        }
        const sent = await sendCode(user.id, email, purpose);
        if ("throttled" in sent) {
          return err(`Please wait ${sent.retryAfter}s before requesting another code`, 429, {
            retryAfter: sent.retryAfter,
          });
        }
        return Response.json({ ok: true, ...sent });
      }

      case "login": {
        const email = str(b.email).toLowerCase();
        const password = typeof b.password === "string" ? b.password : "";
        if (!EMAIL_RE.test(email) || !password) return err("Enter your email and password");
        const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
        const match = await bcrypt.compare(password, user?.passwordHash ?? DUMMY_HASH);
        if (!user || !match) return err("Invalid email or password", 401);
        if (!user.isVerified) {
          const sent = await sendCode(user.id, email, "verify");
          return err("Please verify your email to continue", 403, {
            needsVerification: true,
            email,
            ...sent,
          });
        }
        await createSession(user.id);
        return Response.json({ ok: true, user: { id: user.id, name: user.name, email: user.email } });
      }

      case "forgot-password": {
        const email = str(b.email).toLowerCase();
        if (!EMAIL_RE.test(email)) return err("Please enter a valid email address");
        const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
        let extra = {};
        if (user && user.isVerified) extra = await sendCode(user.id, email, "reset");
        // Same response whether or not the account exists (prevents enumeration).
        return Response.json({ ok: true, email, retryAfter: OTP_COOLDOWN_SECONDS, ...extra });
      }

      case "reset-password": {
        const email = str(b.email).toLowerCase();
        const code = str(b.code);
        const password = typeof b.password === "string" ? b.password : "";
        if (!/^\d{6}$/.test(code)) return err("Enter the 6-digit code");
        if (password.length < 8) return err("Password must be at least 8 characters");
        const [user] = await db.select().from(users).where(eq(users.email, email)).limit(1);
        if (!user) return err("Invalid code");
        const res = await verifyOtp(user.id, "reset", code);
        if (!res.ok) return err(res.error);
        await db
          .update(users)
          .set({ passwordHash: await bcrypt.hash(password, 10) })
          .where(eq(users.id, user.id));
        await db.delete(sessions).where(eq(sessions.userId, user.id));
        return Response.json({ ok: true });
      }

      case "logout": {
        await destroySession();
        return Response.json({ ok: true });
      }

      default:
        return err("Not found", 404);
    }
  } catch (e) {
    console.error("[auth]", e);
    return err("Something went wrong. Please try again.", 500);
  }
}
