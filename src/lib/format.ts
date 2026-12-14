export const CATEGORIES = [
  "Food",
  "Transport",
  "College",
  "Shopping",
  "Entertainment",
  "Rent & Bills",
  "Health",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const CATEGORY_COLORS: Record<string, string> = {
  Food: "#F59E0B",
  Transport: "#2764D8",
  College: "#8B5CF6",
  Shopping: "#EC4899",
  Entertainment: "#EF4444",
  "Rent & Bills": "#0D1E36",
  Health: "#13B89A",
  Other: "#64748B",
};

export const DEFAULT_BUDGET = 8000;

/** Formats a number using the Indian numbering system, e.g. ₹1,00,000 */
export function formatINR(value: number | string, withPaise = false): string {
  const n = Number(value);
  if (!Number.isFinite(n)) return "₹0";
  const negative = n < 0;
  const abs = Math.abs(n);
  const fixed = abs.toFixed(withPaise ? 2 : Number.isInteger(abs) ? 0 : 2);
  const [intPart, decPart] = fixed.split(".");
  let grouped: string;
  if (intPart.length <= 3) {
    grouped = intPart;
  } else {
    const last3 = intPart.slice(-3);
    const rest = intPart.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
    grouped = `${rest},${last3}`;
  }
  return `${negative ? "-" : ""}₹${grouped}${decPart ? "." + decPart : ""}`;
}

export function todayISO(): string {
  const d = new Date();
  const off = d.getTimezoneOffset();
  return new Date(d.getTime() - off * 60000).toISOString().slice(0, 10);
}

export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}
