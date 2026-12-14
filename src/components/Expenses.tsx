"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { Download, FileText, Paperclip, Pencil, Search, Trash2 } from "lucide-react";
import { api } from "@/lib/client-api";
import { CATEGORIES, CATEGORY_COLORS, formatDate, formatINR } from "@/lib/format";
import { exportToCSV, filterAndSortExpenses, type Expense, type SortKey } from "@/lib/insights";
import { getBudgetAlert } from "@/lib/budget-alert";
import ExpenseForm from "./ExpenseForm";
import { Modal, PageHeader, Spinner, useToast } from "./ui";

export default function Expenses({ go }: { go: (v: "add") => void }) {
  const toast = useToast();
  const [all, setAll] = useState<Expense[] | null>(null);
  const [q, setQ] = useState("");
  const [category, setCategory] = useState("");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [sort, setSort] = useState<SortKey>("date-desc");
  const [editing, setEditing] = useState<Expense | null>(null);
  const [deleting, setDeleting] = useState<Expense | null>(null);
  const [receipt, setReceipt] = useState<string | null>(null);
  const [delBusy, setDelBusy] = useState(false);

  const load = useCallback(async () => {
    try {
      const r = await api<{ expenses: Expense[] }>("/api/expenses");
      setAll(r.expenses);
    } catch (e) {
      toast(e instanceof Error ? e.message : "Failed to load expenses", "error");
    }
  }, [toast]);

  useEffect(() => {
    load();
  }, [load]);

  const list = useMemo(
    () => (all ? filterAndSortExpenses(all, { q, category, from, to, sort }) : []),
    [all, q, category, from, to, sort],
  );
  const total = list.reduce((s, e) => s + e.amount, 0);
  const filtersActive = q || category || from || to;

  function download() {
    if (list.length === 0) return toast("Nothing to export", "warn");
    const blob = new Blob([exportToCSV(list)], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `spendsmart-expenses-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    toast(`Exported ${list.length} expense${list.length === 1 ? "" : "s"} to CSV`, "success");
  }

  async function saveEdit(fd: FormData) {
    if (!editing) return;
    await api(`/api/expenses/${editing.id}`, { method: "PUT", body: fd });
    setEditing(null);
    toast("Expense updated", "success");
    await load();
    const alert = await getBudgetAlert();
    if (alert) toast(alert.message, alert.kind);
  }

  async function confirmDelete() {
    if (!deleting) return;
    setDelBusy(true);
    try {
      await api(`/api/expenses/${deleting.id}`, { method: "DELETE" });
      setDeleting(null);
      toast("Expense deleted", "success");
      await load();
    } catch (e) {
      toast(e instanceof Error ? e.message : "Delete failed", "error");
    } finally {
      setDelBusy(false);
    }
  }

  if (!all) return <Spinner />;

  return (
    <div className="fade-in">
      <PageHeader
        title="My Expenses"
        subtitle={`${all.length} total records`}
        action={
          <div className="flex gap-2">
            <button className="btn btn-ghost" onClick={download}>
              <Download size={16} /> Export CSV
            </button>
            <button className="btn btn-primary" onClick={() => go("add")}>
              + Add
            </button>
          </div>
        }
      />

      <div className="card mb-4 grid gap-3 p-4 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
        <div className="relative sm:col-span-2 lg:col-span-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input className="input pl-10" placeholder="Search description, category…" value={q} onChange={(e) => setQ(e.target.value)} />
        </div>
        <select className="input" value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Category filter">
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c}>{c}</option>
          ))}
        </select>
        <input className="input" type="date" value={from} onChange={(e) => setFrom(e.target.value)} aria-label="From date" title="From date" />
        <input className="input" type="date" value={to} onChange={(e) => setTo(e.target.value)} aria-label="To date" title="To date" />
        <select className="input" value={sort} onChange={(e) => setSort(e.target.value as SortKey)} aria-label="Sort">
          <option value="date-desc">Newest first</option>
          <option value="date-asc">Oldest first</option>
          <option value="amount-desc">Amount: high → low</option>
          <option value="amount-asc">Amount: low → high</option>
        </select>
      </div>

      <div className="card overflow-hidden">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3 text-sm">
          <span className="text-slate-500">
            Showing <b className="text-slate-800">{list.length}</b> {filtersActive ? "matching" : ""} expenses
          </span>
          <span className="flex items-center gap-3">
            {filtersActive && (
              <button className="font-semibold text-[#2764D8]" onClick={() => { setQ(""); setCategory(""); setFrom(""); setTo(""); }}>
                Clear filters
              </button>
            )}
            <span className="font-bold text-slate-900">{formatINR(total)}</span>
          </span>
        </div>

        {list.length === 0 ? (
          <div className="px-6 py-16 text-center text-sm text-slate-400">
            {all.length === 0 ? "You haven't added any expenses yet." : "No expenses match your filters."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">Date</th>
                  <th className="px-3 py-3">Category</th>
                  <th className="px-3 py-3">Description</th>
                  <th className="px-3 py-3 text-right">Amount</th>
                  <th className="px-3 py-3 text-center">Receipt</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {list.map((e) => (
                  <tr key={e.id} className="hover:bg-slate-50/70">
                    <td className="whitespace-nowrap px-5 py-3 text-slate-600">{formatDate(e.expenseDate)}</td>
                    <td className="px-3 py-3">
                      <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold" style={{ background: `${CATEGORY_COLORS[e.category]}1A`, color: CATEGORY_COLORS[e.category] }}>
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: CATEGORY_COLORS[e.category] }} />
                        {e.category}
                      </span>
                    </td>
                    <td className="max-w-[260px] truncate px-3 py-3 text-slate-700">{e.description || <span className="text-slate-400">—</span>}</td>
                    <td className="whitespace-nowrap px-3 py-3 text-right font-bold text-slate-900">{formatINR(e.amount)}</td>
                    <td className="px-3 py-3 text-center">
                      {e.receiptPath ? (
                        <button className="rounded-lg p-1.5 text-[#2764D8] hover:bg-blue-50" onClick={() => setReceipt(e.receiptPath)} aria-label="View receipt">
                          <Paperclip size={16} />
                        </button>
                      ) : (
                        <span className="text-slate-300">—</span>
                      )}
                    </td>
                    <td className="whitespace-nowrap px-5 py-3 text-right">
                      <button className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 hover:text-[#2764D8]" onClick={() => setEditing(e)} aria-label="Edit">
                        <Pencil size={16} />
                      </button>
                      <button className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600" onClick={() => setDeleting(e)} aria-label="Delete">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <Modal open={!!editing} onClose={() => setEditing(null)} title="Edit expense" wide>
        {editing && <ExpenseForm key={editing.id} initial={editing} submitLabel="Save changes" onSubmit={saveEdit} onCancel={() => setEditing(null)} />}
      </Modal>

      <Modal open={!!deleting} onClose={() => setDeleting(null)} title="Delete this expense?">
        {deleting && (
          <>
            <p className="text-sm text-slate-600">
              <b>{formatINR(deleting.amount)}</b> · {deleting.category} · {formatDate(deleting.expenseDate)}
              {deleting.description && <> — “{deleting.description}”</>}
              <br />
              This action cannot be undone.
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button className="btn btn-ghost" onClick={() => setDeleting(null)}>
                Cancel
              </button>
              <button className="btn btn-danger" disabled={delBusy} onClick={confirmDelete}>
                {delBusy ? "Deleting…" : "Yes, delete"}
              </button>
            </div>
          </>
        )}
      </Modal>

      <Modal open={!!receipt} onClose={() => setReceipt(null)} title="Receipt" wide>
        {receipt &&
          (receipt.endsWith(".pdf") ? (
            <div>
              <iframe src={`/api/receipts/${receipt}`} className="h-[65vh] w-full rounded-xl border" title="Receipt PDF" />
              <a href={`/api/receipts/${receipt}`} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#2764D8]">
                <FileText size={16} /> Open in new tab
              </a>
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={`/api/receipts/${receipt}`} alt="Uploaded receipt" className="mx-auto max-h-[70vh] rounded-xl border" />
          ))}
      </Modal>
    </div>
  );
}
