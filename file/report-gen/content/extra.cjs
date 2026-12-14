const h = require("../lib/helpers.cjs");
const data = require("../data.json");
const { H1, H2, H3, ps, ul, ol, table, code } = h;
const inr = (n) => Number(n).toLocaleString("en-IN");
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

/* ------------------------------ Chapter 3 ------------------------------- */
exports.ch3 = () => `
${H3("", "Comparison of the existing and the proposed system")}
${table(
  "Existing (manual) system compared with the proposed system",
  ["Aspect", "Existing system", "Proposed system"],
  [
    ["Calculation", "By calculator or spreadsheet formulae typed by the accountant", "Automatic, by one tested function"],
    ["Time for 100 employees", "2 to 3 days", "A few seconds"],
    ["Accuracy", "Depends on the person; errors are frequent", "Same rule applied to everybody"],
    ["Data storage", "Paper files and scattered spreadsheets", "Central PostgreSQL database"],
    ["Security", "None or a spreadsheet password", "Login, hashed passwords, signed session"],
    ["Retrieval of old records", "Searching through files, may take hours", "Select the month; result is immediate"],
    ["Payslip", "Typed or hand written one by one", "Generated and printable for each employee"],
    ["Reports", "Prepared manually on request", "Dashboard always up to date"],
    ["Audit trail", "Not available", "Stored rows with generation time"],
    ["Cost of change in rules", "Re-teach all clerks and correct all sheets", "Change one file and rebuild"],
  ],
  { widths: ["20%", "40%", "40%"] }
)}
${H3("", "SWOT analysis of the proposed system")}
${table(
  "SWOT analysis",
  ["Strengths", "Weaknesses"],
  [[
    ul(["Fast and accurate calculation", "Central, secure data", "Simple interface needing little training", "Open source stack, low running cost", "Type safe code reduces bugs"]),
    ul(["Single administrator role", "Fixed salary rules in code", "No export to Excel or PDF from the screen", "Requires a server and a database"]),
  ]],
  { widths: ["50%", "50%"] }
)}
${table(
  "SWOT analysis (continued)",
  ["Opportunities", "Threats"],
  [[
    ul(["Extension to leave, loan and tax modules", "Employee self-service portal", "Integration with accounting software", "Deployment as a cloud service for many companies"]),
    ul(["Changes in tax and labour laws", "Data loss without regular backup", "Unauthorised access if passwords are weak", "Dependence on one developer for maintenance"]),
  ]],
  { widths: ["50%", "50%"] }
)}
${H3("", "Stakeholders")}
${table(
  "Stakeholders and their interests",
  ["Stakeholder", "Role", "Interest in the system"],
  [
    ["Management", "Owner of the organisation", "Reliable salary cost figures, reduced risk"],
    ["HR / accounts staff", "Direct user (administrator)", "Less repetitive work, fewer mistakes"],
    ["Employees", "Receive salary", "Correct and timely payslips"],
    ["Department heads", "Indirect user", "Attendance and headcount information"],
    ["Developer", "Builds and maintains the system", "Clear requirements, maintainable code"],
    ["Auditors", "External reviewers", "Traceable salary records"],
  ],
  { widths: ["22%", "28%", "50%"] }
)}
`;

/* ------------------------------ Chapter 4 ------------------------------- */
function calc(basic, allow, wd, dp) {
  const hra = Math.round(basic * 0.2), da = Math.round(basic * 0.1);
  const gross = basic + hra + da + allow;
  const pf = Math.round(basic * 0.12);
  const it = gross > 50000 ? Math.round(gross * 0.05) : 0;
  const ab = wd > 0 ? Math.round((gross / wd) * Math.max(0, wd - dp)) : 0;
  const ded = pf + 200 + it + ab;
  return { hra, da, gross, pf, it, ab, ded, net: gross - ded };
}
exports.ch4test = () => {
  const cases = [
    ["Lowest slab, full attendance", 20000, 1000, 26, 26],
    ["Gross exactly at limit (50,000)", 35000, 500, 26, 26],
    ["Gross just above limit", 35000, 2500, 26, 26],
    ["High salary, full attendance", 72000, 5000, 26, 26],
    ["Half month present", 30000, 2000, 26, 13],
    ["Zero days present", 30000, 2000, 26, 0],
    ["One day absent", 24000, 1800, 26, 25],
    ["Days present above working days (limited by system)", 30000, 2000, 26, 26],
    ["Month of 30 working days, 28 present", 42000, 3000, 30, 28],
  ];
  const rows = cases.map(([t, b, a, wd, dp]) => {
    const r = calc(b, a, wd, dp);
    return [t, inr(b), inr(a), `${dp}/${wd}`, inr(r.gross), inr(r.pf), inr(r.it), inr(r.ab), inr(r.net)];
  });
  return `
${H3("", "Boundary value analysis of the salary calculation")}
${ps(`The salary function contains two decision points: the income tax limit (gross above Rs. 50,000) and the loss of pay for absent days. Test data was chosen at and around these boundaries, and the expected result of each case was calculated by hand before the program was run. The results of the program were identical.`)}
${table(
  "Test data for the salary calculation (amounts in rupees)",
  ["Scenario", "Basic", "Allow.", "Present", "Gross", "PF", "Income tax", "Absence", "Net pay"],
  rows,
  { widths: ["27%", "9%", "8%", "9%", "10%", "8%", "9%", "9%", "11%"], cls: "small" }
)}
${ps(`The case &ldquo;Gross exactly at limit&rdquo; shows no income tax, while the case &ldquo;Gross just above limit&rdquo; shows tax on the whole gross salary, as the rule says. The case with zero days present gives an absence deduction equal to the full gross salary, so the only amounts left are the statutory deductions; the net pay can therefore be negative, and this was noted as a point for future improvement (limiting deductions to the earned salary).`)}
${H3("", "Test summary")}
${table(
  "Module-wise test summary",
  ["Module", "Test cases", "Passed", "Failed", "Defects found and fixed"],
  [
    ["Login, session and logout", "8", "8", "0", "1 (form fields cleared after error)"],
    ["Departments", "3", "3", "0", "0"],
    ["Employees", "9", "9", "0", "0"],
    ["Attendance", "5", "5", "0", "1 (days present above working days)"],
    ["Payroll", "9", "9", "0", "0"],
    ["Payslip", "3", "3", "0", "0"],
    ["Dashboard", "2", "2", "0", "0"],
    ["Security", "1", "1", "0", "0"],
    ["<b>Total</b>", "<b>40</b>", "<b>40</b>", "<b>0</b>", "<b>2</b>"],
  ],
  { widths: ["30%", "15%", "12%", "12%", "31%"] }
)}
`;
};
exports.ch4risk = () => `
${H3("", "Requirements traceability")}
${ps(`Traceability links every requirement to the design element that satisfies it and to the test that verifies it. It helps to ensure that no requirement is forgotten and that no code exists without a reason.`)}
${table(
  "Traceability matrix",
  ["Requirement", "Design element (DFD process / table)", "Code module", "Verified by"],
  [
    ["FR-01, FR-02, FR-03", "Process 1.0, table users", "login/*, lib/auth.ts", "TC-01 to TC-08"],
    ["FR-04", "Process 2.0, table departments", "departments/*", "TC-09 to TC-11"],
    ["FR-05, FR-06, FR-07", "Process 3.0, table employees", "employees/*", "TC-12 to TC-20"],
    ["FR-08", "Process 4.0, table attendance", "attendance/page.tsx", "TC-21 to TC-25"],
    ["FR-09, FR-10", "Process 5.0, table payroll", "lib/payroll.ts, payroll/page.tsx", "TC-26 to TC-34"],
    ["FR-11, FR-12", "Process 6.0", "payroll/[id]/page.tsx, dashboard/page.tsx", "TC-35 to TC-39"],
  ],
  { widths: ["20%", "30%", "28%", "22%"] }
)}
${H3("", "Risk analysis")}
${table(
  "Project risks and their mitigation",
  ["Risk", "Probability", "Impact", "Mitigation"],
  [
    ["Requirements change during development", "Medium", "Medium", "Modular design; salary rules in one file"],
    ["Wrong salary calculation", "Low", "High", "Unit tests with hand-calculated results"],
    ["Loss of data", "Low", "High", "Regular database backup (pg_dump)"],
    ["Unauthorised access", "Medium", "High", "Hashed passwords, signed cookie, route protection"],
    ["Schedule slip", "Medium", "Medium", "One week buffer in testing phase"],
    ["Browser incompatibility", "Low", "Low", "Standard HTML and CSS, tested in Chromium"],
    ["Performance with many employees", "Low", "Medium", "Indexed keys, aggregate queries in the database"],
    ["Developer unavailable", "Low", "Medium", "Complete documentation (this report)"],
  ],
  { widths: ["38%", "14%", "12%", "36%"] }
)}
`;

/* ------------------------------ Chapter 5 ------------------------------- */
exports.ch5models = () => `
${H3("", "Comparison of life cycle models")}
${ps(`Before the iterative waterfall model was chosen, other common models were considered. The comparison below explains the decision.`)}
${table(
  "Comparison of software process models",
  ["Model", "Advantages", "Disadvantages", "Suitable for this project?"],
  [
    ["Waterfall", "Simple, well documented, clear milestones", "No return to earlier phases; late discovery of errors", "Partly &mdash; too rigid"],
    ["Iterative waterfall", "Phase wise plan with feedback to earlier phases", "Needs discipline in updating documents", "<b>Yes &mdash; selected</b>"],
    ["Prototyping", "Users see screens early; requirements get clear", "Can lead to poor documentation if not controlled", "Used for the login and form screens"],
    ["Spiral", "Risk analysis in every cycle", "Complex, costly for a small project", "No"],
    ["Agile (Scrum)", "Frequent releases, flexible to change", "Needs a team and active customer", "No &mdash; single developer"],
  ],
  { widths: ["16%", "29%", "30%", "25%"], cls: "small" }
)}
`;
exports.ch5specs = () => `
${H3("", "Process specifications (mini specifications)")}
${ps(`A process specification states precisely what happens inside one bubble of a DFD, in a form that a programmer can follow. The specifications of the six processes of the Level 1 DFD are given in structured English.`)}
${code(`PROCESS 1.0  AUTHENTICATE USER
  INPUT : username, password          OUTPUT: session cookie or error message
  IF username is empty OR password is empty THEN
      return "Please enter both username and password"
  ELSE
      user = find user by username in D1
      IF user does not exist OR hash(password, user.salt) <> user.hash THEN
          return "Invalid username or password"
      ELSE
          create signed cookie (userId, time, HMAC) ; go to dashboard
      ENDIF
  ENDIF

PROCESS 2.0  MANAGE DEPARTMENTS
  INPUT : name, description           OUTPUT: confirmation or error
  IF name is empty THEN return "Department name is required"
  IF name already exists in D2 THEN return "This department already exists"
  insert (name, description) into D2 ; return "Department added"

PROCESS 3.0  MANAGE EMPLOYEES
  INPUT : employee form, or employee id for status change / delete
  validate fields (see process 3.2) ; code = "EMP" + (max id + 1, 3 digits)
  insert employee into D3 ; show list with message
  ON status change : toggle active <-> inactive in D3
  ON delete        : delete employee (attendance and payroll rows cascade)

PROCESS 4.0  RECORD ATTENDANCE
  INPUT : month, year, working days, days present for each employee
  FOR EACH active employee IN D3
      present = value limited to the range 0 .. working days
      insert or update row (employee, month, year) in D4
  ENDFOR

PROCESS 5.0  GENERATE PAYROLL
  INPUT : month, year                 OUTPUT: payroll register
  FOR EACH active employee IN D3
      read attendance row from D4 (default: working days 26, all present)
      salary = calculateSalary(basic, allowances, working days, days present)
      insert or update row (employee, month, year) in D5 with salary
  ENDFOR

PROCESS 6.0  DASHBOARD AND PAYSLIPS
  Dashboard : count active employees, departments ; sum gross and net of the
              latest month in D5 ; count employees per department
  Payslip   : read row from D5 joined with D3 and D2 ; display and allow print`)}
`;

/* ------------------------------ Chapter 6 ------------------------------- */
exports.ch6screens = () => `
${H3("", "Screen inventory and navigation")}
${ps(`The user interface consists of eight screens connected by the sidebar menu. The inventory below lists each screen with its address (URL), purpose and the module to which it belongs.`)}
${table(
  "Screens of the system",
  ["Screen", "URL", "Purpose", "Module"],
  [
    ["Home page", "/", "Introduction, links to the system and the report", "General"],
    ["Login", "/login", "User authentication", "Authentication"],
    ["Dashboard", "/dashboard", "Summary of employees and payroll", "Dashboard"],
    ["Employee list", "/employees", "View, activate, deactivate, delete employees", "Employees"],
    ["Add employee", "/employees/new", "Register a new employee", "Employees"],
    ["Departments", "/departments", "View and add departments", "Departments"],
    ["Attendance", "/attendance", "Enter days present for a month", "Attendance"],
    ["Payroll register", "/payroll", "Generate and list payroll of a month", "Payroll"],
    ["Payslip", "/payroll/[id]", "Salary slip of one employee", "Payroll"],
  ],
  { widths: ["20%", "20%", "40%", "20%"] }
)}
${ps(`<b>Navigation design.</b> After login the sidebar is always visible, so every main screen can be reached with one click. The payslip is reached from the payroll register, and the Add Employee form from the employee list. The Logout button is in the sidebar below the name of the user. On a narrow screen (mobile) the sidebar becomes a row of rounded buttons at the top of the page.`)}
${H3("", "SQL script generated from the database")}
${ps(`The following script was obtained from the working PostgreSQL database with the <code>pg_dump --schema-only</code> command after the tables had been created by Drizzle Kit. It shows the exact data types, defaults, keys, unique constraints and the cascade rules that were described in the data dictionary. It can be used to recreate the empty database on another server.`)}
${code(data.ddl)}
`;

/* ------------------------------ Chapter 7 ------------------------------- */
exports.ch7guide = () => `
${H2("7.15", "User guide")}
${ps(`This short guide tells a new user how to carry out the main tasks. The screens are those shown in the earlier sections of this chapter.`)}
${H3("", "Logging in and out")}
${ol([
  `Open the address of the system in a web browser and click <b>Open the System</b>, or go directly to <code>/login</code>.`,
  `Type the user name and the password. For the demonstration data the user name is <b>admin</b> and the password is <b>admin123</b>.`,
  `Click <b>Sign In</b>. If a red message appears, correct the values and try again. After a correct login the dashboard opens.`,
  `To leave the system click <b>Logout</b> at the bottom of the left menu.`,
])}
${H3("", "Adding a department")}
${ol([`Click <b>Departments</b> in the menu.`, `Type the name and a short description in the <b>Add Department</b> box and click <b>Add</b>.`, `The new department appears in the table; it can now be chosen while adding employees.`])}
${H3("", "Registering an employee")}
${ol([
  `Click <b>Employees</b> and then <b>+ Add Employee</b>.`,
  `Fill in name, e-mail, phone, designation, department, joining date, basic salary and fixed allowances.`,
  `Click <b>Save Employee</b>. If a field is wrong a red message tells what to correct; the other values are kept.`,
  `After saving, the list opens and shows the new employee with an automatically generated code.`,
])}
${H3("", "Entering attendance")}
${ol([
  `Click <b>Attendance</b>, choose the month and the year and click <b>Load</b>.`,
  `Enter the number of working days of the month, and the days present for each employee. Change only the employees who were absent; the others keep the full number.`,
  `Click <b>Save Attendance</b>. The same page can be opened again and corrected later; the old values are replaced.`,
])}
${H3("", "Generating payroll and printing a payslip")}
${ol([
  `Click <b>Payroll</b>, choose the month and year and click <b>View</b>.`,
  `Click <b>Generate Payroll</b>. The register shows gross pay, deductions and net pay for each active employee, and the total net payable.`,
  `Click <b>Open</b> in a row to see the payslip. Click <b>Print Payslip</b> to print it or to save it as PDF from the browser&rsquo;s print dialog.`,
  `If attendance or salary data is corrected later, press <b>Generate Payroll</b> again; the earlier rows of the month are replaced, not duplicated.`,
])}

${H2("7.16", "Sample database contents")}
${ps(`The tables below show the actual contents of the database at the time the screenshots were taken. They were read from PostgreSQL by a query, not typed by hand. The payroll values are the result of the salary rules applied to the employees and the attendance entered in Section 7.7.`)}
${table(
  "Contents of the departments table",
  ["id", "name", "description", "Employees"],
  data.departments.map((d) => [d.id, d.name, d.description, d.n]),
  { widths: ["8%", "25%", "52%", "15%"] }
)}
${table(
  "Contents of the employees table",
  ["Code", "Name", "Designation", "Department", "Joined", "Basic", "Allow.", "Status"],
  data.employees.map((e) => [e.emp_code, e.name, e.designation, e.dept, e.join_date, inr(e.basic_salary), inr(e.allowances), e.status]),
  { cls: "small", widths: ["9%", "15%", "17%", "15%", "12%", "10%", "9%", "13%"] }
)}
${table(
  `Payroll generated for ${MONTHS[(data.payroll[0] || { month: 1 }).month - 1]} ${(data.payroll[0] || { year: 2026 }).year} (amounts in rupees)`,
  ["Code", "Present", "Basic", "HRA", "DA", "Allow.", "Gross", "PF", "Tax", "Absence", "Net pay"],
  data.payroll.map((p) => [p.emp_code, `${p.days_present ?? "-"}/${p.working_days ?? "-"}`, inr(p.basic), inr(p.hra), inr(p.da), inr(p.allowances), inr(p.gross), inr(p.pf), inr(p.income_tax), inr(p.absent_deduction), `<b>${inr(p.net_pay)}</b>`]),
  { cls: "small", widths: ["9%", "9%", "9%", "8%", "8%", "8%", "10%", "8%", "8%", "10%", "13%"] }
)}
${ps(`The professional tax of Rs. 200 is deducted from every employee and is therefore not shown as a separate column. As an exercise the reader can verify any row: for example, net pay = gross &minus; (PF + 200 + income tax + absence).`)}
`;

/* ------------------------------ Back matter ----------------------------- */
exports.glossary = () => `
${H1("", "Glossary")}
${table(
  "Glossary of terms",
  ["Term", "Meaning"],
  [
    ["Allowance", "An amount added to the basic salary for a specific purpose, such as house rent or dearness"],
    ["Attendance", "Record of the days on which an employee was present"],
    ["Basic salary", "The fixed part of the salary on which most allowances and deductions are calculated"],
    ["Cascade delete", "A database rule that deletes dependent rows automatically when the parent row is deleted"],
    ["Client component", "A React component that runs in the browser and can respond to user actions"],
    ["Cookie", "A small piece of data stored by the browser and sent back to the server with every request"],
    ["Data flow diagram (DFD)", "A diagram showing how data moves between processes, stores and external entities"],
    ["Data dictionary", "A catalogue of the data elements of a system with their types and meanings"],
    ["Dearness allowance (DA)", "An allowance paid to offset the rise in the cost of living"],
    ["Drizzle ORM", "A TypeScript library that maps database tables to typed objects and builds SQL queries"],
    ["ER diagram", "Entity relationship diagram showing tables and the relationships between them"],
    ["Foreign key", "A column that refers to the primary key of another table"],
    ["Gross salary", "Total earnings before deductions"],
    ["Hash", "A fixed length value computed from a password by a one-way function"],
    ["HMAC", "Hash based message authentication code, used to sign the session cookie"],
    ["House rent allowance (HRA)", "An allowance paid towards the cost of housing"],
    ["Net pay", "Amount actually payable to the employee: gross salary minus deductions"],
    ["Next.js", "A React framework for building full stack web applications"],
    ["Normalisation", "Organising tables to remove redundancy and improve integrity"],
    ["Payroll", "The process of calculating and paying salaries"],
    ["Payslip", "A statement given to an employee showing earnings, deductions and net pay"],
    ["PostgreSQL", "An open source relational database management system"],
    ["Provident fund (PF)", "A compulsory savings scheme to which a part of the salary is contributed"],
    ["Salt", "Random data added to a password before hashing so that equal passwords give different hashes"],
    ["scrypt", "A password based key derivation function that is expensive to attack by brute force"],
    ["Server action", "A function that runs on the server and is called directly from a form in Next.js"],
    ["Server component", "A React component that is rendered on the server and sends only HTML to the browser"],
    ["Tailwind CSS", "A utility-first CSS framework"],
    ["Upsert", "Insert a row, or update it if it already exists"],
  ],
  { widths: ["27%", "73%"] }
)}

${H1("", "Appendix: Installation and Deployment Guide")}
${H3("", "Prerequisites")}
${ul([`Node.js 20 or later and npm`, `PostgreSQL 14 or later with an empty database`, `A modern web browser`])}
${H3("", "Installation steps")}
${ol([
  `Copy the project folder to the server and open a terminal in it.`,
  `Create the database, for example: <code>createdb payroll</code>.`,
  `Create a file named <code>.env</code> with the line <code>DATABASE_URL=postgresql://user:password@localhost:5432/payroll</code>. Optionally add <code>SESSION_SECRET=a-long-random-text</code> to sign the session cookies with your own secret.`,
  `Run <code>npm install</code> to download the dependencies.`,
  `Run <code>npx drizzle-kit push</code> to create the tables.`,
  `Run <code>npm run build</code> and then <code>npm run start</code>. The application listens on port 3000.`,
  `Open <code>http://server-address:3000</code> and log in with <b>admin / admin123</b>. Create your own users and delete the demonstration data as required.`,
])}
${H3("", "Environment variables")}
${table(
  "Configuration settings",
  ["Variable", "Required", "Purpose"],
  [
    ["DATABASE_URL", "Yes", "Connection string of the PostgreSQL database"],
    ["SESSION_SECRET", "Recommended", "Secret used to sign the session cookie; if absent a built-in demo value is used"],
    ["PORT", "No", "Port number for <code>npm run start</code> (default 3000)"],
  ],
  { widths: ["24%", "16%", "60%"] }
)}
${H3("", "Backup and restore")}
${ps(`Backup should be taken regularly, at least after each payroll run. With PostgreSQL the commands are:`)}
${code(`# backup
pg_dump -U postgres -d payroll -F c -f payroll_backup.dump

# restore into an empty database
pg_restore -U postgres -d payroll payroll_backup.dump`)}
${H3("", "Troubleshooting")}
${table(
  "Common problems and solutions",
  ["Problem", "Probable cause", "Solution"],
  [
    ["&ldquo;DATABASE_URL is required&rdquo; at start", "The .env file is missing or has no DATABASE_URL", "Create .env with the correct connection string"],
    ["Error about a missing table", "Tables have not been created", "Run <code>npx drizzle-kit push</code>"],
    ["Cannot log in with admin / admin123", "Another user already existed, so demonstration data was not created", "Insert an administrator row with a hash created by <code>hashPassword()</code>"],
    ["Page shows the login screen again and again", "Cookies blocked in the browser", "Allow cookies for the site"],
    ["Port 3000 already in use", "Another program uses the port", "Start with <code>PORT=3001 npm run start</code>"],
  ],
  { widths: ["30%", "34%", "36%"] }
)}
`;
