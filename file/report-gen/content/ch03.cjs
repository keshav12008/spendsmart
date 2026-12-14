const h = require("../lib/helpers.cjs");
const { H1, H2, H3, ps, ul, ol, table, figure, svgWrap, box, arrow, label } = h;

function architecture() {
  const inner =
    box(40, 20, 560, 50, "Presentation Layer\nBrowser: React components, Tailwind CSS, HTML forms", "#e0f2fe", "#0369a1") +
    box(40, 100, 560, 50, "Application Layer\nNext.js App Router: pages, server components, server actions", "#eef2ff", "#4338ca") +
    box(40, 180, 170, 56, "Business Logic\ncalculateSalary()\nvalidation rules", "#dcfce7", "#15803d") +
    box(235, 180, 170, 56, "Security\nscrypt hashing\nsigned cookie session", "#fef9c3", "#a16207") +
    box(430, 180, 170, 56, "Data Access\nDrizzle ORM\ntyped queries", "#fae8ff", "#a21caf") +
    box(40, 266, 560, 50, "Data Layer\nPostgreSQL: users, departments, employees, attendance, payroll", "#ffe4e6", "#9f1239") +
    arrow([[320, 70], [320, 100]], "HTTP / form POST", 380, 90, true) +
    arrow([[320, 150], [320, 180]], "", 0, 0, true) +
    arrow([[320, 236], [320, 266]], "SQL", 340, 256, true);
  return svgWrap(640, 336, inner);
}

module.exports = () => `
${H1("3.", "System Study")}
${ps(
  `System study is the first technical step of any software project. Before a new system is built it is necessary to understand the working of the existing system, its problems, the resources available and the expectations of its users. This chapter presents the feasibility study, the cost and benefit analysis, the fact finding techniques used during the study and an overview of the proposed system.`,
  `<b>Existing system.</b> In the organisations studied, payroll is prepared by an accountant once a month. The attendance register is collected from the departments, the accountant opens a spreadsheet or a paper ledger, copies the basic salary of every employee, calculates each allowance and deduction with a calculator, and writes the result in a salary statement. A separate slip is typed or hand-written for each employee. Employee records are kept in a physical file for every person and in a master spreadsheet that is updated irregularly.`,
  `<b>Limitations of the existing system.</b> The existing procedure is slow, depends heavily on one or two persons, has no protection against unauthorised changes, makes it difficult to retrieve old records, and gives results that are difficult to verify. These limitations were already discussed in Section 1.2 and form the basis of the requirements of the proposed system.`,
  `<b>Proposed system.</b> The proposed system is a web application with a central PostgreSQL database. The administrator logs in, maintains the departments and employees, enters attendance and clicks one button to generate the payroll for a month. The software applies the salary rules, stores the results, shows the payroll register and produces the payslip of any employee.`
)}

${H2("3.1", "Feasibility Study")}
${ps(
  `A feasibility study is a short and focused investigation to decide whether the proposed system is worth building. It examines the project from different points of view and answers the question: <i>Can the system be developed successfully with the available time, money and technology, and will it be accepted and used?</i> The study of the Payroll Management System was carried out under six headings, described in the following sections.`
)}

${H3("3.1.1", "Economic Feasibility")}
${ps(
  `Economic feasibility compares the cost of developing and operating the system with the benefits that it will bring. The project uses open source technology throughout: Next.js, React, Node.js, PostgreSQL, Drizzle ORM and Tailwind CSS are all free to use. No licence fee has to be paid for the operating system, the database or the development tools. The only real costs are the time of the developer, an ordinary computer for development and a small server (or a low-cost cloud virtual machine) for hosting.`,
  `On the benefit side, the system saves the working time of the accounts staff every month, reduces the cost of errors and corrections, removes the need for printed registers and increases the speed of reporting. A detailed comparison is given in Section 3.2. Since the cost is low and the benefits recur every month, the project is <b>economically feasible</b>.`
)}

${H3("3.1.2", "Legal Feasibility")}
${ps(
  `Legal feasibility checks whether the system conflicts with any law, regulation or licence. Payroll data contains personal and financial information, so the system must handle it responsibly. The software does not store any information that is not required for payroll. Access is restricted by login, passwords are never stored in plain text and the session cookie is HTTP-only. All the software components used are released under permissive open source licences (MIT, Apache 2.0 or PostgreSQL licence) that allow commercial and academic use.`,
  `The salary rules implemented (provident fund at 12% of basic pay, professional tax and income tax slab) are kept in a single module so that they can be changed quickly when the statutory rates change. The system is therefore <b>legally feasible</b>.`
)}

${H3("3.1.3", "Operational Feasibility")}
${ps(
  `Operational feasibility measures how well the proposed system solves the problems of the organisation and whether the users will be able to work with it. The users of the system are accounts and HR staff. They are already familiar with web browsers, forms and tables, and the interface of the system follows the same layout as the paper process: employee list, attendance sheet, salary statement and payslip. No special training is needed other than a short demonstration.`,
  `The system fits into the existing monthly routine. The only change is that the calculation step is done by the software. The management supports the idea because it reduces the pressure at month end. Therefore the system is <b>operationally feasible</b>.`
)}

${H3("3.1.4", "Technical Feasibility")}
${ps(
  `Technical feasibility examines whether the required technology is available and whether the development team has the skills to use it. The system needs a computer that can run Node.js and PostgreSQL and a modern web browser on the client side. These requirements are met by practically every office computer. The development uses the following technology:`
)}
${table(
  "Technology stack and its justification",
  ["Component", "Technology", "Reason for selection"],
  [
    ["Framework", "Next.js 16 (App Router)", "Server rendering, server actions and routing in one framework"],
    ["UI library", "React 19", "Component based, large community, form state hooks"],
    ["Language", "TypeScript", "Static typing finds errors before the program runs"],
    ["Styling", "Tailwind CSS 4", "Fast, consistent and responsive design"],
    ["Database", "PostgreSQL", "Reliable, ACID compliant relational database"],
    ["ORM", "Drizzle ORM", "Type safe queries and simple schema definition"],
    ["Security", "Node crypto (scrypt, HMAC)", "Built in, no extra dependency"],
  ],
  { widths: ["20%", "30%", "50%"] }
)}
${ps(
  `All of these technologies are mature and well documented, and they work together without special configuration. The project is therefore <b>technically feasible</b>.`
)}

${H3("3.1.5", "Motivational Feasibility")}
${ps(
  `Motivational (behavioural) feasibility studies whether the people who will use the system are willing to accept it. Accounts staff gain directly from the system because it removes the tiring and repetitive part of their work and lets them concentrate on checking and decision making. Employees gain because they receive accurate and timely payslips. The management gains because reports are available immediately. Since every group benefits, resistance to the change is expected to be low, and the system is <b>motivationally feasible</b>.`
)}

${H3("3.1.6", "Schedule Feasibility")}
${ps(
  `Schedule feasibility asks whether the system can be completed within the time available. The project was divided into phases &mdash; requirement gathering, analysis, design, coding, testing and documentation &mdash; and a schedule of about fourteen weeks was prepared (see Section 6.2). The use of a modern framework with built-in routing, forms and database tools shortens the coding phase considerably. The schedule is realistic, so the project is <b>schedule feasible</b>.`
)}
${table(
  "Summary of the feasibility study",
  ["Type of feasibility", "Finding", "Result"],
  [
    ["Economic", "Open source tools, low hosting cost, recurring savings", "Feasible"],
    ["Legal", "Confidential data protected, permissive licences", "Feasible"],
    ["Operational", "Matches the existing manual routine, easy to learn", "Feasible"],
    ["Technical", "Standard hardware, mature software stack", "Feasible"],
    ["Motivational", "All user groups benefit from the system", "Feasible"],
    ["Schedule", "Fourteen week plan with buffer for testing", "Feasible"],
  ],
  { widths: ["25%", "55%", "20%"] }
)}

${H2("3.2", "Cost and Benefit Analysis")}
${ps(
  `Cost and benefit analysis is the technique used to find out whether the benefits of the system are greater than its costs. The costs are divided into development costs (one time) and operating costs (recurring). Benefits are divided into tangible benefits, which can be measured in money, and intangible benefits, which improve the quality of work but cannot be measured directly.`
)}
${table(
  "Estimated cost of the system (in rupees)",
  ["Cost head", "Type", "Amount"],
  [
    ["Developer effort (14 weeks, part time)", "One time", "60,000"],
    ["Development computer (share of cost)", "One time", "10,000"],
    ["Software licences (all open source)", "One time", "0"],
    ["Training and documentation", "One time", "5,000"],
    ["<b>Total development cost</b>", "", "<b>75,000</b>"],
    ["Server / cloud hosting (per year)", "Recurring", "12,000"],
    ["Maintenance and backup (per year)", "Recurring", "8,000"],
    ["<b>Total yearly operating cost</b>", "", "<b>20,000</b>"],
  ],
  { widths: ["58%", "20%", "22%"] }
)}
${table(
  "Estimated yearly benefits of the system (in rupees)",
  ["Benefit", "Basis of estimate", "Amount"],
  [
    ["Saving of accountant time", "3 days per month saved x 12 months", "36,000"],
    ["Reduction of errors and corrections", "Fewer rework hours and disputes", "12,000"],
    ["Stationery and printing saved", "Paper registers replaced by screens", "6,000"],
    ["Faster reporting to management", "Reports available instantly", "10,000"],
    ["<b>Total tangible benefit per year</b>", "", "<b>64,000</b>"],
  ],
  { widths: ["38%", "42%", "20%"] }
)}
${ps(
  `<b>Intangible benefits</b> include better employee satisfaction because salary slips are accurate and on time, improved confidentiality of data, a complete history of payments, and better control for the management.`,
  `<b>Pay-back period.</b> The net yearly benefit is 64,000 &minus; 20,000 = Rs. 44,000. The development cost of Rs. 75,000 is therefore recovered in 75,000 / 44,000 &asymp; 1.7 years. Over a five year life the total benefit is 3,20,000 against a total cost of 75,000 + 5 x 20,000 = 1,75,000, giving a benefit-cost ratio of about 1.83. Since the ratio is greater than 1, the system is financially justified.`
)}
${table(
  "Five year cost-benefit projection (in rupees)",
  ["Year", "Cost", "Benefit", "Net", "Cumulative net"],
  [
    ["0", "75,000", "0", "-75,000", "-75,000"],
    ["1", "20,000", "64,000", "44,000", "-31,000"],
    ["2", "20,000", "64,000", "44,000", "13,000"],
    ["3", "20,000", "64,000", "44,000", "57,000"],
    ["4", "20,000", "64,000", "44,000", "1,01,000"],
    ["5", "20,000", "64,000", "44,000", "1,45,000"],
  ]
)}

${H2("3.3", "Fact Finding Techniques")}
${ps(
  `Fact finding is the process of collecting accurate information about the existing system and the needs of the users. Reliable facts are the foundation of correct requirements, and wrong or missing facts are one of the main reasons for the failure of software projects. The following techniques were used during the study of the payroll process.`
)}
${H3("", "Interviews")}
${ps(
  `Interviews were conducted with an accountant, an HR executive and a department head. The questions were prepared in advance and covered the sequence of payroll activities, the rules for each allowance and deduction, the problems faced every month, and the reports that the management needs. Interviews are very useful because the interviewer can ask follow-up questions and observe the attitude of the user towards a new system. From the interviews it was learnt that attendance is the most frequent source of delay and that the accountant spends most time on re-checking calculations.`
)}
${H3("", "Questionnaires")}
${ps(
  `A short questionnaire was given to ten employees and three clerks. It contained closed questions (yes / no and rating from 1 to 5) such as &ldquo;Do you receive your payslip on time?&rdquo; and &ldquo;Have you ever found an error in your salary?&rdquo;, and a few open questions for suggestions. The results showed that most employees wanted a printable payslip and that several had found at least one error in the past year.`
)}
${H3("", "Review of Records and Documents")}
${ps(
  `Existing documents were studied: attendance registers, salary statements of previous months, employee files, and the organisation&rsquo;s salary policy. Document review shows how the work is actually done, which is sometimes different from what people describe in an interview. The formats of these documents were used to design the fields of the database tables and the layout of the payslip.`
)}
${H3("", "Observation")}
${ps(
  `The preparation of one month&rsquo;s payroll was observed from start to finish. Observation gave information about the time taken for each step, the number of times figures were re-typed, and the points where mistakes occurred. It also showed informal practices, for example, how late attendance corrections are communicated by telephone.`
)}
${H3("", "Prototyping and Sampling")}
${ps(
  `Early screens of the login page and the employee form were shown to the users to collect their feedback. Samples of past salary statements were also taken to test the calculation rules: the salary of five employees was calculated by the program and compared with the manual result.`
)}
${table(
  "Fact finding techniques used",
  ["Technique", "Participants / source", "Information obtained"],
  [
    ["Interview", "Accountant, HR executive, department head", "Process steps, rules, problems, report needs"],
    ["Questionnaire", "10 employees, 3 clerks", "Satisfaction, errors, desired features"],
    ["Document review", "Registers, salary statements, policy", "Data items, formats, formulae"],
    ["Observation", "Monthly payroll preparation", "Time taken, repeated work, delays"],
    ["Prototype / sampling", "Draft screens, sample salaries", "Feedback and verification of calculations"],
  ],
  { widths: ["22%", "35%", "43%"] }
)}

${H2("3.4", "System Overview")}
${ps(
  `The Payroll Management System is a three layer web application. The <b>presentation layer</b> runs in the user&rsquo;s browser and consists of HTML pages produced by React components and styled with Tailwind CSS. The <b>application layer</b> runs on a Node.js server through Next.js; it contains the pages, the server actions that process form submissions, the business rules and the security code. The <b>data layer</b> is a PostgreSQL database that is accessed only through the Drizzle ORM.`
)}
${figure(architecture(), "Three layer architecture of the Payroll Management System")}
${ps(
  `<b>Working of the system.</b> The administrator opens the login page and enters a user name and password. The server verifies the password against the stored hash and, if it is correct, creates a signed session cookie and redirects to the dashboard. From the navigation menu the administrator can open five areas of the system:`
)}
${ul([
  `<b>Dashboard</b> &mdash; summary cards for employees, departments, gross and net payroll and a bar chart of headcount by department.`,
  `<b>Employees</b> &mdash; list, add, activate / deactivate and delete employee records.`,
  `<b>Departments</b> &mdash; list departments with headcount and add new departments.`,
  `<b>Attendance</b> &mdash; choose a month and enter days present for each active employee.`,
  `<b>Payroll</b> &mdash; generate payroll for the selected month, view the register and open the payslip of an employee.`,
])}
${ps(
  `<b>Salary rules.</b> When payroll is generated, the system reads each active employee together with the attendance of the month. If attendance has not been entered, full attendance is assumed. The salary is then calculated by the rules summarised in the following table, and the result is stored in the <code>payroll</code> table so that it can be viewed again later without recalculation.`
)}
${table(
  "Salary calculation rules",
  ["Component", "Type", "Rule"],
  [
    ["Basic salary", "Earning", "Stored with the employee record"],
    ["House Rent Allowance (HRA)", "Earning", "20% of basic salary"],
    ["Dearness Allowance (DA)", "Earning", "10% of basic salary"],
    ["Fixed allowances", "Earning", "Stored with the employee record"],
    ["Gross salary", "Total", "Basic + HRA + DA + fixed allowances"],
    ["Provident Fund (PF)", "Deduction", "12% of basic salary"],
    ["Professional tax", "Deduction", "Rs. 200 per month"],
    ["Income tax", "Deduction", "5% of gross when gross exceeds Rs. 50,000, otherwise nil"],
    ["Absence deduction", "Deduction", "(Gross / working days) x days absent"],
    ["Net pay", "Total", "Gross &minus; total deductions"],
  ],
  { widths: ["32%", "16%", "52%"] }
)}
${ps(
  `<b>Example.</b> For an employee with basic salary Rs. 55,000 and fixed allowances of Rs. 4,000: HRA = 11,000, DA = 5,500, gross = 75,500. PF = 6,600, professional tax = 200 and income tax = 3,775 (5% of 75,500). If the employee was present for 22 of 26 working days, the absence deduction is (75,500 / 26) x 4 = 11,615. Total deductions = 22,190 and net pay = Rs. 53,310. This is exactly the payslip shown in Chapter 7 (Figure of the payslip screen), which confirms that the program follows the rules.`
)}
${require("./extra.cjs").ch3()}
`;
