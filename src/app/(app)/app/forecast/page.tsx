import { getCtx } from "@/lib/app";
import { computeMetrics, forecast, usd, type Acct, type Txn } from "@/lib/finance";
import { PageHead, Empty } from "@/components/app/PageHead";
import { CashChart } from "@/components/app/Charts";

export default async function Page() {
  const c = await getCtx();
  const [{ data: tx }, { data: ac }] = await Promise.all([c.sb.from("fl_transactions").select("*").eq("org_id", c.org.id).limit(5000), c.sb.from("fl_accounts").select("*").eq("org_id", c.org.id)]);
  const m = computeMetrics((tx || []) as Txn[], (ac || []) as Acct[]);
  if (!m.series.length) return <><PageHead title="Forecast" /><Empty title="No data to forecast" text="Add transactions to project your cash." /></>;
  const scenarios = [["Current burn", m.burn], ["Burn −10%", m.burn * 0.9], ["Burn +20%", m.burn * 1.2]] as const;
  return (<>
    <PageHead title="Forecast" sub="A straight-line projection of cash from your average net burn over the last three months. It's a planning aid, not a prediction." />
    <div className="card p-6"><CashChart data={forecast(m.cash, m.burn)} /></div>
    <div className="mt-4 grid gap-4 sm:grid-cols-3">{scenarios.map(([k, b]) => <div key={k} className="card p-5"><div className="text-[13px] text-hero-grey">{k}</div><div className="mt-1 text-[24px] font-medium tracking-tight">{b > 0 && m.cash > 0 ? (m.cash / b).toFixed(1) + " months" : "No burn"}</div><div className="text-[12px] text-hero-grey">{usd(Math.max(0, b))}/month · cash {usd(m.cash)}</div></div>)}</div>
  </>);
}
