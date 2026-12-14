"use client";

import React from "react";
import { ProjectMeta } from "@/types/project";
import { Building2, Award, ShieldCheck, CheckCircle } from "lucide-react";

interface FrontMatterProps {
  meta: ProjectMeta;
  type: "cover" | "certificate" | "declaration";
}

export const FrontMatterPages: React.FC<FrontMatterProps> = ({ meta, type }) => {
  if (type === "cover") {
    return (
      <div className="bg-white text-slate-900 border border-slate-300 shadow-xl rounded-xl p-8 sm:p-14 max-w-4xl mx-auto min-h-[1050px] flex flex-col justify-between text-center font-serif relative print:border-none print:shadow-none print:p-8">
        {/* Decorative double border */}
        <div className="absolute inset-4 border-2 border-slate-800 pointer-events-none"></div>
        <div className="absolute inset-5 border border-slate-400 pointer-events-none"></div>

        {/* Top Header */}
        <div className="pt-6 relative z-10 space-y-2">
          <div className="text-xs uppercase font-sans font-bold tracking-widest text-slate-600">
            A MAJOR PROJECT DISSERTATION REPORT
          </div>
          <div className="text-xs text-slate-500 font-sans">
            Submitted in partial fulfillment of the requirements for the degree of
          </div>
          <div className="text-sm font-bold uppercase tracking-wider text-indigo-950 font-sans">
            {meta.degree}
          </div>
        </div>

        {/* Main Title Block */}
        <div className="my-auto py-8 relative z-10 space-y-4">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-indigo-900 text-white shadow-xl shadow-indigo-900/30">
            <Building2 className="w-10 h-10" />
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold uppercase tracking-tight text-slate-950 font-sans max-w-2xl mx-auto">
            {meta.projectTitle}
          </h1>
          <p className="text-base text-slate-600 max-w-xl mx-auto italic">
            "{meta.subtitle}"
          </p>
          <div className="inline-block px-4 py-1.5 rounded-full bg-slate-100 text-slate-800 text-xs font-sans font-bold uppercase tracking-wider">
            Format Specification: Comprehensive 110 Pages
          </div>
        </div>

        {/* Candidate & Supervisor Block */}
        <div className="relative z-10 grid grid-cols-2 gap-8 text-left text-xs font-sans border-t border-slate-300 pt-6">
          <div className="space-y-1">
            <div className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">SUBMITTED BY:</div>
            <div className="text-sm font-bold text-slate-950">{meta.studentName}</div>
            <div className="text-slate-600 font-mono">Roll No: {meta.rollNo}</div>
            <div className="text-slate-600">Branch: Computer Science & Engg.</div>
          </div>

          <div className="space-y-1 text-right">
            <div className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">UNDER THE GUIDANCE OF:</div>
            <div className="text-sm font-bold text-slate-950">{meta.guideName}</div>
            <div className="text-slate-600">Associate Professor & Research Guide</div>
            <div className="text-slate-600">Dept. of Computer Science & IT</div>
          </div>
        </div>

        {/* Footer Institutional Block */}
        <div className="pb-6 relative z-10 pt-6 border-t border-slate-200 space-y-1 font-sans text-xs">
          <div className="font-bold text-slate-900 uppercase tracking-wider">{meta.institution}</div>
          <div className="font-semibold text-indigo-950 uppercase">{meta.university}</div>
          <div className="text-slate-500 font-mono">Academic Year {meta.academicYear} | {meta.submittedDate}</div>
        </div>
      </div>
    );
  }

  return null;
};
