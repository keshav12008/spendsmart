"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { AlertTriangle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import { Chart, type ChartConfiguration } from "chart.js/auto";

type ToastKind = "success" | "error" | "warn" | "info";
type ToastFn = (message: string, kind?: ToastKind) => void;

const ToastCtx = createContext<ToastFn>(() => {});
export const useToast = () => useContext(ToastCtx);

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<{ id: number; message: string; kind: ToastKind }[]>([]);
  const idRef = useRef(0);

  const push = useCallback<ToastFn>((message, kind = "success") => {
    const id = ++idRef.current;
    setItems((s) => [...s, { id, message, kind }]);
    setTimeout(() => setItems((s) => s.filter((t) => t.id !== id)), 4500);
  }, []);

  const styles: Record<ToastKind, { cls: string; icon: ReactNode }> = {
    success: { cls: "border-emerald-200 bg-emerald-50 text-emerald-900", icon: <CheckCircle2 size={18} className="text-emerald-600" /> },
    error: { cls: "border-red-200 bg-red-50 text-red-900", icon: <XCircle size={18} className="text-red-600" /> },
    warn: { cls: "border-amber-200 bg-amber-50 text-amber-900", icon: <AlertTriangle size={18} className="text-amber-600" /> },
    info: { cls: "border-blue-200 bg-blue-50 text-blue-900", icon: <Info size={18} className="text-blue-600" /> },
  };

  return (
    <ToastCtx.Provider value={push}>
      {children}
      <div className="pointer-events-none fixed bottom-4 right-4 z-[100] flex w-[min(92vw,380px)] flex-col gap-2" aria-live="polite">
        {items.map((t) => (
          <div
            key={t.id}
            className={`toast-anim pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 text-sm shadow-lg ${styles[t.kind].cls}`}
          >
            <span className="mt-0.5">{styles[t.kind].icon}</span>
            <span className="flex-1">{t.message}</span>
            <button onClick={() => setItems((s) => s.filter((x) => x.id !== t.id))} aria-label="Dismiss">
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </ToastCtx.Provider>
  );
}

export function Modal({
  open,
  onClose,
  title,
  children,
  wide,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      className="fade-in fixed inset-0 z-50 flex items-end justify-center bg-[#0D1E36]/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className={`card max-h-[92vh] w-full overflow-y-auto rounded-b-none p-6 sm:rounded-b-2xl ${wide ? "sm:max-w-2xl" : "sm:max-w-md"}`}
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-bold text-[#0D1E36]">{title}</h3>
          <button onClick={onClose} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100" aria-label="Close">
            <X size={18} />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export function ChartCanvas({ config, height = 260 }: { config: ChartConfiguration; height?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const chart = new Chart(ref.current, config);
    return () => chart.destroy();
  }, [config]);
  return (
    <div style={{ height }} className="relative w-full">
      <canvas ref={ref} />
    </div>
  );
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
      <div>
        <h1 className="text-2xl font-extrabold tracking-tight text-[#0D1E36]">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

export function Spinner() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-[#2764D8]" />
    </div>
  );
}

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#2764D8] to-[#13B89A] text-xl font-black text-white shadow-lg">
        ₹
      </div>
      <div className="leading-tight">
        <div className={`text-lg font-extrabold ${light ? "text-white" : "text-[#0D1E36]"}`}>SpendSmart</div>
        <div className={`text-[11px] font-medium tracking-wider ${light ? "text-[#13B89A]" : "text-slate-500"}`}>
          Track · Plan · Save
        </div>
      </div>
    </div>
  );
}
