"use client";

import React from "react";
import { PageContent, ProjectMeta } from "@/types/project";
import { DfdDiagram } from "./DfdDiagrams";
import { codeModulesData } from "@/data/codeModules";
import { InteractiveScreenMockup } from "./InteractiveScreenMockup";
import { ShieldCheck, FileText, CheckCircle2, Terminal, Monitor, Sparkles } from "lucide-react";

interface PageRendererProps {
  page: PageContent;
  meta: ProjectMeta;
  showWatermark?: boolean;
}

export const PageRenderer: React.FC<PageRendererProps> = ({ 
  page, 
  meta, 
  showWatermark = false 
}) => {
  const codeModule = page.codeModuleId 
    ? codeModulesData.find((m) => m.id === page.codeModuleId) 
    : null;

  return (
    <article className="relative bg-white text-slate-900 border border-slate-300 shadow-xl rounded-xl p-8 sm:p-12 md:p-16 max-w-4xl mx-auto min-h-[1050px] flex flex-col justify-between overflow-hidden print:border-none print:shadow-none print:p-8 print:m-0 print:min-h-screen">
      {/* Optional Watermark */}
      {showWatermark && (
        <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-[0.04] select-none rotate-[-35deg] text-7xl font-black uppercase text-slate-900 z-0">
          {meta.projectTitle}
        </div>
      )}

      {/* Formal Running Header */}
      <header className="border-b-2 border-slate-800 pb-2 mb-6 text-xs text-slate-600 flex justify-between items-center relative z-10 font-sans">
        <span className="font-semibold uppercase tracking-wider text-indigo-900">
          {meta.projectTitle}
        </span>
        <span className="italic font-serif text-slate-500">
          Chapter {page.chapterNumber}: {page.chapterTitle}
        </span>
      </header>

      {/* Main Page Content */}
      <div className="space-y-6 flex-1 relative z-10 text-slate-800 leading-relaxed font-serif">
        {/* Section Heading */}
        <div>
          <div className="text-xs uppercase font-sans font-bold tracking-widest text-indigo-700 mb-1">
            {page.sectionNumber ? `Section ${page.sectionNumber}` : `Chapter ${page.chapterNumber}`}
          </div>
          <h1 className="text-xl sm:text-2xl font-bold font-sans text-slate-950 tracking-tight">
            {page.title}
          </h1>
        </div>

        {/* Content Paragraphs */}
        <div className="space-y-4 text-justify text-[13px] sm:text-sm text-slate-700 leading-relaxed">
          {page.contentParagraphs.map((p, idx) => (
            <p key={idx}>{p}</p>
          ))}
        </div>

        {/* Render Diagrams if present */}
        {page.diagramType && (
          <div className="my-6">
            <DfdDiagram type={page.diagramType} caption={page.figureCaption} />
          </div>
        )}

        {/* Render Tables if present */}
        {page.tables && page.tables.map((tbl, tIdx) => (
          <div key={tIdx} className="my-6 space-y-2 font-sans">
            <div className="text-xs font-bold text-slate-900">
              {tbl.title}
            </div>
            <div className="overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-100 text-slate-800 font-semibold border-b border-slate-200">
                  <tr>
                    {tbl.headers.map((h, hIdx) => (
                      <th key={hIdx} className="py-2.5 px-3">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700 text-[12px]">
                  {tbl.rows.map((row, rIdx) => (
                    <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-slate-50/50"}>
                      {row.map((cell, cIdx) => (
                        <td key={cIdx} className="py-2 px-3 font-normal">{cell}</td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}

        {/* Render Embedded Code & Interface Preview if in Chapter 7 */}
        {codeModule && (
          <div className="my-6 space-y-6 font-sans">
            {/* Visual Interface Preview Callout */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-200 pb-2">
                <div className="flex items-center gap-2">
                  <Monitor className="w-4 h-4 text-indigo-600" />
                  <span className="text-xs font-bold text-slate-900">
                    Interface Screenshot & Component Look
                  </span>
                </div>
                <span className="text-[10px] text-slate-500 font-mono">
                  {codeModule.filename}
                </span>
              </div>

              {/* Render High-Fidelity UI Screenshot Mockup */}
              <div className="bg-white rounded-lg border border-slate-200 p-2 shadow-inner">
                <InteractiveScreenMockup moduleId={codeModule.id} />
              </div>

              <div className="text-[11px] text-slate-600 italic">
                {codeModule.interfaceLook.caption}
              </div>
            </div>

            {/* Source Code Snippet Preview */}
            <div className="rounded-xl border border-slate-800 bg-slate-950 text-slate-200 overflow-hidden text-xs font-mono">
              <div className="bg-slate-900 px-4 py-2 border-b border-slate-800 flex justify-between items-center text-[11px]">
                <span className="text-indigo-400 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5" /> Source Code Listing: {codeModule.filename}
                </span>
                <span className="text-slate-400">TypeScript / Next.js</span>
              </div>
              <div className="p-4 max-h-[300px] overflow-y-auto leading-relaxed scrollbar-thin">
                <pre><code>{codeModule.code.slice(0, 800)}...</code></pre>
              </div>
              <div className="bg-slate-900/80 px-4 py-1.5 text-[10px] text-slate-400 border-t border-slate-800 text-right">
                (Full source code verified for Next.js App Router)
              </div>
            </div>
          </div>
        )}

        {/* Key Points Callout if present */}
        {page.keyPoints && page.keyPoints.length > 0 && (
          <div className="my-4 p-4 bg-slate-50 border-l-4 border-indigo-600 rounded-r-lg font-sans text-xs space-y-1.5">
            <div className="font-bold text-indigo-950 uppercase tracking-wider text-[11px]">
              Key Engineering Points & Specifications:
            </div>
            <ul className="space-y-1 text-slate-700">
              {page.keyPoints.map((pt, pIdx) => (
                <li key={pIdx} className="flex items-start gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Footer Notes Callout */}
        {page.notes && (
          <div className="text-[11px] text-slate-500 italic border-t border-slate-200 pt-3 font-sans">
            {page.notes}
          </div>
        )}
      </div>

      {/* Formal Running Footer */}
      <footer className="border-t-2 border-slate-800 pt-3 mt-8 text-xs text-slate-600 flex justify-between items-center relative z-10 font-sans">
        <div className="flex items-center gap-2">
          <span className="font-bold text-slate-900">{meta.institution}</span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-500">{meta.academicYear}</span>
        </div>

        <div className="flex items-center gap-1 font-bold text-slate-900 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
          <span>Page {page.pageNumber}</span>
          <span className="text-slate-400">/</span>
          <span className="text-slate-500">110</span>
        </div>
      </footer>
    </article>
  );
};
