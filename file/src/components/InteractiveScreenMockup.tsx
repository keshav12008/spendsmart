"use client";

import React, { useState } from "react";
import { 
  Building2, Mail, Lock, Eye, EyeOff, ArrowRight, ShieldCheck, 
  Users, DollarSign, Clock, TrendingUp, Download, Plus, CheckCircle2,
  Calendar, AlertCircle, FileSpreadsheet, History, Printer
} from "lucide-react";

interface InteractiveScreenMockupProps {
  moduleId: string;
}

export const InteractiveScreenMockup: React.FC<InteractiveScreenMockupProps> = ({ moduleId }) => {
  // Mockup 1: Login Page
  if (moduleId === "login-module") {
    return <InteractiveLoginMockup />;
  }

  // Mockup 2: Dashboard
  if (moduleId === "dashboard-module") {
    return <InteractiveDashboardMockup />;
  }

  // Mockup 3: Employee Admission
  if (moduleId === "employee-module") {
    return <InteractiveEmployeeMockup />;
  }

  // Mockup 4: Attendance
  if (moduleId === "attendance-module") {
    return <InteractiveAttendanceMockup />;
  }

  // Mockup 5: Payroll Engine
  if (moduleId === "payroll-engine") {
    return <InteractivePayrollEngineMockup />;
  }

  // Mockup 6: Payslip
  if (moduleId === "payslip-module") {
    return <InteractivePayslipMockup />;
  }

  // Mockup 7: RBAC
  if (moduleId === "rbac-module") {
    return <InteractiveRbacMockup />;
  }

  // Mockup 8: Reports
  if (moduleId === "reports-module") {
    return <InteractiveReportsMockup />;
  }

  return <div className="p-8 text-center text-slate-500">Select a module to view interface.</div>;
};

// 1. LOGIN SCREEN MOCKUP
function InteractiveLoginMockup() {
  const [role, setRole] = useState<"admin" | "hr" | "employee">("admin");
  const [email, setEmail] = useState("admin@enterprise.org");
  const [password, setPassword] = useState("secretpass123");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
    }, 800);
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 p-6 rounded-lg min-h-[460px] flex items-center justify-center text-xs">
      <div className="w-full max-w-sm bg-white/95 backdrop-blur rounded-xl shadow-2xl p-6 space-y-4 border border-slate-200/50">
        <div className="text-center space-y-1">
          <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-indigo-600 text-white shadow-md shadow-indigo-500/30">
            <Building2 className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-slate-900">Payroll Management System</h3>
          <p className="text-[10px] text-slate-500">Sign in to your authorized enterprise portal</p>
        </div>

        {/* Role Segment */}
        <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-lg font-semibold text-[11px]">
          {(["admin", "hr", "employee"] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRole(r);
                setEmail(r === "admin" ? "admin@enterprise.org" : r === "hr" ? "hr.lead@enterprise.org" : "alex.j@enterprise.org");
                setStatus("idle");
              }}
              className={`py-1 rounded capitalize transition ${
                role === r ? "bg-white text-indigo-700 shadow-sm font-bold" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {r}
            </button>
          ))}
        </div>

        {status === "success" ? (
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-lg text-center space-y-2">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <div className="font-bold text-emerald-950 text-xs">Authentication Successful!</div>
            <p className="text-[11px] text-emerald-700">
              Redirecting session to <span className="font-mono font-bold capitalize">/{role}/workspace</span>...
            </p>
            <button 
              onClick={() => setStatus("idle")} 
              className="mt-2 text-[10px] text-indigo-600 underline font-semibold"
            >
              Reset Login Demo
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-[11px] font-semibold text-slate-700 mb-1">Work Email</label>
              <div className="relative">
                <Mail className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-8 pr-2.5 py-1.5 rounded-lg border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-[11px] font-semibold text-slate-700">Password</label>
                <span className="text-[10px] text-indigo-600 cursor-pointer">Forgot?</span>
              </div>
              <div className="relative">
                <Lock className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-8 pr-8 py-1.5 rounded-lg border border-slate-200 text-xs focus:ring-2 focus:ring-indigo-500 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-600">
              <label className="flex items-center gap-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded text-indigo-600"
                />
                Remember me
              </label>
              <span className="text-emerald-600 font-medium flex items-center gap-0.5">
                <ShieldCheck className="w-3 h-3" /> 256-Bit SSL
              </span>
            </div>

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold flex items-center justify-center gap-1.5 shadow-sm transition cursor-pointer"
            >
              {status === "loading" ? "Verifying..." : <>Sign In to {role.toUpperCase()} <ArrowRight className="w-3.5 h-3.5" /></>}
            </button>
          </form>
        )}

        <div className="text-center text-[10px] text-slate-400 border-t border-slate-100 pt-2">
          Authorized personnel only. Audit logged.
        </div>
      </div>
    </div>
  );
}

// 2. DASHBOARD MOCKUP
function InteractiveDashboardMockup() {
  return (
    <div className="bg-slate-50 p-4 rounded-lg space-y-4 text-xs">
      <div className="flex justify-between items-center border-b border-slate-200 pb-2">
        <div>
          <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">
            System Live
          </span>
          <h3 className="font-bold text-slate-900 text-sm mt-0.5">Payroll Operations Command Center</h3>
        </div>
        <div className="flex gap-1.5">
          <button className="px-2 py-1 bg-white border border-slate-200 rounded text-[11px] font-medium flex items-center gap-1">
            <Download className="w-3 h-3" /> Export
          </button>
          <button className="px-2.5 py-1 bg-indigo-600 text-white rounded text-[11px] font-semibold flex items-center gap-1">
            <Plus className="w-3 h-3" /> Run Cycle
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5">
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <div className="flex justify-between text-slate-500 text-[10px]">Active Staff <Users className="w-3.5 h-3.5 text-blue-600" /></div>
          <div className="text-base font-bold text-slate-900 mt-1">148</div>
          <span className="text-[10px] text-emerald-600 font-semibold">+12 Q2</span>
        </div>
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <div className="flex justify-between text-slate-500 text-[10px]">Monthly Gross <DollarSign className="w-3.5 h-3.5 text-emerald-600" /></div>
          <div className="text-base font-bold text-slate-900 mt-1">$412,850</div>
          <span className="text-[10px] text-emerald-600 font-semibold">+3.4%</span>
        </div>
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <div className="flex justify-between text-slate-500 text-[10px]">Approvals <Clock className="w-3.5 h-3.5 text-amber-600" /></div>
          <div className="text-base font-bold text-slate-900 mt-1">7 Pending</div>
          <span className="text-[10px] text-amber-600 font-semibold">Action req.</span>
        </div>
        <div className="bg-white p-3 rounded-lg border border-slate-200 shadow-sm">
          <div className="flex justify-between text-slate-500 text-[10px]">PF & TDS Deducted <TrendingUp className="w-3.5 h-3.5 text-purple-600" /></div>
          <div className="text-base font-bold text-slate-900 mt-1">$74,313</div>
          <span className="text-[10px] text-purple-600 font-semibold">18% Gross</span>
        </div>
      </div>

      <div className="bg-white rounded-lg border border-slate-200 p-3 space-y-2">
        <div className="font-bold text-slate-800 text-xs">Recent Salary Run Records</div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-[11px]">
            <thead className="bg-slate-50 text-slate-600 font-semibold">
              <tr>
                <th className="p-1.5">Employee</th>
                <th className="p-1.5">Dept</th>
                <th className="p-1.5">Gross</th>
                <th className="p-1.5">Net Disbursed</th>
                <th className="p-1.5">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="p-1.5 font-medium">Dr. Sarah Mitchell</td>
                <td className="p-1.5">R&D</td>
                <td className="p-1.5">$8,500</td>
                <td className="p-1.5 font-bold text-emerald-700">$6,970</td>
                <td className="p-1.5"><span className="px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 text-[9px] font-bold">Processed</span></td>
              </tr>
              <tr>
                <td className="p-1.5 font-medium">James Kowalski</td>
                <td className="p-1.5">Engineering</td>
                <td className="p-1.5">$7,800</td>
                <td className="p-1.5 font-bold text-emerald-700">$6,396</td>
                <td className="p-1.5"><span className="px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800 text-[9px] font-bold">Processed</span></td>
              </tr>
              <tr>
                <td className="p-1.5 font-medium">Elena Rostova</td>
                <td className="p-1.5">HR</td>
                <td className="p-1.5">$5,400</td>
                <td className="p-1.5 font-bold text-emerald-700">$4,428</td>
                <td className="p-1.5"><span className="px-1.5 py-0.2 rounded bg-amber-100 text-amber-800 text-[9px] font-bold">Pending</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// 3. EMPLOYEE ADMISSION MOCKUP
function InteractiveEmployeeMockup() {
  const [basic, setBasic] = useState(6500);
  const [hraPct, setHraPct] = useState(40);
  const [daPct, setDaPct] = useState(15);
  const [allowances, setAllowances] = useState(850);

  const hra = (basic * hraPct) / 100;
  const da = (basic * daPct) / 100;
  const gross = basic + hra + da + allowances;
  const pf = (basic * 12) / 100;
  const tax = (gross * 10) / 100;
  const net = gross - (pf + tax);

  return (
    <div className="bg-slate-50 p-4 rounded-lg space-y-4 text-xs">
      <div className="font-bold text-slate-900 border-b border-slate-200 pb-2">
        Interactive Employee Admission & Real-Time Compensation Simulator
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-3 rounded-lg border border-slate-200 space-y-2">
          <div className="text-[11px] font-bold text-indigo-700">1. Adjust Compensation Parameters:</div>
          <div>
            <label className="text-[10px] text-slate-600 block">Basic Monthly Salary ($):</label>
            <input 
              type="number" 
              value={basic} 
              onChange={(e) => setBasic(Number(e.target.value))}
              className="w-full border border-slate-200 p-1 rounded font-bold" 
            />
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[10px] text-slate-600 block">HRA (%):</label>
              <input 
                type="number" 
                value={hraPct} 
                onChange={(e) => setHraPct(Number(e.target.value))}
                className="w-full border border-slate-200 p-1 rounded" 
              />
            </div>
            <div>
              <label className="text-[10px] text-slate-600 block">DA (%):</label>
              <input 
                type="number" 
                value={daPct} 
                onChange={(e) => setDaPct(Number(e.target.value))}
                className="w-full border border-slate-200 p-1 rounded" 
              />
            </div>
          </div>
          <div>
            <label className="text-[10px] text-slate-600 block">Special Allowances ($):</label>
            <input 
              type="number" 
              value={allowances} 
              onChange={(e) => setAllowances(Number(e.target.value))}
              className="w-full border border-slate-200 p-1 rounded" 
            />
          </div>
        </div>

        <div className="bg-indigo-950 text-white p-3 rounded-lg space-y-2 shadow-inner">
          <div className="text-[11px] font-bold text-indigo-300 border-b border-indigo-800 pb-1">
            Live Net Pay Calculator Output:
          </div>
          <div className="space-y-1 text-[11px]">
            <div className="flex justify-between"><span>Basic Pay</span><span className="font-mono">${basic.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>HRA ({hraPct}%)</span><span className="font-mono">+${hra.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>DA ({daPct}%)</span><span className="font-mono">+${da.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Allowances</span><span className="font-mono">+${allowances.toFixed(2)}</span></div>
            <div className="flex justify-between font-bold text-emerald-300 border-t border-indigo-800 pt-1">
              <span>Gross Earnings</span>
              <span className="font-mono">${gross.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-rose-300">
              <span>PF (12%) + Tax (10%)</span>
              <span className="font-mono">-${(pf + tax).toFixed(2)}</span>
            </div>
          </div>
          <div className="pt-2 border-t border-indigo-800 text-center bg-indigo-900/50 p-2 rounded">
            <div className="text-[9px] uppercase tracking-wider text-indigo-300">Projected Take-Home Pay</div>
            <div className="text-xl font-black text-emerald-400 font-mono mt-0.5">${net.toFixed(2)}</div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 4. ATTENDANCE MOCKUP
function InteractiveAttendanceMockup() {
  return (
    <div className="bg-slate-50 p-4 rounded-lg space-y-3 text-xs">
      <div className="flex justify-between items-center font-bold text-slate-900 border-b border-slate-200 pb-2">
        <span>Monthly Attendance & Loss of Pay (LOP) Log</span>
        <span className="text-[10px] px-2 py-0.5 bg-blue-100 text-blue-800 rounded font-normal">May 2026 (22 Working Days)</span>
      </div>

      <div className="grid grid-cols-3 gap-2 text-center text-xs">
        <div className="bg-emerald-50 border border-emerald-200 p-2 rounded">
          <div className="font-bold text-emerald-900">96.4%</div>
          <div className="text-[10px] text-emerald-700">Workforce Present</div>
        </div>
        <div className="bg-blue-50 border border-blue-200 p-2 rounded">
          <div className="font-bold text-blue-900">14 Days</div>
          <div className="text-[10px] text-blue-700">Paid Leave</div>
        </div>
        <div className="bg-rose-50 border border-rose-200 p-2 rounded">
          <div className="font-bold text-rose-900">5 Days</div>
          <div className="text-[10px] text-rose-700">Loss of Pay (LOP)</div>
        </div>
      </div>

      <div className="bg-white rounded border border-slate-200 overflow-hidden">
        <table className="w-full text-left text-[11px]">
          <thead className="bg-slate-50 text-slate-600 font-semibold">
            <tr>
              <th className="p-1.5">Employee</th>
              <th className="p-1.5">Present</th>
              <th className="p-1.5">Paid Leave</th>
              <th className="p-1.5">Loss of Pay</th>
              <th className="p-1.5">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="p-1.5 font-medium">Arthur Pendelton</td>
              <td className="p-1.5">22 / 22</td>
              <td className="p-1.5 text-blue-600">0</td>
              <td className="p-1.5 text-slate-400">0 Days</td>
              <td className="p-1.5"><span className="text-[9px] font-bold text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded">100% Pay</span></td>
            </tr>
            <tr>
              <td className="p-1.5 font-medium">David Sterling</td>
              <td className="p-1.5">19 / 22</td>
              <td className="p-1.5 text-blue-600">1</td>
              <td className="p-1.5"><span className="text-[9px] font-bold text-rose-700 bg-rose-100 px-1.5 py-0.5 rounded">2 Days LOP</span></td>
              <td className="p-1.5"><span className="text-[9px] font-bold text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded">Prorated</span></td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 5. PAYROLL ENGINE MOCKUP
function InteractivePayrollEngineMockup() {
  const [running, setRunning] = useState(false);
  const [completed, setCompleted] = useState(true);

  const handleRun = () => {
    setRunning(true);
    setCompleted(false);
    setTimeout(() => {
      setRunning(false);
      setCompleted(true);
    }, 600);
  };

  return (
    <div className="bg-slate-900 text-white p-4 rounded-lg space-y-4 text-xs font-mono">
      <div className="flex justify-between items-center border-b border-slate-700 pb-2">
        <span className="text-emerald-400 font-bold">engine://payroll.runtime.execute()</span>
        <button
          onClick={handleRun}
          disabled={running}
          className="px-3 py-1 bg-emerald-600 hover:bg-emerald-700 text-white rounded font-sans text-xs font-semibold cursor-pointer"
        >
          {running ? "Computing..." : "Execute Batch Run"}
        </button>
      </div>

      <div className="bg-slate-950 p-3 rounded border border-slate-800 space-y-1.5 text-[11px] text-slate-300">
        <div>&gt; Loading employee master records: 148 active rows.</div>
        <div>&gt; Loading locked attendance registry: May 2026 cut-off.</div>
        <div>&gt; Calculating statutory Provident Fund: 12.00% applied.</div>
        <div>&gt; Loss of Pay (LOP) proration formula evaluated.</div>
        {completed && (
          <div className="text-emerald-400 font-bold">
            &gt; Batch executed in 0.084s. Net Disbursal: $338,537.00. 100% PASS.
          </div>
        )}
      </div>
    </div>
  );
}

// 6. PAYSLIP MOCKUP
function InteractivePayslipMockup() {
  return (
    <div className="bg-white p-5 rounded-lg border border-slate-300 shadow text-slate-900 text-xs space-y-3 font-sans">
      <div className="text-center border-b-2 border-slate-800 pb-2">
        <div className="font-extrabold text-xs uppercase tracking-wider text-indigo-700">
          GLOBAL ENTERPRISE TECHNOLOGIES INC.
        </div>
        <div className="text-[10px] text-slate-500">Official Payslip Voucher for May 2026</div>
      </div>

      <div className="grid grid-cols-2 gap-2 text-[10px] bg-slate-50 p-2 rounded border border-slate-200">
        <div><span className="font-semibold text-slate-500">Employee:</span> Alex Johnson (CS-2026-8941)</div>
        <div><span className="font-semibold text-slate-500">Department:</span> Engineering & Cloud Systems</div>
        <div><span className="font-semibold text-slate-500">Bank Account:</span> ••••••••4819</div>
        <div><span className="font-semibold text-slate-500">Working Days:</span> 22 / 22 Present</div>
      </div>

      <div className="grid grid-cols-2 border border-slate-300 rounded text-[10px] overflow-hidden">
        <div className="p-2 border-r border-slate-300 space-y-1">
          <div className="font-bold border-b pb-0.5 text-slate-800">Earnings</div>
          <div className="flex justify-between"><span>Basic Salary</span><span>$6,500.00</span></div>
          <div className="flex justify-between"><span>HRA (40%)</span><span>$2,600.00</span></div>
          <div className="flex justify-between"><span>DA (15%)</span><span>$975.00</span></div>
          <div className="flex justify-between"><span>Allowances</span><span>$850.00</span></div>
          <div className="flex justify-between font-bold pt-1 border-t text-indigo-700">
            <span>Gross Pay</span><span>$10,925.00</span>
          </div>
        </div>
        <div className="p-2 space-y-1">
          <div className="font-bold border-b pb-0.5 text-slate-800">Deductions</div>
          <div className="flex justify-between"><span>Provident Fund (12%)</span><span>$780.00</span></div>
          <div className="flex justify-between"><span>TDS Income Tax</span><span>$1,117.50</span></div>
          <div className="flex justify-between"><span>Loss of Pay</span><span>$0.00</span></div>
          <div className="flex justify-between font-bold pt-1 border-t text-rose-700">
            <span>Total Deductions</span><span>$1,897.50</span>
          </div>
        </div>
      </div>

      <div className="bg-emerald-50 border border-emerald-300 p-2.5 rounded flex justify-between items-center text-xs">
        <div>
          <div className="font-bold text-emerald-900 text-[10px] uppercase">Net Disbursed Take-Home</div>
          <div className="text-[10px] text-emerald-700 italic">Nine Thousand Twenty-Seven Dollars and 50/100</div>
        </div>
        <div className="text-lg font-black text-emerald-950 font-mono">$9,027.50</div>
      </div>
    </div>
  );
}

// 7. RBAC MOCKUP
function InteractiveRbacMockup() {
  return (
    <div className="bg-slate-50 p-4 rounded-lg space-y-3 text-xs">
      <div className="font-bold text-slate-900 border-b border-slate-200 pb-2">
        Role-Based Access Control (RBAC) Governance Matrix
      </div>
      <div className="overflow-x-auto bg-white rounded border border-slate-200">
        <table className="w-full text-left text-[11px]">
          <thead className="bg-slate-100 text-slate-700 font-semibold">
            <tr>
              <th className="p-2">Capability</th>
              <th className="p-2">Super Admin</th>
              <th className="p-2">HR Manager</th>
              <th className="p-2">Payroll Officer</th>
              <th className="p-2">Employee</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            <tr>
              <td className="p-2 font-medium">View Executive Dashboard</td>
              <td className="p-2 text-emerald-600 font-bold">✓ Full</td>
              <td className="p-2 text-emerald-600 font-bold">✓ Full</td>
              <td className="p-2 text-emerald-600 font-bold">✓ Full</td>
              <td className="p-2 text-rose-500 font-bold">✕ None</td>
            </tr>
            <tr>
              <td className="p-2 font-medium">Onboard & Edit Employees</td>
              <td className="p-2 text-emerald-600 font-bold">✓ Full</td>
              <td className="p-2 text-emerald-600 font-bold">✓ Full</td>
              <td className="p-2 text-rose-500 font-bold">✕ Read-only</td>
              <td className="p-2 text-rose-500 font-bold">✕ None</td>
            </tr>
            <tr>
              <td className="p-2 font-medium">Execute Monthly Batch Run</td>
              <td className="p-2 text-emerald-600 font-bold">✓ Full</td>
              <td className="p-2 text-rose-500 font-bold">✕ None</td>
              <td className="p-2 text-emerald-600 font-bold">✓ Full</td>
              <td className="p-2 text-rose-500 font-bold">✕ None</td>
            </tr>
            <tr>
              <td className="p-2 font-medium">View Personal Payslip</td>
              <td className="p-2 text-emerald-600 font-bold">✓ Full</td>
              <td className="p-2 text-emerald-600 font-bold">✓ Full</td>
              <td className="p-2 text-emerald-600 font-bold">✓ Full</td>
              <td className="p-2 text-emerald-600 font-bold">✓ Own Only</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 8. REPORTS MOCKUP
function InteractiveReportsMockup() {
  return (
    <div className="bg-slate-50 p-4 rounded-lg space-y-3 text-xs">
      <div className="font-bold text-slate-900 border-b border-slate-200 pb-2">
        Regulatory Compliance Export Cards & Audit History
      </div>
      <div className="grid grid-cols-3 gap-2">
        <div className="p-2.5 bg-white border border-slate-200 rounded shadow-sm text-center">
          <FileSpreadsheet className="w-5 h-5 text-indigo-600 mx-auto mb-1" />
          <div className="font-bold text-[11px]">Monthly PF Challan</div>
          <button className="mt-2 px-2 py-0.5 bg-indigo-50 text-indigo-700 text-[10px] rounded font-semibold w-full">
            Download ECR
          </button>
        </div>
        <div className="p-2.5 bg-white border border-slate-200 rounded shadow-sm text-center">
          <FileSpreadsheet className="w-5 h-5 text-emerald-600 mx-auto mb-1" />
          <div className="font-bold text-[11px]">TDS Form 16</div>
          <button className="mt-2 px-2 py-0.5 bg-emerald-50 text-emerald-700 text-[10px] rounded font-semibold w-full">
            Download Tax XLS
          </button>
        </div>
        <div className="p-2.5 bg-white border border-slate-200 rounded shadow-sm text-center">
          <FileSpreadsheet className="w-5 h-5 text-purple-600 mx-auto mb-1" />
          <div className="font-bold text-[11px]">Bank ACH Batch</div>
          <button className="mt-2 px-2 py-0.5 bg-purple-50 text-purple-700 text-[10px] rounded font-semibold w-full">
            Generate ACH
          </button>
        </div>
      </div>
    </div>
  );
}
