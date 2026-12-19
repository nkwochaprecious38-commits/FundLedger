// Deterministic finance maths. Nothing here uses AI: precision-sensitive numbers are always computed in code.
export const CATEGORIES = ["Software", "Cloud & Hosting", "Payroll", "Contractors", "Rent", "Legal & Professional", "Travel", "Meals & Entertainment", "Marketing", "Office & Supplies", "Insurance", "Taxes & Fees", "Revenue", "Deferred Revenue", "Transfers", "Other"] as const;
export const REVENUE_CATS = ["Revenue", "Deferred Revenue"];
export type Txn = { id: string; account_id: string | null; posted_on: string; vendor: string; description: string | null; amount: number | string; category: string | null; confidence: number | null; status: string; source: string | null; reasoning: string | null; receipt_id?: string | null };
export type Acct = { id: string; name: string; mask: string | null; kind: string; opening_balance: number | string; statement_balance: number | string | null; statement_date: string | null; status: string };

export const n = (v: unknown) => Number(v ?? 0);
export const r2 = (v: number) => Math.round(v * 100) / 100;
export const usd = (v: number, d = 0) => (v < 0 ? "-" : "") + "$" + Math.abs(v).toLocaleString("en-US", { minimumFractionDigits: d, maximumFractionDigits: d });
export const usd2 = (v: number) => usd(v, 2);
export const monthKey = (d: string) => d.slice(0, 7);
export const monthLabel = (k: string) => new Date(k + "-15").toLocaleDateString("en-US", { month: "short", year: "numeric" });

export function ledgerBalance(a: Acct, txns: Txn[]) { return r2(n(a.opening_balance) + txns.filter((t) => t.account_id === a.id).reduce((s, t) => s + n(t.amount), 0)); }

export function computeMetrics(txns: Txn[], accts: Acct[]) {
  const cash = r2(accts.reduce((s, a) => s + n(a.opening_balance), 0) + txns.reduce((s, t) => s + n(t.amount), 0));
  const byMonth = new Map<string, { inflow: number; outflow: number; revenue: number }>();
  for (const t of txns) {
    if (t.category === "Transfers") continue;
    const k = monthKey(t.posted_on); const m = byMonth.get(k) || { inflow: 0, outflow: 0, revenue: 0 }; const a = n(t.amount);
    if (a > 0) { m.inflow += a; if (t.category && REVENUE_CATS.includes(t.category)) m.revenue += a; } else m.outflow += -a;
    byMonth.set(k, m);
  }
  const months = [...byMonth.keys()].sort();
  const series = months.map((k) => { const m = byMonth.get(k)!; return { month: k, label: monthLabel(k), inflow: r2(m.inflow), outflow: r2(m.outflow), revenue: r2(m.revenue), net: r2(m.inflow - m.outflow) }; });
  const last3 = series.slice(-3);
  const burn = last3.length ? r2(last3.reduce((s, m) => s + (m.outflow - m.inflow), 0) / last3.length) : 0;
  const runway = burn > 0 && cash > 0 ? r2(cash / burn) : null;
  let zeroDate: string | null = null;
  if (runway !== null) { const d = new Date(); d.setMonth(d.getMonth() + Math.floor(runway)); zeroDate = d.toLocaleDateString("en-US", { month: "long", year: "numeric" }); }
  const latest = months[months.length - 1];
  const cats = new Map<string, number>();
  for (const t of txns) if (latest && monthKey(t.posted_on) === latest && n(t.amount) < 0 && t.category !== "Transfers") { const c = t.category || "Uncategorized"; cats.set(c, (cats.get(c) || 0) + -n(t.amount)); }
  const topCategories = [...cats.entries()].map(([category, amount]) => ({ category, amount: r2(amount) })).sort((a, b) => b.amount - a.amount);
  return { cash, burn, runway, zeroDate, series, latestMonth: latest || null, topCategories, uncategorized: txns.filter((t) => t.status === "uncategorized").length, needsReview: txns.filter((t) => t.status === "needs_review").length };
}

export function forecast(cash: number, burn: number, months = 12) {
  const out: { label: string; cash: number }[] = []; let c = cash; const d = new Date();
  for (let i = 0; i <= months; i++) { const x = new Date(d.getFullYear(), d.getMonth() + i, 1); out.push({ label: x.toLocaleDateString("en-US", { month: "short" }), cash: r2(Math.max(0, c)) }); c -= burn; }
  return out;
}

export function profitAndLoss(txns: Txn[], month: string) {
  const rows = txns.filter((t) => monthKey(t.posted_on) === month && t.category !== "Transfers");
  const revenue = r2(rows.filter((t) => n(t.amount) > 0 && t.category && REVENUE_CATS.includes(t.category)).reduce((s, t) => s + n(t.amount), 0));
  const exp = new Map<string, number>();
  for (const t of rows) if (n(t.amount) < 0) exp.set(t.category || "Uncategorized", (exp.get(t.category || "Uncategorized") || 0) + -n(t.amount));
  const expenses = [...exp.entries()].map(([category, amount]) => ({ category, amount: r2(amount) })).sort((a, b) => b.amount - a.amount);
  const total = r2(expenses.reduce((s, e) => s + e.amount, 0));
  return { revenue, expenses, totalExpenses: total, net: r2(revenue - total) };
}

export function closeProgress(txns: Txn[], accts: Acct[]) {
  const total = txns.length; const coded = txns.filter((t) => t.status === "ai_coded" || t.status === "approved").length;
  const approvedOrAi = txns.filter((t) => t.status === "approved" || t.status === "ai_coded");
  const byAi = approvedOrAi.filter((t) => t.source === "ai" || t.source === "rule").length;
  const rec = accts.filter((a) => a.status === "reconciled").length;
  const pct = total === 0 ? 0 : Math.round((coded / total) * 70 + (accts.length ? (rec / accts.length) * 30 : 0));
  return { total, coded, byAi, byPeople: approvedOrAi.length - byAi, pct, reconciled: rec, accounts: accts.length, uncategorized: txns.filter((t) => t.status === "uncategorized").length, needsReview: txns.filter((t) => t.status === "needs_review").length };
}
