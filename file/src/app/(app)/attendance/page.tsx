import { and, eq } from "drizzle-orm";
import { saveAttendanceAction } from "@/app/actions";
import { db } from "@/db";
import { attendance, employees } from "@/db/schema";
import { MONTHS } from "@/lib/payroll";

export default async function AttendancePage({
  searchParams,
}: {
  searchParams: Promise<{ month?: string; year?: string; saved?: string }>;
}) {
  const sp = await searchParams;
  const now = new Date();
  const month = Number(sp.month) || now.getMonth() + 1;
  const year = Number(sp.year) || now.getFullYear();

  const staff = await db
    .select({ id: employees.id, code: employees.empCode, name: employees.name })
    .from(employees)
    .where(eq(employees.status, "active"))
    .orderBy(employees.empCode);
  const saved = await db
    .select()
    .from(attendance)
    .where(and(eq(attendance.month, month), eq(attendance.year, year)));
  const byEmp = new Map(saved.map((a) => [a.employeeId, a]));
  const workingDays = saved[0]?.workingDays ?? 26;

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Attendance</h1>
        <p className="text-sm text-slate-500">Record days present for each employee. Absent days reduce salary.</p>
      </header>

      <form className="flex flex-wrap items-end gap-3 rounded-xl bg-white p-4 shadow-sm">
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
        <button className="rounded-lg border border-slate-300 px-4 py-2 text-sm hover:bg-slate-50">Load</button>
      </form>

      {sp.saved && (
        <p className="rounded-lg bg-emerald-50 px-4 py-2 text-sm text-emerald-700">Attendance saved for {MONTHS[month - 1]} {year}.</p>
      )}

      <form action={saveAttendanceAction} className="overflow-hidden rounded-xl bg-white shadow-sm">
        <input type="hidden" name="month" value={month} />
        <input type="hidden" name="year" value={year} />
        <div className="flex items-center justify-between border-b border-slate-100 p-4">
          <h2 className="font-semibold text-slate-900">{MONTHS[month - 1]} {year}</h2>
          <label className="text-sm text-slate-600">
            Working days{" "}
            <input name="workingDays" type="number" min="1" max="31" defaultValue={workingDays} className="w-20 rounded-lg border border-slate-300 px-2 py-1 text-sm" />
          </label>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase text-slate-500">
            <tr>
              <th className="px-4 py-3">Code</th>
              <th className="px-4 py-3">Employee</th>
              <th className="px-4 py-3">Days present</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((s) => (
              <tr key={s.id} className="border-t border-slate-100">
                <td className="px-4 py-2 font-mono text-xs text-slate-500">{s.code}</td>
                <td className="px-4 py-2 text-slate-800">{s.name}</td>
                <td className="px-4 py-2">
                  <input
                    name={"present_" + s.id}
                    type="number"
                    min="0"
                    max="31"
                    defaultValue={byEmp.get(s.id)?.daysPresent ?? workingDays}
                    className="w-24 rounded-lg border border-slate-300 px-2 py-1 text-sm"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="border-t border-slate-100 p-4">
          <button className="rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white hover:bg-indigo-700">Save Attendance</button>
        </div>
      </form>
    </div>
  );
}
