import Link from "next/link";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { departments, employees, payroll } from "@/db/schema";
import { MONTHS, money } from "@/lib/payroll";
import PrintButton from "./PrintButton";

export default async function PayslipPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [p] = await db
    .select({
      pay: payroll,
      name: employees.name,
      code: employees.empCode,
      designation: employees.designation,
      dept: departments.name,
      joinDate: employees.joinDate,
    })
    .from(payroll)
    .innerJoin(employees, eq(employees.id, payroll.employeeId))
    .innerJoin(departments, eq(departments.id, employees.departmentId))
    .where(eq(payroll.id, Number(id)))
    .limit(1);
  if (!p) notFound();
  const s = p.pay;

  const earnings: [string, number][] = [
    ["Basic Salary", s.basic],
    ["House Rent Allowance (20%)", s.hra],
    ["Dearness Allowance (10%)", s.da],
    ["Fixed Allowances", s.allowances],
  ];
  const deductions: [string, number][] = [
    ["Provident Fund (12%)", s.pf],
    ["Professional Tax", s.professionalTax],
    ["Income Tax", s.incomeTax],
    ["Absence Deduction", s.absentDeduction],
  ];

  return (
    <div className="mx-auto max-w-3xl space-y-4">
      <div className="flex items-center justify-between print:hidden">
        <Link href={`/payroll?month=${s.month}&year=${s.year}`} className="text-sm text-indigo-600 hover:underline">
          &larr; Back to payroll
        </Link>
        <PrintButton />
      </div>
      <article className="rounded-xl bg-white p-8 shadow-sm">
        <header className="border-b border-slate-200 pb-4 text-center">
          <h1 className="text-xl font-bold text-slate-900">PAYSLIP</h1>
          <p className="text-sm text-slate-500">{MONTHS[s.month - 1]} {s.year}</p>
        </header>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-2 border-b border-slate-200 py-4 text-sm">
          <div><dt className="inline text-slate-500">Employee: </dt><dd className="inline font-medium">{p.name}</dd></div>
          <div><dt className="inline text-slate-500">Code: </dt><dd className="inline font-medium">{p.code}</dd></div>
          <div><dt className="inline text-slate-500">Designation: </dt><dd className="inline font-medium">{p.designation}</dd></div>
          <div><dt className="inline text-slate-500">Department: </dt><dd className="inline font-medium">{p.dept}</dd></div>
          <div><dt className="inline text-slate-500">Date of joining: </dt><dd className="inline font-medium">{p.joinDate}</dd></div>
        </dl>
        <div className="grid gap-6 py-4 text-sm sm:grid-cols-2">
          <section>
            <h2 className="mb-2 font-semibold text-emerald-700">Earnings</h2>
            {earnings.map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-slate-100 py-1.5"><span>{k}</span><span>{money(v)}</span></div>
            ))}
            <div className="flex justify-between py-2 font-semibold"><span>Gross Earnings</span><span>{money(s.gross)}</span></div>
          </section>
          <section>
            <h2 className="mb-2 font-semibold text-red-700">Deductions</h2>
            {deductions.map(([k, v]) => (
              <div key={k} className="flex justify-between border-b border-slate-100 py-1.5"><span>{k}</span><span>{money(v)}</span></div>
            ))}
            <div className="flex justify-between py-2 font-semibold"><span>Total Deductions</span><span>{money(s.totalDeductions)}</span></div>
          </section>
        </div>
        <footer className="rounded-lg bg-indigo-50 p-4 text-center">
          <p className="text-xs uppercase tracking-wide text-indigo-600">Net Pay</p>
          <p className="text-2xl font-bold text-indigo-900">{money(s.netPay)}</p>
        </footer>
      </article>
    </div>
  );
}
