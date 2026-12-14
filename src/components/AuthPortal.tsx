"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { ArrowLeft, Lock, Mail, MailCheck, PiggyBank, ShieldCheck, TrendingUp, User } from "lucide-react";
import { ApiError, post } from "@/lib/client-api";
import { Logo, useToast } from "./ui";

type Mode = "login" | "register" | "otp" | "forgot" | "reset";
export type AppUser = { id: number; name: string; email: string };

function OtpInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const refs = useRef<(HTMLInputElement | null)[]>([]);
  const digits = value.padEnd(6, " ").split("");

  const setAt = (i: number, ch: string) => {
    const arr = value.padEnd(6, " ").split("");
    arr[i] = ch || " ";
    onChange(arr.join("").replace(/\s+$/g, ""));
  };

  return (
    <div className="flex justify-between gap-2" onPaste={(e) => {
      const t = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
      if (t) {
        e.preventDefault();
        onChange(t);
        refs.current[Math.min(t.length, 5)]?.focus();
      }
    }}>
      {digits.map((d, i) => (
        <input
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          inputMode="numeric"
          autoComplete={i === 0 ? "one-time-code" : "off"}
          maxLength={1}
          value={d.trim()}
          aria-label={`Digit ${i + 1}`}
          className="h-14 w-full min-w-0 rounded-xl border border-[#d7dfeb] bg-white text-center text-2xl font-bold text-[#0D1E36] outline-none focus:border-[#2764D8] focus:ring-4 focus:ring-[#2764D8]/15"
          onChange={(e) => {
            const ch = e.target.value.replace(/\D/g, "").slice(-1);
            setAt(i, ch);
            if (ch && i < 5) refs.current[i + 1]?.focus();
          }}
          onKeyDown={(e) => {
            if (e.key === "Backspace" && !d.trim() && i > 0) refs.current[i - 1]?.focus();
          }}
        />
      ))}
    </div>
  );
}

function Field({ icon, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { icon: React.ReactNode }) {
  return (
    <div className="relative">
      <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">{icon}</span>
      <input {...props} className="input pl-10" />
    </div>
  );
}

export default function AuthPortal({ onAuthed }: { onAuthed: (u: AppUser) => void }) {
  const toast = useToast();
  const [mode, setMode] = useState<Mode>("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [cooldown, setCooldown] = useState(0);
  const [devOtp, setDevOtp] = useState("");

  useEffect(() => {
    if (cooldown <= 0) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const go = (m: Mode) => {
    setMode(m);
    setError("");
    setCode("");
    setDevOtp("");
  };

  const applySend = (d: Record<string, unknown>) => {
    if (typeof d.retryAfter === "number") setCooldown(d.retryAfter);
    setDevOtp(typeof d.devOtp === "string" ? d.devOtp : "");
  };

  async function run(fn: () => Promise<void>) {
    setBusy(true);
    setError("");
    try {
      await fn();
    } catch (e) {
      if (e instanceof ApiError && e.data.needsVerification) {
        setEmail(String(e.data.email ?? email));
        applySend(e.data);
        setMode("otp");
        setCode("");
        toast("Please verify your email — we sent a new code.", "info");
      } else {
        setError(e instanceof Error ? e.message : "Something went wrong");
      }
    } finally {
      setBusy(false);
    }
  }

  const onLogin = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      const d = await post<{ user: AppUser }>("/api/auth/login", { email, password });
      onAuthed(d.user);
    });
  };

  const onRegister = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      const d = await post("/api/auth/register", { name, email, password });
      applySend(d);
      setMode("otp");
      setCode("");
      toast("Verification code sent to your email", "success");
    });
  };

  const onVerify = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      const d = await post<{ user: AppUser }>("/api/auth/verify-email", { email, code });
      toast("Email verified. Welcome to SpendSmart!", "success");
      onAuthed(d.user);
    });
  };

  const resend = (purpose: "verify" | "reset") =>
    run(async () => {
      const d = await post("/api/auth/resend-otp", { email, purpose });
      applySend(d);
      setCode("");
      toast("A new code has been sent", "success");
    });

  const onForgot = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      const d = await post("/api/auth/forgot-password", { email });
      applySend(d);
      setMode("reset");
      setCode("");
      toast("If the account exists, a reset code has been sent", "info");
    });
  };

  const onReset = (e: FormEvent) => {
    e.preventDefault();
    run(async () => {
      await post("/api/auth/reset-password", { email, code, password });
      toast("Password updated. Please sign in.", "success");
      setPassword("");
      go("login");
    });
  };

  const demoBox = devOtp && (
    <div className="mb-4 rounded-xl border border-dashed border-[#13B89A] bg-[#13B89A]/10 p-3 text-xs text-[#0b6b5a]">
      <b>Demo mode:</b> no SMTP server is configured, so your code is shown here instead of being emailed:{" "}
      <button type="button" onClick={() => setCode(devOtp)} className="font-mono text-sm font-bold underline">
        {devOtp}
      </button>{" "}
      (click to fill)
    </div>
  );

  const errorBox = error && (
    <div role="alert" className="mb-4 rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700">
      {error}
    </div>
  );

  const resendBtn = (purpose: "verify" | "reset") => (
    <button
      type="button"
      disabled={busy || cooldown > 0}
      onClick={() => resend(purpose)}
      className="text-sm font-semibold text-[#2764D8] disabled:text-slate-400"
    >
      {cooldown > 0 ? `Resend code in ${cooldown}s` : "Resend code"}
    </button>
  );

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.05fr_1fr]">
      <aside className="relative hidden overflow-hidden bg-gradient-to-br from-[#0D1E36] to-[#173A60] p-12 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#2764D8]/30 blur-3xl" />
        <div className="absolute -bottom-24 -left-16 h-80 w-80 rounded-full bg-[#13B89A]/25 blur-3xl" />
        <div className="relative">
          <Logo light />
        </div>
        <div className="relative max-w-md">
          <h2 className="text-4xl font-extrabold leading-tight">Make every rupee of your pocket money count.</h2>
          <p className="mt-4 text-slate-300">
            Built for college students in India — track hostel, canteen and commute spends, stay inside your monthly
            budget and save for the things you actually want.
          </p>
          <ul className="mt-8 space-y-4 text-sm">
            {[
              [TrendingUp, "Live dashboard with Smart Spending Insights"],
              [PiggyBank, "Savings goals for that laptop or headphones"],
              [ShieldCheck, "Private by design — email-OTP verified, bcrypt-secured"],
            ].map(([Icon, text], i) => {
              const I = Icon as typeof TrendingUp;
              return (
                <li key={i} className="flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-white/10">
                    <I size={18} className="text-[#13B89A]" />
                  </span>
                  {text as string}
                </li>
              );
            })}
          </ul>
        </div>
        <p className="relative text-xs text-slate-400">Default monthly budget ₹8,000 · Amounts in Indian Rupees</p>
      </aside>

      <main className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md">
          <div className="mb-8 lg:hidden">
            <Logo />
          </div>

          {(mode === "login" || mode === "register") && (
            <>
              <div className="mb-6 grid grid-cols-2 rounded-xl bg-slate-200/70 p-1 text-sm font-semibold">
                {(["login", "register"] as const).map((m) => (
                  <button
                    key={m}
                    onClick={() => go(m)}
                    className={`rounded-lg py-2 transition ${mode === m ? "bg-white text-[#0D1E36] shadow" : "text-slate-500"}`}
                  >
                    {m === "login" ? "Sign in" : "Create account"}
                  </button>
                ))}
              </div>
              <h1 className="text-2xl font-extrabold text-[#0D1E36]">
                {mode === "login" ? "Welcome back 👋" : "Start tracking in a minute"}
              </h1>
              <p className="mb-6 mt-1 text-sm text-slate-500">
                {mode === "login" ? "Sign in to see how your month is going." : "We'll email a 6-digit code to verify you."}
              </p>
              {errorBox}
              <form onSubmit={mode === "login" ? onLogin : onRegister} className="space-y-4">
                {mode === "register" && (
                  <Field icon={<User size={16} />} placeholder="Full name" value={name} onChange={(e) => setName(e.target.value)} required maxLength={80} autoComplete="name" />
                )}
                <Field icon={<Mail size={16} />} type="email" placeholder="College email" value={email} onChange={(e) => setEmail(e.target.value)} required autoComplete="email" />
                <Field
                  icon={<Lock size={16} />}
                  type="password"
                  placeholder={mode === "register" ? "Password (min 8 characters)" : "Password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={mode === "register" ? 8 : undefined}
                  autoComplete={mode === "login" ? "current-password" : "new-password"}
                />
                {mode === "login" && (
                  <div className="text-right">
                    <button type="button" onClick={() => go("forgot")} className="text-sm font-semibold text-[#2764D8]">
                      Forgot password?
                    </button>
                  </div>
                )}
                <button disabled={busy} className="btn btn-primary w-full py-3">
                  {busy ? "Please wait…" : mode === "login" ? "Sign in" : "Create account"}
                </button>
              </form>
            </>
          )}

          {mode === "otp" && (
            <form onSubmit={onVerify}>
              <button type="button" onClick={() => go("register")} className="mb-4 flex items-center gap-1 text-sm text-slate-500">
                <ArrowLeft size={16} /> Back
              </button>
              <div className="mb-4 grid h-14 w-14 place-items-center rounded-2xl bg-[#2764D8]/10 text-[#2764D8]">
                <MailCheck size={26} />
              </div>
              <h1 className="text-2xl font-extrabold text-[#0D1E36]">Verify your email</h1>
              <p className="mb-6 mt-1 text-sm text-slate-500">
                Enter the 6-digit code sent to <b className="text-slate-700">{email}</b>. It expires in 10 minutes.
              </p>
              {demoBox}
              {errorBox}
              <OtpInput value={code} onChange={setCode} />
              <button disabled={busy || !/^\d{6}$/.test(code)} className="btn btn-primary mt-6 w-full py-3">
                {busy ? "Verifying…" : "Verify & continue"}
              </button>
              <div className="mt-4 text-center">{resendBtn("verify")}</div>
            </form>
          )}

          {mode === "forgot" && (
            <form onSubmit={onForgot}>
              <button type="button" onClick={() => go("login")} className="mb-4 flex items-center gap-1 text-sm text-slate-500">
                <ArrowLeft size={16} /> Back to sign in
              </button>
              <h1 className="text-2xl font-extrabold text-[#0D1E36]">Reset your password</h1>
              <p className="mb-6 mt-1 text-sm text-slate-500">Enter your email and we&apos;ll send a 6-digit reset code.</p>
              {errorBox}
              <div className="space-y-4">
                <Field icon={<Mail size={16} />} type="email" placeholder="Registered email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <button disabled={busy} className="btn btn-primary w-full py-3">
                  {busy ? "Sending…" : "Send reset code"}
                </button>
              </div>
            </form>
          )}

          {mode === "reset" && (
            <form onSubmit={onReset}>
              <button type="button" onClick={() => go("forgot")} className="mb-4 flex items-center gap-1 text-sm text-slate-500">
                <ArrowLeft size={16} /> Back
              </button>
              <h1 className="text-2xl font-extrabold text-[#0D1E36]">Choose a new password</h1>
              <p className="mb-6 mt-1 text-sm text-slate-500">
                Enter the code sent to <b className="text-slate-700">{email}</b> and your new password.
              </p>
              {demoBox}
              {errorBox}
              <OtpInput value={code} onChange={setCode} />
              <div className="mt-4 space-y-4">
                <Field icon={<Lock size={16} />} type="password" placeholder="New password (min 8 characters)" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={8} autoComplete="new-password" />
                <button disabled={busy || !/^\d{6}$/.test(code)} className="btn btn-primary w-full py-3">
                  {busy ? "Updating…" : "Update password"}
                </button>
              </div>
              <div className="mt-4 text-center">{resendBtn("reset")}</div>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
