import Link from "next/link";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { getCtx } from "@/lib/app";
import { closeProgress, computeMetrics, n, usd, type Acct, type Txn } from "@/lib/finance";
import { PageHead } from "@/components/app/PageHead";
import { Progress, ActionButton } from "@/components/app/ui";
import { RevenueChart, SpendChart } from "@/components/app/Charts";
import { loadSample } from "./actions";

export default async function Dashboard() {
  const c = await getCtx();
  const [{ data: tx }, { data: ac }, { data: bills }, { data: rules }, { data: receipts }] = await Promise.all([
    c.sb.from("fl_transactions").select("*").eq("org_id", c.org.id).order("posted_on", { ascending: false }).limit(3000),
    c.sb.from("fl_accounts").select("*").eq("org_id", c.org.id),
    c.sb.from("fl_bills").select("status,amount").eq("org_id", c.org.id),
    c.sb.from("fl_rules").select("id").eq("org_id", c.org.id),
    c.sb.from("fl_receipts").select("id").eq("org_id", c.org.id),
  ]);
  const T = (tx || []) as Txn[], A = (ac || []) as Acct[];
  const m = computeMetrics(T, A), cp = closeProgress(T, A);
  const hour = new Date().getHours(); const greet = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const bc = (s: string) => (bills || []).filter((b) => b.status === s).length;
  const steps: [string, boolean, string][] = [["Add data: load the sample company or import a CSV", T.length > 0, "/app/transactions"], ["Run AI categorization", T.some((t) => t.status !== "uncategorized"), "/app/transactions"], ["Review flagged items and save a rule", (rules || []).length > 0 || cp.needsReview === 0 && T.length > 0 && T.some((t) => t.source === "ai"), "/app/review"], ["Upload a receipt", (receipts || []).length > 0, "/app/receipts"], ["Reconcile your accounts", A.length > 0 && cp.reconciled === A.length, "/app/reconciliations"], ["Close the month", false, "/app/close"]];
  const empty = T.length === 0;

  return (<>
    <PageHead title={`${greet}, ${c.name.split(" ")[0]}`} sub={`${c.org.name} · ${c.limits.name} plan`}>
      <Link href="/app/cfo" className="btn btn-dark !h-10 !text-[14px]"><Sparkles size={15} className="text-[#e089d9]" />Ask AI CFO</Link>
    </PageHead>

    {empty && (
      <div className="hero-bg relative mb-7 overflow-hidden rounded-2xl p-8 text-white"><div className="stars" /><div className="relative">
        <h2 className="h-md">Let's get your first close started.</h2><p className="mt-2 max-w-[560px] text-white/75">Load a sample company to see the AI Accountant, review queue, reconciliation and AI CFO working on realistic data, or import your own transactions as CSV.</p>
        <div className="mt-6 flex flex-wrap gap-3"><ActionButton run={loadSample} className="btn btn-mint">Load sample company</ActionButton><Link href="/app/transactions" className="btn border border-white/30 text-white">Import my own data</Link></div></div></div>)}

    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div className="card p-5"><div className="text-[13px] text-hero-grey">Cash</div><div className="mt-1 text-[30px] font-medium tracking-tight">{usd(m.cash)}</div><div className="text-[12px] text-hero-grey">{A.length} accounts</div></div>
      <div className="card p-5"><div className="text-[13px] text-hero-grey">Runway</div><div className="mt-1 text-[30px] font-medium tracking-tight">{m.runway ? `${m.runway.toFixed(1)} mo` : m.burn <= 0 && T.length ? "∞" : "—"}</div><div className="text-[12px] text-hero-grey">{m.zeroDate ? `Cash-zero ${m.zeroDate}` : m.burn <= 0 && T.length ? "Cash-flow positive" : "Needs data"}</div></div>
      <div className="card p-5"><div className="text-[13px] text-hero-grey">Net burn (3-mo avg)</div><div className="mt-1 text-[30px] font-medium tracking-tight">{usd(Math.max(0, m.burn))}</div><div className="text-[12px] text-hero-grey">per month</div></div>
      <div className="card p-5"><div className="text-[13px] text-hero-grey">Close progress</div><div className="mt-1 text-[30px] font-medium tracking-tight">{cp.pct}%</div><div className="mt-2"><Progress value={cp.pct} /></div><div className="mt-1.5 text-[11px] text-hero-grey">By AI {cp.byAi} · by reviewers {cp.byPeople}</div></div>
    </div>

    <div className="mt-4 grid gap-4 lg:grid-cols-3">
      <div className="card p-5"><div className="mb-3 flex items-center justify-between"><b>Spend by month</b></div>{m.series.length ? <SpendChart data={m.series} /> : <p className="py-16 text-center text-[14px] text-hero-grey">No data yet</p>}</div>
      <div className="card p-5"><div className="mb-3"><b>Revenue by month</b></div>{m.series.length ? <RevenueChart data={m.series} /> : <p className="py-16 text-center text-[14px] text-hero-grey">No data yet</p>}</div>
      <div className="card p-5"><div className="mb-3"><b>Where the money goes</b></div>
        {m.topCategories.length ? m.topCategories.slice(0, 6).map((x) => <div key={x.category} className="mb-3"><div className="mb-1 flex justify-between text-[13px]"><span>{x.category}</span><b>{usd(x.amount)}</b></div><Progress value={(x.amount / m.topCategories[0].amount) * 100} tone="bg-sapphire" /></div>) : <p className="py-16 text-center text-[14px] text-hero-grey">No data yet</p>}</div>
    </div>

    <div className="mt-4 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
      <div className="card p-6"><b className="text-[16px]">Get to your first closed month</b>
        <ol className="mt-4 space-y-2">{steps.map(([t, done, href], i) => <li key={t}><Link href={href} className="flex items-center gap-3 rounded-lg px-2 py-2 text-[14px] hover:bg-mist"><span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-[11px] font-bold ${done ? "bg-jade-dark text-white" : "border border-line text-hero-grey"}`}>{done ? <Check size={13} /> : i + 1}</span><span className={done ? "text-hero-grey line-through" : ""}>{t}</span><ArrowRight size={14} className="ml-auto text-hero-grey" /></Link></li>)}</ol></div>
      <div className="card p-6"><b className="text-[16px]">Needs your attention</b>
        <ul className="mt-4 space-y-3 text-[14px]">
          <li className="flex justify-between"><Link href="/app/transactions?status=uncategorized" className="hover:underline">Uncategorized transactions</Link><b>{cp.uncategorized}</b></li>
          <li className="flex justify-between"><Link href="/app/review" className="hover:underline">Waiting for review</Link><b>{cp.needsReview}</b></li>
          <li className="flex justify-between"><Link href="/app/reconciliations" className="hover:underline">Accounts not reconciled</Link><b>{cp.accounts - cp.reconciled}</b></li>
          <li className="flex justify-between"><Link href="/app/bills" className="hover:underline">Bills open / scheduled / paid</Link><b>{bc("open")} / {bc("scheduled")} / {bc("paid")}</b></li>
        </ul></div>
    </div>
  </>);
}
