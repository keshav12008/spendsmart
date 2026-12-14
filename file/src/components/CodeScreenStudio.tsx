"use client";

import React, { useState } from "react";
import { codeModulesData } from "@/data/codeModules";
import { InteractiveScreenMockup } from "./InteractiveScreenMockup";
import { 
  Code, Layout, Copy, Check, ExternalLink, ShieldCheck, 
  Terminal, Sparkles, BookOpen, Layers, Monitor, ChevronRight
} from "lucide-react";

interface CodeScreenStudioProps {
  initialModuleId?: string;
  onJumpToPage?: (pageNumber: number) => void;
}

export const CodeScreenStudio: React.FC<CodeScreenStudioProps> = ({ 
  initialModuleId = "login-module",
  onJumpToPage 
}) => {
  const [selectedModuleId, setSelectedModuleId] = useState<string>(initialModuleId);
  const [viewMode, setViewMode] = useState<"split" | "code" | "screen">("split");
  const [copied, setCopied] = useState(false);

  const activeModule = codeModulesData.find((m) => m.id === selectedModuleId) || codeModulesData[0];

  const handleCopyCode = () => {
    navigator.clipboard.writeText(activeModule.code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Module Navigation Tabs */}
      <div className="bg-white p-3 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-indigo-50 text-indigo-700">
              <Layers className="w-4 h-4" />
            </span>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-700">
              Code & Visual Interface Modules (Chapter 7)
            </span>
          </div>

          {/* View mode switcher */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl text-xs">
            <button
              onClick={() => setViewMode("split")}
              className={`px-3 py-1 rounded-lg font-medium transition ${
                viewMode === "split" ? "bg-white text-indigo-700 shadow-sm font-bold" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Side-by-Side Split
            </button>
            <button
              onClick={() => setViewMode("screen")}
              className={`px-3 py-1 rounded-lg font-medium transition ${
                viewMode === "screen" ? "bg-white text-indigo-700 shadow-sm font-bold" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Interface Screenshot
            </button>
            <button
              onClick={() => setViewMode("code")}
              className={`px-3 py-1 rounded-lg font-medium transition ${
                viewMode === "code" ? "bg-white text-indigo-700 shadow-sm font-bold" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              Source Code Only
            </button>
          </div>
        </div>

        {/* Module selection buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
          {codeModulesData.map((mod, idx) => (
            <button
              key={mod.id}
              onClick={() => setSelectedModuleId(mod.id)}
              className={`shrink-0 px-3 py-2 rounded-xl text-xs font-medium transition flex items-center gap-2 border ${
                selectedModuleId === mod.id
                  ? "bg-indigo-600 text-white border-indigo-600 shadow-md shadow-indigo-600/20 font-bold"
                  : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
              }`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${
                selectedModuleId === mod.id ? "bg-white/20 text-white font-bold" : "bg-slate-200 text-slate-700"
              }`}>
                {idx + 1}
              </span>
              <span>{mod.title.split(":")[1]?.trim() || mod.title}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Module Overview Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-5 rounded-2xl shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2 py-0.5 rounded-full bg-indigo-500/30 text-indigo-200 text-[11px] font-semibold border border-indigo-400/30">
              {activeModule.category}
            </span>
            <span className="text-xs text-indigo-300">
              Project Documentation Page {activeModule.pageNumber} of 110
            </span>
          </div>
          <h2 className="text-lg font-bold mt-1 text-white">{activeModule.title}</h2>
          <p className="text-xs text-slate-300 max-w-2xl mt-0.5">{activeModule.description}</p>
        </div>

        {onJumpToPage && (
          <button
            onClick={() => onJumpToPage(activeModule.pageNumber)}
            className="shrink-0 px-3.5 py-2 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-semibold border border-white/20 flex items-center gap-1.5 transition cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" /> View on Page {activeModule.pageNumber} <ChevronRight className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* Workspace Grid: Left Code, Right UI Screenshot */}
      <div className={`grid gap-6 ${
        viewMode === "split" 
          ? "grid-cols-1 lg:grid-cols-2" 
          : "grid-cols-1"
      }`}>
        {/* LEFT COLUMN: CODE STUDIO */}
        {(viewMode === "split" || viewMode === "code") && (
          <div className="bg-slate-950 text-slate-100 rounded-2xl border border-slate-800 shadow-xl overflow-hidden flex flex-col">
            {/* Editor Top Bar */}
            <div className="bg-slate-900 px-4 py-3 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                </div>
                <div className="flex items-center gap-1.5 pl-2 text-xs font-mono text-slate-300">
                  <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{activeModule.filename}</span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase bg-slate-800 text-indigo-300 px-2 py-0.5 rounded">
                  {activeModule.language}
                </span>
                <button
                  onClick={handleCopyCode}
                  className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-xs font-mono flex items-center gap-1.5 transition cursor-pointer"
                  title="Copy complete source code"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" /> Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-400" /> Copy
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Code Content */}
            <div className="p-4 overflow-x-auto max-h-[580px] overflow-y-auto text-xs font-mono leading-relaxed scrollbar-thin">
              <pre className="text-slate-300">
                <code>{activeModule.code}</code>
              </pre>
            </div>

            {/* Code Status Footer */}
            <div className="bg-slate-900/90 px-4 py-2 border-t border-slate-800 text-[11px] text-slate-400 flex items-center justify-between font-mono">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-emerald-400" /> TypeScript 5.9 + React 19 Verified
              </span>
              <span>Lines: {activeModule.code.split("\n").length}</span>
            </div>
          </div>
        )}

        {/* RIGHT COLUMN: INTERFACE SCREENSHOT / LOOK */}
        {(viewMode === "split" || viewMode === "screen") && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-xl overflow-hidden flex flex-col">
            {/* Realistic Browser OS Window Chrome Frame */}
            <div className="bg-slate-100 px-4 py-3 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                  <div className="w-3 h-3 rounded-full bg-slate-300"></div>
                </div>
                <div className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1 rounded-lg text-[11px] text-slate-600 font-mono shadow-inner min-w-[220px]">
                  <ShieldCheck className="w-3 h-3 text-emerald-600" />
                  <span>https://enterprise-payroll.app/{activeModule.id.replace("-module", "")}</span>
                </div>
              </div>

              <div className="flex items-center gap-1 text-[11px] font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-lg">
                <Monitor className="w-3.5 h-3.5" /> High-Fidelity Render
              </div>
            </div>

            {/* Rendered Live Screen Mockup */}
            <div className="p-4 bg-slate-100/50 flex-1 overflow-y-auto max-h-[580px]">
              <InteractiveScreenMockup moduleId={activeModule.id} />

              {/* Caption & Screen Highlights */}
              <div className="mt-4 p-4 bg-white rounded-xl border border-slate-200 shadow-sm space-y-2">
                <div className="text-xs font-bold text-slate-900">
                  {activeModule.interfaceLook.title}
                </div>
                <div className="text-[11px] text-slate-600 italic">
                  {activeModule.interfaceLook.caption}
                </div>
                <div className="pt-2 border-t border-slate-100">
                  <div className="text-[11px] font-bold text-indigo-700 uppercase tracking-wider mb-1.5">
                    Key Interface Architectural Elements:
                  </div>
                  <ul className="grid grid-cols-1 gap-1 text-xs text-slate-700">
                    {activeModule.interfaceLook.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-1.5">
                        <span className="text-indigo-600 font-bold shrink-0">✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* DETAILED TECHNICAL & ARCHITECTURAL EXPLANATION */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-6">
        <div>
          <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs uppercase tracking-wider">
            <BookOpen className="w-4 h-4" /> Comprehensive Implementation Guide
          </div>
          <h3 className="text-lg font-bold text-slate-900 mt-1">
            How We Created the {activeModule.title.split(":")[1] || activeModule.title} Using Code
          </h3>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">
            {activeModule.explanation.overview}
          </p>
        </div>

        {/* Step-by-Step Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {activeModule.explanation.steps.map((st) => (
            <div key={st.step} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-lg bg-indigo-600 text-white font-bold text-xs flex items-center justify-center">
                  {st.step}
                </span>
                <span className="text-xs font-bold text-slate-900">{st.title}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{st.description}</p>
              {st.highlightCode && (
                <div className="p-2 rounded bg-slate-900 text-emerald-300 font-mono text-[10px] overflow-x-auto">
                  <code>{st.highlightCode}</code>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Security & Technical Bullet Points */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-200">
          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 text-indigo-700">
              <ShieldCheck className="w-4 h-4" /> Security & Defense Mechanisms
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {activeModule.explanation.securityDetails.map((sec, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-indigo-600 font-bold shrink-0">•</span>
                  <span>{sec}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-900 flex items-center gap-1.5 text-indigo-700">
              <Sparkles className="w-4 h-4" /> Technology & Performance Highlights
            </h4>
            <ul className="space-y-1.5 text-xs text-slate-600">
              {activeModule.explanation.technicalPoints.map((tech, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-indigo-600 font-bold shrink-0">•</span>
                  <span>{tech}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};
