const h = require("../lib/helpers.cjs");
const { H1, H2, H3, ps, ul, ol, table, shot, annotated, codeFile, between, code, note } = h;

const F = {
  schema: "src/db/schema.ts",
  dbindex: "src/db/index.ts",
  auth: "src/lib/auth.ts",
  seed: "src/lib/seed.ts",
  payroll: "src/lib/payroll.ts",
  actions: "src/app/actions.ts",
  loginPage: "src/app/login/page.tsx",
  loginForm: "src/app/login/LoginForm.tsx",
  layout: "src/app/(app)/layout.tsx",
  dash: "src/app/(app)/dashboard/page.tsx",
  emps: "src/app/(app)/employees/page.tsx",
  newEmp: "src/app/(app)/employees/new/page.tsx",
  empForm: "src/app/(app)/employees/new/EmployeeForm.tsx",
  depts: "src/app/(app)/departments/page.tsx",
  deptForm: "src/app/(app)/departments/DepartmentForm.tsx",
  att: "src/app/(app)/attendance/page.tsx",
  pay: "src/app/(app)/payroll/page.tsx",
  slip: "src/app/(app)/payroll/[id]/page.tsx",
  print: "src/app/(app)/payroll/[id]/PrintButton.tsx",
  home: "src/app/page.tsx",
};

module.exports = () => `
${H1("7.", "Source Code")}
${ps(
  `This chapter contains the complete source code of the Payroll Management System. Code alone is difficult to understand, so for every screen the chapter shows <b>the code, an explanation of how the code works, and a screenshot of the interface that the code produces</b>. All the screenshots were captured from the running application (production build, PostgreSQL database), not drawn separately; therefore they show exactly what the user sees.`,
  `The chapter starts with the structure of the project and the commands to run it. Then, as an extended example, it explains <b>step by step how the login page is created with code and how it looks</b>. The same method is used for the remaining screens, and finally the supporting files (database schema, business logic, security and server actions) are listed.`
)}

${H2("7.1", "Project structure and how to run")}
${code(`payroll-management-system/
├── .env                          DATABASE_URL=postgresql://...
├── package.json                  scripts and dependencies
├── drizzle.config.json           Drizzle Kit configuration
├── next.config.ts                Next.js configuration
├── src/
│   ├── db/
│   │   ├── index.ts              database connection (pg Pool + Drizzle)
│   │   └── schema.ts             table definitions (users, departments, ...)
│   ├── lib/
│   │   ├── auth.ts               password hashing, session cookie, requireUser()
│   │   ├── payroll.ts            calculateSalary(), MONTHS, money()
│   │   └── seed.ts               default admin and demo data
│   └── app/
│       ├── layout.tsx            root layout (html, body)
│       ├── globals.css           Tailwind import
│       ├── page.tsx              home / landing page
│       ├── actions.ts            server actions (login, add employee, payroll ...)
│       ├── login/
│       │   ├── page.tsx          login page (server component)
│       │   └── LoginForm.tsx     login form (client component)
│       └── (app)/                protected area, layout checks the session
│           ├── layout.tsx        sidebar navigation + logout
│           ├── dashboard/page.tsx
│           ├── employees/page.tsx, employees/new/{page,EmployeeForm}.tsx
│           ├── departments/page.tsx, DepartmentForm.tsx
│           ├── attendance/page.tsx
│           └── payroll/page.tsx, payroll/[id]/{page,PrintButton}.tsx`)}
${ps(`To install and run the system on a computer that has Node.js and PostgreSQL:`)}
${code(`# 1. install dependencies
npm install

# 2. create the database tables from src/db/schema.ts
npx drizzle-kit push

# 3. start in development mode
npm run dev          # open http://localhost:3000

# 4. or build and run in production mode
npm run build
npm run start`)}
${ps(
  `On the first login attempt the function <code>ensureSeed()</code> creates the administrator account (<b>admin / admin123</b>), five departments and eight demo employees, so the system can be tried immediately. The home page of the application is shown below; it links to the system, to this report in PDF form and to the online version of the report.`
)}
${shot("01-home", "Home page of the application (src/app/page.tsx)")}

${H2("7.2", "Creating the login page: code and interface")}
${ps(
  `The login page is the first screen that a user sees and it protects every other screen, so it is explained in detail. The following seven steps show how the page was created, which code was written in each step, and what appears on the screen. The page is built in two files: <code>page.tsx</code>, a <i>server component</i> that draws the card and the headings, and <code>LoginForm.tsx</code>, a <i>client component</i> that holds the interactive form.`
)}

${H3("Step 1", "Store users in the database")}
${ps(
  `A login needs a place to keep the accounts. The <code>users</code> table is defined with Drizzle ORM in <code>src/db/schema.ts</code>. The column <code>username</code> is unique so two people cannot have the same login, and <code>password_hash</code> keeps only the hash of the password, never the password itself. Running <code>npx drizzle-kit push</code> creates this table in PostgreSQL.`
)}
${between(F.schema, "export const users", "});", "users table")}

${H3("Step 2", "Hash and verify passwords")}
${ps(
  `Two helper functions are written in <code>src/lib/auth.ts</code>. <code>hashPassword</code> creates a random 16 byte salt and runs the scrypt key derivation function; it returns the text <code>salt:hash</code> which is stored in the database. <code>verifyPassword</code> repeats the calculation with the stored salt for the password typed at login and compares the results with <code>timingSafeEqual</code>, which takes the same time whether the first or the last byte differs and so prevents timing attacks.`
)}
${between(F.auth, "export function hashPassword", "return attempt.length", "password hashing", 1)}

${H3("Step 3", "Create the login form (client component)")}
${ps(
  `The form is a client component because it reacts to user actions. It starts with <code>"use client"</code>. The React hook <code>useActionState</code> connects the form to the server action <code>loginAction</code>: it gives back the latest result of the action (<code>state</code>), a function to run the action (<code>action</code>) and a flag that is true while the server is working (<code>pending</code>). The form is submitted in <code>onSubmit</code> inside <code>startTransition</code>, so that the typed values are not erased when the server returns an error.`
)}
${codeFile(F.loginForm, "login form component")}

${H3("Step 4", "Create the page that holds the form (server component)")}
${ps(
  `The file <code>src/app/login/page.tsx</code> makes the route <code>/login</code>. Because it runs on the server it can call <code>getUser()</code> and redirect a user who is already logged in straight to the dashboard. The returned JSX draws the full-screen gradient background, the white card, the logo, the headings and the demo hint, and places <code>&lt;LoginForm /&gt;</code> inside the card.`
)}
${codeFile(F.loginPage, "login page")}

${H3("Step 5", "How the code looks on the screen")}
${ps(
  `The screenshot below is the result of the two files above. The numbered red circles mark the parts of the screen, and the table after the figure tells which line of code created each part. The styling is done with Tailwind CSS utility classes: every word in <code>className</code> is one CSS rule, for example <code>rounded-2xl</code> means &ldquo;large rounded corners&rdquo; and <code>bg-white</code> means &ldquo;white background&rdquo;.`
)}
${annotated("02-login-empty", "Login page as it looks in the browser, with callouts that match the table below", [
  [1, 32.5, 18], [2, 47, 25.3], [3, 37.7, 34], [4, 33.2, 50.7], [5, 33.2, 62], [6, 33.2, 70], [7, 41, 76.8],
])}
${table(
  "Mapping between code and what appears on the screen",
  ["No.", "Code (file and element)", "What it creates on the screen"],
  [
    ["1", "<code>page.tsx</code>: <code>&lt;div className=&quot;w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl&quot;&gt;</code>", "The white card, at most 28rem wide, with rounded corners, inner padding of 2rem and a large shadow"],
    ["2", "<code>page.tsx</code>: <code>&lt;div className=&quot;... h-12 w-12 rounded-xl bg-indigo-600 ...&quot;&gt;P&lt;/div&gt;</code>", "The square indigo logo with the letter P, 3rem x 3rem"],
    ["3", "<code>page.tsx</code>: <code>&lt;h1 className=&quot;text-2xl font-bold ...&quot;&gt;</code> and the <code>&lt;p&gt;</code> below it", "The heading &ldquo;Payroll Management System&rdquo; and the grey sub-heading"],
    ["4", "<code>LoginForm.tsx</code>: <code>&lt;label htmlFor=&quot;username&quot;&gt;</code> and <code>&lt;input id=&quot;username&quot; name=&quot;username&quot; placeholder=...&gt;</code>", "The Username label and text box; the placeholder text is shown in grey until the user types"],
    ["5", "<code>LoginForm.tsx</code>: <code>&lt;input id=&quot;password&quot; type=&quot;password&quot;&gt;</code>", "The Password box; <code>type=&quot;password&quot;</code> shows dots instead of letters"],
    ["6", "<code>LoginForm.tsx</code>: <code>&lt;button type=&quot;submit&quot; className=&quot;w-full rounded-lg bg-indigo-600 ...&quot;&gt;</code>", "The full-width indigo Sign In button; it turns darker on mouse over (<code>hover:bg-indigo-700</code>) and shows &ldquo;Signing in...&rdquo; while waiting"],
    ["7", "<code>page.tsx</code>: <code>&lt;p className=&quot;mt-6 text-center text-xs text-slate-400&quot;&gt;Demo login ...</code>", "The small grey hint with the demo user name and password"],
    ["&mdash;", "<code>&lt;main className=&quot;flex min-h-screen items-center justify-center bg-gradient-to-br from-indigo-600 via-indigo-700 to-slate-900&quot;&gt;</code>", "The full-height page with the diagonal indigo-to-dark gradient, centring the card horizontally and vertically"],
  ],
  { widths: ["7%", "49%", "44%"], cls: "small" }
)}

${H3("Step 6", "Write the server action that checks the login")}
${ps(
  `When the Sign In button is pressed, the browser sends the form to the server, where <code>loginAction</code> (in <code>src/app/actions.ts</code>) runs. It reads the two fields, rejects empty values, makes sure that the demo data exists, looks for the user, and compares the password. If anything is wrong it returns an error message, which <code>LoginForm</code> displays in the red box. If everything is right, <code>createSession</code> stores a signed cookie and <code>redirect</code> sends the browser to the dashboard.`
)}
${between(F.actions, "export async function loginAction", 'redirect("/dashboard")', "login server action", 1)}
${between(F.auth, "export async function createSession", "maxAge", "creating the session cookie", 2)}
${ps(
  `The two screenshots below show the form while it is being used. In the first, a wrong password was submitted: the red message appears below the password field because <code>state?.error</code> is now set, and the typed user name is still in the box. In the second, the correct values have been typed; the password is hidden by dots.`
)}
${shot("03-login-error", "Login page after a wrong password: the red error box is created by {state?.error && ...}")}
${shot("04-login-filled", "Login page with the correct user name and password typed in, before pressing Sign In")}

${H3("Step 7", "Protect all the other pages")}
${ps(
  `The last step makes the login meaningful: pages must refuse visitors who have not logged in. The function <code>requireUser</code> reads the cookie, checks the signature, loads the user from the database and redirects to <code>/login</code> if anything fails. It is called once in the layout of the <code>(app)</code> route group, so every page inside the group &mdash; dashboard, employees, departments, attendance and payroll &mdash; is protected automatically. The same function is called at the start of every server action that changes data, because a server action can also be called directly.`
)}
${between(F.auth, "export async function getUser", "return user ?? null;", "reading the session", 1)}
${between(F.auth, "export async function requireUser", "return user;", "route protection", 1)}
${between(F.actions, "export async function logoutAction", "redirect", "logout", 1)}
${ps(
  `After a successful login the user sees the dashboard, described in Section 7.4. The default administrator account is created by <code>ensureSeed()</code>, which stores the password only as a hash:`
)}
${between(F.seed, "await db.insert(users)", 'role: "admin"', "creating the administrator", 2)}

${H2("7.3", "Layout of the protected area")}
${ps(
  `Every screen after login shares one layout: a dark sidebar on the left with the navigation links, the name of the logged in user and a Logout button, and a content area on the right. The layout is written once in <code>src/app/(app)/layout.tsx</code>, and Next.js wraps each page in it. The call to <code>requireUser()</code> at its top is what protects the whole area. The sidebar is hidden on small screens, where a row of rounded links is shown instead (<code>hidden md:flex</code> and <code>md:hidden</code>).`
)}
${codeFile(F.layout, "sidebar layout and route protection")}

${H2("7.4", "Dashboard")}
${ps(
  `The dashboard is the landing page after login. It runs several SQL queries through Drizzle: the number of active employees, the number of departments, the latest month for which payroll exists and the totals of that month. Four coloured cards show the figures; two panels below show the headcount per department as horizontal bars (the width of each bar is calculated from the count) and the six highest net salaries. The first screenshot shows the dashboard immediately after the first login, when no payroll has yet been generated; the second shows it after the payroll of the month has been generated.`
)}
${shot("05-dashboard-empty", "Dashboard before any payroll is generated (note the zero payroll cards)")}
${shot("17-dashboard", "Dashboard after payroll generation: gross payroll, net payroll and the top net salaries")}
${codeFile(F.dash, "dashboard page")}

${H2("7.5", "Employees")}
${H3("", "Employee list")}
${ps(
  `The list page reads all employees joined with their department name and shows them in a table. Each row contains two small forms whose action is a server action: <b>Deactivate / Activate</b> toggles the status and <b>Delete</b> removes the record. The green badge is created by the conditional class in <code>className</code>, which selects green for &lsquo;active&rsquo; and grey for any other status. When the page is opened with <code>?added=EMP009</code> a green success message is displayed.`
)}
${shot("06-employees", "Employee list with department, basic salary, status and action buttons")}
${codeFile(F.emps, "employee list page")}
${H3("", "Add employee form")}
${ps(
  `The form page has two files. <code>new/page.tsx</code> (server) reads the departments for the drop-down list, and <code>EmployeeForm.tsx</code> (client) draws the fields in a two column grid (<code>grid sm:grid-cols-2</code>) and shows the validation message. The first screenshot shows the empty form, the second shows the red message that appears when the form is saved without data, the third shows a filled form and the fourth shows the list after saving, with the success message and the new employee code.`
)}
${shot("07-employee-form-empty", "Add Employee form (empty)")}
${shot("08-employee-form-error", "Validation message after pressing Save Employee with empty fields")}
${shot("09-employee-form-filled", "Add Employee form filled with the details of a new employee")}
${shot("10-employee-added", "Employee list after saving: success message and the generated code EMP009")}
${codeFile(F.newEmp, "page that loads departments")}
${codeFile(F.empForm, "employee form component")}

${H2("7.6", "Departments")}
${ps(
  `The department page shows a table with the number of employees and the total basic pay of each department, produced by one SQL query with a <code>LEFT JOIN</code> and <code>GROUP BY</code>. Next to the table is the small form for adding a department; its messages (success in green, error in red) come from the state returned by the server action.`
)}
${shot("11-departments", "Departments page with headcount, basic pay total and the Add Department form")}
${codeFile(F.depts, "departments page")}
${codeFile(F.deptForm, "add department form")}

${H2("7.7", "Attendance")}
${ps(
  `On the attendance page a GET form with a month drop-down and a year box loads the sheet of a period (the values travel in the URL as <code>?month=12&year=2026</code>, so the page can be bookmarked). The second form lists every active employee with a number box named <code>present_&lt;id&gt;</code>. The first screenshot shows the sheet with two employees changed to fewer days; the second shows the message after saving.`
)}
${shot("12-attendance", "Attendance sheet for the month: the third and fifth employees have fewer days present")}
${shot("13-attendance-saved", "Attendance saved confirmation")}
${codeFile(F.att, "attendance page")}

${H2("7.8", "Payroll and payslip")}
${ps(
  `The payroll page selects a month and shows the payroll register. Before generation the table shows a friendly message; after the <b>Generate Payroll</b> button is pressed, the server action calculates the salary of every active employee and the register is filled. The last row shows the total net payable. The word <b>Open</b> in each row links to the payslip.`
)}
${shot("14-payroll-empty", "Payroll page before generation")}
${shot("15-payroll-generated", "Payroll register after generation, with gross, deductions, net pay and total")}
${codeFile(F.pay, "payroll register page")}
${ps(
  `The payslip page shows one employee&rsquo;s salary for one month: personal details at the top, earnings on the left, deductions on the right and the net pay highlighted at the bottom. The <b>Print Payslip</b> button is a small client component that calls <code>window.print()</code>; the buttons are hidden in print by the class <code>print:hidden</code>. The figures in this screenshot are the same as the worked example in Section 3.4 (employee with 22 days present out of 26).`
)}
${shot("16-payslip", "Payslip of employee EMP003 for the month (net pay Rs. 53,310)")}
${codeFile(F.slip, "payslip page")}
${codeFile(F.print, "print button component")}

${H2("7.9", "Home page")}
${ps(`The home page (shown in Section 7.1) is a static page with a short description and three buttons.`)}
${codeFile(F.home, "home page")}

${H2("7.10", "Database connection and schema")}
${ps(
  `The connection file creates a PostgreSQL pool from the <code>DATABASE_URL</code> setting and wraps it with Drizzle. The pool is stored on <code>globalThis</code> during development so that hot reloading does not open a new pool every time. The schema file defines the five tables with their keys and constraints, as described in the data dictionary of Chapter 6.`
)}
${codeFile(F.dbindex, "database connection")}
${codeFile(F.schema, "table definitions")}

${H2("7.11", "Business logic: salary calculation")}
${ps(
  `This file contains the rules that decide how much each employee is paid. It is a <i>pure function</i>: the same input always gives the same output and it does not touch the database, which makes it easy to test and to change when the policy changes.`
)}
${codeFile(F.payroll, "salary rules")}

${H2("7.12", "Security library")}
${codeFile(F.auth, "password hashing, session and route protection")}

${H2("7.13", "Demo data")}
${codeFile(F.seed, "first-run seed")}

${H2("7.14", "Server actions")}
${ps(
  `All operations that change data are written as server actions in one file. Every action except <code>loginAction</code> starts with <code>await requireUser()</code>. The actions validate the input, run Drizzle queries, call <code>revalidatePath</code> so that the pages show fresh data and finally redirect or return a message.`
)}
${codeFile(F.actions, "all server actions")}
${require("./extra.cjs").ch7guide()}
`;
