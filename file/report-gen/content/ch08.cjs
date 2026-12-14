const h = require("../lib/helpers.cjs");
const { H1, H2, H3, ps, ul, ol, table } = h;

module.exports = () => `
${H1("8.", "Limitations and Future Enhancements")}
${H2("", "Limitations of the present system")}
${ps(
  `No software is complete. The Payroll Management System meets the objectives that were set at the beginning, but it also has limitations, which are honestly listed here so that users know what to expect and developers know what to improve.`
)}
${ol([
  `<b>Single user role.</b> Only an administrator account exists. There is no separate role for an employee who wants to see his or her own payslip, or for a manager who can see only one department.`,
  `<b>No password change or reset.</b> The administrator cannot change the password from the screen; it can only be changed in the database. There is also no limit on the number of failed login attempts.`,
  `<b>Fixed salary rules.</b> HRA 20%, DA 10%, PF 12%, professional tax Rs. 200 and the 5% income tax rule are written in the program. A change in policy needs a change in <code>src/lib/payroll.ts</code> and a new build.`,
  `<b>Simplified income tax.</b> The tax calculation is a flat percentage above a limit; it does not implement the real slab system, exemptions, investment declarations or the yearly tax adjustment.`,
  `<b>Simple attendance.</b> Only the number of days present is stored. Leave types (casual, sick, earned), holidays, half days, late marks and daily attendance are not handled.`,
  `<b>No overtime, bonus, loan or arrears.</b> Salary consists only of the components listed in Section 3.4.`,
  `<b>Single organisation and currency.</b> The system supports one company and amounts in rupees.`,
  `<b>Limited reports.</b> The payroll register and the dashboard are available, but reports cannot yet be exported to Excel or PDF, and there is no yearly summary.`,
  `<b>No edit screen for employees.</b> An employee can be created, deactivated or deleted, but the details (for example, a revised salary) cannot yet be edited from the screen.`,
  `<b>No e-mail delivery.</b> Payslips are printed from the browser; they are not e-mailed to the employees.`,
])}
${H2("", "Future enhancements")}
${ps(
  `The modular design of the system makes it easy to add features. The following enhancements are suggested, grouped by area.`
)}
${table(
  "Suggested future enhancements",
  ["Area", "Enhancement", "Benefit"],
  [
    ["Users and security", "Roles (admin, HR, manager, employee), password change and reset, two-factor authentication, login attempt limit, audit log", "Better security and self-service for employees"],
    ["Employee management", "Edit employee, salary revision history, document upload, search and filter, bulk import from Excel", "Complete employee profile and faster data entry"],
    ["Attendance and leave", "Daily attendance, biometric or QR check-in, leave types and balances, holiday calendar, leave approval workflow", "Accurate loss-of-pay calculation"],
    ["Salary rules", "Configurable salary structures stored in the database, full income tax slabs, tax declarations, bonus, overtime, loans and advances, arrears", "No code change when policy changes"],
    ["Reports", "Export to PDF and Excel, department-wise and yearly reports, PF and tax statements, bank advice file", "Easier compliance and accounts work"],
    ["Communication", "E-mail payslips automatically, SMS or push notification when salary is processed", "Convenience for employees"],
    ["Platform", "Multi-company support, mobile application, cloud deployment with automatic backup, REST API for integration with accounting software", "Scalability and integration"],
    ["Analytics", "Charts of salary cost trend, attrition, absenteeism analysis, forecasting of payroll budget", "Better decision making"],
  ],
  { widths: ["18%", "50%", "32%"] }
)}
${H2("", "Conclusion")}
${ps(
  `The Payroll Management System replaces the slow and error-prone manual preparation of salaries with a secure web application backed by a relational database. The feasibility study showed that the project is economically, legally, operationally, technically, motivationally and schedule wise feasible. The analysis produced twelve functional requirements, and the design translated them into DFDs, an entity relationship diagram, a data dictionary and a modular architecture. The system was implemented with Next.js, TypeScript, Tailwind CSS, PostgreSQL and Drizzle ORM, and it was verified with forty test cases, all of which passed.`,
  `Working on the project gave practical experience of the whole software development life cycle &mdash; from collecting facts and writing requirements to designing databases, writing secure code and testing. The system fulfils its objectives: salaries are calculated automatically and consistently, the data is stored centrally and protected by login, and the management can see the payroll position on a dashboard. With the enhancements suggested above, the system can grow from a single-office tool into a complete human resource and payroll platform.`
)}

${H1("", "Bibliography")}
${ol([
  `Roger S. Pressman and Bruce R. Maxim, <i>Software Engineering: A Practitioner&rsquo;s Approach</i>, McGraw-Hill Education.`,
  `Ian Sommerville, <i>Software Engineering</i>, Pearson Education.`,
  `Rajib Mall, <i>Fundamentals of Software Engineering</i>, PHI Learning.`,
  `Ramez Elmasri and Shamkant B. Navathe, <i>Fundamentals of Database Systems</i>, Pearson Education.`,
  `Barry W. Boehm, <i>Software Engineering Economics</i>, Prentice Hall (COCOMO model).`,
  `Next.js documentation &mdash; https://nextjs.org/docs`,
  `React documentation &mdash; https://react.dev`,
  `PostgreSQL documentation &mdash; https://www.postgresql.org/docs`,
  `Drizzle ORM documentation &mdash; https://orm.drizzle.team`,
  `Tailwind CSS documentation &mdash; https://tailwindcss.com/docs`,
  `Node.js crypto module documentation (scrypt, HMAC) &mdash; https://nodejs.org/api/crypto.html`,
])}
`;
