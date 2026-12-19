import Link from "next/link";
import { Download } from "lucide-react";
import { getCtx } from "@/lib/app";
import { computeMetrics, monthLabel, profitAndLoss, usd, usd2, type Acct, type Txn } from "@/lib/finance";
import { PageHead, Empty } from "@/components/app/PageHead";
import { FlowChart } from "@/components/app/Charts";

export default async function Page({ searchParams }: { searchParams: Promise<{ m?: string }> }) {
  const { m } = await searchParams; const c = await getCtx();
  const [{ data: tx }, { data: ac }] = await Promise.all([c.sb.from("fl_transactions").select("*").eq("org_id", c.org.id).limit(5000), c.sb.from("fl_accounts").select("*").eq("org_id", c.org.id)]);
  const T = (tx || []) as Txn[]; const met = computeMetrics(T, (ac || []) as Acct[]);
  if (!met.series.length) return <><PageHead title="Reports" /><Empty title="No data to report on" text="Load the sample company or import transactions first." /></>;
  const month = m && met.series.some((s) => s.month === m) ? m : met.latestMonth!; const pl = profitAndLoss(T, month);
  const uncat = T.filter((t) => t.status === "uncategorized" && t.posted_on.startsWith(month)).length;
  return (<>
    <PageHead title="Reports" sub="Management reports generated from your ledger. Not audited financial statements."><a href="/api/app/export?kind=transactions" className="btn btn-ghost !h-10 !text-[14px]"><Download size={15} />Export transactions</a><a href={`/api/app/export?kind=pnl&m=${month}`} className="btn btn-ghost !h-10 !text-[14px]"><Download size={15} />Export P&amp;L</a></PageHead>
    <div className="mb-5 flex gap-1 overflow-x-auto rounded-xl border border-line bg-white p-1 w-fit max-w-full">{met.series.map((s) => <Link key={s.month} href={`?m=${s.month}`} className={`whitespace-nowrap rounded-lg px-3 py-1.5 text-[13px] ${s.month === month ? "bg-onyx font-semibold text-white" : "text-champion hover:bg-mist"}`}>{s.label}</Link>)}</div>
    {uncat > 0 && <p className="mb-4 rounded-lg bg-[#fff8ec] p-3 text-[13.5px] text-[#6b4a12]">{uncat} transactions in {monthLabel(month)} are still uncategorized and are reported under “Uncategorized”.</p>}
    <div className="grid gap-4 lg:grid-cols-[1.1fr_1fr]">
      <div className="card p-6"><b className="text-[17px]">Profit &amp; loss · {monthLabel(month)}</b>
        <table className="mt-4 w-full text-[14px]"><tbody><tr className="border-b border-line"><td className="py-2.5 font-semibold">Revenue</td><td className="py-2.5 text-right font-semibold text-jade-dark">{usd2(pl.revenue)}</td></tr>
          {pl.expenses.map((e) => <tr key={e.category} className="border-b border-line/60"><td className="py-2 pl-4 text-champion">{e.category}</td><td className="py-2 text-right">{usd2(e.amount)}</td></tr>)}
          <tr className="border-b border-line"><td className="py-2.5 font-semibold">Total expenses</td><td className="py-2.5 text-right font-semibold">{usd2(pl.totalExpenses)}</td></tr>
          <tr><td className="py-3 text-[16px] font-semibold">Net {pl.net >= 0 ? "income" : "loss"}</td><td className={`py-3 text-right text-[16px] font-semibold ${pl.net < 0 ? "text-[#b3261e]" : "text-jade-dark"}`}>{usd2(pl.net)}</td></tr></tbody></table></div>
      <div className="card p-6"><b className="text-[17px]">Cash flow</b><FlowChart data={met.series} />
        <dl className="mt-3 grid grid-cols-3 gap-3 text-[13px]"><div><dt className="text-hero-grey">Cash</dt><dd className="text-[18px] font-medium">{usd(met.cash)}</dd></div><div><dt className="text-hero-grey">Net burn</dt><dd className="text-[18px] font-medium">{usd(Math.max(0, met.burn))}</dd></div><div><dt className="text-hero-grey">Runway</dt><dd className="text-[18px] font-medium">{met.runway ? met.runway.toFixed(1) + " mo" : "—"}</dd></div></dl></div>
    </div>
  </>);
}
