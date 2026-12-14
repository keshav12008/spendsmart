"use client";

import React, { useState } from "react";
import { 
  Users, DollarSign, Clock, TrendingUp, Plus, Download, Printer, 
  CheckCircle, Calendar, Building, UserPlus, FileText, ArrowRight, ShieldCheck, RefreshCw 
} from "lucide-react";

interface EmployeeItem {
  id: string;
  name: string;
  email: string;
  dept: string;
  designation: string;
  basic: number;
  hra: number;
  da: number;
  allowances: number;
  pf: number;
  tax: number;
  status: string;
}

export const LivePayrollApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"dashboard" | "employees" | "attendance" | "payroll" | "payslip">("dashboard");
  const [selectedEmpForPayslip, setSelectedEmpForPayslip] = useState<string>("EMP-2026-101");
  const [employees, setEmployees] = useState<EmployeeItem[]>([
    { id: "EMP-2026-101", name: "Alex Johnson", email: "alex.j@enterprise.org", dept: "Engineering", designation: "Lead Systems Engineer", basic: 6500, hra: 2600, da: 975, allowances: 850, pf: 780, tax: 1092, status: "Active" },
    { id: "EMP-2026-102", name: "Dr. Sarah Mitchell", email: "sarah.m@enterprise.org", dept: "R&D", designation: "Principal Scientist", basic: 7500, hra: 3000, da: 1125, allowances: 1200, pf: 900, tax: 1282, status: "Active" },
    { id: "EMP-2026-103", name: "Elena Rostova", email: "elena.r@enterprise.org", dept: "Human Resources", designation: "HR Operations Lead", basic: 5200, hra: 2080, da: 780, allowances: 600, pf: 624, tax: 866, status: "Active" },
    { id: "EMP-2026-104", name: "Marcus Vance", email: "marcus.v@enterprise.org", dept: "Finance & Accounts", designation: "Senior Financial Analyst", basic: 4800, hra: 1920, da: 720, allowances: 500, pf: 576, tax: 794, status: "Active" },
  ]);

  const [newEmp, setNewEmp] = useState({
    name: "Clara Oswald",
    email: "clara.o@enterprise.org",
    dept: "Engineering",
    designation: "UI/UX Systems Architect",
    basic: 5800,
  });

  const [payrollStatus, setPayrollStatus] = useState<"pending" | "processing" | "disbursed">("disbursed");

  const totalGross = employees.reduce((sum, e) => sum + e.basic + e.hra + e.da + e.allowances, 0);
  const totalDeductions = employees.reduce((sum, e) => sum + e.pf + e.tax, 0);
  const totalNet = totalGross - totalDeductions;

  const handleAddEmployee = (e: React.FormEvent) => {
    e.preventDefault();
    const basic = Number(newEmp.basic) || 0;
    const hra = basic * 0.4;
    const da = basic * 0.15;
    const allowances = 650;
    const pf = basic * 0.12;
    const gross = basic + hra + da + allowances;
    const tax = gross * 0.1;

    const newRec: EmployeeItem = {
      id: `EMP-2026-${Math.floor(105 + employees.length)}`,
      name: newEmp.name,
      email: newEmp.email,
      dept: newEmp.dept,
      designation: newEmp.designation,
      basic,
      hra,
      da,
      allowances,
      pf,
      tax,
      status: "Active",
    };

    setEmployees([...employees, newRec]);
    alert(`Enrolled employee: ${newEmp.name} (${newRec.id}) successfully!`);
    setActiveTab("employees");
  };

  const handleRunBatchPayroll = () => {
    setPayrollStatus("processing");
    setTimeout(() => {
      setPayrollStatus("disbursed");
      alert("Batch Payroll executed for May 2026! All salaries calculated and disbursed.");
    }, 700);
  };

  const currentPayslipEmp = employees.find((e) => e.id === selectedEmpForPayslip) || employees[0];
  const empGross = currentPayslipEmp.basic + currentPayslipEmp.hra + currentPayslipEmp.da + currentPayslipEmp.allowances;
  const empDeductions = currentPayslipEmp.pf + currentPayslipEmp.tax;
  const empNet = empGross - empDeductions;

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Top App Header */}
      <div className="bg-slate-900 text-white p-4 px-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center font-bold text-white shadow-md">
            PMS
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-sm font-bold text-white">Live Payroll Management System</h2>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Connected DB
              </span>
            </div>
            <p className="text-xs text-slate-400">Interactive Fullstack Demo Application</p>
          </div>
        </div>

        {/* Tab switcher */}
        <div className="flex items-center bg-slate-800 p-1 rounded-xl text-xs gap-1 overflow-x-auto">
          {(["dashboard", "employees", "attendance", "payroll", "payslip"] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 rounded-lg capitalize font-medium transition ${
                activeTab === tab
                  ? "bg-indigo-600 text-white font-bold shadow-sm"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {tab === "payslip" ? "Salary Payslip" : tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main Workspace Body */}
      <div className="p-6">
        {/* 1. DASHBOARD TAB */}
        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-base font-bold text-slate-900">Executive Dashboard & Analytics</h3>
                <p className="text-xs text-slate-500">Cycle Period: May 2026 | Active Workforce Metrics</p>
              </div>
              <button
                onClick={handleRunBatchPayroll}
                className="px-3.5 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold flex items-center gap-2 shadow-sm cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Execute May Cycle
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="flex justify-between text-slate-500 text-xs">Active Staff <Users className="w-4 h-4 text-blue-600" /></div>
                <div className="text-2xl font-bold text-slate-900 mt-2">{employees.length} Members</div>
                <div className="text-[11px] text-emerald-600 font-medium mt-1">100% active standing</div>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="flex justify-between text-slate-500 text-xs">Total Gross Payroll <DollarSign className="w-4 h-4 text-emerald-600" /></div>
                <div className="text-2xl font-bold text-slate-900 mt-2">${totalGross.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                <div className="text-[11px] text-emerald-600 font-medium mt-1">+4.2% vs last month</div>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="flex justify-between text-slate-500 text-xs">Statutory Deductions <TrendingUp className="w-4 h-4 text-purple-600" /></div>
                <div className="text-2xl font-bold text-slate-900 mt-2">${totalDeductions.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                <div className="text-[11px] text-purple-700 font-medium mt-1">PF (12%) & TDS Withheld</div>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                <div className="flex justify-between text-slate-500 text-xs">Net Bank Disbursal <CheckCircle className="w-4 h-4 text-emerald-600" /></div>
                <div className="text-2xl font-bold text-emerald-800 mt-2">${totalNet.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</div>
                <div className="text-[11px] text-emerald-600 font-medium mt-1">Disbursed to ACH</div>
              </div>
            </div>

            {/* Quick Actions & Recent employees */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-4 space-y-3">
                <div className="flex justify-between items-center border-b pb-2">
                  <h4 className="text-xs font-bold text-slate-900">Registered Workforce Compensation Ledger</h4>
                  <button onClick={() => setActiveTab("employees")} className="text-xs text-indigo-600 hover:underline">
                    Manage Roster →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs">
                    <thead className="bg-slate-50 text-slate-600 font-semibold">
                      <tr>
                        <th className="p-2">Employee</th>
                        <th className="p-2">Department</th>
                        <th className="p-2">Basic</th>
                        <th className="p-2">Gross Pay</th>
                        <th className="p-2">Net Disbursed</th>
                        <th className="p-2">Payslip</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {employees.map((emp) => {
                        const g = emp.basic + emp.hra + emp.da + emp.allowances;
                        const n = g - (emp.pf + emp.tax);
                        return (
                          <tr key={emp.id} className="hover:bg-slate-50">
                            <td className="p-2 font-medium">
                              <div>{emp.name}</div>
                              <span className="text-[10px] text-slate-400 font-mono">{emp.id}</span>
                            </td>
                            <td className="p-2 text-slate-600">{emp.dept}</td>
                            <td className="p-2 font-mono">${emp.basic.toFixed(2)}</td>
                            <td className="p-2 font-mono font-medium">${g.toFixed(2)}</td>
                            <td className="p-2 font-mono font-bold text-emerald-700">${n.toFixed(2)}</td>
                            <td className="p-2">
                              <button
                                onClick={() => {
                                  setSelectedEmpForPayslip(emp.id);
                                  setActiveTab("payslip");
                                }}
                                className="px-2 py-0.5 rounded bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-[10px]"
                              >
                                View Slip
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Department Allocation */}
              <div className="bg-slate-50 rounded-xl border border-slate-200 p-4 space-y-3">
                <h4 className="text-xs font-bold text-slate-900 border-b pb-2">Department Budget Breakdown</h4>
                <div className="space-y-3 text-xs">
                  <div>
                    <div className="flex justify-between font-medium mb-1">
                      <span>Engineering</span>
                      <span className="font-bold">48%</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-indigo-600 h-2" style={{ width: "48%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between font-medium mb-1">
                      <span>Research & Development</span>
                      <span className="font-bold">28%</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-blue-600 h-2" style={{ width: "28%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between font-medium mb-1">
                      <span>Human Resources</span>
                      <span className="font-bold">14%</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-amber-600 h-2" style={{ width: "14%" }}></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between font-medium mb-1">
                      <span>Finance & Accounts</span>
                      <span className="font-bold">10%</span>
                    </div>
                    <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-600 h-2" style={{ width: "10%" }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 2. EMPLOYEES TAB */}
        {activeTab === "employees" && (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">Workforce Master & Admission</h3>
                <p className="text-xs text-slate-500">Add new employees or inspect compensation structures.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Form to Add Employee */}
              <form onSubmit={handleAddEmployee} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-3 text-xs">
                <div className="font-bold text-indigo-700 flex items-center gap-1.5">
                  <UserPlus className="w-4 h-4" /> Enroll New Staff Member
                </div>

                <div>
                  <label className="block font-medium text-slate-700 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={newEmp.name}
                    onChange={(e) => setNewEmp({ ...newEmp, name: e.target.value })}
                    className="w-full border border-slate-200 rounded p-2 bg-white"
                  />
                </div>

                <div>
                  <label className="block font-medium text-slate-700 mb-1">Work Email</label>
                  <input
                    type="email"
                    required
                    value={newEmp.email}
                    onChange={(e) => setNewEmp({ ...newEmp, email: e.target.value })}
                    className="w-full border border-slate-200 rounded p-2 bg-white"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Department</label>
                    <select
                      value={newEmp.dept}
                      onChange={(e) => setNewEmp({ ...newEmp, dept: e.target.value })}
                      className="w-full border border-slate-200 rounded p-2 bg-white"
                    >
                      <option>Engineering</option>
                      <option>R&D</option>
                      <option>Human Resources</option>
                      <option>Finance & Accounts</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-medium text-slate-700 mb-1">Designation</label>
                    <input
                      type="text"
                      required
                      value={newEmp.designation}
                      onChange={(e) => setNewEmp({ ...newEmp, designation: e.target.value })}
                      className="w-full border border-slate-200 rounded p-2 bg-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-medium text-slate-700 mb-1">Basic Salary ($/mo)</label>
                  <input
                    type="number"
                    required
                    value={newEmp.basic}
                    onChange={(e) => setNewEmp({ ...newEmp, basic: Number(e.target.value) })}
                    className="w-full border border-slate-200 rounded p-2 bg-white font-bold"
                  />
                </div>

                <div className="p-2.5 rounded bg-indigo-100 text-indigo-900 text-[11px] space-y-0.5">
                  <div className="font-bold">Auto-Calculated Additions:</div>
                  <div>• HRA (40%): ${(Number(newEmp.basic) * 0.4).toFixed(2)}</div>
                  <div>• DA (15%): ${(Number(newEmp.basic) * 0.15).toFixed(2)}</div>
                  <div>• Statutory PF (12%): ${(Number(newEmp.basic) * 0.12).toFixed(2)}</div>
                </div>

                <button
                  type="submit"
                  className="w-full py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-bold transition cursor-pointer"
                >
                  Save & Add to Database
                </button>
              </form>

              {/* Current Employee List */}
              <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-4 space-y-3">
                <h4 className="text-xs font-bold text-slate-900">Active Employee Directory ({employees.length})</h4>
                <div className="space-y-2">
                  {employees.map((emp) => (
                    <div key={emp.id} className="p-3 rounded-lg border border-slate-200 hover:border-indigo-300 transition flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs">
                      <div>
                        <div className="font-bold text-slate-900">{emp.name}</div>
                        <div className="text-slate-500 text-[11px]">{emp.designation} • {emp.dept}</div>
                        <div className="text-slate-400 font-mono text-[10px]">{emp.id} | {emp.email}</div>
                      </div>
                      <div className="text-right">
                        <div className="font-mono font-bold text-indigo-700">Basic: ${emp.basic.toFixed(2)}</div>
                        <button
                          onClick={() => {
                            setSelectedEmpForPayslip(emp.id);
                            setActiveTab("payslip");
                          }}
                          className="mt-1 px-2.5 py-1 bg-indigo-600 text-white rounded text-[10px] font-semibold"
                        >
                          Generate Payslip
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 3. ATTENDANCE TAB */}
        {activeTab === "attendance" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">Attendance & Leave Tracking</h3>
                <p className="text-xs text-slate-500">Monthly Working Days: 22 | Cut-off Date: 25th of month</p>
              </div>
              <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 rounded font-semibold text-xs">
                Attendance Locked for May
              </span>
            </div>

            <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-700 font-semibold">
                  <tr>
                    <th className="p-3">Employee</th>
                    <th className="p-3">Department</th>
                    <th className="p-3">Present Days</th>
                    <th className="p-3">Approved Paid Leaves</th>
                    <th className="p-3">Loss of Pay (LOP)</th>
                    <th className="p-3">Attendance Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {employees.map((emp, i) => {
                    const lop = i === 2 ? 1 : 0;
                    const present = 22 - lop;
                    return (
                      <tr key={emp.id} className="hover:bg-slate-50">
                        <td className="p-3 font-medium">
                          <div>{emp.name}</div>
                          <span className="text-[10px] text-slate-400 font-mono">{emp.id}</span>
                        </td>
                        <td className="p-3 text-slate-600">{emp.dept}</td>
                        <td className="p-3 font-mono font-bold">{present} / 22</td>
                        <td className="p-3 text-blue-600 font-semibold">{i === 1 ? 2 : 0} days</td>
                        <td className="p-3">
                          {lop > 0 ? (
                            <span className="px-2 py-0.5 rounded bg-rose-100 text-rose-700 font-bold text-[10px]">
                              {lop} Day LOP
                            </span>
                          ) : (
                            <span className="text-slate-400">0 Days</span>
                          )}
                        </td>
                        <td className="p-3 font-bold text-emerald-700">
                          {((present / 22) * 100).toFixed(1)}%
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4. PAYROLL BATCH ENGINE TAB */}
        {activeTab === "payroll" && (
          <div className="space-y-4">
            <div className="flex justify-between items-center border-b pb-3">
              <div>
                <h3 className="text-base font-bold text-slate-900">Deterministic Payroll Calculation Engine</h3>
                <p className="text-xs text-slate-500">Calculates Basic, HRA, DA, PF (12%), Tax Withholding & Net Take-Home</p>
              </div>
              <button
                onClick={handleRunBatchPayroll}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow"
              >
                <RefreshCw className="w-3.5 h-3.5" /> Re-Execute Batch Run
              </button>
            </div>

            <div className="overflow-x-auto bg-white rounded-xl border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-800 font-semibold">
                  <tr>
                    <th className="p-3">Employee</th>
                    <th className="p-3">Basic ($)</th>
                    <th className="p-3">HRA (40%)</th>
                    <th className="p-3">DA (15%)</th>
                    <th className="p-3">Gross Earnings</th>
                    <th className="p-3">PF (12%)</th>
                    <th className="p-3">Tax (TDS)</th>
                    <th className="p-3">Net Disbursed</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 font-mono">
                  {employees.map((emp) => {
                    const g = emp.basic + emp.hra + emp.da + emp.allowances;
                    const d = emp.pf + emp.tax;
                    const n = g - d;
                    return (
                      <tr key={emp.id} className="hover:bg-slate-50">
                        <td className="p-3 font-sans font-medium text-slate-900">{emp.name}</td>
                        <td className="p-3">${emp.basic.toFixed(2)}</td>
                        <td className="p-3 text-indigo-600">+${emp.hra.toFixed(2)}</td>
                        <td className="p-3 text-indigo-600">+${emp.da.toFixed(2)}</td>
                        <td className="p-3 font-bold text-slate-900">${g.toFixed(2)}</td>
                        <td className="p-3 text-rose-600">-${emp.pf.toFixed(2)}</td>
                        <td className="p-3 text-rose-600">-${emp.tax.toFixed(2)}</td>
                        <td className="p-3 font-bold text-emerald-700 bg-emerald-50/50">${n.toFixed(2)}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 5. PAYSLIP GENERATOR TAB */}
        {activeTab === "payslip" && (
          <div className="space-y-6">
            {/* Employee Selector Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200">
              <div className="flex items-center gap-2 text-xs">
                <span className="font-bold text-slate-700">Select Employee:</span>
                <select
                  value={selectedEmpForPayslip}
                  onChange={(e) => setSelectedEmpForPayslip(e.target.value)}
                  className="bg-white border border-slate-300 rounded-lg p-1.5 font-medium"
                >
                  {employees.map((emp) => (
                    <option key={emp.id} value={emp.id}>
                      {emp.name} ({emp.dept} - {emp.id})
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 shadow cursor-pointer"
              >
                <Printer className="w-4 h-4" /> Print / Save Slip as PDF
              </button>
            </div>

            {/* Official Printable Payslip Document */}
            <div className="max-w-3xl mx-auto bg-white p-8 rounded-xl border-2 border-slate-300 shadow-md space-y-4 font-sans text-xs">
              <div className="text-center border-b-2 border-slate-800 pb-3">
                <h2 className="text-sm font-extrabold uppercase tracking-widest text-indigo-700">
                  GLOBAL ENTERPRISE TECHNOLOGIES INC.
                </h2>
                <p className="text-[11px] text-slate-500">Corporate Headquarters, Tech Park, Suite 500</p>
                <div className="mt-2 inline-block px-3 py-1 bg-slate-100 rounded text-xs font-bold uppercase tracking-wider text-slate-800">
                  Payslip Voucher for the month of May 2026
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 p-3 bg-slate-50 rounded-lg border border-slate-200 text-xs">
                <div><span className="text-slate-500 font-medium">Employee Name:</span> <span className="font-bold">{currentPayslipEmp.name}</span></div>
                <div><span className="text-slate-500 font-medium">Employee Badge ID:</span> <span className="font-bold font-mono">{currentPayslipEmp.id}</span></div>
                <div><span className="text-slate-500 font-medium">Designation:</span> <span>{currentPayslipEmp.designation}</span></div>
                <div><span className="text-slate-500 font-medium">Department:</span> <span>{currentPayslipEmp.dept}</span></div>
                <div><span className="text-slate-500 font-medium">Bank Account:</span> <span className="font-mono">••••••••9821</span></div>
                <div><span className="text-slate-500 font-medium">Attendance:</span> <span>22 / 22 Working Days</span></div>
              </div>

              <div className="grid grid-cols-2 border border-slate-300 rounded-lg overflow-hidden text-xs">
                {/* Earnings */}
                <div className="border-r border-slate-300">
                  <div className="bg-slate-100 p-2 font-bold text-slate-800 border-b flex justify-between">
                    <span>Earnings Item</span>
                    <span>Amount ($)</span>
                  </div>
                  <div className="p-3 space-y-2">
                    <div className="flex justify-between"><span>Basic Salary</span><span className="font-mono">${currentPayslipEmp.basic.toFixed(2)}</span></div>
                    <div className="flex justify-between"><span>HRA (40%)</span><span className="font-mono">${currentPayslipEmp.hra.toFixed(2)}</span></div>
                    <div className="flex justify-between"><span>DA (15%)</span><span className="font-mono">${currentPayslipEmp.da.toFixed(2)}</span></div>
                    <div className="flex justify-between"><span>Special Allowances</span><span className="font-mono">${currentPayslipEmp.allowances.toFixed(2)}</span></div>
                  </div>
                  <div className="border-t p-2 bg-slate-50 font-bold flex justify-between">
                    <span>Total Gross Earnings</span>
                    <span className="font-mono text-indigo-700">${empGross.toFixed(2)}</span>
                  </div>
                </div>

                {/* Deductions */}
                <div>
                  <div className="bg-slate-100 p-2 font-bold text-slate-800 border-b flex justify-between">
                    <span>Deduction Item</span>
                    <span>Amount ($)</span>
                  </div>
                  <div className="p-3 space-y-2">
                    <div className="flex justify-between"><span>Provident Fund (12%)</span><span className="font-mono">${currentPayslipEmp.pf.toFixed(2)}</span></div>
                    <div className="flex justify-between"><span>Tax Withheld (TDS)</span><span className="font-mono">${currentPayslipEmp.tax.toFixed(2)}</span></div>
                    <div className="flex justify-between"><span>Loss of Pay (LOP)</span><span className="font-mono">$0.00</span></div>
                  </div>
                  <div className="border-t p-2 bg-slate-50 font-bold flex justify-between">
                    <span>Total Deductions</span>
                    <span className="font-mono text-rose-700">${empDeductions.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="p-3 bg-emerald-50 border border-emerald-300 rounded-lg flex justify-between items-center">
                <div>
                  <div className="text-[10px] font-bold text-emerald-900 uppercase">Net Disbursed Take-Home Pay</div>
                  <div className="text-xs text-emerald-700 italic font-medium">Authorized for direct bank deposit</div>
                </div>
                <div className="text-2xl font-black text-emerald-950 font-mono">
                  ${empNet.toFixed(2)}
                </div>
              </div>

              <div className="pt-6 border-t border-slate-200 grid grid-cols-2 gap-8 text-center text-xs">
                <div>
                  <div className="h-8"></div>
                  <div className="border-t border-slate-400 pt-1 font-semibold text-slate-600">Employee Signature</div>
                </div>
                <div>
                  <div className="h-8 flex items-center justify-center text-emerald-600 gap-1 text-[11px] font-mono">
                    <ShieldCheck className="w-4 h-4" /> Cryptographically Authorized
                  </div>
                  <div className="border-t border-slate-400 pt-1 font-semibold text-slate-600">Director of Human Resources</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
