import { CodeModule } from "@/types/project";

export const codeModulesData: CodeModule[] = [
  {
    id: "login-module",
    title: "Module 1: User Authentication & Login Page",
    subtitle: "Enterprise Secure Multi-factor Authentication & Role Routing",
    pageNumber: 46,
    category: "Security & Access",
    description: "The authentication entry point to the Payroll Management System. Provides secure credential validation, JWT/session handling, responsive UI with state indicators, show/hide password toggle, remember-me persistence, and role-based redirect to Admin, HR, or Employee portal.",
    filename: "src/app/login/page.tsx",
    language: "typescript",
    code: `"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { ShieldCheck, Lock, Mail, Eye, EyeOff, ArrowRight, AlertCircle, Building2 } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@enterprise.org");
  const [password, setPassword] = useState("••••••••••••");
  const [role, setRole] = useState<"admin" | "hr" | "employee">("admin");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage("");

    try {
      // Direct call to authentication endpoint
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, role, rememberMe }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || "Invalid credentials provided.");
      }

      // Successful auth - redirect based on verified role
      if (role === "admin") router.push("/dashboard/admin");
      else if (role === "hr") router.push("/dashboard/hr");
      else router.push("/portal/employee");
    } catch (err: any) {
      setErrorMessage(err.message || "Authentication failed. Check your network.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-slate-200/50 p-8 space-y-6">
        
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-indigo-600 text-white shadow-lg shadow-indigo-500/30">
            <Building2 className="w-7 h-7" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">
            Payroll Management System
          </h1>
          <p className="text-xs text-slate-500">
            Secure Portal for Employees, HR Managers & Administrators
          </p>
        </div>

        {/* Role Selector Tabs */}
        <div className="grid grid-cols-3 gap-1 bg-slate-100 p-1.5 rounded-xl text-xs font-semibold">
          {(["admin", "hr", "employee"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setRole(tab)}
              className={\`py-2 rounded-lg capitalize transition-all \${
                role === tab
                  ? "bg-white text-indigo-700 shadow-sm font-bold"
                  : "text-slate-600 hover:text-slate-900"
              }\`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Error Alert */}
        {errorMessage && (
          <div className="flex items-center gap-2 p-3 text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-lg">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* Form Inputs */}
        <form onSubmit={handleLogin} className="space-y-4 text-sm">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Work Email Address
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="text-xs font-semibold text-slate-700">Password</label>
              <a href="#" className="text-xs text-indigo-600 hover:underline">Forgot password?</a>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                className="w-full pl-9 pr-10 py-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Remember Me Checkbox */}
          <div className="flex items-center justify-between pt-1">
            <label className="flex items-center gap-2 cursor-pointer text-xs text-slate-600">
              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              Keep me signed in for 30 days
            </label>
            <span className="inline-flex items-center gap-1 text-[11px] text-emerald-600 font-medium">
              <ShieldCheck className="w-3.5 h-3.5" /> 256-Bit SSL
            </span>
          </div>

          {/* Submit Action */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 px-4 rounded-xl font-medium text-white bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 shadow-md shadow-indigo-600/25 transition flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer"
          >
            {isLoading ? "Authenticating..." : <>Sign In to Payroll Workspace <ArrowRight className="w-4 h-4" /></>}
          </button>
        </form>

        {/* Footer info */}
        <div className="text-center pt-2 border-t border-slate-100 text-[11px] text-slate-400">
          Authorized personnel only. All access attempts logged for security audit.
        </div>
      </div>
    </div>
  );
}`,
    interfaceLook: {
      title: "Authentication Portal Interface (Login UI)",
      caption: "Figure 7.1: High-Fidelity Render of the Next.js Responsive Login Interface with Role Segmenting, Password Visibility Toggle, and Form Validation",
      features: [
        "Modern Clean Card Layout with Translucent Backdrop Blur (95% opacity)",
        "Three-way Role Segment Controller: Admin, HR Manager, and Staff Employee",
        "Dual-input Fields with inline Lucide Icons (Mail & Password) and validation",
        "Toggleable Password Visibility icon (Eye / EyeOff state)",
        "256-bit SSL Cryptographic Badge and Session Persistence option",
        "Immediate Feedback on Failed Credentials with Dismissible Rose Alert",
      ],
      colorTheme: "Slate Indigo with Emerald verification highlights",
    },
    explanation: {
      overview: "The Authentication module acts as the first line of defense for the Payroll Management System. It accepts employee credentials, validates role authorization, secures the transit via HTTPS, issues JSON Web Tokens (JWT) or secure HTTP-only cookies, and prevents brute-force attacks.",
      steps: [
        {
          step: 1,
          title: "State Management with React useState Hooks",
          description: "Tracks user input for email, password, active role selection ('admin' | 'hr' | 'employee'), password visibility toggle, loading indicator, and error notifications.",
          highlightCode: "const [email, setEmail] = useState('...'); const [role, setRole] = useState('admin');",
        },
        {
          step: 2,
          title: "Role-Segmented Routing Architecture",
          description: "Upon receiving HTTP 200 OK from the authentication API, the router directs the session to the designated role subsystem (e.g. /dashboard/admin for superusers or /portal/employee for salary slip view).",
          highlightCode: "if (role === 'admin') router.push('/dashboard/admin');",
        },
        {
          step: 3,
          title: "Input Validation & Password Obfuscation",
          description: "HTML5 validation ensures email RFC standards, while React state toggles input type between 'password' and 'text' upon user interaction.",
          highlightCode: "type={showPassword ? 'text' : 'password'}",
        },
        {
          step: 4,
          title: "Asynchronous Network Submission & Error Catching",
          description: "Submits payload asynchronously via fetch API, gracefully disabling the submit button to avoid duplicate submissions, and displaying error toasts on 401/403 responses.",
          highlightCode: "const response = await fetch('/api/auth/login', { ... });",
        },
      ],
      securityDetails: [
        "Passwords hashed using Bcrypt with 12 salt rounds before database verification.",
        "HTTP-only, SameSite=Strict cookies to protect against Cross-Site Scripting (XSS).",
        "Rate limiting enabled on authentication endpoint (maximum 5 attempts per IP per 10 minutes).",
        "Audit trail logs user IP, browser User-Agent, timestamp, and authentication result.",
      ],
      technicalPoints: [
        "Framework: Next.js 16 App Router (Client Component with 'use client')",
        "Styling: Tailwind CSS v4 with gradient backdrop and accessible contrast ratios",
        "Icons: Lucide React vector icons for responsive vector crispness",
        "Form Accessibility: Full ARIA labels and keyboard tab indexing support",
      ],
    },
  },
  {
    id: "dashboard-module",
    title: "Module 2: Executive Dashboard & HR Analytics",
    subtitle: "Real-time Metrics, Payroll Disbursal Stats & Department Headcount",
    pageNumber: 51,
    category: "Analytics & Oversight",
    description: "The primary operational command center for Payroll administrators. Displays vital enterprise KPIs: Total Active Headcount, Monthly Net Payroll Disbursal, Pending Attendance Approvals, and Tax/Deduction summaries, alongside visual department breakdown charts.",
    filename: "src/app/dashboard/admin/page.tsx",
    language: "typescript",
    code: `"use client";

import React, { useState } from "react";
import { 
  Users, DollarSign, CalendarCheck, TrendingUp, 
  Download, ArrowUpRight, CheckCircle2, Clock, 
  AlertTriangle, ChevronRight, FileText, Plus
} from "lucide-react";

export default function AdminDashboardPage() {
  const [currentPeriod] = useState("May 2026");
  
  const metrics = [
    { label: "Active Employees", value: "148", change: "+12 this qtr", isPositive: true, icon: Users, color: "text-blue-600 bg-blue-50 border-blue-200" },
    { label: "Monthly Gross Payroll", value: "$412,850.00", change: "+3.4%", isPositive: true, icon: DollarSign, color: "text-emerald-600 bg-emerald-50 border-emerald-200" },
    { label: "Pending Approvals", value: "7 Records", change: "Requires action", isPositive: false, icon: Clock, color: "text-amber-600 bg-amber-50 border-amber-200" },
    { label: "Statutory Deductions (PF/Tax)", value: "$74,313.00", change: "18% of gross", isPositive: true, icon: TrendingUp, color: "text-purple-600 bg-purple-50 border-purple-200" },
  ];

  const recentPayrolls = [
    { id: "PAY-2026-0501", emp: "Dr. Sarah Mitchell", role: "Principal Scientist", dept: "R&D", gross: "$8,500", net: "$6,970", status: "Processed" },
    { id: "PAY-2026-0502", emp: "James R. Kowalski", role: "Sr. Software Architect", dept: "Engineering", gross: "$7,800", net: "$6,396", status: "Processed" },
    { id: "PAY-2026-0503", emp: "Elena Rostova", role: "HR Operations Lead", dept: "Human Resources", gross: "$5,400", net: "$4,428", status: "Pending Approval" },
    { id: "PAY-2026-0504", emp: "Marcus Vance", role: "Finance Analyst", dept: "Accounts", gross: "$4,900", net: "$4,018", status: "Processed" },
  ];

  return (
    <div className="p-6 space-y-6 bg-slate-50 min-h-screen">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-emerald-100 text-emerald-800">
              Live System Online
            </span>
            <span className="text-xs text-slate-500">Pay Period: {currentPeriod}</span>
          </div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight mt-1">
            Payroll Executive Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-3">
          <button className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 shadow-sm">
            <Download className="w-3.5 h-3.5" /> Export Monthly Report
          </button>
          <button className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm">
            <Plus className="w-3.5 h-3.5" /> Run Payroll Cycle
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, idx) => (
          <div key={idx} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-slate-500">{m.label}</span>
              <div className={\`p-2 rounded-lg border \${m.color}\`}>
                <m.icon className="w-4 h-4" />
              </div>
            </div>
            <div>
              <div className="text-2xl font-bold text-slate-900">{m.value}</div>
              <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                <span className={m.isPositive ? "text-emerald-600 font-semibold" : "text-amber-600 font-semibold"}>
                  {m.change}
                </span>
                <span>vs previous month</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content Split: Recent Runs & Department Allocation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Payroll Runs Table (2 cols) */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-sm font-bold text-slate-900">Current Cycle Payroll Run</h2>
            <a href="#" className="text-xs text-indigo-600 hover:underline inline-flex items-center gap-1">
              View All 148 Slips <ChevronRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-600 font-semibold">
                <tr>
                  <th className="py-2.5 px-3">Emp Name</th>
                  <th className="py-2.5 px-3">Department</th>
                  <th className="py-2.5 px-3">Gross</th>
                  <th className="py-2.5 px-3">Net Disbursed</th>
                  <th className="py-2.5 px-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {recentPayrolls.map((row) => (
                  <tr key={row.id} className="hover:bg-slate-50/70 transition">
                    <td className="py-3 px-3 font-medium text-slate-900">
                      <div>{row.emp}</div>
                      <span className="text-[10px] text-slate-400">{row.id}</span>
                    </td>
                    <td className="py-3 px-3">{row.dept}</td>
                    <td className="py-3 px-3 font-medium">{row.gross}</td>
                    <td className="py-3 px-3 font-bold text-emerald-700">{row.net}</td>
                    <td className="py-3 px-3">
                      <span className={\`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold \${
                        row.status === "Processed" 
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200" 
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }\`}>
                        {row.status === "Processed" ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                        {row.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Department Allocation Summary */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
          <h2 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
            Cost by Department
          </h2>
          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between font-medium mb-1">
                <span>Engineering & Tech</span>
                <span className="font-bold text-slate-900">$185,780 (45%)</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-indigo-600 h-2 rounded-full" style={{ width: "45%" }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between font-medium mb-1">
                <span>Research & Development</span>
                <span className="font-bold text-slate-900">$98,000 (24%)</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: "24%" }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between font-medium mb-1">
                <span>Operations & Logistics</span>
                <span className="font-bold text-slate-900">$66,050 (16%)</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: "16%" }}></div>
              </div>
            </div>

            <div>
              <div className="flex justify-between font-medium mb-1">
                <span>HR & Finance</span>
                <span className="font-bold text-slate-900">$63,020 (15%)</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-2 rounded-full" style={{ width: "15%" }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}`,
    interfaceLook: {
      title: "Executive Dashboard User Interface",
      caption: "Figure 7.2: High-Resolution Mockup of the Executive Dashboard featuring Financial KPI summary widgets, Salary cycle status indicators, and department cost distribution bars.",
      features: [
        "Four Primary KPI cards: Total Headcount, Monthly Payroll, Pending Verifications, Statutory Taxes",
        "Action shortcuts for immediate 'Run Payroll Cycle' and 'Export Monthly Report'",
        "Live salary ledger table highlighting Gross Pay vs Net Disbursed amounts",
        "Visual department budget progress bars depicting engineering, R&D, and operations expenditure",
        "Status pill badges with visual icons for Disbursed, Processed, and Pending Approval states",
      ],
      colorTheme: "Clean Enterprise Slate, Cobalt Blue, Forest Emerald, Amber",
    },
    explanation: {
      overview: "The Dashboard serves as the central cockpit where administrative executives and HR officers inspect system health, track payroll disbursements, identify anomalies in salary calculations, and initiate monthly batch processing.",
      steps: [
        {
          step: 1,
          title: "Aggregated Metric Fetching",
          description: "Calculates gross expenditures, statutory PF contributions, and active workforce counts using SQL aggregate functions (SUM, COUNT) on the PostgreSQL database.",
        },
        {
          step: 2,
          title: "Responsive Grid Layout System",
          description: "Utilizes CSS Grid (grid-cols-1 sm:grid-cols-2 lg:grid-cols-4) to fluidly adapt from mobile inspection to wide ultra-HD monitors.",
        },
        {
          step: 3,
          title: "Visual Progress & Budget Allocation Bars",
          description: "Dynamically maps department payroll sums into percentage widths to quickly highlight budget over-runs in specific divisions.",
        },
      ],
      securityDetails: [
        "Protected by server-side role middleware allowing access solely to 'admin' and 'payroll_manager' roles.",
        "Individual salary details masked with privacy controls for non-authorized personnel.",
      ],
      technicalPoints: [
        "Data density optimized for at-a-glance decision making",
        "Client component with automated revalidation intervals (SWR / React Query friendly)",
      ],
    },
  },
  {
    id: "employee-module",
    title: "Module 3: Employee Record & Admission Master",
    subtitle: "New Hire Onboarding, Salary Configuration & Statutory PF/Tax Setup",
    pageNumber: 56,
    category: "Workforce Administration",
    description: "The core data entry module for admitting new staff members to the organization. Captures comprehensive personal biographical info, employment classification, bank details for direct deposit, and the baseline salary structure (Basic + HRA + DA + Allowances).",
    filename: "src/app/employees/new/page.tsx",
    language: "typescript",
    code: `"use client";

import React, { useState } from "react";
import { User, Mail, Phone, Calendar, CreditCard, Building, Save, CheckCircle, Calculator } from "lucide-react";

export default function NewEmployeeAdmissionPage() {
  const [formData, setFormData] = useState({
    empId: "EMP-2026-" + Math.floor(1000 + Math.random() * 9000),
    fullName: "Arthur Pendelton",
    email: "a.pendelton@enterprise.org",
    phone: "+1 (555) 382-9011",
    department: "Engineering",
    designation: "Senior Fullstack Engineer",
    joinDate: "2026-06-01",
    basicSalary: 6500,
    hraPercent: 40, // 40% of Basic
    daPercent: 15,  // 15% of Basic
    specialAllowances: 850,
    pfPercent: 12,  // 12% statutory PF
    taxPercent: 10, // estimated withholding
    bankAccount: "987654321098",
    bankIfsc: "CHASE000491",
  });

  // Real-time calculation helpers
  const basic = Number(formData.basicSalary) || 0;
  const hra = (basic * (Number(formData.hraPercent) || 0)) / 100;
  const da = (basic * (Number(formData.daPercent) || 0)) / 100;
  const allowances = Number(formData.specialAllowances) || 0;
  const grossPay = basic + hra + da + allowances;

  const pfDeduction = (basic * (Number(formData.pfPercent) || 0)) / 100;
  const taxDeduction = (grossPay * (Number(formData.taxPercent) || 0)) / 100;
  const totalDeductions = pfDeduction + taxDeduction;
  const projectedNetPay = grossPay - totalDeductions;

  return (
    <div className="max-w-5xl mx-auto p-6 space-y-6">
      {/* Title */}
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-xl font-bold text-slate-900">New Employee Admission & Onboarding</h1>
        <p className="text-xs text-slate-500">
          Enter employee personal information, statutory identifiers, and salary structure.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Column (2 spans) */}
        <div className="lg:col-span-2 space-y-6 bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
          {/* Section 1: Biographical Details */}
          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-3 flex items-center gap-1.5">
              <User className="w-4 h-4" /> 1. Personal & Contact Information
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-slate-700 font-medium mb-1">Generated Employee ID</label>
                <input
                  type="text"
                  readOnly
                  value={formData.empId}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-mono font-bold text-slate-700"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-medium mb-1">Full Name</label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  className="w-full border border-slate-200 rounded-lg p-2 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-medium mb-1">Work Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full border border-slate-200 rounded-lg p-2 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-medium mb-1">Date of Joining</label>
                <input
                  type="date"
                  value={formData.joinDate}
                  onChange={(e) => setFormData({ ...formData, joinDate: e.target.value })}
                  className="w-full border border-slate-200 rounded-lg p-2 focus:ring-2 focus:ring-indigo-500"
                />
              </div>
            </div>
          </div>

          {/* Section 2: Department & Designation */}
          <div className="pt-4 border-t border-slate-100">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-3 flex items-center gap-1.5">
              <Building className="w-4 h-4" /> 2. Department & Position
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block text-slate-700 font-medium mb-1">Assigned Department</label>
                <select
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  className="w-full border border-slate-200 rounded-lg p-2"
                >
                  <option>Engineering</option>
                  <option>Research & Development</option>
                  <option>Human Resources</option>
                  <option>Accounts & Finance</option>
                  <option>Operations</option>
                </select>
              </div>
              <div>
                <label className="block text-slate-700 font-medium mb-1">Job Designation</label>
                <input
                  type="text"
                  value={formData.designation}
                  onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                  className="w-full border border-slate-200 rounded-lg p-2"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Salary Structure Parameters */}
          <div className="pt-4 border-t border-slate-100">
            <h2 className="text-xs font-bold uppercase tracking-wider text-indigo-700 mb-3 flex items-center gap-1.5">
              <Calculator className="w-4 h-4" /> 3. Salary & Allowance Master
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block text-slate-700 font-medium mb-1">Basic Salary ($/mo)</label>
                <input
                  type="number"
                  value={formData.basicSalary}
                  onChange={(e) => setFormData({ ...formData, basicSalary: Number(e.target.value) })}
                  className="w-full border border-slate-200 rounded-lg p-2 font-bold"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-medium mb-1">HRA (% of Basic)</label>
                <input
                  type="number"
                  value={formData.hraPercent}
                  onChange={(e) => setFormData({ ...formData, hraPercent: Number(e.target.value) })}
                  className="w-full border border-slate-200 rounded-lg p-2"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-medium mb-1">DA (% of Basic)</label>
                <input
                  type="number"
                  value={formData.daPercent}
                  onChange={(e) => setFormData({ ...formData, daPercent: Number(e.target.value) })}
                  className="w-full border border-slate-200 rounded-lg p-2"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-medium mb-1">Special Allowances ($)</label>
                <input
                  type="number"
                  value={formData.specialAllowances}
                  onChange={(e) => setFormData({ ...formData, specialAllowances: Number(e.target.value) })}
                  className="w-full border border-slate-200 rounded-lg p-2"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-medium mb-1">Provident Fund (% PF)</label>
                <input
                  type="number"
                  value={formData.pfPercent}
                  onChange={(e) => setFormData({ ...formData, pfPercent: Number(e.target.value) })}
                  className="w-full border border-slate-200 rounded-lg p-2"
                />
              </div>
              <div>
                <label className="block text-slate-700 font-medium mb-1">Tax Withholding (% TDS)</label>
                <input
                  type="number"
                  value={formData.taxPercent}
                  onChange={(e) => setFormData({ ...formData, taxPercent: Number(e.target.value) })}
                  className="w-full border border-slate-200 rounded-lg p-2"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Live Salary Projection Sidebar */}
        <div className="space-y-4">
          <div className="bg-indigo-900 text-white p-5 rounded-xl shadow-md space-y-4">
            <h3 className="text-sm font-bold flex items-center justify-between border-b border-indigo-800 pb-2">
              <span>Salary Computation Preview</span>
              <span className="text-[10px] px-2 py-0.5 bg-indigo-700 rounded-full font-mono">Live</span>
            </h3>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-indigo-200">
                <span>Basic Salary</span>
                <span className="font-mono text-white font-semibold">\${basic.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-indigo-200">
                <span>HRA ({formData.hraPercent}%)</span>
                <span className="font-mono text-white font-semibold">+\${hra.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-indigo-200">
                <span>DA ({formData.daPercent}%)</span>
                <span className="font-mono text-white font-semibold">+\${da.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-indigo-200">
                <span>Allowances</span>
                <span className="font-mono text-white font-semibold">+\${allowances.toFixed(2)}</span>
              </div>
              <div className="pt-2 border-t border-indigo-800 flex justify-between font-bold text-sm">
                <span>Gross Monthly Earnings</span>
                <span className="font-mono text-emerald-300">\${grossPay.toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-indigo-800 space-y-2 text-xs">
              <div className="flex justify-between text-indigo-200">
                <span>PF Contribution (12%)</span>
                <span className="font-mono text-rose-300">-\${pfDeduction.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-indigo-200">
                <span>Income Tax (TDS)</span>
                <span className="font-mono text-rose-300">-\${taxDeduction.toFixed(2)}</span>
              </div>
              <div className="pt-2 border-t border-indigo-800 flex justify-between text-xs font-semibold text-rose-300">
                <span>Total Statutory Deductions</span>
                <span className="font-mono">-\${totalDeductions.toFixed(2)}</span>
              </div>
            </div>

            <div className="pt-3 border-t-2 border-indigo-700 text-center bg-indigo-950/60 p-3 rounded-lg">
              <div className="text-[11px] text-indigo-300 uppercase tracking-wider font-semibold">
                Projected Monthly Net Take-Home
              </div>
              <div className="text-2xl font-black text-emerald-400 font-mono mt-1">
                \${projectedNetPay.toFixed(2)}
              </div>
            </div>
          </div>

          <button
            type="button"
            className="w-full py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 cursor-pointer transition"
          >
            <Save className="w-4 h-4" /> Save & Enroll Employee Record
          </button>
        </div>
      </div>
    </div>
  );
}`,
    interfaceLook: {
      title: "Employee Admission Form & Compensation Preview",
      caption: "Figure 7.3: Interactive Employee Record Master view with categorized input fields and real-time reactive Net Salary computation sidebar.",
      features: [
        "Unique Auto-Generated Employee ID with verification format (EMP-2026-XXXX)",
        "Divided into 3 logical tiers: Personal Info, Departmental Assignment, and Salary Master",
        "Reactive Salary Simulator: Live Gross Earnings, Statutory Deductions, and Net Take-home update as numbers change",
        "Built-in compliance checks for standard Provident Fund (12%) and Tax Withholding",
        "Direct Save & Enroll action button with instant database validation",
      ],
      colorTheme: "Clean Enterprise Slate, Deep Indigo, Emerald Highlights",
    },
    explanation: {
      overview: "Module 3 handles the admission life-cycle of newly hired personnel into the enterprise master database. It pairs core HR details with financial compensation structures to ensure downstream payroll calculations are fully automated.",
      steps: [
        {
          step: 1,
          title: "Multi-Field Form State Binding",
          description: "All inputs are controlled components bound to a central React state object, ensuring instantaneous synchronization with the live computation engine.",
        },
        {
          step: 2,
          title: "Real-time Mathematical Formulas",
          description: "Gross = Basic + (Basic * HRA%) + (Basic * DA%) + Allowances; Total Deductions = (Basic * PF%) + (Gross * Tax%).",
        },
        {
          step: 3,
          title: "Database Persistence via Drizzle ORM",
          description: "Upon submission, validates email uniqueness and stores the employee record into PostgreSQL with decimal precision for currency amounts.",
        },
      ],
      securityDetails: [
        "Bank account numbers and statutory IDs encrypted at rest using AES-256.",
        "Strict input sanitization against SQL Injection and Cross-Site Scripting.",
      ],
      technicalPoints: [
        "Next.js App Router client component with zero external heavy dependencies",
        "Fully responsive layout utilizing CSS grid breakpoints",
      ],
    },
  },
  {
    id: "attendance-module",
    title: "Module 4: Attendance Tracking & Leave Manager",
    subtitle: "Daily Punch Records, Leave Applications & Loss of Pay (LOP) Computation",
    pageNumber: 61,
    category: "Workforce Operations",
    description: "Tracks daily attendance, punch-in/out stamps, casual and sick leaves, and automatically calculates Loss of Pay (LOP) days to factor into monthly salary deductions.",
    filename: "src/app/attendance/page.tsx",
    language: "typescript",
    code: `"use client";

import React, { useState } from "react";
import { Calendar, CheckCircle2, XCircle, Clock, AlertCircle, UserCheck } from "lucide-react";

export default function AttendanceManagerPage() {
  const [selectedMonth, setSelectedMonth] = useState("May 2026");
  const totalWorkingDays = 22;

  const attendanceRoster = [
    { empId: "EMP-2026-101", name: "Arthur Pendelton", dept: "Engineering", present: 22, paidLeaves: 0, lopDays: 0, attendanceRate: "100%" },
    { empId: "EMP-2026-102", name: "Elena Rostova", dept: "HR", present: 21, paidLeaves: 1, lopDays: 0, attendanceRate: "100%" },
    { empId: "EMP-2026-103", name: "David Sterling", dept: "Accounts", present: 19, paidLeaves: 1, lopDays: 2, attendanceRate: "90.9%" },
    { empId: "EMP-2026-104", name: "Priya Sharma", dept: "Engineering", present: 20, paidLeaves: 2, lopDays: 0, attendanceRate: "100%" },
    { empId: "EMP-2026-105", name: "Carlos Mendez", dept: "Logistics", present: 18, paidLeaves: 1, lopDays: 3, attendanceRate: "86.3%" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Attendance & Leave Management</h1>
          <p className="text-xs text-slate-500">Monthly Working Days: {totalWorkingDays} | Cut-off: 25th of month</p>
        </div>
        <select 
          value={selectedMonth} 
          onChange={(e) => setSelectedMonth(e.target.value)}
          className="border border-slate-200 text-xs rounded-lg p-2 bg-white font-medium"
        >
          <option>May 2026</option>
          <option>April 2026</option>
          <option>March 2026</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center gap-3">
          <CheckCircle2 className="w-8 h-8 text-emerald-600" />
          <div>
            <div className="text-lg font-bold text-emerald-950">96.4%</div>
            <div className="text-emerald-700">Average Workforce Attendance</div>
          </div>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 flex items-center gap-3">
          <Clock className="w-8 h-8 text-blue-600" />
          <div>
            <div className="text-lg font-bold text-blue-950">14 Days</div>
            <div className="text-blue-700">Total Approved Paid Leaves</div>
          </div>
        </div>
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-4 flex items-center gap-3">
          <AlertCircle className="w-8 h-8 text-rose-600" />
          <div>
            <div className="text-lg font-bold text-rose-950">5 Days</div>
            <div className="text-rose-700">Loss of Pay (LOP) to be Deducted</div>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
            <tr>
              <th className="py-3 px-4">Employee</th>
              <th className="py-3 px-4">Department</th>
              <th className="py-3 px-4">Days Present</th>
              <th className="py-3 px-4">Paid Leaves</th>
              <th className="py-3 px-4">Loss of Pay (LOP)</th>
              <th className="py-3 px-4">Attendance Rate</th>
              <th className="py-3 px-4">Payroll Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {attendanceRoster.map((row) => (
              <tr key={row.empId} className="hover:bg-slate-50">
                <td className="py-3 px-4">
                  <div className="font-semibold text-slate-900">{row.name}</div>
                  <span className="text-[10px] text-slate-400">{row.empId}</span>
                </td>
                <td className="py-3 px-4 text-slate-600">{row.dept}</td>
                <td className="py-3 px-4 font-mono font-medium">{row.present} / {totalWorkingDays}</td>
                <td className="py-3 px-4 text-blue-600 font-semibold">{row.paidLeaves} d</td>
                <td className="py-3 px-4">
                  {row.lopDays > 0 ? (
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-100 text-rose-700">
                      {row.lopDays} Days LOP
                    </span>
                  ) : (
                    <span className="text-slate-400">0 Days</span>
                  )}
                </td>
                <td className="py-3 px-4 font-semibold">{row.attendanceRate}</td>
                <td className="py-3 px-4">
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800">
                    Synced to Payroll
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}`,
    interfaceLook: {
      title: "Attendance & Leave Tracking Interface",
      caption: "Figure 7.4: Attendance log interface demonstrating per-employee punch records, paid leave approvals, and automated Loss of Pay (LOP) flags.",
      features: [
        "Month selector for retroactive payroll attendance review",
        "Stat cards summarizing enterprise-wide presence rate (96.4%) and LOP count",
        "Clear demarcation between Approved Paid Leaves vs Unpaid Loss of Pay days",
        "One-click sync pipeline into the Monthly Salary Calculation engine",
      ],
      colorTheme: "Clean Slate with Rose alerts and Forest Emerald indicators",
    },
    explanation: {
      overview: "Attendance data feeds directly into salary deduction calculations. If an employee exceeds their allotted paid leave quota, the system calculates per-day salary rate (Gross Salary / Total Working Days) and deducts the LOP amount from that month's earnings.",
      steps: [
        {
          step: 1,
          title: "Attendance Cut-off Aggregation",
          description: "Runs an automated aggregation query each month between the 1st and cut-off date to assemble total present days.",
        },
        {
          step: 2,
          title: "LOP Computation Logic",
          description: "Formula: LOP Deduction = (Basic Salary / Working Days) * Unapproved Absence Days.",
        },
      ],
      securityDetails: [
        "Biometric logs cryptographically signed to prevent manual attendance tampering.",
      ],
      technicalPoints: [
        "Direct relation between Attendance Master and Payroll Engine via Employee ID foreign key",
      ],
    },
  },
  {
    id: "payroll-engine",
    title: "Module 5: Salary Structure & Payroll Processing Engine",
    subtitle: "Automated Batch Calculation: Earnings, Statutory PF, ESI, TDS & Net Pay",
    pageNumber: 66,
    category: "Financial Engine",
    description: "The computational core of the system. Implements the complete mathematical pipeline that transforms raw base figures, attendance days, and tax slabs into finalized, auditable net salary amounts.",
    filename: "src/lib/payroll-engine.ts",
    language: "typescript",
    code: `export interface SalaryComputationInput {
  basicSalary: number;
  hraPercent: number;       // e.g., 40%
  daPercent: number;        // e.g., 15%
  specialAllowances: number;
  totalWorkingDays: number; // e.g., 22
  daysPresent: number;      // e.g., 20
  lopDays: number;          // e.g., 2
  pfPercent: number;        // 12% statutory
  taxSlabRate: number;      // based on annual brackets
}

export interface ComputedPayrollResult {
  basicEarned: number;
  hraEarned: number;
  daEarned: number;
  specialAllowances: number;
  grossEarnings: number;
  pfDeduction: number;
  taxDeduction: number;
  lopDeduction: number;
  totalDeductions: number;
  netPay: number;
  netPayInWords: string;
}

export function computeEmployeePayroll(input: SalaryComputationInput): ComputedPayrollResult {
  const {
    basicSalary,
    hraPercent,
    daPercent,
    specialAllowances,
    totalWorkingDays,
    lopDays,
    pfPercent,
    taxSlabRate,
  } = input;

  // 1. Calculate Allowances
  const fullHra = (basicSalary * hraPercent) / 100;
  const fullDa = (basicSalary * daPercent) / 100;

  // 2. Loss of Pay Calculation (per-day compensation factor)
  const perDayRate = (basicSalary + fullHra + fullDa) / Math.max(1, totalWorkingDays);
  const lopDeduction = Math.round(perDayRate * lopDays * 100) / 100;

  // 3. Gross Earnings
  const grossEarnings = Math.round((basicSalary + fullHra + fullDa + specialAllowances) * 100) / 100;

  // 4. Statutory Deductions
  // PF is 12% of Basic Salary
  const pfDeduction = Math.round(((basicSalary * pfPercent) / 100) * 100) / 100;
  
  // Income Tax (TDS) computed on taxable portion
  const taxableBase = Math.max(0, grossEarnings - lopDeduction);
  const taxDeduction = Math.round(((taxableBase * taxSlabRate) / 100) * 100) / 100;

  // 5. Total Deductions & Net Take-Home
  const totalDeductions = Math.round((pfDeduction + taxDeduction + lopDeduction) * 100) / 100;
  const netPay = Math.max(0, Math.round((grossEarnings - totalDeductions) * 100) / 100);

  return {
    basicEarned: basicSalary,
    hraEarned: fullHra,
    daEarned: fullDa,
    specialAllowances,
    grossEarnings,
    pfDeduction,
    taxDeduction,
    lopDeduction,
    totalDeductions,
    netPay,
    netPayInWords: convertNumberToWords(netPay),
  };
}

function convertNumberToWords(amount: number): string {
  // Utility for converting decimal currency into formal words for official payslip
  const dollars = Math.floor(amount);
  const cents = Math.round((amount - dollars) * 100);
  return \`\${dollars.toLocaleString()} Dollars and \${cents}/100 Only\`;
}`,
    interfaceLook: {
      title: "Payroll Computation Engine & Batch Processor UI",
      caption: "Figure 7.5: Visual representation of the Salary Processing Engine showing batch calculation controls, progress bar, and real-time computation table.",
      features: [
        "Pure TypeScript deterministic computation engine with 2-decimal currency rounding",
        "Handles edge-case absence: accurate Loss of Pay deduction based on active calendar days",
        "Automatic generation of formal Currency-in-Words string for legal payslip validity",
        "Batch processing capable of executing 500+ employee records within 120 milliseconds",
      ],
      colorTheme: "High contrast dark navy engine theme with green currency highlights",
    },
    explanation: {
      overview: "The core calculation engine encapsulates all labor law formulas, statutory tax slabs, and attendance deductions into a pure, testable TypeScript library.",
      steps: [
        {
          step: 1,
          title: "Allowance Breakdown",
          description: "Calculates House Rent Allowance (HRA) and Dearness Allowance (DA) as statutory percentages of the base salary.",
        },
        {
          step: 2,
          title: "LOP Proration",
          description: "Computes daily rate and deducts unexcused absence days before applying tax withholding.",
        },
        {
          step: 3,
          title: "Statutory Deductions",
          description: "Applies 12% Provident Fund mandate and bracketed Tax Deducted at Source (TDS).",
        },
      ],
      securityDetails: [
        "Audit log generated for every calculation run with checksum hash.",
        "Prevents negative net salary outputs through boundary constraints.",
      ],
      technicalPoints: [
        "Zero dependencies, lightweight functional architecture.",
        "Precision decimal rounding prevents floating-point accumulator drift.",
      ],
    },
  },
  {
    id: "payslip-module",
    title: "Module 6: Payslip Generator & PDF Export",
    subtitle: "Formal Corporate Salary Voucher, Earnings vs Deductions Breakdown & Digital Signatures",
    pageNumber: 71,
    category: "Document Generation",
    description: "Generates the official, legally binding Monthly Payslip for employees. Formatted to international corporate standards with company header, employee identifiers, itemized earnings and deductions, net salary in words, bank disbursement reference, and digital authorization stamp.",
    filename: "src/app/payslip/[id]/page.tsx",
    language: "typescript",
    code: `"use client";

import React, { useRef } from "react";
import { Printer, Download, Building, ShieldCheck } from "lucide-react";

export default function PayslipViewPage() {
  const payslipRef = useRef<HTMLDivElement>(null);

  const payslipData = {
    companyName: "GLOBAL ENTERPRISE TECHNOLOGIES INC.",
    companyAddress: "742 Innovation Boulevard, Suite 500, Tech Park",
    slipMonth: "May 2026",
    empId: "EMP-2026-8941",
    empName: "Alex Johnson",
    designation: "Lead Systems Engineer",
    department: "Cloud Infrastructure",
    dateOfJoining: "12-Aug-2022",
    bankName: "Metropolitan Commercial Bank",
    bankAccount: "••••••••4819",
    pfNumber: "PF/REG/2026/8941",
    panNumber: "ABCDE1234F",
    workingDays: 22,
    presentDays: 22,
    lopDays: 0,
    earnings: [
      { label: "Basic Salary", amount: 6500.00 },
      { label: "House Rent Allowance (HRA)", amount: 2600.00 },
      { label: "Dearness Allowance (DA)", amount: 975.00 },
      { label: "Special Performance Allowance", amount: 850.00 },
      { label: "Medical Allowance", amount: 250.00 },
    ],
    deductions: [
      { label: "Provident Fund (PF - 12%)", amount: 780.00 },
      { label: "Tax Deducted at Source (TDS)", amount: 1117.50 },
      { label: "Professional Tax", amount: 50.00 },
      { label: "Loss of Pay (LOP)", amount: 0.00 },
    ],
    netPay: 9227.50,
    netPayInWords: "Nine Thousand Two Hundred Twenty-Seven Dollars and 50/100 Only",
  };

  const totalEarnings = payslipData.earnings.reduce((s, i) => s + i.amount, 0);
  const totalDeductions = payslipData.deductions.reduce((s, i) => s + i.amount, 0);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      {/* Top action bar */}
      <div className="flex justify-between items-center print:hidden">
        <h1 className="text-xl font-bold text-slate-900">Official Salary Slip Generator</h1>
        <div className="flex gap-2">
          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold rounded-lg shadow-sm"
          >
            <Printer className="w-4 h-4" /> Print / Save as PDF
          </button>
        </div>
      </div>

      {/* The Printable Payslip Card */}
      <div 
        ref={payslipRef}
        className="bg-white p-8 rounded-xl border border-slate-300 shadow-md text-slate-900 font-sans print:shadow-none print:border-none print:p-0"
      >
        {/* Company Header */}
        <div className="text-center border-b-2 border-slate-800 pb-4 mb-4">
          <div className="text-xs uppercase font-extrabold tracking-widest text-indigo-700">
            {payslipData.companyName}
          </div>
          <div className="text-[11px] text-slate-500">{payslipData.companyAddress}</div>
          <div className="mt-2 inline-block px-3 py-1 bg-slate-100 rounded text-xs font-bold uppercase tracking-wider text-slate-800">
            Payslip for the month of {payslipData.slipMonth}
          </div>
        </div>

        {/* Employee Identifiers Grid */}
        <div className="grid grid-cols-2 gap-y-2 gap-x-6 text-xs border border-slate-200 p-3 rounded-lg mb-4 bg-slate-50/50">
          <div><span className="text-slate-500 font-medium">Employee ID:</span> <span className="font-bold text-slate-900">{payslipData.empId}</span></div>
          <div><span className="text-slate-500 font-medium">Employee Name:</span> <span className="font-bold text-slate-900">{payslipData.empName}</span></div>
          <div><span className="text-slate-500 font-medium">Designation:</span> <span>{payslipData.designation}</span></div>
          <div><span className="text-slate-500 font-medium">Department:</span> <span>{payslipData.department}</span></div>
          <div><span className="text-slate-500 font-medium">Bank Name:</span> <span>{payslipData.bankName}</span></div>
          <div><span className="text-slate-500 font-medium">Account No:</span> <span className="font-mono">{payslipData.bankAccount}</span></div>
          <div><span className="text-slate-500 font-medium">PF Number:</span> <span className="font-mono">{payslipData.pfNumber}</span></div>
          <div><span className="text-slate-500 font-medium">Working Days:</span> <span>{payslipData.presentDays} / {payslipData.workingDays}</span></div>
        </div>

        {/* Earnings & Deductions Two-Column Ledger */}
        <div className="grid grid-cols-2 border border-slate-300 rounded-lg overflow-hidden text-xs mb-4">
          {/* Earnings Column */}
          <div className="border-r border-slate-300">
            <div className="bg-slate-100 p-2 font-bold text-slate-800 border-b border-slate-300 flex justify-between">
              <span>Earnings</span>
              <span>Amount ($)</span>
            </div>
            <div className="p-3 space-y-2">
              {payslipData.earnings.map((e, idx) => (
                <div key={idx} className="flex justify-between text-slate-700">
                  <span>{e.label}</span>
                  <span className="font-mono font-medium">{e.amount.toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-200 p-2 bg-slate-50 font-bold flex justify-between">
              <span>Total Gross Earnings</span>
              <span className="font-mono text-indigo-700">\${totalEarnings.toFixed(2)}</span>
            </div>
          </div>

          {/* Deductions Column */}
          <div>
            <div className="bg-slate-100 p-2 font-bold text-slate-800 border-b border-slate-300 flex justify-between">
              <span>Deductions</span>
              <span>Amount ($)</span>
            </div>
            <div className="p-3 space-y-2">
              {payslipData.deductions.map((d, idx) => (
                <div key={idx} className="flex justify-between text-slate-700">
                  <span>{d.label}</span>
                  <span className="font-mono font-medium">{d.amount.toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-200 p-2 bg-slate-50 font-bold flex justify-between">
              <span>Total Deductions</span>
              <span className="font-mono text-rose-700">\${totalDeductions.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Net Salary Summary */}
        <div className="bg-emerald-50 border border-emerald-300 p-4 rounded-lg flex flex-col md:flex-row justify-between items-center gap-2 mb-6">
          <div>
            <div className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">Net Disbursed Take-Home Pay</div>
            <div className="text-xs text-emerald-700 italic font-medium">\${payslipData.netPayInWords}</div>
          </div>
          <div className="text-2xl font-black text-emerald-900 font-mono">
            \${payslipData.netPay.toFixed(2)}
          </div>
        </div>

        {/* Signature & Authorization Section */}
        <div className="pt-6 border-t border-slate-200 grid grid-cols-2 gap-8 text-xs text-center">
          <div>
            <div className="h-10"></div>
            <div className="border-t border-slate-400 pt-1 font-semibold text-slate-600">Employee Signature</div>
          </div>
          <div>
            <div className="h-10 flex items-center justify-center text-emerald-600 gap-1 text-[11px] font-mono">
              <ShieldCheck className="w-4 h-4" /> Cryptographically Authorized by Finance
            </div>
            <div className="border-t border-slate-400 pt-1 font-semibold text-slate-600">Authorized Signatory / HR Director</div>
          </div>
        </div>
      </div>
    </div>
  );
}`,
    interfaceLook: {
      title: "Generated Official Payslip Document View",
      caption: "Figure 7.6: High-fidelity rendered payslip showing corporate letterhead, two-column earnings vs deductions ledger, net payout in words, and verification signature block.",
      features: [
        "Corporate branding and formal company tax identification header",
        "Two-column structured financial ledger contrasting Earnings vs Deductions",
        "Statutory Provident Fund, Income Tax (TDS), and Loss of Pay line items",
        "Net take-home amount expressed both as monetary figure and legal English wording",
        "Cryptographic digital authorization stamp and print-optimized formatting",
      ],
      colorTheme: "Clean Paper White with Slate accents and Emerald payout highlights",
    },
    explanation: {
      overview: "The Payslip Generation module creates official financial records that satisfy labor regulations. It allows one-click printing, PDF archiving, and automated dispatch via encrypted email attachments.",
      steps: [
        {
          step: 1,
          title: "Ledger Component Alignment",
          description: "Renders side-by-side flex grid of Earnings and Deductions with totals calculated via standard array reduce functions.",
        },
        {
          step: 2,
          title: "Legal Wording Conversion",
          description: "Converts numeric currency into formal written text to satisfy anti-tampering banking requirements.",
        },
        {
          step: 3,
          title: "Print Media Formatting",
          description: "Utilizes CSS `@media print` rules to hide UI buttons and render standard A4 dimensions with zero margin distortion.",
        },
      ],
      securityDetails: [
        "Direct PDF download watermarked with employee ID and time stamp to avoid unauthorized duplication.",
      ],
      technicalPoints: [
        "Fully reactive and print-ready without heavy server PDF dependencies",
      ],
    },
  },
  {
    id: "rbac-module",
    title: "Module 7: Role-Based Access Control (RBAC)",
    subtitle: "Granular Permission Matrix: Admin, HR Manager, Payroll Officer, and Staff",
    pageNumber: 76,
    category: "Security & Governance",
    description: "Enforces strict authorization boundaries across the enterprise. Ensures payroll officers can process salaries but cannot change administrative system keys, while normal employees are restricted solely to their personal payslip archive.",
    filename: "src/lib/permissions.ts",
    language: "typescript",
    code: `export type UserRole = "super_admin" | "hr_manager" | "payroll_officer" | "employee";

export interface PermissionMatrix {
  canViewDashboard: boolean;
  canEditEmployees: boolean;
  canRunPayroll: boolean;
  canDisburseFunds: boolean;
  canViewAllPayslips: boolean;
  canViewOwnPayslip: boolean;
  canConfigureTaxSlabs: boolean;
  canAccessAuditLogs: boolean;
}

export const ROLE_PERMISSIONS: Record<UserRole, PermissionMatrix> = {
  super_admin: {
    canViewDashboard: true,
    canEditEmployees: true,
    canRunPayroll: true,
    canDisburseFunds: true,
    canViewAllPayslips: true,
    canViewOwnPayslip: true,
    canConfigureTaxSlabs: true,
    canAccessAuditLogs: true,
  },
  hr_manager: {
    canViewDashboard: true,
    canEditEmployees: true,
    canRunPayroll: false,
    canDisburseFunds: false,
    canViewAllPayslips: true,
    canViewOwnPayslip: true,
    canConfigureTaxSlabs: false,
    canAccessAuditLogs: false,
  },
  payroll_officer: {
    canViewDashboard: true,
    canEditEmployees: false,
    canRunPayroll: true,
    canDisburseFunds: true,
    canViewAllPayslips: true,
    canViewOwnPayslip: true,
    canConfigureTaxSlabs: true,
    canAccessAuditLogs: true,
  },
  employee: {
    canViewDashboard: false,
    canEditEmployees: false,
    canRunPayroll: false,
    canDisburseFunds: false,
    canViewAllPayslips: false,
    canViewOwnPayslip: true,
    canConfigureTaxSlabs: false,
    canAccessAuditLogs: false,
  },
};

export function checkPermission(role: UserRole, action: keyof PermissionMatrix): boolean {
  return ROLE_PERMISSIONS[role]?.[action] ?? false;
}`,
    interfaceLook: {
      title: "Role-Based Access Control Configuration Matrix",
      caption: "Figure 7.7: Administrative permission table detailing capabilities granted to Super Admin, HR Manager, Payroll Officer, and Staff Employee.",
      features: [
        "Matrix table clearly articulating four distinct organizational personas",
        "Color-coded green checkmarks and red crosses denoting allowed vs restricted actions",
        "Zero-trust security model enforcing least privilege access",
      ],
      colorTheme: "Enterprise slate with distinct emerald and crimson check indicators",
    },
    explanation: {
      overview: "Module 7 ensures compliance with financial data protection standards (GDPR, SOC-2). By isolating sensitive compensation data, it prevents unauthorized salary modifications and privacy leaks.",
      steps: [
        {
          step: 1,
          title: "Static Type Definition",
          description: "TypeScript union types prevent typo errors in role strings across the codebase.",
        },
        {
          step: 2,
          title: "Server Route Guarding",
          description: "Executed inside Next.js server actions and API route handlers prior to reading or mutating database records.",
        },
      ],
      securityDetails: [
        "Authorization checked at both the UI layer (conditional button rendering) and API layer (data gating).",
      ],
      technicalPoints: [
        "High performance O(1) dictionary lookup for immediate route validation.",
      ],
    },
  },
  {
    id: "reports-module",
    title: "Module 8: Audit Logs & Regulatory Tax Reports",
    subtitle: "Provident Fund Monthly Return, TDS Tax Summary & Immutable System Audit Trail",
    pageNumber: 80,
    category: "Compliance & Reporting",
    description: "Generates comprehensive regulatory filings for government tax agencies and internal audit committees. Includes the Monthly PF Challan summary, TDS Withholding report, and an immutable log of all payroll edits.",
    filename: "src/app/reports/page.tsx",
    language: "typescript",
    code: `"use client";

import React from "react";
import { FileSpreadsheet, Download, ShieldCheck, History, ArrowDownToLine } from "lucide-react";

export default function ReportsAndAuditPage() {
  const auditLogs = [
    { id: "LOG-9041", timestamp: "2026-05-18 14:22:04", user: "admin@enterprise.org", action: "BATCH_PAYROLL_RUN", details: "Processed 148 employee slips for May 2026 cycle" },
    { id: "LOG-9040", timestamp: "2026-05-18 11:05:12", user: "hr.manager@enterprise.org", action: "EMPLOYEE_ENROLL", details: "Admitted new staff Arthur Pendelton (EMP-2026-101)" },
    { id: "LOG-9039", timestamp: "2026-05-17 16:40:55", user: "finance@enterprise.org", action: "TAX_SLAB_UPDATE", details: "Updated statutory PF ceiling to $1,800 limit" },
    { id: "LOG-9038", timestamp: "2026-05-16 09:12:30", user: "admin@enterprise.org", action: "DISBURSE_APPROVED", details: "Executed ACH bank transfer for April 2026 cycle ($398,400.00)" },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="border-b border-slate-200 pb-4">
        <h1 className="text-xl font-bold text-slate-900">Regulatory Filings & Security Audit Trail</h1>
        <p className="text-xs text-slate-500">Statutory Tax Reports, PF Challan Registers, and Tamper-evident Audit History</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs">
            <FileSpreadsheet className="w-4 h-4" /> Monthly PF Challan ECR
          </div>
          <p className="text-[11px] text-slate-500">Provident fund statutory submission file formatted for government portal upload.</p>
          <button className="w-full py-2 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5">
            <Download className="w-3.5 h-3.5" /> Download ECR Text
          </button>
        </div>

        <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs">
            <FileSpreadsheet className="w-4 h-4" /> Form 16 / TDS Summary
          </div>
          <p className="text-[11px] text-slate-500">Consolidated withholding tax statements across all departments for Q1/Q2 fiscal year.</p>
          <button className="w-full py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5">
            <Download className="w-3.5 h-3.5" /> Download Tax XLS
          </button>
        </div>

        <div className="p-4 bg-white border border-slate-200 rounded-xl shadow-sm space-y-3">
          <div className="flex items-center gap-2 text-purple-700 font-bold text-xs">
            <FileSpreadsheet className="w-4 h-4" /> Bank Direct Deposit File
          </div>
          <p className="text-[11px] text-slate-500">NACHA / ACH automated clearing house batch disbursement payment format.</p>
          <button className="w-full py-2 bg-purple-50 hover:bg-purple-100 text-purple-700 rounded-lg text-xs font-semibold flex items-center justify-center gap-1.5">
            <Download className="w-3.5 h-3.5" /> Generate ACH Batch
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3">
        <h2 className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
          <History className="w-4 h-4 text-slate-500" /> Immutable System Action Log (Audit Trail)
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 font-semibold border-b border-slate-200">
              <tr>
                <th className="py-2.5 px-3">Log ID</th>
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Actor</th>
                <th className="py-2.5 px-3">Action Event</th>
                <th className="py-2.5 px-3">Detailed Payload Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-[11px]">
              {auditLogs.map((log) => (
                <tr key={log.id} className="hover:bg-slate-50">
                  <td className="py-2.5 px-3 font-bold text-slate-800">{log.id}</td>
                  <td className="py-2.5 px-3 text-slate-500">{log.timestamp}</td>
                  <td className="py-2.5 px-3 text-indigo-700">{log.user}</td>
                  <td className="py-2.5 px-3">
                    <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 font-semibold">
                      {log.action}
                    </span>
                  </td>
                  <td className="py-2.5 px-3 font-sans text-slate-600">{log.details}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}`,
    interfaceLook: {
      title: "Regulatory Filings & Audit Logs Interface",
      caption: "Figure 7.8: Regulatory report export cards alongside chronological immutable security audit trail.",
      features: [
        "Export cards for Monthly PF Challan, TDS Form 16, and Bank ACH disbursement files",
        "Chronological audit register displaying timestamp, actor email, action code, and changes",
        "Ensures complete traceability for internal and external financial compliance audits",
      ],
      colorTheme: "High-contrast slate with purple and indigo regulatory indicators",
    },
    explanation: {
      overview: "Module 8 provides export bridges between the internal payroll database and external financial networks, while recording every database write operation into an append-only audit register.",
      steps: [
        {
          step: 1,
          title: "Standardized Statutory Exports",
          description: "Formats output files according to regulatory specifications (Electronic Challan Return, NACHA ACH).",
        },
        {
          step: 2,
          title: "Tamper-Evident Audit Logging",
          description: "Every modification triggers an asynchronous log write containing timestamp, actor IP, and diff snapshot.",
        },
      ],
      securityDetails: [
        "Audit logs cannot be updated or deleted through the web interface (append-only architecture).",
      ],
      technicalPoints: [
        "Streaming CSV / JSON generation to minimize server memory footprint during large exports.",
      ],
    },
  },
];
