"use client";

import React, { useState } from "react";
import { tableOfContentsData } from "@/data/tableOfContents";
import { 
  BookOpen, ChevronDown, ChevronRight, Search, FileCode2, 
  CheckCircle, Bookmark, Sparkles, Filter 
} from "lucide-react";

interface TableOfContentsSidebarProps {
  currentPage: number;
  onSelectPage: (page: number) => void;
  bookmarks: number[];
  onToggleBookmark: (page: number) => void;
}

export const TableOfContentsSidebar: React.FC<TableOfContentsSidebarProps> = ({
  currentPage,
  onSelectPage,
  bookmarks,
  onToggleBookmark,
}) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedChapters, setExpandedChapters] = useState<number[]>([1, 3, 4, 5, 6, 7]);

  const toggleChapter = (chapterId: number) => {
    if (expandedChapters.includes(chapterId)) {
      setExpandedChapters(expandedChapters.filter((id) => id !== chapterId));
    } else {
      setExpandedChapters([...expandedChapters, chapterId]);
    }
  };

  const filteredChapters = tableOfContentsData.filter((ch) => {
    if (!searchQuery.trim()) return true;
    const query = searchQuery.toLowerCase();
    const matchChapter = ch.title.toLowerCase().includes(query) || ch.number.includes(query);
    const matchSub = ch.subsections.some((s) => s.title.toLowerCase().includes(query) || s.number.includes(query));
    return matchChapter || matchSub;
  });

  return (
    <aside className="w-full bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden flex flex-col h-[750px]">
      {/* Sidebar Header */}
      <div className="p-4 bg-slate-900 text-white space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-indigo-400" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-100">
              Table Of Content (110 Pages)
            </h3>
          </div>
          <span className="text-[10px] bg-indigo-500/30 text-indigo-200 px-2 py-0.5 rounded-full font-mono border border-indigo-400/20">
            Total 110 pp.
          </span>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search chapters, DFDs, code..."
            className="w-full pl-8 pr-3 py-1.5 rounded-lg bg-slate-800 text-xs text-white placeholder-slate-400 border border-slate-700 focus:outline-none focus:ring-1 focus:ring-indigo-500"
          />
        </div>
      </div>

      {/* Chapters Scrollable Tree */}
      <div className="p-3 overflow-y-auto flex-1 space-y-2 text-xs scrollbar-thin">
        {filteredChapters.map((chap) => {
          const isExpanded = expandedChapters.includes(chap.id) || !!searchQuery.trim();
          const isCurrentInChapter = currentPage >= chap.pageStart && currentPage <= chap.pageEnd;

          return (
            <div key={chap.id} className="rounded-xl border border-slate-100 bg-slate-50/50 overflow-hidden">
              {/* Chapter Header Row */}
              <div
                className={`p-2.5 flex items-center justify-between cursor-pointer transition ${
                  isCurrentInChapter
                    ? "bg-indigo-50/80 border-l-4 border-indigo-600 font-bold text-indigo-950"
                    : "hover:bg-slate-100 text-slate-800 font-semibold"
                }`}
                onClick={() => {
                  toggleChapter(chap.id);
                  onSelectPage(chap.pageStart);
                }}
              >
                <div className="flex items-center gap-2 flex-1 min-w-0 pr-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleChapter(chap.id);
                    }}
                    className="p-0.5 text-slate-400 hover:text-slate-600"
                  >
                    {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
                  </button>
                  <span className="font-mono text-indigo-700">{chap.number}.</span>
                  <span className="truncate">{chap.title}</span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="font-mono text-[11px] text-slate-400 bg-white px-1.5 py-0.5 rounded border border-slate-200">
                    {chap.pageStart === chap.pageEnd ? chap.pageStart : `${chap.pageStart}-${chap.pageEnd}`}
                  </span>
                </div>
              </div>

              {/* Subsections List */}
              {isExpanded && (
                <div className="py-1 px-2 space-y-0.5 border-t border-slate-100 bg-white">
                  {chap.subsections.map((sub, sIdx) => {
                    const isCurrent = currentPage === sub.page;
                    const isBookmarked = bookmarks.includes(sub.page);

                    return (
                      <div
                        key={sIdx}
                        onClick={() => onSelectPage(sub.page)}
                        className={`py-1.5 px-3 rounded-lg flex items-center justify-between text-[11px] cursor-pointer transition ${
                          isCurrent
                            ? "bg-indigo-600 text-white font-bold shadow-sm"
                            : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                        }`}
                      >
                        <div className="flex items-center gap-2 truncate pr-2">
                          <span className={`font-mono text-[10px] ${isCurrent ? "text-indigo-200" : "text-indigo-600 font-semibold"}`}>
                            {sub.number}
                          </span>
                          <span className="truncate">{sub.title}</span>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <span className={`font-mono ${isCurrent ? "text-white" : "text-slate-400"}`}>
                            p. {sub.page}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onToggleBookmark(sub.page);
                            }}
                            className={`p-0.5 rounded hover:scale-110 transition ${
                              isBookmarked
                                ? "text-amber-400"
                                : isCurrent
                                ? "text-white/60"
                                : "text-slate-300 hover:text-slate-500"
                            }`}
                          >
                            <Bookmark className="w-3 h-3 fill-current" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Sidebar Quick Jump Footer */}
      <div className="p-3 bg-slate-50 border-t border-slate-200 text-xs flex items-center justify-between">
        <span className="text-slate-500 text-[11px]">Direct Page Jump:</span>
        <div className="flex items-center gap-1">
          <input
            type="number"
            min={1}
            max={110}
            value={currentPage}
            onChange={(e) => onSelectPage(Number(e.target.value) || 1)}
            className="w-14 px-2 py-1 bg-white border border-slate-300 rounded font-mono font-bold text-center text-xs"
          />
          <span className="text-slate-400 text-xs">/ 110</span>
        </div>
      </div>
    </aside>
  );
};
