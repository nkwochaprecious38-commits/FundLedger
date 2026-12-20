import Link from "next/link";
import { getCtx } from "@/lib/app";
import { n, usd2, type Txn } from "@/lib/finance";
import { PageHead, Empty } from "@/components/app/PageHead";
import { Badge, ActionButton } from "@/components/app/ui";
import { statusTone } from "@/components/app/tone";
import { AddTxnForm, ApproveAllButton, CategorizeButton, ImportCsv } from "@/components/app/TxnParts";
import { addTransaction, loadSample } from "../actions";

const TABS = [["", "All"], ["uncategorized", "Uncategorized"], ["needs_review", "Needs review"], ["ai_coded", "AI-coded"], ["approved", "Approved"]] as const;
export default async function Page({ searchParams }: { searchParams: Promise<{ status?: string; q?: string }> }) {
  const { status = "", q = "" } = await searchParams; const c = await getCtx();
  let query = c.sb.from("fl_transactions").select("*").eq("org_id", c.org.id).order("posted_on", { ascending: false }).limit(300);
  if (status) query = query.eq("status", status); if (q) query = query.ilike("vendor", `%${q.replace(/[%,]/g, "")}%`);
  const [{ data }, { data: accts }, { count }] = await Promise.all([query, c.sb.from("fl_accounts").select("id,name").eq("org_id", c.org.id), c.sb.from("fl_transactions").select("id", { count: "exact", head: true }).eq("org_id", c.org.id)]);
  const T = (data || []) as Txn[]; const an = new Map((accts || []).map((a) => [a.id, a.name]));
  return (<>
    <PageHead title="Transactions" sub="Every line is coded by your saved rules first, then the AI. Anything below the 90% confidence bar goes to review."><ImportCsv /><ApproveAllButton /><CategorizeButton /></PageHead>
    <div className="card mb-4 p-5"><AddTxnForm accounts={accts || []} action={addTransaction} /></div>
    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
      <div className="flex gap-1 overflow-x-auto rounded-xl border border-line bg-white p-1">{TABS.map(([k, l]) => <Link key={k} href={k ? `?status=${k}` : "?"} className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[13px] ${status === k ? "bg-onyx font-semibold text-white" : "text-champion hover:bg-mist"}`}>{l}</Link>)}</div>
      <form className="flex gap-2"><input name="q" defaultValue={q} placeholder="Search vendor" className="input !h-10 !w-56" />{status && <input type="hidden" name="status" value={status} />}<button className="btn btn-ghost !h-10">Search</button></form>
    </div>
    {(count || 0) === 0 ? <Empty title="No transactions yet" text="Load the sample company to see the AI Accountant work, or import a CSV with date, vendor, amount columns."><ActionButton run={loadSample} className="btn btn-primary">Load sample company</ActionButton></Empty> : (
      <div className="card overflow-x-auto"><table className="w-full min-w-[820px] text-left text-[13.5px]"><thead><tr className="border-b border-line text-[11px] uppercase tracking-wider text-hero-grey"><th className="p-4">Date</th><th className="p-4">Vendor</th><th className="p-4">Category</th><th className="p-4">Confidence</th><th className="p-4">Status</th><th className="p-4 text-right">Amount</th></tr></thead>
        <tbody>{T.map((t) => <tr key={t.id} className="border-b border-line/60 last:border-0"><td className="whitespace-nowrap p-4 text-champion">{t.posted_on}</td>
          <td className="p-4"><div className="font-semibold">{t.vendor}</div><div className="text-[11px] text-hero-grey">{an.get(t.account_id || "") || "No account"}{t.description ? ` · ${t.description}` : ""}</div></td>
          <td className="p-4">{t.category ? <Badge tone={t.status === "needs_review" ? "amber" : "green"}>{t.category}</Badge> : <Badge>Uncategorized</Badge>}{t.reasoning && <div className="mt-1 max-w-[260px] text-[11px] leading-snug text-hero-grey">{t.reasoning}</div>}</td>
          <td className="p-4">{t.confidence !== null ? <span className="font-medium">{t.confidence}%</span> : "—"}<div className="text-[11px] text-hero-grey">{t.source || ""}</div></td>
          <td className="p-4"><Badge tone={statusTone(t.status)}>{t.status.replace("_", " ")}</Badge></td>
          <td className={`p-4 text-right font-medium ${n(t.amount) > 0 ? "text-jade-dark" : ""}`}>{usd2(n(t.amount))}</td></tr>)}
          {!T.length && <tr><td colSpan={6} className="p-10 text-center text-hero-grey">No transactions match this filter.</td></tr>}</tbody></table></div>)}
    <p className="mt-3 text-[12px] text-hero-grey">Showing up to 300 transactions. AI categorization costs 1 credit per batch of 20 lines; saved rules are free.</p>
  </>);
}
