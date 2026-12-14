"use server";

import { and, eq, sql } from "drizzle-orm";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { db } from "@/db";
import {
  attendance,
  departments,
  employees,
  payroll,
  users,
} from "@/db/schema";
import {
  createSession,
  destroySession,
  requireUser,
  verifyPassword,
} from "@/lib/auth";
import { calculateSalary } from "@/lib/payroll";
import { ensureSeed } from "@/lib/seed";

export type FormState = { error?: string; ok?: string } | null;

/* ---------- Authentication ---------- */

export async function loginAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  if (!username || !password) {
    return { error: "Please enter both username and password." };
  }
  await ensureSeed();
  const [user] = await db
    .select()
    .from(users)
    .where(eq(users.username, username))
    .limit(1);
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return { error: "Invalid username or password." };
  }
  await createSession(user.id);
  redirect("/dashboard");
}

export async function logoutAction() {
  await destroySession();
  redirect("/login");
}

/* ---------- Departments ---------- */

export async function addDepartmentAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireUser();
  const name = String(formData.get("name") ?? "").trim();
  const description = String(formData.get("description") ?? "").trim();
  if (!name) return { error: "Department name is required." };
  const dup = await db
    .select({ id: departments.id })
    .from(departments)
    .where(eq(departments.name, name))
    .limit(1);
  if (dup.length) return { error: "This department already exists." };
  await db.insert(departments).values({ name, description });
  revalidatePath("/departments");
  return { ok: `Department "${name}" added.` };
}

/* ---------- Employees ---------- */

export async function addEmployeeAction(
  _prev: FormState,
  formData: FormData,
): Promise<FormState> {
  await requireUser();
  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const designation = String(formData.get("designation") ?? "").trim();
  const departmentId = Number(formData.get("departmentId"));
  const joinDate = String(formData.get("joinDate") ?? "");
  const basicSalary = Number(formData.get("basicSalary"));
  const allowances = Number(formData.get("allowances") || 0);

  if (!name || !email || !designation || !joinDate) {
    return { error: "Name, email, designation and joining date are required." };
  }
  if (!/^\S+@\S+\.\S+$/.test(email)) return { error: "Enter a valid email." };
  if (!departmentId) return { error: "Select a department." };
  if (!Number.isFinite(basicSalary) || basicSalary <= 0) {
    return { error: "Basic salary must be a positive number." };
  }

  const [{ next }] = await db
    .select({ next: sql<number>`coalesce(max(${employees.id}), 0) + 1` })
    .from(employees);
  const empCode = "EMP" + String(next).padStart(3, "0");

  await db.insert(employees).values({
    empCode,
    name,
    email,
    phone,
    designation,
    departmentId,
    joinDate,
    basicSalary: Math.round(basicSalary),
    allowances: Math.round(allowances),
  });
  revalidatePath("/employees");
  redirect("/employees?added=" + empCode);
}

export async function toggleEmployeeStatusAction(formData: FormData) {
  await requireUser();
  const id = Number(formData.get("id"));
  const [emp] = await db.select().from(employees).where(eq(employees.id, id));
  if (!emp) return;
  await db
    .update(employees)
    .set({ status: emp.status === "active" ? "inactive" : "active" })
    .where(eq(employees.id, id));
  revalidatePath("/employees");
}

export async function deleteEmployeeAction(formData: FormData) {
  await requireUser();
  const id = Number(formData.get("id"));
  await db.delete(employees).where(eq(employees.id, id));
  revalidatePath("/employees");
}

/* ---------- Attendance ---------- */

export async function saveAttendanceAction(formData: FormData) {
  await requireUser();
  const month = Number(formData.get("month"));
  const year = Number(formData.get("year"));
  const workingDays = Number(formData.get("workingDays"));
  const list = await db
    .select({ id: employees.id })
    .from(employees)
    .where(eq(employees.status, "active"));

  for (const e of list) {
    const raw = Number(formData.get("present_" + e.id));
    const daysPresent = Math.min(Math.max(0, raw || 0), workingDays);
    await db
      .insert(attendance)
      .values({ employeeId: e.id, month, year, workingDays, daysPresent })
      .onConflictDoUpdate({
        target: [attendance.employeeId, attendance.month, attendance.year],
        set: { workingDays, daysPresent },
      });
  }
  revalidatePath("/attendance");
  redirect(`/attendance?month=${month}&year=${year}&saved=1`);
}

/* ---------- Payroll ---------- */

export async function generatePayrollAction(formData: FormData) {
  await requireUser();
  const month = Number(formData.get("month"));
  const year = Number(formData.get("year"));

  const staff = await db
    .select()
    .from(employees)
    .where(eq(employees.status, "active"));

  for (const e of staff) {
    const [att] = await db
      .select()
      .from(attendance)
      .where(
        and(
          eq(attendance.employeeId, e.id),
          eq(attendance.month, month),
          eq(attendance.year, year),
        ),
      );
    const workingDays = att?.workingDays ?? 26;
    const daysPresent = att?.daysPresent ?? workingDays;
    const s = calculateSalary({
      basic: e.basicSalary,
      allowances: e.allowances,
      workingDays,
      daysPresent,
    });
    await db
      .insert(payroll)
      .values({ employeeId: e.id, month, year, ...s })
      .onConflictDoUpdate({
        target: [payroll.employeeId, payroll.month, payroll.year],
        set: { ...s, generatedAt: new Date() },
      });
  }
  revalidatePath("/payroll");
  revalidatePath("/dashboard");
  redirect(`/payroll?month=${month}&year=${year}&generated=1`);
}
