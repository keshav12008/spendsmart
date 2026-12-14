import { eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { departments, employees } from "@/db/schema";
import DepartmentForm from "./DepartmentForm";

export default async function DepartmentsPage() {
  const rows = await db
    .select({
      id: departments.id,
      name: departments.name,
      description: departments.description,
      count: sql<number>`count(${employees.id})::int`,
      payroll: sql<number>`coalesce(sum(${employees.basicSalary}), 0)::int`,
    })
    .from(departments)
    .leftJoin(employees, eq(employees.departmentId, departments.id))
    .groupBy(departments.id)
    .orderBy(departments.name);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Departments</h1>
        <p className="text-sm text-slate-500">Organisation structure and headcount.</p>
      </header>
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="overflow-hidden rounded-xl bg-white shadow-sm lg:col-span-2">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-4 py-3">Department</th>
                <th className="px-4 py-3">Description</th>
                <th className="px-4 py-3 text-right">Employees</th>
                <th className="px-4 py-3 text-right">Basic Pay Total</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id} className="border-t border-slate-100">
                  <td className="px-4 py-3 font-medium text-slate-800">{r.name}</td>
                  <td className="px-4 py-3 text-slate-500">{r.description}</td>
                  <td className="px-4 py-3 text-right">{r.count}</td>
                  <td className="px-4 py-3 text-right">Rs. {r.payroll.toLocaleString("en-IN")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <DepartmentForm />
      </div>
    </div>
  );
}
