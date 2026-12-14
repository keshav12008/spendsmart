import {
  date,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  unique,
} from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: serial("id").primaryKey(),
  username: text("username").notNull().unique(),
  passwordHash: text("password_hash").notNull(),
  fullName: text("full_name").notNull(),
  role: text("role").notNull().default("admin"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const departments = pgTable("departments", {
  id: serial("id").primaryKey(),
  name: text("name").notNull().unique(),
  description: text("description").notNull().default(""),
});

export const employees = pgTable("employees", {
  id: serial("id").primaryKey(),
  empCode: text("emp_code").notNull().unique(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull().default(""),
  designation: text("designation").notNull(),
  departmentId: integer("department_id")
    .notNull()
    .references(() => departments.id),
  joinDate: date("join_date", { mode: "string" }).notNull(),
  basicSalary: integer("basic_salary").notNull(),
  allowances: integer("allowances").notNull().default(0),
  status: text("status").notNull().default("active"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const attendance = pgTable(
  "attendance",
  {
    id: serial("id").primaryKey(),
    employeeId: integer("employee_id")
      .notNull()
      .references(() => employees.id, { onDelete: "cascade" }),
    month: integer("month").notNull(),
    year: integer("year").notNull(),
    workingDays: integer("working_days").notNull(),
    daysPresent: integer("days_present").notNull(),
  },
  (t) => [unique("attendance_emp_period").on(t.employeeId, t.month, t.year)],
);

export const payroll = pgTable(
  "payroll",
  {
    id: serial("id").primaryKey(),
    employeeId: integer("employee_id")
      .notNull()
      .references(() => employees.id, { onDelete: "cascade" }),
    month: integer("month").notNull(),
    year: integer("year").notNull(),
    basic: integer("basic").notNull(),
    hra: integer("hra").notNull(),
    da: integer("da").notNull(),
    allowances: integer("allowances").notNull(),
    gross: integer("gross").notNull(),
    pf: integer("pf").notNull(),
    professionalTax: integer("professional_tax").notNull(),
    incomeTax: integer("income_tax").notNull(),
    absentDeduction: integer("absent_deduction").notNull(),
    totalDeductions: integer("total_deductions").notNull(),
    netPay: integer("net_pay").notNull(),
    generatedAt: timestamp("generated_at").defaultNow().notNull(),
  },
  (t) => [unique("payroll_emp_period").on(t.employeeId, t.month, t.year)],
);
