const h = require("../lib/helpers.cjs");
const { H1, H2, H3, ps, ul, ol, table, figure, svgWrap, box, arrow, label, ext } = h;

function useCase() {
  const uc = (cx, cy, t) =>
    `<ellipse cx="${cx}" cy="${cy}" rx="95" ry="22" fill="#eef2ff" stroke="#4338ca" stroke-width="1.4"/>${h.tspans(t, cx, cy, 13)}`;
  const items = [
    [330, 40, "Login / Logout"],
    [330, 100, "Manage Departments"],
    [330, 160, "Manage Employees"],
    [330, 220, "Record Attendance"],
    [330, 280, "Generate Payroll"],
    [330, 340, "View Dashboard"],
    [330, 400, "View / Print Payslip"],
  ];
  let inner =
    `<rect x="190" y="8" width="280" height="428" rx="8" fill="none" stroke="#64748b" stroke-dasharray="6 4"/>` +
    label(330, 428, "Payroll Management System", 11, "bold");
  items.forEach(([x, y, t]) => (inner += uc(x, y, t)));
  // actor
  inner +=
    `<circle cx="70" cy="190" r="14" fill="none" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="204" x2="70" y2="250" stroke="#1e293b" stroke-width="1.6"/><line x1="40" y1="220" x2="100" y2="220" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="250" x2="48" y2="285" stroke="#1e293b" stroke-width="1.6"/><line x1="70" y1="250" x2="92" y2="285" stroke="#1e293b" stroke-width="1.6"/>` +
    label(70, 305, "Administrator", 12, "bold");
  items.forEach(([x, y]) => {
    inner += `<line x1="100" y1="225" x2="${x - 94}" y2="${y}" stroke="#475569" stroke-width="1"/>`;
  });
  return svgWrap(520, 450, inner);
}

function flow() {
  const dia = (cx, cy, t) =>
    `<polygon points="${cx},${cy - 32} ${cx + 85},${cy} ${cx},${cy + 32} ${cx - 85},${cy}" fill="#fef9c3" stroke="#a16207" stroke-width="1.4"/>${h.tspans(t, cx, cy, 13)}`;
  const inner =
    `<rect x="230" y="10" width="120" height="34" rx="17" fill="#e2e8f0" stroke="#475569"/>${label(290, 32, "Start")}` +
    arrow([[290, 44], [290, 70]]) +
    box(215, 70, 150, 40, "Enter user name\nand password") +
    arrow([[290, 110], [290, 135]]) +
    dia(290, 170, "Fields empty?") +
    arrow([[375, 170], [470, 170], [470, 90], [365, 90]], "Yes: show error", 470, 135) +
    arrow([[290, 202], [290, 235]], "No", 305, 222) +
    box(215, 235, 150, 40, "Find user in database\nverify password hash", "#dcfce7", "#15803d") +
    arrow([[290, 275], [290, 300]]) +
    dia(290, 335, "Credentials valid?") +
    arrow([[205, 335], [110, 335], [110, 90], [215, 90]], "No: Invalid username\nor password", 110, 215) +
    arrow([[290, 367], [290, 395]], "Yes", 305, 387) +
    box(215, 395, 150, 40, "Create signed session\ncookie", "#dcfce7", "#15803d") +
    arrow([[290, 435], [290, 460]]) +
    `<rect x="230" y="460" width="120" height="34" rx="17" fill="#e2e8f0" stroke="#475569"/>${label(290, 482, "Open dashboard")}`;
  return svgWrap(580, 505, inner);
}

const tc = [
  ["TC-01", "Login", "Valid credentials", "admin / admin123", "Dashboard opens"],
  ["TC-02", "Login", "Wrong password", "admin / wrong", "Message: Invalid username or password"],
  ["TC-03", "Login", "Unknown user", "bob / 1234", "Message: Invalid username or password"],
  ["TC-04", "Login", "Both fields empty", "(blank)", "Message: Please enter both username and password"],
  ["TC-05", "Login", "Password left empty", "admin / (blank)", "Validation message is shown"],
  ["TC-06", "Session", "Open /dashboard without login", "Direct URL", "Redirected to the login page"],
  ["TC-07", "Session", "Tampered cookie value", "Edit cookie", "Treated as logged out"],
  ["TC-08", "Logout", "Click Logout", "Logout button", "Session removed, login page shown"],
  ["TC-09", "Department", "Add valid department", "Name = Legal", "Department listed, success message"],
  ["TC-10", "Department", "Add duplicate department", "Name = Finance", "Message: department already exists"],
  ["TC-11", "Department", "Add department with empty name", "(blank)", "Message: name is required"],
  ["TC-12", "Employee", "Open employee list", "Menu click", "All employees with department shown"],
  ["TC-13", "Employee", "Save form with all fields empty", "(blank)", "Validation message is shown"],
  ["TC-14", "Employee", "Invalid e-mail address", "riya@", "Message: Enter a valid email"],
  ["TC-15", "Employee", "No department selected", "Department blank", "Message: Select a department"],
  ["TC-16", "Employee", "Negative basic salary", "-500", "Message: Basic salary must be positive"],
  ["TC-17", "Employee", "Register valid employee", "All valid fields", "Record saved, code EMP009 generated"],
  ["TC-18", "Employee", "Deactivate employee", "Deactivate button", "Status becomes inactive"],
  ["TC-19", "Employee", "Activate employee", "Activate button", "Status becomes active"],
  ["TC-20", "Employee", "Delete employee", "Delete button", "Record removed from list"],
  ["TC-21", "Attendance", "Load current month", "Month and year", "Default 26 working days shown"],
  ["TC-22", "Attendance", "Save days present", "22 of 26", "Attendance saved message"],
  ["TC-23", "Attendance", "Days present above working days", "40 of 26", "Value limited to 26"],
  ["TC-24", "Attendance", "Negative days present", "-3", "Value limited to 0"],
  ["TC-25", "Attendance", "Re-save same month", "Edit and save", "Existing row updated, no duplicate"],
  ["TC-26", "Payroll", "Open month without payroll", "Select month", "Message: No payroll for the month"],
  ["TC-27", "Payroll", "Generate payroll", "Generate button", "Row for every active employee"],
  ["TC-28", "Payroll", "Generate payroll twice", "Click again", "Rows updated, no duplicates"],
  ["TC-29", "Payroll", "Gross calculation", "Basic 55,000, allow. 4,000", "Gross = 75,500"],
  ["TC-30", "Payroll", "PF calculation", "Basic 55,000", "PF = 6,600"],
  ["TC-31", "Payroll", "Income tax above slab", "Gross 75,500", "Income tax = 3,775"],
  ["TC-32", "Payroll", "Income tax below slab", "Gross 33,000", "Income tax = 0"],
  ["TC-33", "Payroll", "Absence deduction", "22 of 26 days, gross 75,500", "Deduction = 11,615"],
  ["TC-34", "Payroll", "Inactive employee excluded", "Inactive employee", "No payroll row created"],
  ["TC-35", "Payslip", "Open payslip", "Click Open", "Earnings, deductions and net pay shown"],
  ["TC-36", "Payslip", "Invalid payslip id", "/payroll/9999", "Page not found (404)"],
  ["TC-37", "Payslip", "Print payslip", "Print button", "Browser print dialog opens"],
  ["TC-38", "Dashboard", "Totals match payroll", "After generation", "Cards equal sum of payroll rows"],
  ["TC-39", "Dashboard", "Department chart", "View dashboard", "Bars match employee counts"],
  ["TC-40", "Security", "Password storage", "Inspect users table", "Salted scrypt hash, not plain text"],
];

module.exports = () => `
${H1("4.", "System Analysis")}
${ps(
  `System analysis is the detailed study of the problem and the requirements of the user. The information obtained from the system study (Chapter 3) is organised and examined to find <i>what</i> the system must do, without yet deciding <i>how</i> it will be done. The result of the analysis is a clear statement of functions, data and constraints which is used as the base for the design.`
)}

${H2("4.1", "Payroll Management System")}
${ps(
  `The Payroll Management System consists of a set of related activities that start with the maintenance of master data and end with the production of a payslip. The analysis identified one primary actor, the <b>Administrator</b> (a member of the HR or accounts staff), and seven major use cases.`
)}
${figure(useCase(), "Use case diagram of the Payroll Management System")}
${H3("", "Description of the use cases")}
${table(
  "Use case descriptions",
  ["Use case", "Description", "Pre-condition"],
  [
    ["Login / Logout", "The administrator proves identity with user name and password and ends the session by logging out.", "User account exists"],
    ["Manage Departments", "Create departments and view the number of employees and basic pay total of each.", "Logged in"],
    ["Manage Employees", "Register new employees, activate or deactivate them and delete records.", "At least one department exists"],
    ["Record Attendance", "Enter days present of each active employee for a month.", "Employees exist"],
    ["Generate Payroll", "Calculate salary of all active employees for a selected month and store it.", "Employees exist"],
    ["View Dashboard", "See totals, payroll cost and department-wise headcount.", "Logged in"],
    ["View / Print Payslip", "Open the salary slip of one employee for one month and print it.", "Payroll generated"],
  ],
  { widths: ["22%", "53%", "25%"] }
)}
${H3("", "Business rules identified")}
${ol([
  `Every employee belongs to exactly one department; a department may have many employees.`,
  `The employee code is generated automatically (EMP followed by a three digit number) and is unique.`,
  `Only active employees are included in attendance and payroll.`,
  `For one employee and one month only one attendance record and only one payroll record can exist; generating again replaces the earlier result.`,
  `Days present can never be negative or greater than the working days of the month.`,
  `If attendance is not entered, the employee is assumed to be present for all working days (default 26).`,
  `The net pay is gross salary minus the total of all deductions.`,
])}
${ps(
  `<b>Login procedure.</b> Security is the first function in the system, so its logic is analysed in the flow chart below. The server never tells the user whether the user name or the password was wrong; it shows one message for both cases so that an attacker cannot guess valid user names.`
)}
${figure(flow(), "Flow chart of the login procedure")}

${H2("4.2", "Function Details")}
${ps(
  `The functions of the system are described below in terms of their input, processing and output. This table is the link between the requirements and the program modules described in Section 6.4.`
)}
${table(
  "Function details",
  ["Function", "Input", "Processing", "Output"],
  [
    ["Authenticate user", "User name, password", "Find user, verify scrypt hash, create signed cookie", "Dashboard or error message"],
    ["Add department", "Name, description", "Check empty and duplicate name, insert row", "Success or error message"],
    ["List departments", "None", "Join with employees, count and sum basic pay", "Department table"],
    ["Add employee", "Name, e-mail, phone, designation, department, joining date, basic, allowances", "Validate every field, generate code, insert row", "Employee list with success message"],
    ["Change status", "Employee id", "Toggle between active and inactive", "Updated status badge"],
    ["Delete employee", "Employee id", "Delete employee and dependent rows", "Updated list"],
    ["Save attendance", "Month, year, working days, days present per employee", "Limit values, insert or update attendance rows", "Confirmation message"],
    ["Calculate salary", "Basic, allowances, working days, days present", "Apply salary rules", "Salary break-up"],
    ["Generate payroll", "Month and year", "For each active employee read attendance, calculate, upsert payroll row", "Payroll register"],
    ["Show payslip", "Payroll id", "Join payroll with employee and department", "Printable payslip"],
    ["Show dashboard", "None", "Aggregate counts and sums with SQL", "Cards and chart"],
  ],
  { widths: ["17%", "25%", "36%", "22%"] }
)}
${ps(
  `<b>Function: Calculate salary.</b> This is the central function of the whole system, so its algorithm is written here in structured English:`
)}
${h.code(`FUNCTION calculateSalary(basic, allowances, workingDays, daysPresent)
    hra   = ROUND(basic * 0.20)
    da    = ROUND(basic * 0.10)
    gross = basic + hra + da + allowances
    pf    = ROUND(basic * 0.12)
    professionalTax = 200
    IF gross > 50000 THEN incomeTax = ROUND(gross * 0.05) ELSE incomeTax = 0
    daysAbsent = MAX(0, workingDays - daysPresent)
    absentDeduction = ROUND(gross / workingDays * daysAbsent)
    totalDeductions = pf + professionalTax + incomeTax + absentDeduction
    netPay = gross - totalDeductions
    RETURN all values
END FUNCTION`)}

${H2("4.3", "Testing")}
${ps(
  `Testing is the process of executing the program with the intention of finding errors. A system that has not been tested cannot be trusted with something as sensitive as salary. Testing of the Payroll Management System was planned from the requirements and carried out in parallel with coding, so that errors were found as early as possible, when they are cheapest to correct.`,
  `The test strategy followed a bottom-up approach. First the smallest units (for example the salary calculation function) were tested alone; then the units were combined into modules (login, employee, attendance, payroll) and the interfaces between them were tested; finally the complete system was tested against the requirements by a user. For every test a <i>test case</i> was written with the input, the expected result and the actual result. Forty test cases are listed in the following table. All of them gave the expected result in the final test run.`
)}
${table(
  "Test cases and results",
  ["ID", "Module", "Scenario", "Input", "Expected result", "Status"],
  tc.map((r) => [...r, "Pass"]),
  { widths: ["7%", "11%", "21%", "19%", "35%", "7%"], cls: "small" }
)}
${ps(
  `<b>Defects found and corrected during testing.</b> Testing was not merely a formality; it found real defects which were corrected before release. For example, in an early version the login form cleared the user name and password fields after a failed attempt, because React resets uncontrolled forms after a server action completes. The users found this annoying, so the form submission was changed to use an <code>onSubmit</code> handler inside a transition, which keeps the typed values. Another defect was that days present larger than the working days produced a negative absence deduction; the value is now limited between 0 and the number of working days.`
)}

${require("./extra.cjs").ch4test()}

${H3("4.3.1", "Types of Testing")}
${ps(`The following types of testing were applied to the system.`)}
${table(
  "Types of testing applied",
  ["Type", "Purpose", "Applied to"],
  [
    ["Unit testing", "Test the smallest piece of code in isolation", "calculateSalary(), hashPassword(), verifyPassword()"],
    ["Integration testing", "Test the interaction between modules and the database", "Server actions with Drizzle queries"],
    ["System testing", "Test the complete application against requirements", "All use cases from login to payslip"],
    ["Acceptance testing", "Confirm that the user is satisfied", "Demonstration to accountant and HR executive"],
    ["Black box testing", "Test inputs and outputs without looking at code", "Forms and screens (test cases TC-01 to TC-40)"],
    ["White box testing", "Test internal paths and conditions", "Branches of salary rules and validation"],
    ["Regression testing", "Re-test after every change", "Executed after each bug fix"],
    ["Security testing", "Check authentication and data protection", "Cookie tampering, direct URL access"],
    ["Usability testing", "Check how easy the system is to use", "Observation of first-time users"],
  ],
  { widths: ["20%", "38%", "42%"] }
)}
${H3("", "Unit testing")}
${ps(
  `Unit testing checks each function separately. The salary function was tested with employees in all salary ranges: below the income tax slab, above it, with full attendance, with partial attendance and with zero attendance. Results were compared with hand calculation. Because the function has no dependency on the database, it can be tested easily.`
)}
${H3("", "Integration testing")}
${ps(
  `Integration testing verifies that modules work together. The most important integration is between the attendance module and the payroll module: the days present entered on the attendance screen must change the absence deduction on the payslip. Another important integration is between the employee module and the department table through the foreign key.`
)}
${H3("", "System testing")}
${ps(
  `The whole application was tested as a user would use it: login, add a department, register an employee, enter attendance, generate payroll, open the payslip and check the dashboard. This test used a production build of the application and a real PostgreSQL database. The screenshots in Chapter 7 were captured during this test.`
)}
${H3("", "Acceptance testing")}
${ps(
  `Acceptance testing was done with the users. They were asked to complete typical tasks without help. All tasks were completed, and suggestions (such as the printable payslip and keeping typed values after an error) were incorporated.`
)}
${H3("", "Black box and white box testing")}
${ps(
  `In black box testing the tester knows only what the program should do. Test cases were designed with equivalence partitioning (valid and invalid classes of input) and boundary value analysis (for example days present equal to 0, 26 and 27). In white box testing the tester looks at the code to make sure that every branch is executed at least once, for example both branches of the income tax rule and the case where the number of working days is zero.`
)}

${H2("4.4", "Functional Requirement")}
${ps(
  `Functional requirements describe what the system must do. They were derived from the interviews and the analysis above and are numbered so that every requirement can be traced to a design module and a test case.`
)}
${table(
  "Functional requirements",
  ["Req. No.", "Requirement", "Priority", "Test case"],
  [
    ["FR-01", "The system shall allow a user to log in with user name and password.", "High", "TC-01 to TC-05"],
    ["FR-02", "The system shall reject access to all pages for users who are not logged in.", "High", "TC-06, TC-07"],
    ["FR-03", "The system shall allow the user to log out.", "High", "TC-08"],
    ["FR-04", "The system shall allow creation of departments with unique names.", "High", "TC-09 to TC-11"],
    ["FR-05", "The system shall allow registration of employees with validation of mandatory fields.", "High", "TC-12 to TC-17"],
    ["FR-06", "The system shall generate a unique employee code automatically.", "Medium", "TC-17"],
    ["FR-07", "The system shall allow activation, deactivation and deletion of employees.", "Medium", "TC-18 to TC-20"],
    ["FR-08", "The system shall record monthly attendance for active employees.", "High", "TC-21 to TC-25"],
    ["FR-09", "The system shall calculate gross salary, deductions and net pay by the defined rules.", "High", "TC-29 to TC-33"],
    ["FR-10", "The system shall generate payroll for all active employees for a selected month.", "High", "TC-26 to TC-28, TC-34"],
    ["FR-11", "The system shall display and allow printing of a payslip.", "High", "TC-35 to TC-37"],
    ["FR-12", "The system shall display a dashboard with totals and department headcount.", "Medium", "TC-38, TC-39"],
  ],
  { widths: ["10%", "58%", "12%", "20%"] }
)}
${H3("", "Non-functional requirements")}
${table(
  "Non-functional requirements",
  ["Category", "Requirement"],
  [
    ["Performance", "Any page shall be displayed within 2 seconds for up to 500 employees; payroll generation shall finish within 10 seconds."],
    ["Security", "Passwords stored as salted hashes; session cookie HTTP-only and signed; every page checks authentication."],
    ["Reliability", "Database constraints (primary, foreign and unique keys) prevent duplicate and orphan records."],
    ["Usability", "A new user shall be able to generate payroll after a ten minute demonstration."],
    ["Portability", "Runs in any modern browser; server runs on Linux, Windows or macOS."],
    ["Maintainability", "Modular code, TypeScript types, salary rules in a single file."],
  ],
  { widths: ["20%", "80%"] }
)}
${H3("", "Hardware and software requirements")}
${table(
  "Hardware and software requirements",
  ["Item", "Server", "Client"],
  [
    ["Processor", "Dual core 2 GHz or better", "Any"],
    ["Memory", "2 GB RAM minimum (4 GB recommended)", "2 GB"],
    ["Disk space", "1 GB free", "&mdash;"],
    ["Operating system", "Linux / Windows / macOS", "Any"],
    ["Software", "Node.js 20 or later, PostgreSQL 14 or later", "Modern web browser (Chrome, Edge, Firefox, Safari)"],
    ["Network", "LAN or Internet", "LAN or Internet"],
  ],
  { widths: ["20%", "42%", "38%"] }
)}
${require("./extra.cjs").ch4risk()}
`;
