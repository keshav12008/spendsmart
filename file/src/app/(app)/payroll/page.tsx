import Link from "next/link";
import { and, eq } from "drizzle-orm";
import { generatePayrollAction } from "@/app/actions";
import { db } from "@/db";
import { employees, payroll } from "@/db/schema";
import { MONTHS, money } from "@/lib/payroll";

export default async function PayrollPage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string; year?: string; generated?: string }>;
}) {
  const sp = await searchParams;
  const now = new Date();
  const month = Number(sp.month) || now.getMonth() + 1;
  const year = Number(sp.year) || now.getFullYear();

  const rows = await db
    .select({
      id: payroll.id,
      code: employees.empCode,
      name: employees.name,
      gross: payroll.gross,
      ded: payroll.totalDeductions,
      net: payroll.netPay,
    })
    .from(payroll)
    .innerJoin(employees, eq(employees.id, payroll.employeeId))
    .where(and(eq(payroll.month, month), eq(payroll.year, year)))
    .orderBy(employees.empCode);

  const totalNet = rows.reduce((a, r) => a + r.net, 0);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Payroll</h1>
        <p className="text-sm text-slate-500">Generate monthly salaries and open payslips.</p>
      </header>

      <div className="flex flex-wrap items-end gap-3 rounded-xl bg-white p-4 shadow-sm">
        <form className="flex flex-wrap items-end gap-3">
          <label className="text-sm text-slate-600">
            Month
            <select name="month" defaultValue={month} className="mt-1 block rounded-lg border border-slate-300 px-3 py-2 text-sm">
              {MONTHS.map((m, i) => (
                <option key={m} value={i + 1}>{m}</option>
              ))}
            </select>
          </label>
          <label className="text-sm text-slate-600">
            Year
            <input name="year" type="number" defaultValue={year} className="mt-1 block w-28 rounded-lg border border-slate-300 px-3 py-2 text-sm" />
          </label>
          <button className="rounded-lg border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50">View</button>
        </form>
        <form action={generatePayrollAction} className="ml-auto">
          <input type="hidden" name="month" value={month} />
          <input type="hidden" name="year" value={year} />
          <button className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
            Generate Payroll
          </button>
        </form>
      </div>

      {sp.generated && (
        <p className="rounded-lg bg-emerald-50 px-4 py-2 text-sm text-emerald-700">
          Payroll generated for {MONTHS[month - 1]} {year}.
        </p>
      )}

      <div className="overflow-hidden rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Employee</th>
              <th className="px-4 py-3 text-right">Gross</th>
              <th className="px-4 py-3 text-right">Deductions</th>
              <th className="px-4 py-3 text-right">Net Pay</th>
              <th className="px-4 py-3 text-right">Payslip</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                  No payroll for {MONTHS[month - 1]} {year}. Click &quot;Generate Payroll&quot;.
                </td>
              </tr>
            )}
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-slate-100">
                <td className="px-4 py-3 font-mono text-xs text-slate-500">{r.code}</td>
                <td className="px-4 py-3 font-medium text-slate-800">{r.name}</td>
                <td className="px-4 py-3 text-right">{money(r.gross)}</td>
                <td className="px-4 py-3 text-right text-red-600">{money(r.ded)}</td>
                <td className="px-4 py-3 text-right font-semibold text-slate-900">{money(r.net)}</td>
                <td className="px-4 py-3 text-right">
                  <Link href={`/payroll/${r.id}`} className="text-indigo-600 hover:underline">Open</Link>
                </td>
              </tr>
            ))}
          </tbody>
          {rows.length > 0 && (
            <tfoot>
              <tr className="border-t border-slate-200 bg-slate-50 font-semibold">
                <td colSpan={4} className="px-4 py-3 text-right">Total net payable</td>
                <td className="px-4 py-3 text-right">{money(totalNet)}</td>
                <td />
              </tr>
            </tfoot>
          )}
        </table>
      </div>
    </div>
  );
}
