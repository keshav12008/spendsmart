"use client";

import { api } from "@/lib/client-api";
import { formatINR } from "@/lib/format";
import { getBudgetAlert } from "@/lib/budget-alert";
import ExpenseForm from "./ExpenseForm";
import { PageHeader, useToast } from "./ui";

export default function AddExpense({ onSaved }: { onSaved: () => void }) {
  const toast = useToast();

  async function save(fd: FormData) {
    const res = await api<{ expense: { amount: number; category: string } }>("/api/expenses", {
      method: "POST",
      body: fd,
    });
    toast(`Added ${formatINR(res.expense.amount)} to ${res.expense.category}`, "success");
    const alert = await getBudgetAlert();
    if (alert) toast(alert.message, alert.kind);
    onSaved();
  }

  return (
    <div className="fade-in">
      <PageHeader title="Add Expense" subtitle="Record a spend in under ten seconds." />
      <div className="card max-w-3xl p-5 sm:p-7">
        <ExpenseForm submitLabel="Save expense" onSubmit={save} resetOnSuccess />
      </div>
    </div>
  );
}
