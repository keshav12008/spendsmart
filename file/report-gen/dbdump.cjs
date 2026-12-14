// Dumps real data and DDL from the database into report-gen/data.json for the report.
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { Pool } = require("pg");
const url = process.env.DATABASE_URL || "postgresql://postgres:postgres@127.0.0.1:5432/app_db";
(async () => {
  const pool = new Pool({ connectionString: url });
  const employees = (await pool.query(`select e.emp_code, e.name, e.designation, d.name as dept, e.join_date::text as join_date, e.basic_salary, e.allowances, e.status from employees e join departments d on d.id=e.department_id order by e.emp_code`)).rows;
  const departments = (await pool.query(`select d.id, d.name, d.description, count(e.id)::int as n from departments d left join employees e on e.department_id=d.id group by d.id order by d.id`)).rows;
  const payroll = (await pool.query(`select e.emp_code, e.name, p.month, p.year, p.basic, p.hra, p.da, p.allowances, p.gross, p.pf, p.professional_tax, p.income_tax, p.absent_deduction, p.total_deductions, p.net_pay, a.working_days, a.days_present from payroll p join employees e on e.id=p.employee_id left join attendance a on a.employee_id=p.employee_id and a.month=p.month and a.year=p.year order by e.emp_code`)).rows;
  await pool.end();
  let ddl = execFileSync("pg_dump", ["--schema-only", "--no-owner", "--no-privileges", url], { env: { ...process.env, PGPASSWORD: "postgres" } }).toString();
  ddl = ddl.split("\n").filter((l) => !/^(--|SET |SELECT pg_catalog|\\)/.test(l)).join("\n").replace(/\n{3,}/g, "\n\n").trim();
  fs.writeFileSync(path.join(__dirname, "data.json"), JSON.stringify({ employees, departments, payroll, ddl }, null, 1));
  console.log("employees", employees.length, "payroll", payroll.length, "ddl lines", ddl.split("\n").length);
})();
