const fs = require("fs");
const path = require("path");
const h = require("../lib/helpers.cjs");
const { H1, H2, H3, ps, ul, ol, table, figure, svgWrap, box, arrow, label, esc } = h;

/* ---- count real lines of code for the COCOMO estimate ---- */
function countLoc() {
  let total = 0;
  const walk = (d) => {
    for (const f of fs.readdirSync(d, { withFileTypes: true })) {
      const p = path.join(d, f.name);
      if (f.isDirectory()) walk(p);
      else if (/\.(ts|tsx)$/.test(f.name)) total += fs.readFileSync(p, "utf8").split("\n").filter((l) => l.trim()).length;
    }
  };
  walk(path.join(__dirname, "..", "..", "src"));
  return total;
}

function er() {
  const ent = (x, y, w, title, attrs) => {
    const hh = 26 + attrs.length * 16 + 6;
    let s = `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="#fff" stroke="#4338ca" stroke-width="1.5"/>`;
    s += `<rect x="${x}" y="${y}" width="${w}" height="26" fill="#4338ca"/><text x="${x + w / 2}" y="${y + 17}" text-anchor="middle" fill="#fff" font-weight="bold" font-size="13">${title}</text>`;
    attrs.forEach((a, i) => {
      const key = a.startsWith("*") ? "PK " : a.startsWith("+") ? "FK " : "";
      const name = a.replace(/^[*+]/, "");
      s += `<text x="${x + 8}" y="${y + 26 + 14 + i * 16}" font-size="11" ${key ? 'font-weight="bold"' : ""}>${key ? `<tspan fill="${key === "PK " ? "#b91c1c" : "#0369a1"}">${key}</tspan>` : ""}${esc(name)}</text>`;
    });
    return s;
  };
  const inner =
    ent(20, 30, 210, "departments", ["*id", "name (unique)", "description"]) +
    ent(290, 30, 230, "employees", ["*id", "emp_code (unique)", "name", "email", "phone", "designation", "+department_id", "join_date", "basic_salary", "allowances", "status", "created_at"]) +
    ent(570, 30, 190, "attendance", ["*id", "+employee_id", "month", "year", "working_days", "days_present"]) +
    ent(290, 330, 230, "payroll", ["*id", "+employee_id", "month", "year", "basic", "hra", "da", "allowances", "gross", "pf", "professional_tax", "income_tax", "absent_deduction", "total_deductions", "net_pay", "generated_at"]) +
    ent(20, 330, 210, "users", ["*id", "username (unique)", "password_hash", "full_name", "role", "created_at"]) +
    arrow([[230, 90], [290, 90]], "1 : N", 260, 82, true) +
    arrow([[520, 90], [570, 90]], "1 : N", 545, 82, true) +
    arrow([[405, 252], [405, 330]], "1 : N  (one payroll row per month)", 520, 295, true) +
    label(125, 300, "Stand-alone table: administrators", 11) +
    label(660, 190, "attendance and payroll: unique", 10) +
    label(660, 204, "(employee_id, month, year)", 10);
  return svgWrap(780, 610, inner);
}

function gantt() {
  const tasks = [
    ["Problem definition & planning", 1, 2, "#6366f1"],
    ["Fact finding & feasibility study", 2, 4, "#0ea5e9"],
    ["System analysis & requirements", 4, 6, "#14b8a6"],
    ["Design: DFD, ER, data dictionary, UI", 6, 8, "#22c55e"],
    ["Coding of modules", 8, 11, "#eab308"],
    ["Testing & bug fixing", 11, 13, "#f97316"],
    ["Documentation (report)", 3, 14, "#a855f7"],
    ["Deployment & demonstration", 13, 14, "#ef4444"],
  ];
  const x0 = 230, wk = 36, y0 = 40, rh = 34;
  let inner = "";
  for (let w = 1; w <= 14; w++) {
    inner += `<text x="${x0 + (w - 0.5) * wk}" y="28" text-anchor="middle" font-size="11" font-weight="bold">W${w}</text>`;
    inner += `<line x1="${x0 + w * wk}" y1="36" x2="${x0 + w * wk}" y2="${y0 + tasks.length * rh}" stroke="#e2e8f0"/>`;
  }
  inner += `<line x1="${x0}" y1="36" x2="${x0}" y2="${y0 + tasks.length * rh}" stroke="#94a3b8"/>`;
  tasks.forEach(([t, a, b, c], i) => {
    const y = y0 + i * rh;
    inner += `<line x1="10" y1="${y}" x2="${x0 + 14 * wk}" y2="${y}" stroke="#e2e8f0"/>`;
    inner += `<text x="10" y="${y + 21}" font-size="12">${esc(t)}</text>`;
    inner += `<rect x="${x0 + (a - 1) * wk + 2}" y="${y + 6}" width="${(b - a + 1) * wk - 4}" height="22" rx="4" fill="${c}"/>`;
  });
  inner += `<line x1="10" y1="${y0 + tasks.length * rh}" x2="${x0 + 14 * wk}" y2="${y0 + tasks.length * rh}" stroke="#94a3b8"/>`;
  return svgWrap(750, y0 + tasks.length * rh + 10, inner);
}

function modules() {
  const mods = [
    ["Authentication", ["loginAction", "logoutAction", "hashPassword", "verifyPassword", "createSession", "getUser"]],
    ["Departments", ["addDepartment", "list with headcount"]],
    ["Employees", ["addEmployee", "list employees", "toggle status", "delete employee"]],
    ["Attendance", ["load month", "saveAttendance"]],
    ["Payroll", ["calculateSalary", "generatePayroll", "payroll register", "payslip"]],
    ["Dashboard", ["summary cards", "department chart", "top net pay"]],
  ];
  let inner =
    `<rect x="280" y="10" width="220" height="40" rx="4" fill="#4338ca" stroke="#312e81" stroke-width="1.5"/><text x="390" y="35" text-anchor="middle" fill="#fff" font-weight="bold" font-size="13">Payroll Management System</text>`;
  mods.forEach(([m, leaves], i) => {
    const x = 10 + i * 127;
    inner += arrow([[390, 50], [390, 70], [x + 57, 70], [x + 57, 90]]);
    inner += box(x, 90, 114, 38, m, "#eef2ff", "#4338ca");
    leaves.forEach((l, j) => {
      inner += `<rect x="${x + 4}" y="${150 + j * 34}" width="106" height="28" rx="3" fill="#f0fdf4" stroke="#15803d"/>` + h.tspans(l, x + 57, 164 + j * 34, 12);
    });
    inner += `<line x1="${x + 57}" y1="128" x2="${x + 57}" y2="150" stroke="#475569"/>`;
  });
  return svgWrap(770, 370, inner);
}

const loc = countLoc();
const kloc = loc / 1000;
const effort = 2.4 * Math.pow(kloc, 1.05);
const tdev = 2.5 * Math.pow(effort, 0.38);
const staff = effort / tdev;
const f2 = (n) => n.toFixed(2);

module.exports = () => `
${H1("6.", "Data Dictionary")}
${ps(
  `A data dictionary is a catalogue of all the data elements of a system. For each element it records the name, the data type, the constraints and the meaning. It is the single reference that analysts, designers, programmers and testers use so that everybody understands the data in the same way. This chapter presents the design of the system (Section 6.1), including the entity relationship diagram and the data dictionary of every table; the schedule of the project (6.2); the estimates of effort (6.3); and the modules of the system (6.4).`
)}

${H2("6.1", "System Design")}
${ps(
  `System design converts the requirements of the analysis phase into a blueprint that can be coded. The design of the Payroll Management System covers the database design, the module design, the input and output design and the security design.`
)}
${H3("", "Design principles")}
${ul([
  `<b>Modularity.</b> The system is divided into independent modules with one responsibility each (Section 6.4).`,
  `<b>Single source of rules.</b> Salary rules exist only in <code>calculateSalary()</code>; no other file contains a salary formula.`,
  `<b>Data integrity in the database.</b> Primary keys, foreign keys and unique constraints make sure that the data is correct even if a program bug occurs.`,
  `<b>Server side validation.</b> Every form is validated again on the server, because data from the browser can never be trusted.`,
  `<b>Separation of concerns.</b> Pages only display data, server actions change data, the library folder holds reusable logic.`,
])}
${H3("", "Entity relationship diagram")}
${ps(
  `The database has five tables. A <b>department</b> has many <b>employees</b>. An employee has many <b>attendance</b> records (one per month) and many <b>payroll</b> records (one per month). The <b>users</b> table stores the login accounts of administrators and is not linked to the other tables. The relationships are enforced with foreign keys; deleting an employee automatically deletes the attendance and payroll rows of that employee (<code>ON DELETE CASCADE</code>).`
)}
${figure(er(), "Entity relationship diagram (PK = primary key, FK = foreign key)")}
${H3("", "Normalisation")}
${ps(
  `The tables are in the third normal form (3NF). Every column depends on the primary key only: the name of a department is stored once in <code>departments</code> and the employee row stores only the <code>department_id</code>. Payroll rows intentionally store the calculated amounts (basic, HRA, deductions, net pay) even though they can be derived from the employee record. This is a deliberate decision: a payslip of an old month must never change when the salary of the employee is revised later.`
)}
${H3("", "Data dictionary of tables")}
${table(
  "Table users",
  ["Column", "Data type", "Constraint", "Description"],
  [
    ["id", "serial / integer", "Primary key", "Unique id of the user"],
    ["username", "text", "Not null, unique", "Login name"],
    ["password_hash", "text", "Not null", "Salt and scrypt hash, format salt:hash"],
    ["full_name", "text", "Not null", "Display name of the user"],
    ["role", "text", "Not null, default &lsquo;admin&rsquo;", "Role of the user"],
    ["created_at", "timestamp", "Not null, default now()", "Date and time of creation"],
  ],
  { widths: ["20%", "20%", "25%", "35%"] }
)}
${table(
  "Table departments",
  ["Column", "Data type", "Constraint", "Description"],
  [
    ["id", "serial / integer", "Primary key", "Unique id of the department"],
    ["name", "text", "Not null, unique", "Name of the department"],
    ["description", "text", "Not null, default empty", "Short description of the department"],
  ],
  { widths: ["20%", "20%", "25%", "35%"] }
)}
${table(
  "Table employees",
  ["Column", "Data type", "Constraint", "Description"],
  [
    ["id", "serial / integer", "Primary key", "Internal id of the employee"],
    ["emp_code", "text", "Not null, unique", "Employee code such as EMP001"],
    ["name", "text", "Not null", "Full name"],
    ["email", "text", "Not null", "E-mail address"],
    ["phone", "text", "Not null, default empty", "Mobile number"],
    ["designation", "text", "Not null", "Job title"],
    ["department_id", "integer", "Not null, foreign key", "References departments.id"],
    ["join_date", "date", "Not null", "Date of joining"],
    ["basic_salary", "integer", "Not null", "Monthly basic pay in rupees"],
    ["allowances", "integer", "Not null, default 0", "Fixed monthly allowances"],
    ["status", "text", "Not null, default &lsquo;active&rsquo;", "active or inactive"],
    ["created_at", "timestamp", "Not null, default now()", "Date and time of creation"],
  ],
  { widths: ["20%", "18%", "27%", "35%"] }
)}
${table(
  "Table attendance",
  ["Column", "Data type", "Constraint", "Description"],
  [
    ["id", "serial / integer", "Primary key", "Unique id of the record"],
    ["employee_id", "integer", "Not null, FK, cascade delete", "References employees.id"],
    ["month", "integer", "Not null", "Month number 1 to 12"],
    ["year", "integer", "Not null", "Four digit year"],
    ["working_days", "integer", "Not null", "Working days in the month"],
    ["days_present", "integer", "Not null", "Days the employee was present"],
    ["&mdash;", "&mdash;", "Unique (employee_id, month, year)", "One record per employee per month"],
  ],
  { widths: ["20%", "18%", "30%", "32%"] }
)}
${table(
  "Table payroll",
  ["Column", "Data type", "Constraint", "Description"],
  [
    ["id", "serial / integer", "Primary key", "Unique id of the payslip"],
    ["employee_id", "integer", "Not null, FK, cascade delete", "References employees.id"],
    ["month, year", "integer", "Not null", "Pay period"],
    ["basic", "integer", "Not null", "Basic salary for the month"],
    ["hra", "integer", "Not null", "House rent allowance (20% of basic)"],
    ["da", "integer", "Not null", "Dearness allowance (10% of basic)"],
    ["allowances", "integer", "Not null", "Fixed allowances"],
    ["gross", "integer", "Not null", "Gross salary"],
    ["pf", "integer", "Not null", "Provident fund (12% of basic)"],
    ["professional_tax", "integer", "Not null", "Professional tax"],
    ["income_tax", "integer", "Not null", "Income tax"],
    ["absent_deduction", "integer", "Not null", "Loss of pay for absence"],
    ["total_deductions", "integer", "Not null", "Sum of all deductions"],
    ["net_pay", "integer", "Not null", "Amount payable to the employee"],
    ["generated_at", "timestamp", "Not null, default now()", "Time of generation"],
    ["&mdash;", "&mdash;", "Unique (employee_id, month, year)", "One payslip per employee per month"],
  ],
  { widths: ["22%", "16%", "30%", "32%"] }
)}
${H3("", "Input and output design")}
${ps(
  `<b>Input design.</b> All input is taken through web forms with labelled fields, placeholders that show the expected format, drop-down lists for choices (department, month), date pickers for dates and number fields for amounts. Errors are shown in red above the submit button in plain language, and typed values are not lost when an error occurs. <b>Output design.</b> Information is shown in tables with right-aligned numbers, coloured status badges and summary cards. The payslip is designed as a single printable card with the earnings on the left, the deductions on the right and the net pay highlighted at the bottom.`
)}
${H3("", "Security design")}
${table(
  "Security measures",
  ["Threat", "Measure in the design"],
  [
    ["Stolen database", "Passwords are stored as salted scrypt hashes (16 byte random salt)"],
    ["Guessing passwords", "A common error message for wrong user name and wrong password"],
    ["Cookie tampering", "Session value is signed with HMAC-SHA256; invalid signature is rejected"],
    ["Script access to cookie", "Cookie is HTTP-only and SameSite=Lax"],
    ["Unauthorised URL access", "Every protected page and every server action calls requireUser()"],
    ["SQL injection", "All queries are parameterised by Drizzle ORM"],
    ["Invalid data", "Server side validation and database constraints"],
  ],
  { widths: ["30%", "70%"] }
)}

${require("./extra.cjs").ch6screens()}

${H2("6.2", "Scheduling")}
${ps(
  `Scheduling decides when each activity of the project will start and finish. The project was planned for fourteen weeks. Some activities overlap: documentation starts in the third week and continues until the end, and fact finding continues while the analysis begins. The schedule is shown as a Gantt chart, in which each bar represents one activity and its length represents the duration.`
)}
${figure(gantt(), "Gantt chart of the project schedule (14 weeks)")}
${table(
  "Schedule of activities",
  ["No.", "Activity", "Start week", "End week", "Duration (weeks)"],
  [
    ["1", "Problem definition and planning", "1", "2", "2"],
    ["2", "Fact finding and feasibility study", "2", "4", "3"],
    ["3", "System analysis and requirements", "4", "6", "3"],
    ["4", "Design (DFD, ER diagram, data dictionary, UI)", "6", "8", "3"],
    ["5", "Coding of modules", "8", "11", "4"],
    ["6", "Testing and bug fixing", "11", "13", "3"],
    ["7", "Documentation", "3", "14", "12"],
    ["8", "Deployment and demonstration", "13", "14", "2"],
  ],
  { widths: ["8%", "50%", "14%", "14%", "14%"] }
)}
${ps(
  `<b>Critical path.</b> The activities 1 &rarr; 2 &rarr; 3 &rarr; 4 &rarr; 5 &rarr; 6 &rarr; 8 form the critical path, because each of them depends on the output of the previous one and a delay in any of them delays the completion of the project. Documentation is not on the critical path since it runs in parallel. A buffer of one week was kept inside the testing phase to absorb unexpected problems.`
)}

${H2("6.3", "Estimates of Effort")}
${ps(
  `Effort estimation predicts the amount of work, measured in person-months, that is required to complete the project. Two well known techniques have been used so that the results can be compared: the <b>Basic COCOMO</b> model, which is based on the size of the source code, and the <b>Function Point</b> method, which is based on the functionality delivered to the user.`
)}
${H3("", "Basic COCOMO model")}
${ps(
  `COCOMO (Constructive Cost Model) was proposed by Barry Boehm. It estimates the effort from the number of thousands of delivered source lines (KLOC). The Payroll Management System is a small, well understood project developed by a small team, so it belongs to the <b>organic</b> mode, for which the equations are: Effort E = 2.4 x (KLOC)<sup>1.05</sup> person-months, and development time D = 2.5 x (E)<sup>0.38</sup> months.`,
  `The size of the application was measured by counting the non-blank lines of all TypeScript and TSX files in the <code>src</code> folder. The count is <b>${loc} lines</b>, i.e. <b>${f2(kloc)} KLOC</b>.`
)}
${table(
  "Basic COCOMO estimate",
  ["Quantity", "Formula", "Result"],
  [
    ["Size", "Counted non-blank lines in src/", `${loc} lines = ${f2(kloc)} KLOC`],
    ["Effort (E)", `2.4 x (${f2(kloc)})<sup>1.05</sup>`, `${f2(effort)} person-months`],
    ["Development time (D)", `2.5 x (${f2(effort)})<sup>0.38</sup>`, `${f2(tdev)} months`],
    ["Average staff", "E / D", `${f2(staff)} persons`],
  ],
  { widths: ["26%", "40%", "34%"] }
)}
${H3("", "Function point analysis")}
${ps(
  `Function points measure the size of a system by counting what the user can do with it, independent of the programming language. The counts for the system are given below, using average weights.`
)}
${table(
  "Unadjusted function point count",
  ["Function type", "Items counted", "Count", "Weight", "Points"],
  [
    ["External inputs (EI)", "Login, add department, add employee, change status, delete employee, save attendance, generate payroll", "7", "4", "28"],
    ["External outputs (EO)", "Payslip, payroll register, dashboard", "3", "5", "15"],
    ["External inquiries (EQ)", "Employee list, department list, attendance sheet", "3", "4", "12"],
    ["Internal logical files (ILF)", "users, departments, employees, attendance, payroll", "5", "7", "35"],
    ["External interface files (EIF)", "None", "0", "5", "0"],
    ["<b>Unadjusted function points (UFP)</b>", "", "", "", "<b>90</b>"],
  ],
  { widths: ["24%", "42%", "10%", "12%", "12%"] }
)}
${ps(
  `The value adjustment factor is calculated from fourteen general system characteristics (data communication, performance, transaction rate, ease of use and so on), each rated from 0 to 5. The total rating for this project is 38, so VAF = 0.65 + 0.01 x 38 = 1.03. The adjusted function points are FP = 90 x 1.03 = <b>92.7</b>. With an assumed productivity of 15 function points per person-month, the effort is 92.7 / 15 = <b>6.2 person-months</b>.`,
  `<b>Conclusion.</b> The two techniques give an effort of about ${f2(effort)} and 6.2 person-months. The function point estimate is higher because it includes the effort for analysis, design and testing, whereas COCOMO is based only on the code that was finally written. The planned fourteen weeks (about 3.2 months) with a part-time developer is consistent with these estimates.`
)}

${H2("6.4", "Modules of Payroll Management System")}
${ps(
  `The system is divided into six modules. Each module is a group of related screens and functions. The module hierarchy is shown below, and each module is described in the following table together with the files that implement it.`
)}
${figure(modules(), "Module hierarchy of the Payroll Management System")}
${table(
  "Description of modules",
  ["Module", "Purpose", "Files"],
  [
    ["Authentication", "Login, logout, password hashing, session cookie, route protection", "src/app/login/*, src/lib/auth.ts, src/app/actions.ts"],
    ["Departments", "Maintain departments and show headcount", "src/app/(app)/departments/*"],
    ["Employees", "Register, list, activate, deactivate and delete employees", "src/app/(app)/employees/*"],
    ["Attendance", "Monthly attendance entry", "src/app/(app)/attendance/page.tsx"],
    ["Payroll", "Salary calculation, payroll register, payslip", "src/lib/payroll.ts, src/app/(app)/payroll/*"],
    ["Dashboard", "Totals, chart and top salaries", "src/app/(app)/dashboard/page.tsx"],
  ],
  { widths: ["18%", "42%", "40%"] }
)}
${H3("", "Module 1: Authentication")}
${ps(
  `This module guards the whole system. The login page contains a form with two fields. When the form is submitted, <code>loginAction</code> checks that both fields are filled, looks up the user, verifies the password by hashing the entered password with the stored salt and comparing the two hashes in constant time, and creates a signed cookie. All other pages are inside the <code>(app)</code> route group whose layout calls <code>requireUser()</code>; if there is no valid cookie the visitor is redirected to the login page.`
)}
${H3("", "Module 2: Departments")}
${ps(
  `The department module shows a table of all departments together with the number of employees and the total basic pay of each, calculated with a SQL <code>LEFT JOIN</code> and <code>GROUP BY</code>. A small form on the same page adds a new department; empty names and duplicate names are rejected.`
)}
${H3("", "Module 3: Employees")}
${ps(
  `The employee module contains the list page and the registration form. The list shows code, name, e-mail, designation, department, basic salary and status. Each row has buttons to deactivate (or activate) and to delete the employee. The registration form validates all fields on the server, generates the employee code and redirects to the list with a success message.`
)}
${H3("", "Module 4: Attendance")}
${ps(
  `The attendance page lets the user select a month and year and displays one row for each active employee with an input for the days present. A single number for the working days of the month applies to everybody. When the form is saved, each value is limited between zero and the working days and written with an &ldquo;insert or update&rdquo; (upsert) so that re-saving does not create duplicates.`
)}
${H3("", "Module 5: Payroll")}
${ps(
  `The payroll module is the heart of the system. The &ldquo;Generate Payroll&rdquo; button loops over the active employees, reads the attendance of the month, calls <code>calculateSalary()</code> and upserts one row per employee into the <code>payroll</code> table. The register page lists gross, deductions and net pay for each employee and the total net payable. The payslip page shows the full break-up of one employee and can be printed.`
)}
${H3("", "Module 6: Dashboard")}
${ps(
  `The dashboard gives the management a quick view: the number of active employees and departments, the gross and net payroll of the latest month, a bar chart of headcount by department and the six highest net salaries. All figures are computed in the database with aggregate queries.`
)}
`;
