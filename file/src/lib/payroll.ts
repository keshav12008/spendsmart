export type SalaryInput = {
  basic: number;
  allowances: number;
  workingDays: number;
  daysPresent: number;
};

export type SalaryBreakup = {
  basic: number;
  hra: number;
  da: number;
  allowances: number;
  gross: number;
  pf: number;
  professionalTax: number;
  incomeTax: number;
  absentDeduction: number;
  totalDeductions: number;
  netPay: number;
};

/**
 * Salary rules used by the Payroll Management System
 *  HRA  = 20% of basic          DA = 10% of basic
 *  PF   = 12% of basic          Professional tax = Rs. 200 per month
 *  Income tax = 5% of gross when gross is above Rs. 50,000
 *  Absent deduction = (gross / working days) x days absent
 */
export function calculateSalary(input: SalaryInput): SalaryBreakup {
  const { basic, allowances, workingDays, daysPresent } = input;
  const hra = Math.round(basic * 0.2);
  const da = Math.round(basic * 0.1);
  const gross = basic + hra + da + allowances;
  const pf = Math.round(basic * 0.12);
  const professionalTax = 200;
  const incomeTax = gross > 50000 ? Math.round(gross * 0.05) : 0;
  const daysAbsent = Math.max(0, workingDays - daysPresent);
  const absentDeduction =
    workingDays > 0 ? Math.round((gross / workingDays) * daysAbsent) : 0;
  const totalDeductions = pf + professionalTax + incomeTax + absentDeduction;
  return {
    basic,
    hra,
    da,
    allowances,
    gross,
    pf,
    professionalTax,
    incomeTax,
    absentDeduction,
    totalDeductions,
    netPay: gross - totalDeductions,
  };
}

export const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

export function money(n: number): string {
  return "Rs. " + n.toLocaleString("en-IN");
}
