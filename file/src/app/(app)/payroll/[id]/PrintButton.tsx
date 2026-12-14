"use client";

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm hover:bg-slate-50"
    >
      Print Payslip
    </button>
  );
}
