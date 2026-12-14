import Link from "next/link";

export default function HomePage() {
  const features = [
    "Secure administrator login with hashed passwords",
    "Employee and department master records",
    "Monthly attendance entry",
    "Automatic salary calculation (HRA, DA, PF, taxes, absence)",
    "Printable payslips",
    "110-page project report with source code and screenshots",
  ];
  return (
    <main className="grid min-h-screen place-items-center bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900 px-6 py-12">
      <section className="w-full max-w-3xl rounded-3xl bg-white p-10 shadow-2xl">
        <p className="text-sm font-medium uppercase tracking-widest text-indigo-600">Project</p>
        <h1 className="mt-3 text-4xl font-bold leading-tight text-slate-950">Payroll Management System</h1>
        <p className="mt-4 text-slate-600">
          A complete payroll application built with Next.js and PostgreSQL, together with its full project
          documentation: problem definition, system study, analysis, DFDs, data dictionary, source code and
          screenshots.
        </p>
        <ul className="mt-6 grid gap-2 text-sm text-slate-700 sm:grid-cols-2">
          {features.map((f) => (
            <li key={f} className="flex gap-2">
              <span className="text-indigo-600">&#10003;</span>
              {f}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/login" className="rounded-lg bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700">
            Open the System
          </Link>
          <a href="/Payroll_Management_System_Project_Report.pdf" className="rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white hover:bg-slate-700">
            Download Project Report (PDF)
          </a>
          <a href="/report/index.html" className="rounded-lg border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
            Read Report Online
          </a>
        </div>
        <p className="mt-6 text-xs text-slate-400">
          Demo login: admin / admin123
        </p>
      </section>
    </main>
  );
}
