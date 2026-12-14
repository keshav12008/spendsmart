"use client";

import { useState, type FormEvent } from "react";
import { Paperclip, X } from "lucide-react";
import { CATEGORIES, CATEGORY_COLORS, todayISO } from "@/lib/format";
import type { Expense } from "@/lib/insights";

const MAX_BYTES = 2 * 1024 * 1024;

export default function ExpenseForm({
  initial,
  submitLabel,
  onSubmit,
  onCancel,
  resetOnSuccess,
}: {
  initial?: Expense;
  submitLabel: string;
  onSubmit: (fd: FormData) => Promise<void>;
  onCancel?: () => void;
  resetOnSuccess?: boolean;
}) {
  const [amount, setAmount] = useState(initial ? String(initial.amount) : "");
  const [category, setCategory] = useState(initial?.category ?? "Food");
  const [description, setDescription] = useState(initial?.description ?? "");
  const [date, setDate] = useState(initial?.expenseDate ?? todayISO());
  const [file, setFile] = useState<File | null>(null);
  const [removeReceipt, setRemoveReceipt] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [fileKey, setFileKey] = useState(0);

  function pickFile(f: File | null) {
    setError("");
    if (!f) return setFile(null);
    if (!["image/jpeg", "image/png", "application/pdf"].includes(f.type)) {
      setFileKey((k) => k + 1);
      return setError("Receipt must be a JPG, PNG or PDF file");
    }
    if (f.size > MAX_BYTES) {
      setFileKey((k) => k + 1);
      return setError("Receipt must be 2 MB or smaller");
    }
    setFile(f);
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    setError("");
    const n = Number(amount);
    if (!Number.isFinite(n) || n <= 0) return setError("Enter an amount greater than ₹0");
    const fd = new FormData();
    fd.set("amount", String(n));
    fd.set("category", category);
    fd.set("description", description.trim());
    fd.set("expenseDate", date);
    if (file) fd.set("receipt", file);
    if (removeReceipt) fd.set("removeReceipt", "1");
    setBusy(true);
    try {
      await onSubmit(fd);
      if (resetOnSuccess) {
        setAmount("");
        setDescription("");
        setFile(null);
        setFileKey((k) => k + 1);
        setCategory("Food");
        setDate(todayISO());
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Could not save expense");
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="space-y-5">
      {error && (
        <div role="alert" className="rounded-xl border border-red-200 bg-red-50 px-3 py-2.5 text-sm text-red-700">
          {error}
        </div>
      )}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-slate-700">Amount (₹)</span>
          <input
            className="input"
            type="number"
            inputMode="decimal"
            min="0.01"
            step="0.01"
            placeholder="e.g. 120"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-semibold text-slate-700">Date</span>
          <input className="input" type="date" value={date} max={todayISO()} onChange={(e) => setDate(e.target.value)} required />
        </label>
      </div>

      <div>
        <span className="mb-1.5 block text-sm font-semibold text-slate-700">Category</span>
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {CATEGORIES.map((c) => (
            <button
              type="button"
              key={c}
              onClick={() => setCategory(c)}
              className={`flex items-center gap-2 rounded-xl border px-3 py-2.5 text-left text-sm font-medium transition ${
                category === c ? "border-[#2764D8] bg-[#2764D8]/5 text-[#0D1E36] ring-2 ring-[#2764D8]/20" : "border-[#d7dfeb] bg-white text-slate-600 hover:bg-slate-50"
              }`}
              aria-pressed={category === c}
            >
              <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: CATEGORY_COLORS[c] }} />
              {c}
            </button>
          ))}
        </div>
      </div>

      <label className="block">
        <span className="mb-1.5 flex justify-between text-sm font-semibold text-slate-700">
          <span>Description <span className="font-normal text-slate-400">(optional)</span></span>
          <span className={`font-normal ${description.length >= 70 ? "text-amber-600" : "text-slate-400"}`}>{description.length}/80</span>
        </span>
        <input
          className="input"
          maxLength={80}
          placeholder="e.g. Canteen lunch with friends"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </label>

      <div>
        <span className="mb-1.5 block text-sm font-semibold text-slate-700">
          Receipt <span className="font-normal text-slate-400">(optional · JPG, PNG or PDF · max 2 MB)</span>
        </span>
        {initial?.receiptPath && !removeReceipt && !file && (
          <div className="mb-2 flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm">
            <a href={`/api/receipts/${initial.receiptPath}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-medium text-[#2764D8]">
              <Paperclip size={15} /> Current receipt
            </a>
            <button type="button" className="text-red-600" onClick={() => setRemoveReceipt(true)}>
              Remove
            </button>
          </div>
        )}
        {removeReceipt && (
          <p className="mb-2 text-sm text-amber-700">
            Receipt will be removed on save.{" "}
            <button type="button" className="underline" onClick={() => setRemoveReceipt(false)}>
              Undo
            </button>
          </p>
        )}
        <div className="flex items-center gap-2">
          <input
            key={fileKey}
            type="file"
            accept="image/jpeg,image/png,application/pdf"
            onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
            className="block w-full cursor-pointer rounded-xl border border-dashed border-[#c3cfe2] bg-slate-50 p-2.5 text-sm file:mr-3 file:rounded-lg file:border-0 file:bg-[#2764D8] file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-white"
          />
          {file && (
            <button type="button" aria-label="Clear file" onClick={() => { setFile(null); setFileKey((k) => k + 1); }} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100">
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-1">
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn btn-ghost">
            Cancel
          </button>
        )}
        <button disabled={busy} className="btn btn-primary min-w-36">
          {busy ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}
