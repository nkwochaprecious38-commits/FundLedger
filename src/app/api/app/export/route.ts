import { NextResponse } from "next/server";
import { getCtx } from "@/lib/app";
import { profitAndLoss, type Txn } from "@/lib/finance";

const esc = (v: unknown) => { const s = String(v ?? ""); return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s; };
export async function GET(req: Request) {
  const c = await getCtx(); const u = new URL(req.url); const kind = u.searchParams.get("kind");
  const { data } = await c.sb.from("fl_transactions").select("*").eq("org_id", c.org.id).order("posted_on").limit(10000); const T = (data || []) as Txn[];
  let csv = "", name = "export.csv";
  if (kind === "pnl") { const m = (u.searchParams.get("m") || "").slice(0, 7); const pl = profitAndLoss(T, m); name = `pnl-${m}.csv`; csv = ["Line,Amount", `Revenue,${pl.revenue}`, ...pl.expenses.map((e) => `${esc(e.category)},-${e.amount}`), `Total expenses,-${pl.totalExpenses}`, `Net,${pl.net}`].join("\n"); }
  else { name = "transactions.csv"; csv = ["date,vendor,description,amount,category,confidence,status,source", ...T.map((t) => [t.posted_on, t.vendor, t.description, t.amount, t.category, t.confidence, t.status, t.source].map(esc).join(","))].join("\n"); }
  return new NextResponse(csv, { headers: { "content-type": "text/csv", "content-disposition": `attachment; filename="${name}"` } });
}
