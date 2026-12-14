const h = require("../lib/helpers.cjs");
const { H1, H2, H3, ps, ul, ol, table, figure, svgWrap, box, arrow, label, ext, proc, store } = h;

function context() {
  const inner =
    ext(20, 150, 130, 80, "Administrator\n(HR / Accounts)") +
    ext(500, 50, 120, 70, "Employee") +
    ext(500, 280, 120, 70, "Management") +
    proc(335, 190, 78, "0\nPayroll\nManagement\nSystem") +
    arrow([[150, 170], [260, 170]], "Login details,\nemployee, department\n& attendance data", 205, 118) +
    arrow([[262, 214], [150, 214]], "Dashboard, payroll register,\nconfirmations", 205, 240) +
    arrow([[392, 138], [500, 90]], "Payslip", 470, 100) +
    arrow([[392, 244], [500, 305]], "Payroll summary\nreports", 470, 292);
  return svgWrap(640, 400, inner);
}

function level1() {
  const ys = [70, 190, 310, 430, 550];
  const names = [
    "1.0\nAuthenticate\nUser",
    "2.0\nManage\nDepartments",
    "3.0\nManage\nEmployees",
    "4.0\nRecord\nAttendance",
    "5.0\nGenerate\nPayroll",
  ];
  const stores = [
    ["D1", "Users"],
    ["D2", "Departments"],
    ["D3", "Employees"],
    ["D4", "Attendance"],
    ["D5", "Payroll"],
  ];
  const flows = ["credentials", "department data", "employee data", "days present", "salary rows"];
  let inner = ext(10, 250, 110, 80, "Administrator");
  ys.forEach((y, i) => {
    inner += proc(270, y, 48, names[i]);
    inner += store(600, y - 20, 170, 40, stores[i][0], stores[i][1]);
    inner += arrow([[318, y], [600, y]], flows[i], 460, y - 8, i === 0);
    inner += arrow([[120, 290], [170, 290], [170, y], [222 + (i === 2 ? 0 : 0), y]], i === 0 ? "requests /\nform data" : "", 160, y - 14, true);
  });
  inner += proc(270, 670, 48, "6.0\nDashboard &\nPayslips");
  inner += arrow([[120, 290], [170, 290], [170, 670], [222, 670]], "", 0, 0, true);
  // D3 and D4 feed payroll
  inner += arrow([[600, 440], [560, 440], [560, 578], [316, 578]], "attendance", 510, 592);
  inner += arrow([[600, 322], [530, 322], [530, 560], [318, 560]], "salary structure", 470, 540);
  // payslip from D5
  inner += arrow([[690, 570], [690, 670], [318, 670]], "payroll rows and employee details", 520, 660);
  inner += arrow([[222, 700], [40, 700], [40, 330]], "payslip, dashboard", 120, 716);
  return svgWrap(800, 740, inner);
}

function level2Open() {
  const inner =
    ext(10, 170, 100, 70, "Administrator") +
    store(290, 20, 190, 36, "D2", "Departments") +
    proc(230, 205, 50, "3.1\nEnter\nEmployee\nDetails") +
    proc(400, 205, 50, "3.2\nValidate\nFields") +
    proc(570, 205, 50, "3.3\nGenerate\nEmployee Code") +
    proc(570, 360, 50, "3.4\nSave\nRecord") +
    store(650, 340, 150, 40, "D3", "Employees") +
    arrow([[110, 205], [180, 205]], "employee\ndetails", 145, 180) +
    arrow([[330, 56], [330, 100], [236, 156]], "department list", 400, 90) +
    arrow([[280, 205], [350, 205]], "form data", 315, 195) +
    arrow([[450, 205], [520, 205]], "valid data", 485, 195) +
    arrow([[570, 255], [570, 310]], "new code +\ndata", 612, 280) +
    arrow([[620, 360], [650, 360]]) +
    arrow([[400, 255], [400, 320], [40, 320], [40, 240]], "validation error messages", 220, 312) +
    arrow([[520, 382], [95, 382], [95, 240]], "record saved confirmation", 300, 376);
  return svgWrap(800, 410, inner);
}

function level2Admission() {
  const inner =
    ext(10, 95, 100, 70, "Administrator") +
    store(150, 8, 130, 34, "D1", "Users") +
    store(305, 8, 130, 34, "D2", "Departments") +
    store(615, 400, 150, 34, "D3", "Employees") +
    proc(210, 135, 48, "1\nVerify\nSession") +
    proc(370, 135, 48, "2\nSelect\nDepartment") +
    proc(530, 135, 48, "3\nEnter Personal\nDetails") +
    proc(690, 135, 48, "4\nDefine Salary\nStructure") +
    proc(690, 300, 48, "5\nGenerate Code\n& Save") +
    proc(370, 300, 48, "6\nConfirm\nRegistration") +
    arrow([[110, 135], [162, 135]], "add request", 136, 120) +
    arrow([[215, 42], [215, 87]], "user record", 255, 66) +
    arrow([[370, 42], [370, 87]], "department list", 410, 66) +
    arrow([[258, 135], [322, 135]], "authorised", 290, 125) +
    arrow([[418, 135], [482, 135]], "dept. id", 450, 125) +
    arrow([[578, 135], [642, 135]], "personal data", 610, 125) +
    arrow([[85, 95], [85, 70], [530, 70], [530, 87]], "name, e-mail, phone, designation, joining date", 330, 80) +
    arrow([[85, 70], [690, 70], [690, 87]]) +
    arrow([[690, 183], [690, 252]], "basic salary,\nallowances", 745, 215) +
    arrow([[690, 348], [690, 400]], "new employee row", 735, 380) +
    arrow([[642, 300], [418, 300]], "employee code", 530, 290) +
    arrow([[322, 300], [60, 300], [60, 165]], "confirmation message", 190, 292);
  return svgWrap(800, 450, inner);
}

module.exports = () => `
${H1("5.", "System Development Cycle")}
${ps(
  `The System Development Life Cycle (SDLC) is the structured sequence of phases through which a software system passes from the first idea to its retirement. Following an SDLC gives the project a clear plan, makes the work measurable and ensures that important activities such as analysis and testing are not skipped. The Payroll Management System was developed with the <b>iterative waterfall model</b>: the phases are performed in order, but it is possible to return to an earlier phase when a defect or a change in requirements is discovered.`
)}
${table(
  "Phases of the development cycle applied to the project",
  ["Phase", "Activities performed", "Output"],
  [
    ["Planning", "Problem definition, objectives, feasibility, schedule", "Project proposal, feasibility report"],
    ["Analysis", "Fact finding, requirement gathering, use cases", "Functional requirements (Section 4.4)"],
    ["Design", "DFDs, ER diagram, data dictionary, module design, screen layout", "Design documents (Chapters 5 and 6)"],
    ["Coding", "Implementation in TypeScript, SQL schema by Drizzle ORM", "Source code (Chapter 7)"],
    ["Testing", "Unit, integration, system and acceptance tests", "Test cases and results (Section 4.3)"],
    ["Deployment & maintenance", "Production build, database set-up, user demonstration", "Running system, user guidance"],
  ],
  { widths: ["22%", "46%", "32%"] }
)}
${require("./extra.cjs").ch5models()}
${ps(
  `<b>Why the iterative waterfall model?</b> The requirements of a payroll system are well understood and stable (salary rules do not change every week), which makes a phase-by-phase model suitable. At the same time, feedback from users during the prototype stage was needed, so the model allowed returning from testing to design when problems were found &mdash; for example, when the login form behaviour had to be changed.`,
  `<b>Data flow diagrams.</b> The design of the system is described in this chapter with data flow diagrams (DFDs). A DFD shows how data moves through the system: where it comes from, which processes transform it, where it is stored and where it goes. It does not show the order or timing of events, which is the work of a flow chart. The four basic symbols are listed below, and they are used in the same way in all the diagrams that follow.`
)}
${table(
  "Symbols used in data flow diagrams",
  ["Symbol", "Name", "Meaning"],
  [
    ["Yellow rectangle", "External entity", "A person or system outside the system that supplies or receives data (for example, the Administrator)"],
    ["Green circle", "Process", "An activity that transforms incoming data into outgoing data; numbered 1.0, 2.0 &hellip;"],
    ["Open rectangle with ID", "Data store", "A place where data is kept, here a PostgreSQL table (D1, D2 &hellip;)"],
    ["Arrow", "Data flow", "Movement of data between the other symbols, labelled with the name of the data"],
  ],
  { widths: ["22%", "20%", "58%"] }
)}
${ps(
  `<b>Rules followed.</b> (1) Data cannot flow directly between two external entities. (2) Data cannot flow directly between two data stores; a process must be in between. (3) Every process must have at least one input and one output. (4) Each lower level diagram must be consistent with the diagram above it, that is, the inputs and outputs of a parent process must be the same as those of the child diagram. The DFDs are presented from the most general to the most detailed.`
)}

${H2("5.1", "Context Level DFD")}
${ps(
  `The context level DFD (also called Level 0 DFD) shows the whole system as a single process and displays only its interaction with the outside world. It defines the boundary of the system. There are three external entities: the <b>Administrator</b>, who operates the system; the <b>Employee</b>, who receives a payslip; and the <b>Management</b>, who receives the payroll summary and dashboard figures.`
)}
${figure(context(), "Context level DFD (Level 0) of the Payroll Management System")}
${ps(
  `<b>Data flows in the context diagram.</b> The administrator supplies login details, department data, employee data and monthly attendance to the system. In return the system gives the dashboard, the payroll register and confirmation messages. The system produces a payslip for each employee and payroll summary reports for the management. Everything inside the circle is explained in the next diagram.`
)}

${H3("", "Level 1 DFD")}
${ps(
  `The Level 1 DFD opens the single process of the context diagram into the five main processes and one output process. Each process is connected to the data store(s) that it uses. The numbering (1.0 to 6.0) is carried forward to the lower level diagrams: for example, process 3.0 <i>Manage Employees</i> is expanded in Section 5.2 into processes 3.1 to 3.4.`
)}
${figure(level1(), "Level 1 DFD showing the main processes and data stores")}
${table(
  "Processes and data stores of the Level 1 DFD",
  ["ID", "Name", "Description", "Data store used"],
  [
    ["1.0", "Authenticate User", "Verifies credentials and creates the session", "D1 Users"],
    ["2.0", "Manage Departments", "Adds and lists departments", "D2 Departments"],
    ["3.0", "Manage Employees", "Registers employees, changes status, deletes", "D3 Employees, D2 Departments"],
    ["4.0", "Record Attendance", "Stores days present for the month", "D4 Attendance, D3 Employees"],
    ["5.0", "Generate Payroll", "Calculates salary and stores results", "D3, D4 (read), D5 Payroll (write)"],
    ["6.0", "Dashboard & Payslips", "Presents summaries and payslips", "D5 Payroll, D3 Employees"],
  ],
  { widths: ["8%", "22%", "42%", "28%"] }
)}

${require("./extra.cjs").ch5specs()}

${H2("5.2", "DFD for opening an employee record")}
${ps(
  `Opening an employee record is the activity of creating a new row in the employee master file. It is the Level 2 expansion of process 3.0. The administrator enters the details of the employee into the form (process 3.1). The list of departments is read from data store D2 so that the user can choose the department. In process 3.2 the system validates the data: the name, e-mail, designation and joining date must be present, the e-mail must be in a valid format, a department must be chosen and the basic salary must be a positive number. If validation fails, error messages are returned to the administrator and the typed values remain on the screen. If validation succeeds, process 3.3 generates the next employee code (for example EMP009) from the highest employee id, and process 3.4 inserts the row into data store D3.`
)}
${figure(level2Open(), "Level 2 DFD: opening an employee record (expansion of process 3.0)")}
${ps(
  `<b>Consistency check.</b> The input of the Level 2 diagram is <i>employee details</i> from the administrator and <i>department list</i> from D2; the outputs are the <i>new employee row</i> to D3 and a <i>confirmation or error message</i> to the administrator. These match the inputs and outputs of process 3.0 in the Level 1 diagram.`
)}

${H2("5.3", "DFD for admission of a new employee")}
${ps(
  `The admission of a new employee is the complete business activity, from the moment the HR officer decides to add the person to the system until a confirmation is shown. It differs from opening a record because it also includes the verification of the session and the definition of the salary structure, which determines how the employee will be paid in every future payroll run.`,
  `The administrator&rsquo;s request is first checked in process 1 (the session cookie is verified against data store D1). In process 2 a department is selected from D2. In process 3 the personal details are entered, and in process 4 the basic salary and fixed allowances are defined. In process 5 the system generates the employee code and writes the record to D3. Finally process 6 shows the confirmation message and the updated employee list to the administrator.`
)}
${figure(level2Admission(), "DFD for admission of a new employee")}
${ps(
  `<b>Effect on payroll.</b> Once the employee has been admitted, with the status <i>active</i>, he or she is automatically included in the attendance sheet and in every payroll that is generated afterwards. No other action is required, which shows the benefit of keeping all the data in a central database.`
)}
`;
