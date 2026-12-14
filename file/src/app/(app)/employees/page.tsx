import Link from "next/link";
import { eq } from "drizzle-orm";
import {
  deleteEmployeeAction,
  toggleEmployeeStatusAction,
} from "@/app/actions";
import { db } from "@/db";
import { departments, employees } from "@/db/schema";
import { money } from "@/lib/payroll";

export default async function EmployeesPage({
  searchParams,
}: {
  searchParams: Promise<{ added?: string }>;
}) {
  const { added } = await searchParams;
  const rows = await db
    .select({
      id: employees.id,
      code: employees.empCode,
      name: employees.name,
      email: employees.email,
      designation: employees.designation,
      dept: departments.name,
      basic: employees.basicSalary,
      status: employees.status,
    })
    .from(employees)
    .innerJoin(departments, eq(departments.id, employees.departmentId))
    .orderBy(employees.empCode);

  return (
    <div className="space-y-6">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Employees</h1>
          <p className="text-sm text-slate-500">{rows.length} employee records</p>
        </div>
        <Link href="/employees/new" className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
          + Add Employee
        </Link>
      </header>

      {added && (
        <p className="rounded-lg bg-emerald-50 px-4 py-2 text-sm text-emerald-700">
          Employee {added} was registered successfully.
        </p>
      )}

      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Name</th>
              <th className="px-4 py-3">Designation</th>
              <th className="px-4 py-3">Department</th>
              <th className="px-4 py-3 text-right">Basic Salary</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-slate-100">
                <td className="px-4 py-3 font-mono text-xs text-slate-500">{r.code}</td>
                <td className="px-4 py-3">
                  <p className="font-medium text-slate-800">{r.name}</p>
                  <p className="text-xs text-slate-400">{r.email}</p>
                </td>
                <td className="px-4 py-3 text-slate-600">{r.designation}</td>
                <td className="px-4 py-3 text-slate-600">{r.dept}</td>
                <td className="px-4 py-3 text-right text-slate-800">{money(r.basic)}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${r.status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-slate-200 text-slate-600"}`}>
                    {r.status}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    <form action={toggleEmployeeStatusAction}>
                      <input type="hidden" name="id" value={r.id} />
                      <button className="rounded-md border border-slate-200 px-2 py-1 text-xs hover:bg-slate-50">
                        {r.status === "active" ? "Deactivate" : "Activate"}
                      </button>
                    </form>
                    <form action={deleteEmployeeAction}>
                      <input type="hidden" name="id" value={r.id} />
                      <button className="rounded-md border border-red-200 px-2 py-1 text-xs text-red-600 hover:bg-red-50">Delete</button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
