"use client";

import { useActionState } from "react";
import { addDepartmentAction, type FormState } from "@/app/actions";

export default function DepartmentForm() {
  const [state, action, pending] = useActionState<FormState, FormData>(
    addDepartmentAction,
    null,
  );
  return (
    <form action={action} className="space-y-3 rounded-xl bg-white p-5 shadow-sm">
      <h2 className="font-semibold text-slate-900">Add Department</h2>
      <input name="name" placeholder="Department name" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
      <input name="description" placeholder="Short description" className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm" />
      {state?.error && <p role="alert" className="text-sm text-red-600">{state.error}</p>}
      {state?.ok && <p className="text-sm text-emerald-600">{state.ok}</p>}
      <button disabled={pending} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
        {pending ? "Saving..." : "Add"}
      </button>
    </form>
  );
}
