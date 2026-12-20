import { Check } from "lucide-react";
import { getCtx } from "@/lib/app";
import { PLANS, CREDIT_COST } from "@/lib/plans";
import { PageHead } from "@/components/app/PageHead";
import { Badge, Progress } from "@/components/app/ui";
import { statusTone } from "@/components/app/tone";

export default async function Page({ searchParams }: { searchParams: Promise<{ plan?: string; paid?: string }> }) {
  const sp = await searchParams; const c = await getCtx();
  const { data: usage } = await c.sb.from("fl_usage_events").select("*").eq("org_id", c.org.id).order("created_at", { ascending: false }).limit(15);
  const { count } = await c.sb.from("fl_transactions").select("id", { count: "exact", head: true }).eq("org_id", c.org.id).gte("created_at", c.monthStart.toISOString());
  const link = (base: string) => { if (!base) return "#"; const u = new URL(base); u.searchParams.set("client_reference_id", c.org.id); if (c.user.email) u.searchParams.set("prefilled_email", c.user.email); return u.toString(); };
  const status = c.sub?.status || "trial";
  return (<>
    <PageHead title="Billing & usage" sub="Plans are activated when Stripe's signed webhook confirms payment, not when you return from checkout." />
    {sp.paid && <div className="mb-4 rounded-xl border border-jade-dark/30 bg-jade-light/50 p-4 text-[14px]"><b>Thanks for your payment.</b> We activate your plan as soon as Stripe confirms it. This page updates within a minute; refresh if it still shows Trial.</div>}
    <div className="grid gap-4 lg:grid-cols-3">
      <div className="card p-6"><div className="text-[13px] text-hero-grey">Current plan</div><div className="mt-1 flex items-center gap-3 text-[28px] font-medium tracking-tight">{c.limits.name}<Badge tone={statusTone(status)}>{status}</Badge></div>{c.sub?.current_period_end && <div className="text-[12px] text-hero-grey">Renews/ends {new Date(c.sub.current_period_end).toLocaleDateString()}</div>}</div>
      <div className="card p-6"><div className="flex justify-between text-[13px]"><span className="text-hero-grey">AI credits this month</span><b>{c.creditsUsed} / {c.limits.credits}</b></div><div className="mt-3"><Progress value={(c.creditsUsed / c.limits.credits) * 100} tone={c.creditsLeft < c.limits.credits * 0.15 ? "bg-[#c0392b]" : "bg-jade-dark"} /></div><div className="mt-2 text-[12px] text-hero-grey">Categorize 1 · receipt 2 · AI CFO question {CREDIT_COST.cfo}</div></div>
      <div className="card p-6"><div className="flex justify-between text-[13px]"><span className="text-hero-grey">Transactions added this month</span><b>{count || 0} / {c.limits.txnLimit ?? "∞"}</b></div><div className="mt-3"><Progress value={c.limits.txnLimit ? ((count || 0) / c.limits.txnLimit) * 100 : 3} tone="bg-sapphire" /></div></div>
    </div>
    <h2 className="mb-3 mt-9 text-[20px] font-semibold">Plans</h2>
    <div className="grid gap-4 lg:grid-cols-3">{PLANS.map((p) => { const cur = c.plan?.id === p.id; return (
      <div key={p.id} className={`card flex flex-col p-6 ${sp.plan === p.id ? "ring-2 ring-sapphire" : ""} ${p.popular ? "border-sapphire/40" : ""}`}>
        <div className="flex items-center justify-between"><b className="text-[18px]">{p.name}</b>{cur && <Badge tone="green">Current</Badge>}</div><div className="mt-2 text-[34px] font-medium tracking-tight">${p.price}<span className="text-[14px] text-hero-grey"> /month</span></div>
        <ul className="mt-4 flex-1 space-y-2 text-[13.5px]">{p.features.slice(-4).map((f) => <li key={f} className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-jade-dark" />{f}</li>)}</ul>
        {cur ? <button disabled className="btn btn-ghost mt-5 opacity-60">Your plan</button> : p.link ? <a href={link(p.link)} className="btn btn-primary mt-5">{c.plan ? "Switch to" : "Upgrade to"} {p.name}</a> : <button disabled className="btn btn-ghost mt-5">Payment link not configured</button>}
      </div>); })}</div>
    <p className="mt-3 text-[12px] text-hero-grey">Checkout opens Stripe in test mode. Your workspace id is passed to Stripe so the webhook can activate the right plan.</p>
    <h2 className="mb-3 mt-9 text-[20px] font-semibold">Recent AI usage</h2>
    <div className="card divide-y divide-line">{(usage || []).length ? (usage || []).map((u) => <div key={u.id} className="flex justify-between px-5 py-3 text-[14px]"><span className="capitalize">{u.kind}</span><span className="text-hero-grey">{new Date(u.created_at).toLocaleString()}</span><b>{u.credits} credits</b></div>) : <p className="p-8 text-center text-[14px] text-hero-grey">No AI usage yet.</p>}</div>
  </>);
}
