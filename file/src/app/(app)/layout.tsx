import Link from "next/link";
import { logoutAction } from "@/app/actions";
import { requireUser } from "@/lib/auth";

export const dynamic = "force-dynamic";

const links = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/employees", label: "Employees" },
  { href: "/departments", label: "Departments" },
  { href: "/attendance", label: "Attendance" },
  { href: "/payroll", label: "Payroll" },
];

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const user = await requireUser();
  return (
    <div className="flex min-h-screen bg-slate-100">
      <aside className="hidden w-60 shrink-0 flex-col bg-slate-900 text-slate-200 md:flex">
        <div className="flex items-center gap-3 px-5 py-5">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500 font-bold text-white">P</span>
          <span className="text-sm font-semibold leading-tight">Payroll<br />Management</span>
        </div>
        <nav className="flex-1 space-y-1 px-3">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="block rounded-lg px-3 py-2 text-sm hover:bg-slate-800">
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-slate-800 p-4 text-xs">
          <p className="font-medium text-white">{user.fullName}</p>
          <p className="mb-3 capitalize text-slate-400">{user.role}</p>
          <form action={logoutAction}>
            <button className="w-full rounded-lg bg-slate-800 py-2 text-sm hover:bg-slate-700">Logout</button>
          </form>
        </div>
      </aside>
      <div className="flex-1 overflow-x-auto p-6 md:p-8">
        <nav className="mb-4 flex flex-wrap gap-2 md:hidden">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="rounded-full bg-white px-3 py-1 text-sm shadow-sm">
              {l.label}
            </Link>
          ))}
        </nav>
        {children}
      </div>
    </div>
  );
}
