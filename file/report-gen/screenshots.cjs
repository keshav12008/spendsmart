// Captures real screenshots of the running Payroll Management System.
// Usage: node report-gen/screenshots.cjs http://localhost:3100
// Requires playwright (installed outside the project, in /tmp/pw).
const path = require("path");
const fs = require("fs");
const { chromium } = require(process.env.PLAYWRIGHT_PATH || "/tmp/pw/node_modules/playwright");

const base = process.argv[2] || "http://localhost:3100";
const out = path.join(__dirname, "..", "public", "report", "screens");
fs.mkdirSync(out, { recursive: true });

(async () => {
  const browser = await chromium.launch({ args: ["--no-sandbox"] });
  const ctx = await browser.newContext({ viewport: { width: 1280, height: 760 } });
  const page = await ctx.newPage();
  const shot = async (name, opts = {}) => {
    await page.waitForTimeout(400);
    await page.screenshot({ path: path.join(out, name + ".png"), ...opts });
    console.log("saved", name);
  };

  await page.goto(base + "/");
  await shot("01-home");

  await page.goto(base + "/login");
  await shot("02-login-empty");

  await page.fill("#username", "admin");
  await page.fill("#password", "wrong-password");
  await page.click("button[type=submit]");
  await page.waitForSelector("[role=alert]");
  await shot("03-login-error");

  await page.fill("#password", "admin123");
  await shot("04-login-filled");
  await page.click("button[type=submit]");
  await page.waitForURL("**/dashboard");
  await shot("05-dashboard-empty");

  await page.goto(base + "/employees");
  await shot("06-employees");

  await page.goto(base + "/employees/new");
  await shot("07-employee-form-empty");
  await page.click("button:has-text('Save Employee')");
  await page.waitForSelector("[role=alert]");
  await shot("08-employee-form-error");
  await page.fill("input[name=name]", "Riya Patel");
  await page.fill("input[name=email]", "riya@example.com");
  await page.fill("input[name=phone]", "9810011009");
  await page.fill("input[name=designation]", "Business Analyst");
  const deptOption = await page.$eval("select[name=departmentId] option:nth-child(4)", (o) => o.value);
  await page.selectOption("select[name=departmentId]", deptOption);
  await page.fill("input[name=joinDate]", "2024-03-11");
  await page.fill("input[name=basicSalary]", "36000");
  await page.fill("input[name=allowances]", "2500");
  await shot("09-employee-form-filled");
  await page.click("button:has-text('Save Employee')");
  await page.waitForURL("**/employees?added=*");
  await shot("10-employee-added");

  await page.goto(base + "/departments");
  await shot("11-departments");

  await page.goto(base + "/attendance");
  const present = await page.$$("input[name^=present_]");
  if (present[2]) await present[2].fill("22");
  if (present[4]) await present[4].fill("24");
  await shot("12-attendance");
  await page.click("button:has-text('Save Attendance')");
  await page.waitForURL("**/attendance?*saved=1");
  await shot("13-attendance-saved");

  await page.goto(base + "/payroll");
  await shot("14-payroll-empty");
  await page.click("button:has-text('Generate Payroll')");
  await page.waitForURL("**/payroll?*generated=1");
  await shot("15-payroll-generated");

  await page.click("table tbody tr:nth-child(3) a");
  await page.waitForSelector("article");
  await shot("16-payslip");

  await page.goto(base + "/dashboard");
  await shot("17-dashboard");

  await browser.close();
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
