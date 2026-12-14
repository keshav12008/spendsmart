import Link from "next/link";
import { desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { departments, employees, payroll } from "@/db/schema";
import { MONTHS, money } from "@/lib/payroll";

export default async function DashboardPage() {
  const [{ total }] = await db
    .select({ total: sql<number>`count(*)::int` })
    .from(employees)
    .where(eq(employees.status, "active"));
  const [{ depts }] = await db
    .select({ depts: sql<number>`count(*)::int` })
    .from(departments);

  const [latest] = await db
    .select({ month: payroll.month, year: payroll.year })
    .from(payroll)
    .orderBy(desc(payroll.year), desc(payroll.month))
    .limit(1);

  let net = 0;
  let gross = 0;
  let deductions = 0;
  let recent: { id: number; name: string; code: string; net: number }[] = [];
  if (latest) {
    const rows = await db
      .select({
        id: payroll.id,
        name: employees.name,
        code: employees.empCode,
        net: payroll.netPay,
        gross: payroll.gross,
        ded: payroll.totalDeductions,
      })
      .from(payroll)
      .innerJoin(employees, eq(employees.id, payroll.employeeId))
      .where(
        sql`${payroll.month} = ${latest.month} and ${payroll.year} = ${latest.year}`,
      )
      .orderBy(desc(payroll.netPay));
    net = rows.reduce((a, r) => a + r.net, 0);
    gross = rows.reduce((a, r) => a + r.gross, 0);
    deductions = rows.reduce((a, r) => a + r.ded, 0);
    recent = rows.slice(0, 6);
  }

  const byDept = await db
    .select({ name: departments.name, count: sql<number>`count(${employees.id})::int` })
    .from(departments)
    .leftJoin(employees, eq(employees.departmentId, departments.id))
    .groupBy(departments.name)
    .orderBy(departments.name);
  const maxCount = Math.max(1, ...byDept.map((d) => d.count));

  const cards = [
    { label: "Active Employees", value: String(total), tone: "bg-indigo-50 text-indigo-700" },
    { label: "Departments", value: String(depts), tone: "bg-emerald-50 text-emerald-700" },
    { label: "Gross Payroll", value: money(gross), tone: "bg-amber-50 text-amber-700" },
    { label: "Net Payroll", value: money(net), tone: "bg-sky-50 text-sky-700" },
  ];

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500">
          {latest ? `Latest payroll: ${MONTHS[latest.month - 1]} ${latest.year}` : "No payroll generated yet."}
        </p>
      </header>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl bg-white p-5 shadow-sm">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">{c.label}</p>
            <p className={`mt-2 inline-block rounded-lg px-2 py-1 text-xl font-bold ${c.tone}`}>{c.value}</p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <section className="rounded-xl bg-white p-5 shadow-sm">
          <h2 className="mb-4 font-semibold text-slate-900">Headcount by Department</h2>
          <ul className="space-y-3">
            {byDept.map((d) => (
              <li key={d.name}>
                <div className="mb-1 flex justify-between text-sm text-slate-600">
                  <span>{d.name}</span>
                  <span className="font-medium">{d.count}</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div className="h-2 rounded-full bg-indigo-500" style={{ width: `${(d.count / maxCount) * 100}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-xl bg-white p-5 shadow-sm">
          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold text-slate-900">Top Net Pay</h2>
            <Link href="/payroll" className="text-sm text-indigo-600 hover:underline">View payroll</Link>
          </div>
          {recent.length === 0 ? (
            <p className="text-sm text-slate-500">Generate payroll to see salary data here.</p>
          ) : (
            <table className="w-full text-sm">
              <tbody>
                {recent.map((r) => (
                  <tr key={r.id} className="border-t border-slate-100">
                    <td className="py-2 text-slate-500">{r.code}</td>
                    <td className="py-2 font-medium text-slate-800">{r.name}</td>
                    <td className="py-2 text-right text-slate-800">{money(r.net)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {latest && <p className="mt-3 text-xs text-slate-400">Total deductions: {money(deductions)}</p>}
        </section>
      </div>
    </div>
  );
}
