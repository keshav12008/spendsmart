import { db } from "@/db";
import { departments, employees, users } from "@/db/schema";
import { hashPassword } from "@/lib/auth";

/** Creates the default administrator and demo data the first time the system runs. */
export async function ensureSeed() {
  const existing = await db.select({ id: users.id }).from(users).limit(1);
  if (existing.length > 0) return;

  await db.insert(users).values({
    username: "admin",
    passwordHash: hashPassword("admin123"),
    fullName: "System Administrator",
    role: "admin",
  });

  const depts = await db
    .insert(departments)
    .values([
      { name: "Human Resources", description: "Recruitment and employee welfare" },
      { name: "Finance", description: "Accounts, audit and payroll" },
      { name: "Engineering", description: "Software design and development" },
      { name: "Sales", description: "Marketing and customer relations" },
      { name: "Operations", description: "Administration and logistics" },
    ])
    .returning();
  const d = (name: string) => depts.find((x) => x.name === name)!.id;

  await db.insert(employees).values([
    { empCode: "EMP001", name: "Aarav Sharma", email: "aarav@example.com", phone: "9810011001", designation: "HR Manager", departmentId: d("Human Resources"), joinDate: "2019-04-01", basicSalary: 42000, allowances: 3000 },
    { empCode: "EMP002", name: "Priya Nair", email: "priya@example.com", phone: "9810011002", designation: "Senior Accountant", departmentId: d("Finance"), joinDate: "2020-07-15", basicSalary: 38000, allowances: 2500 },
    { empCode: "EMP003", name: "Rohan Mehta", email: "rohan@example.com", phone: "9810011003", designation: "Software Engineer", departmentId: d("Engineering"), joinDate: "2021-01-10", basicSalary: 55000, allowances: 4000 },
    { empCode: "EMP004", name: "Sneha Kulkarni", email: "sneha@example.com", phone: "9810011004", designation: "Team Lead", departmentId: d("Engineering"), joinDate: "2018-09-03", basicSalary: 72000, allowances: 5000 },
    { empCode: "EMP005", name: "Vikram Singh", email: "vikram@example.com", phone: "9810011005", designation: "Sales Executive", departmentId: d("Sales"), joinDate: "2022-02-21", basicSalary: 26000, allowances: 2000 },
    { empCode: "EMP006", name: "Neha Verma", email: "neha@example.com", phone: "9810011006", designation: "Operations Officer", departmentId: d("Operations"), joinDate: "2022-11-07", basicSalary: 24000, allowances: 1800 },
    { empCode: "EMP007", name: "Karan Joshi", email: "karan@example.com", phone: "9810011007", designation: "Junior Developer", departmentId: d("Engineering"), joinDate: "2023-06-19", basicSalary: 30000, allowances: 2000 },
    { empCode: "EMP008", name: "Ananya Iyer", email: "ananya@example.com", phone: "9810011008", designation: "Payroll Executive", departmentId: d("Finance"), joinDate: "2021-08-30", basicSalary: 33000, allowances: 2200 },
  ]);
}
