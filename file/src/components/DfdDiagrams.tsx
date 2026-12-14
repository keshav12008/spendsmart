import React from "react";

interface DfdDiagramProps {
  type: "context_dfd" | "level1_dfd" | "level2_dfd" | "er_diagram" | "system_arch" | "gantt" | "roi_chart";
  caption?: string;
}

export const DfdDiagram: React.FC<DfdDiagramProps> = ({ type, caption }) => {
  if (type === "context_dfd") {
    return (
      <div className="my-6 p-4 bg-slate-50 border border-slate-300 rounded-xl">
        <div className="text-center mb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
            Level 0 Data Flow Diagram
          </span>
        </div>
        <div className="w-full overflow-x-auto">
          <svg viewBox="0 0 800 420" className="w-full h-auto min-w-[650px] font-sans text-xs">
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569" />
              </marker>
              <filter id="shadow" x="-5%" y="-5%" width="110%" height="110%">
                <feDropShadow dx="1" dy="2" stdDeviation="2" floodOpacity="0.1" />
              </filter>
            </defs>

            {/* Central System Process 0.0 */}
            <circle cx="400" cy="210" r="85" fill="#4f46e5" filter="url(#shadow)" />
            <circle cx="400" cy="210" r="78" fill="#4338ca" stroke="#c7d2fe" strokeWidth="2" />
            <text x="400" y="195" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="13">PROCESS 0.0</text>
            <text x="400" y="215" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="14">PAYROLL MANAGEMENT</text>
            <text x="400" y="235" textAnchor="middle" fill="#ffffff" fontWeight="bold" fontSize="14">SYSTEM</text>
            <text x="400" y="252" textAnchor="middle" fill="#c7d2fe" fontSize="10">(Enterprise Web App)</text>

            {/* Entity 1: HR Department (Top Left) */}
            <rect x="50" y="40" width="160" height="65" rx="6" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2" filter="url(#shadow)" />
            <rect x="50" y="40" width="160" height="20" rx="6" fill="#e0f2fe" />
            <text x="130" y="55" textAnchor="middle" fontWeight="bold" fill="#0369a1">EXTERNAL ENTITY</text>
            <text x="130" y="80" textAnchor="middle" fontWeight="bold" fill="#0f172a" fontSize="13">HR Department</text>

            {/* Entity 2: Timekeeping / Biometric (Bottom Left) */}
            <rect x="50" y="310" width="160" height="65" rx="6" fill="#ffffff" stroke="#10b981" strokeWidth="2" filter="url(#shadow)" />
            <rect x="50" y="310" width="160" height="20" rx="6" fill="#d1fae5" />
            <text x="130" y="325" textAnchor="middle" fontWeight="bold" fill="#047857">EXTERNAL ENTITY</text>
            <text x="130" y="350" textAnchor="middle" fontWeight="bold" fill="#0f172a" fontSize="12">Biometric / Attendance</text>

            {/* Entity 3: Executive Admin (Top Right) */}
            <rect x="590" y="40" width="160" height="65" rx="6" fill="#ffffff" stroke="#8b5cf6" strokeWidth="2" filter="url(#shadow)" />
            <rect x="590" y="40" width="160" height="20" rx="6" fill="#ede9fe" />
            <text x="670" y="55" textAnchor="middle" fontWeight="bold" fill="#6d28d9">EXTERNAL ENTITY</text>
            <text x="670" y="80" textAnchor="middle" fontWeight="bold" fill="#0f172a" fontSize="13">Finance & Admin</text>

            {/* Entity 4: Staff Employee (Bottom Right) */}
            <rect x="590" y="310" width="160" height="65" rx="6" fill="#ffffff" stroke="#f59e0b" strokeWidth="2" filter="url(#shadow)" />
            <rect x="590" y="310" width="160" height="20" rx="6" fill="#fef3c7" />
            <text x="670" y="325" textAnchor="middle" fontWeight="bold" fill="#b45309">EXTERNAL ENTITY</text>
            <text x="670" y="350" textAnchor="middle" fontWeight="bold" fill="#0f172a" fontSize="13">Staff Employee</text>

            {/* Flow 1: HR -> System */}
            <line x1="210" y1="75" x2="330" y2="160" stroke="#475569" strokeWidth="1.8" markerEnd="url(#arrow)" />
            <rect x="200" y="105" width="130" height="18" fill="#ffffff" rx="3" stroke="#cbd5e1" />
            <text x="265" y="118" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="bold">Employee Onboarding</text>

            {/* Flow 2: Timekeeping -> System */}
            <line x1="210" y1="340" x2="330" y2="255" stroke="#475569" strokeWidth="1.8" markerEnd="url(#arrow)" />
            <rect x="200" y="285" width="125" height="18" fill="#ffffff" rx="3" stroke="#cbd5e1" />
            <text x="262" y="298" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="bold">Monthly Punches / LOP</text>

            {/* Flow 3: System -> Admin */}
            <line x1="470" y1="160" x2="590" y2="75" stroke="#475569" strokeWidth="1.8" markerEnd="url(#arrow)" />
            <rect x="475" y="105" width="130" height="18" fill="#ffffff" rx="3" stroke="#cbd5e1" />
            <text x="540" y="118" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="bold">Disbursement Reports</text>

            {/* Flow 4: System -> Employee */}
            <line x1="470" y1="255" x2="590" y2="340" stroke="#475569" strokeWidth="1.8" markerEnd="url(#arrow)" />
            <rect x="475" y="285" width="130" height="18" fill="#ffffff" rx="3" stroke="#cbd5e1" />
            <text x="540" y="298" textAnchor="middle" fill="#334155" fontSize="10" fontWeight="bold">Digital Payslips / Slip PDF</text>
          </svg>
        </div>
        {caption && <div className="text-center text-xs font-semibold text-slate-600 mt-2 italic">{caption}</div>}
      </div>
    );
  }

  if (type === "level1_dfd") {
    return (
      <div className="my-6 p-4 bg-slate-50 border border-slate-300 rounded-xl">
        <div className="text-center mb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
            Level 1 Data Flow Diagram (Process Decomposition)
          </span>
        </div>
        <div className="w-full overflow-x-auto">
          <svg viewBox="0 0 800 420" className="w-full h-auto min-w-[650px] font-sans text-xs">
            <defs>
              <marker id="arrow1" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 8 5 L 0 9 z" fill="#475569" />
              </marker>
            </defs>

            {/* Entity: HR */}
            <rect x="30" y="170" width="110" height="60" rx="4" fill="#ffffff" stroke="#0ea5e9" strokeWidth="2" />
            <text x="85" y="195" textAnchor="middle" fontWeight="bold" fill="#0f172a">HR Manager</text>
            <text x="85" y="212" textAnchor="middle" fill="#64748b" fontSize="10">(Actor)</text>

            {/* Process 1.0 */}
            <rect x="190" y="60" width="130" height="60" rx="12" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2" />
            <text x="255" y="85" textAnchor="middle" fontWeight="bold" fill="#312e81">1.0 Validate Input</text>
            <text x="255" y="102" textAnchor="middle" fill="#4338ca" fontSize="10">Personal & Tax ID</text>

            {/* Process 2.0 */}
            <rect x="190" y="270" width="130" height="60" rx="12" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2" />
            <text x="255" y="295" textAnchor="middle" fontWeight="bold" fill="#312e81">2.0 Set Salary</text>
            <text x="255" y="312" textAnchor="middle" fill="#4338ca" fontSize="10">Basic, HRA, DA</text>

            {/* Process 3.0 */}
            <rect x="420" y="170" width="140" height="60" rx="12" fill="#dbeafe" stroke="#2563eb" strokeWidth="2" />
            <text x="490" y="195" textAnchor="middle" fontWeight="bold" fill="#1e3a8a">3.0 Compute Pay</text>
            <text x="490" y="212" textAnchor="middle" fill="#1d4ed8" fontSize="10">PF + Tax + LOP</text>

            {/* Data Store D1: Employee Master */}
            <g transform="translate(370, 50)">
              <rect x="0" y="0" width="140" height="40" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" strokeDasharray="5,2" />
              <line x1="30" y1="0" x2="30" y2="40" stroke="#64748b" strokeWidth="1.5" />
              <text x="15" y="24" textAnchor="middle" fontWeight="bold" fill="#334155">D1</text>
              <text x="85" y="24" textAnchor="middle" fontWeight="bold" fill="#0f172a" fontSize="11">employee_master</text>
            </g>

            {/* Data Store D2: Payroll Records */}
            <g transform="translate(370, 310)">
              <rect x="0" y="0" width="140" height="40" fill="#f8fafc" stroke="#64748b" strokeWidth="1.5" strokeDasharray="5,2" />
              <line x1="30" y1="0" x2="30" y2="40" stroke="#64748b" strokeWidth="1.5" />
              <text x="15" y="24" textAnchor="middle" fontWeight="bold" fill="#334155">D2</text>
              <text x="85" y="24" textAnchor="middle" fontWeight="bold" fill="#0f172a" fontSize="11">payroll_records</text>
            </g>

            {/* Output Entity: Employee Payslip */}
            <rect x="650" y="170" width="120" height="60" rx="4" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
            <text x="710" y="195" textAnchor="middle" fontWeight="bold" fill="#065f46">Employee</text>
            <text x="710" y="212" textAnchor="middle" fill="#047857" fontSize="10">Receives Payslip</text>

            {/* Connections */}
            <line x1="140" y1="185" x2="190" y2="105" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow1)" />
            <line x1="140" y1="215" x2="190" y2="285" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow1)" />
            <line x1="320" y1="80" x2="370" y2="70" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow1)" />
            <line x1="320" y1="300" x2="370" y2="330" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow1)" />
            <line x1="440" y1="90" x2="470" y2="170" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow1)" />
            <line x1="490" y1="230" x2="450" y2="310" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow1)" />
            <line x1="560" y1="200" x2="650" y2="200" stroke="#475569" strokeWidth="1.5" markerEnd="url(#arrow1)" />
          </svg>
        </div>
        {caption && <div className="text-center text-xs font-semibold text-slate-600 mt-2 italic">{caption}</div>}
      </div>
    );
  }

  if (type === "er_diagram") {
    return (
      <div className="my-6 p-4 bg-slate-50 border border-slate-300 rounded-xl">
        <div className="text-center mb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
            Relational Entity-Relationship (ER) Schema
          </span>
        </div>
        <div className="w-full overflow-x-auto">
          <svg viewBox="0 0 800 380" className="w-full h-auto min-w-[650px] font-sans text-xs">
            {/* Table 1: departments */}
            <g transform="translate(40, 50)">
              <rect x="0" y="0" width="180" height="150" rx="4" fill="#ffffff" stroke="#3b82f6" strokeWidth="2" />
              <rect x="0" y="0" width="180" height="26" rx="4" fill="#dbeafe" />
              <text x="90" y="18" textAnchor="middle" fontWeight="bold" fill="#1e40af">departments</text>
              <text x="12" y="46" fontWeight="bold" fill="#b91c1c">PK  dept_id (INT)</text>
              <text x="12" y="68" fill="#334155">dept_name (VARCHAR)</text>
              <text x="12" y="90" fill="#334155">cost_center (VARCHAR)</text>
              <text x="12" y="112" fill="#334155">manager_id (VARCHAR)</text>
              <text x="12" y="134" fill="#64748b">budget_allocated (NUM)</text>
            </g>

            {/* Table 2: employee_master (Central) */}
            <g transform="translate(300, 30)">
              <rect x="0" y="0" width="200" height="230" rx="4" fill="#ffffff" stroke="#4f46e5" strokeWidth="2" />
              <rect x="0" y="0" width="200" height="26" rx="4" fill="#e0e7ff" />
              <text x="100" y="18" textAnchor="middle" fontWeight="bold" fill="#3730a3">employee_master</text>
              <text x="12" y="46" fontWeight="bold" fill="#b91c1c">PK  id (SERIAL)</text>
              <text x="12" y="68" fontWeight="bold" fill="#047857">UQ  emp_id (VARCHAR)</text>
              <text x="12" y="90" fill="#334155">full_name (VARCHAR)</text>
              <text x="12" y="112" fill="#334155">email (VARCHAR)</text>
              <text x="12" y="134" fontWeight="bold" fill="#1d4ed8">FK  department (VARCHAR)</text>
              <text x="12" y="156" fill="#334155">designation (VARCHAR)</text>
              <text x="12" y="178" fill="#334155">basic_salary (NUMERIC)</text>
              <text x="12" y="200" fill="#334155">join_date (VARCHAR)</text>
              <text x="12" y="222" fill="#64748b">status (VARCHAR)</text>
            </g>

            {/* Table 3: payroll_records */}
            <g transform="translate(580, 50)">
              <rect x="0" y="0" width="180" height="180" rx="4" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
              <rect x="0" y="0" width="180" height="26" rx="4" fill="#d1fae5" />
              <text x="90" y="18" textAnchor="middle" fontWeight="bold" fill="#065f46">payroll_records</text>
              <text x="12" y="46" fontWeight="bold" fill="#b91c1c">PK  id (SERIAL)</text>
              <text x="12" y="68" fontWeight="bold" fill="#1d4ed8">FK  emp_id (VARCHAR)</text>
              <text x="12" y="90" fill="#334155">month_year (VARCHAR)</text>
              <text x="12" y="112" fill="#334155">gross_salary (NUMERIC)</text>
              <text x="12" y="134" fill="#334155">total_deductions (NUM)</text>
              <text x="12" y="156" fontWeight="bold" fill="#047857">net_salary (NUMERIC)</text>
              <text x="12" y="174" fill="#64748b">status (VARCHAR)</text>
            </g>

            {/* Relationship Lines */}
            <line x1="220" y1="120" x2="300" y2="120" stroke="#3b82f6" strokeWidth="2" />
            <text x="240" y="112" fill="#1e40af" fontSize="10" fontWeight="bold">1</text>
            <text x="280" y="112" fill="#1e40af" fontSize="10" fontWeight="bold">N</text>

            <line x1="500" y1="120" x2="580" y2="120" stroke="#10b981" strokeWidth="2" />
            <text x="520" y="112" fill="#047857" fontSize="10" fontWeight="bold">1</text>
            <text x="560" y="112" fill="#047857" fontSize="10" fontWeight="bold">N</text>
          </svg>
        </div>
        {caption && <div className="text-center text-xs font-semibold text-slate-600 mt-2 italic">{caption}</div>}
      </div>
    );
  }

  if (type === "gantt") {
    return (
      <div className="my-6 p-4 bg-slate-50 border border-slate-300 rounded-xl">
        <div className="text-center mb-3">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200">
            Work Breakdown Structure (WBS) & 16-Week Gantt Chart
          </span>
        </div>
        <div className="space-y-2 text-xs">
          {[
            { phase: "Phase 1: SRS & Feasibility Study", weeks: "Weeks 1-2", pct: 15, color: "bg-blue-600" },
            { phase: "Phase 2: DB Schema & DFD Blueprints", weeks: "Weeks 3-5", pct: 25, color: "bg-indigo-600" },
            { phase: "Phase 3: Core Payroll Engine & RBAC", weeks: "Weeks 6-8", pct: 25, color: "bg-purple-600" },
            { phase: "Phase 4: Full UI/UX & Payslip Module", weeks: "Weeks 9-12", pct: 30, color: "bg-emerald-600" },
            { phase: "Phase 5: Testing, QA & Verification Matrix", weeks: "Weeks 13-14", pct: 20, color: "bg-amber-600" },
            { phase: "Phase 6: Deployment & 110-Page Thesis", weeks: "Weeks 15-16", pct: 15, color: "bg-rose-600" },
          ].map((bar, i) => (
            <div key={i} className="bg-white p-2.5 rounded-lg border border-slate-200">
              <div className="flex justify-between font-medium mb-1">
                <span>{bar.phase}</span>
                <span className="text-slate-500 font-mono text-[11px]">{bar.weeks} (Completed)</span>
              </div>
              <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                <div className={`${bar.color} h-2.5 rounded-full`} style={{ width: "100%" }}></div>
              </div>
            </div>
          ))}
        </div>
        {caption && <div className="text-center text-xs font-semibold text-slate-600 mt-2 italic">{caption}</div>}
      </div>
    );
  }

  return null;
};
