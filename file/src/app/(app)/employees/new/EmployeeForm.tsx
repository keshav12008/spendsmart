"use client";

import { useActionState, startTransition } from "react";
import { addEmployeeAction, type FormState } from "@/app/actions";

const input =
  "w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200";

export default function EmployeeForm({
  departments,
}: {
  departments: { id: number; name: string }[];
}) {
  const [state, action, pending] = useActionState<FormState, FormData>(
    addEmployeeAction,
    null,
  );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        startTransition(() => action(data));
      }}
      className="grid gap-4 rounded-xl bg-white p-6 shadow-sm sm:grid-cols-2"
    >
      <label className="text-sm font-medium text-slate-700">
        Full name
        <input name="name" className={input + " mt-1"} placeholder="e.g. Riya Patel" />
      </label>
      <label className="text-sm font-medium text-slate-700">
        Email
        <input name="email" type="email" className={input + " mt-1"} placeholder="name@company.com" />
      </label>
      <label className="text-sm font-medium text-slate-700">
        Phone
        <input name="phone" className={input + " mt-1"} placeholder="10 digit mobile" />
      </label>
      <label className="text-sm font-medium text-slate-700">
        Designation
        <input name="designation" className={input + " mt-1"} placeholder="e.g. Accountant" />
      </label>
      <label className="text-sm font-medium text-slate-700">
        Department
        <select name="departmentId" className={input + " mt-1"} defaultValue="">
          <option value="" disabled>Select department</option>
          {departments.map((d) => (
            <option key={d.id} value={d.id}>{d.name}</option>
          ))}
        </select>
      </label>
      <label className="text-sm font-medium text-slate-700">
        Joining date
        <input name="joinDate" type="date" className={input + " mt-1"} />
      </label>
      <label className="text-sm font-medium text-slate-700">
        Basic salary (Rs.)
        <input name="basicSalary" type="number" min="1" className={input + " mt-1"} placeholder="30000" />
      </label>
      <label className="text-sm font-medium text-slate-700">
        Fixed allowances (Rs.)
        <input name="allowances" type="number" min="0" className={input + " mt-1"} placeholder="2000" />
      </label>
      {state?.error && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700 sm:col-span-2">
          {state.error}
        </p>
      )}
      <div className="sm:col-span-2">
        <button disabled={pending} className="rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
          {pending ? "Saving..." : "Save Employee"}
        </button>
      </div>
    </form>
  );
}
