import { api } from "./client-api";
import { formatINR } from "./format";
import type { DashboardData } from "./insights";

/** After any spend change, checks the live budget and returns an alert (80% warning / 100% alert). */
export async function getBudgetAlert(): Promise<{ kind: "warn" | "error"; message: string } | null> {
  try {
    const { dashboard: d } = await api<{ dashboard: DashboardData }>("/api/dashboard");
    if (d.percentUsed >= 100) {
      return {
        kind: "error",
        message: `Budget alert: you have crossed your ${formatINR(d.budget)} monthly budget (${formatINR(d.spent)} spent).`,
      };
    }
    if (d.percentUsed >= 80) {
      return {
        kind: "warn",
        message: `Budget warning: ${d.percentUsed.toFixed(0)}% of your budget is used. ${formatINR(d.remaining)} left.`,
      };
    }
  } catch {
    /* ignore */
  }
  return null;
}
