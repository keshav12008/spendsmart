import { db } from "@/db";
import { departments } from "@/db/schema";
import EmployeeForm from "./EmployeeForm";

export default async function NewEmployeePage() {
  const list = await db
    .select({ id: departments.id, name: departments.name })
    .from(departments)
    .orderBy(departments.name);
  return (
    <div className="max-w-3xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-slate-900">Add New Employee</h1>
        <p className="text-sm text-slate-500">Register an employee and define the salary structure.</p>
      </header>
      <EmployeeForm departments={list} />
    </div>
  );
}
