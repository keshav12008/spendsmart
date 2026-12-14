const h = require("../lib/helpers.cjs");
const { H1, H2, ps, ul, ol, table, note } = h;

module.exports = () => `
${H1("1.", "Problem Definition")}
${H2("1.1", "Introduction")}
${ps(
  `Every organisation, whether it is a small trading firm or a multinational corporation, depends on its people. Employees give their time, skills and effort, and in return the organisation pays them a salary at regular intervals. The activity of calculating, recording, paying and reporting these salaries is called <b>payroll</b>. Although it looks like a simple job of &ldquo;basic pay plus allowances minus deductions&rdquo;, payroll is one of the most sensitive and error-prone activities in any office. A single wrong calculation affects the trust of an employee, the accuracy of the accounts, and in some cases the legal standing of the organisation.`,
  `In many small and medium organisations the payroll is still prepared manually or with loosely organised spreadsheets. An accountant collects the attendance sheet from each department, opens the previous month&rsquo;s file, edits the figures, applies the formulae for house rent allowance, dearness allowance, provident fund and taxes, and finally prints a salary statement and a separate slip for each employee. When the number of employees grows beyond a few dozen, this process becomes slow, repetitive and risky. Records are scattered across files, formulae are overwritten by mistake, and there is no reliable way to find out what an employee was paid two years ago.`,
  `The <b>Payroll Management System</b> described in this report is a web based application that replaces these manual steps with a single, secure and consistent software solution. The system stores the master data of departments and employees, accepts monthly attendance, applies the salary rules of the organisation automatically, and produces a payroll register and a printable payslip for every employee. The application is developed with <b>Next.js</b> (React) for the user interface and server logic and <b>PostgreSQL</b> as the relational database, accessed through the <b>Drizzle ORM</b>.`,
  `This document is the complete project report of the system. It follows the usual life cycle of a software project: the problem is defined, the existing system is studied, requirements are analysed, the new system is designed with data flow diagrams and a data dictionary, the system is coded and tested, and finally the limitations and possible future enhancements are listed. The source code of the working system and screenshots of every interface are included so that the reader can see exactly how the code produces the screens.`
)}
${H2("1.2", "Need")}
${ps(
  `The need for a computerised payroll system arises from the weaknesses of the manual method. These weaknesses are not theoretical; they are experienced every month in offices that prepare salaries by hand. The most important problems are discussed below.`
)}
${ul([
  `<b>Calculation errors.</b> Manual calculation of allowances, provident fund and tax for every employee gives a large number of opportunities for arithmetic mistakes. An error of even a few rupees creates complaints and requires a correction in the next month, which in turn complicates the accounts.`,
  `<b>Time consumption.</b> Preparing the salary of a hundred employees can take several days when every slip has to be typed or written. Most of this time is spent on repetitive work that a computer can finish in a few seconds.`,
  `<b>Lack of a central record.</b> Employee details, attendance and salary history are kept in different registers. Searching for the history of one employee means going through many files.`,
  `<b>Poor security.</b> Salary is confidential information. Paper registers and shared spreadsheets can be seen, copied or changed by anybody who has access to the room or the computer. There is no audit trail of who changed which figure.`,
  `<b>Inconsistent rules.</b> When different clerks prepare the salary in different months, the formulae may not be applied in the same way. A computerised system keeps the rules in one place and applies them to everyone identically.`,
  `<b>Difficulty in reporting.</b> Management frequently needs reports such as department-wise salary cost, total deductions for a month or the list of employees who were absent. Producing these from paper records takes a long time and the results are often outdated by the time they are ready.`,
])}
${ps(
  `Because of these difficulties there is a clear need for an automated system that is easy to use for a person who is not a computer expert, that protects the data with a login, and that gives accurate results at the press of a button. The proposed Payroll Management System has been developed to meet exactly this need.`
)}
${H2("1.3", "Purpose")}
${ps(
  `The purpose of the Payroll Management System is to provide the accounts and human resource staff of an organisation with an accurate, fast and secure tool for managing employee salary information. The system is intended to:`
)}
${ol([
  `maintain a permanent electronic record of every department and every employee, including designation, joining date and salary structure;`,
  `allow an authorised administrator to log in with a user name and password, so that only authorised persons can view or change payroll data;`,
  `record the monthly attendance of employees and use it to calculate the deduction for absence;`,
  `calculate gross salary, statutory deductions and net pay for all active employees for any month with a single action;`,
  `generate a payslip that can be viewed on the screen and printed, and give the management an overview through a dashboard.`,
])}
${ps(
  `By achieving these purposes the system reduces paperwork, saves time, avoids calculation errors and gives the management quick access to reliable information for decision making. The project also serves an academic purpose: it demonstrates the application of software engineering principles &mdash; feasibility study, requirement analysis, structured design, coding and testing &mdash; to a real-life business problem.`,
  `<b>Scope of the project.</b> The system covers a single organisation with multiple departments. It handles monthly salaried employees whose salary consists of a basic pay, house rent allowance, dearness allowance and a fixed allowance. Deductions include provident fund, professional tax, income tax slab and loss of pay for absence. Features such as bank transfer files, loans, overtime and multi-company support are outside the present scope and are listed in Chapter 8 as future enhancements.`
)}
${table(
  "Summary of the project",
  ["Item", "Description"],
  [
    ["Project title", "Payroll Management System"],
    ["Project type", "Web based database application"],
    ["Front end", "Next.js (React 19) with Tailwind CSS"],
    ["Back end", "Next.js server actions and server components (Node.js)"],
    ["Database", "PostgreSQL accessed through Drizzle ORM"],
    ["Users", "Administrator (HR / accounts staff)"],
    ["Main outputs", "Payroll register, payslip, dashboard summary"],
  ],
  { widths: ["30%", "70%"] }
)}

${H1("2.", "Objective")}
${ps(
  `The main objective of the project is to design and develop a computerised Payroll Management System that automates the preparation of employee salaries and maintains all related information in a secure database. The specific objectives are listed below.`
)}
${ol([
  `<b>To eliminate manual calculation.</b> Salary rules (HRA 20%, DA 10%, PF 12%, professional tax, income tax and loss of pay) are written once in the program and applied automatically to every employee.`,
  `<b>To provide a centralised database.</b> All departments, employees, attendance entries and generated payrolls are stored in PostgreSQL tables linked with primary and foreign keys so that data is consistent and can be retrieved quickly.`,
  `<b>To secure the information.</b> Access is permitted only after authentication. Passwords are stored as salted scrypt hashes and the session is stored in a signed, HTTP-only cookie.`,
  `<b>To make the system easy to use.</b> The interface is a clean web application that can be used from any browser, with clear forms, validation messages and confirmation messages.`,
  `<b>To generate accurate output.</b> The system produces a monthly payroll register with gross pay, deductions and net pay for each employee, and an individual payslip that can be printed.`,
  `<b>To support management decisions.</b> A dashboard shows the number of active employees, departments, total gross and net payroll and headcount by department.`,
  `<b>To build a maintainable and extensible system.</b> The application is divided into small modules (authentication, employees, departments, attendance, payroll), which makes it easy to correct errors and to add new features later.`,
])}
${ps(
  `The success of the project is measured by how well these objectives are met: the calculated salaries must match hand calculation, the screens must be understandable by a new user without training, and every operation must be completed within a second or two on an ordinary computer.`
)}
${table(
  "Objectives and how they are achieved",
  ["No.", "Objective", "How it is achieved"],
  [
    ["1", "Remove manual calculation", "<code>calculateSalary()</code> function in <code>src/lib/payroll.ts</code>"],
    ["2", "Central database", "Five PostgreSQL tables defined in <code>src/db/schema.ts</code>"],
    ["3", "Security", "Login page, scrypt password hashing, signed cookie session"],
    ["4", "Ease of use", "Tailwind CSS responsive interface, form validation"],
    ["5", "Accurate output", "Payroll register page and payslip page"],
    ["6", "Decision support", "Dashboard with totals and department chart"],
    ["7", "Maintainability", "Modular folder structure, TypeScript type checking"],
  ],
  { widths: ["8%", "37%", "55%"] }
)}
`;
