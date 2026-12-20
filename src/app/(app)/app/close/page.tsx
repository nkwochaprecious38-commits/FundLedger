import { Check, X } from "lucide-react";
import { getCtx } from "@/lib/app";
import { closeProgress, n, type Acct, type Txn } from "@/lib/finance";
import { PageHead } from "@/components/app/PageHead";
import { ActionButton, Progress, Badge } from "@/components/app/ui";
import { closeMonth, reopenMonth } from "../actions";

export default async function Page() {
  const c = await getCtx(); const period = new Date().toISOString().slice(0, 7) + "-01";
  const [{ data: tx }, { data: ac }, { data: cl }, { data: rcs }] = await Promise.all([c.sb.from("fl_transactions").select("*").eq("org_id", c.org.id), c.sb.from("fl_accounts").select("*").eq("org_id", c.org.id), c.sb.from("fl_closes").select("*").eq("org_id", c.org.id).eq("period", period).maybeSingle(), c.sb.from("fl_transactions").select("id,amount,receipt_id").eq("org_id", c.org.id).lte("amount", -75).is("receipt_id", null)]);
  const T = (tx || []) as Txn[], A = (ac || []) as Acct[]; const p = closeProgress(T, A); const closed = cl?.status === "closed";
  const items: [string, boolean, string, string][] = [
    ["Every transaction categorized", p.uncategorized === 0 && p.total > 0, `${p.uncategorized} uncategorized`, "AI"],
    ["Review queue cleared", p.needsReview === 0 && p.total > 0, `${p.needsReview} waiting`, "Expert"],
    ["All accounts reconciled to $0.00", p.accounts > 0 && p.reconciled === p.accounts, `${p.accounts - p.reconciled} of ${p.accounts} outstanding`, "AI"],
    ["Receipts attached to charges ≥ $75 (advisory)", (rcs || []).length === 0, `${(rcs || []).length} missing`, "Expert"],
  ];
  const ready = items.slice(0, 3).every((i) => i[1]);
  return (<>
    <PageHead title={`AI Close · ${new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}`} sub="A live checklist that fills itself in. Sign off once every required step is done." />
    <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
      <div className="card p-6"><div className="text-[13px] text-hero-grey">Close progress</div><div className="mt-1 text-[48px] font-medium leading-none tracking-[-0.04em]">{closed ? 100 : p.pct}%</div><div className="mt-4"><Progress value={closed ? 100 : p.pct} /></div>
        <div className="mt-4 flex gap-5 text-[13px]"><span>By AI <b>{p.byAi}</b></span><span>By reviewers <b>{p.byPeople}</b></span></div>
        <div className="mt-6">{closed ? <><Badge tone="green">Closed {cl?.closed_at && new Date(cl.closed_at).toLocaleDateString()}</Badge><div className="mt-3"><ActionButton run={reopenMonth} args={[period]}>Reopen month</ActionButton></div></> : <ActionButton run={closeMonth} args={[period]} className={`btn w-full ${ready ? "btn-primary" : "btn-ghost"}`}>Sign off and close month</ActionButton>}</div></div>
      <div className="card divide-y divide-line">{items.map(([t, done, detail, who]) => <div key={t} className="flex items-center gap-4 px-5 py-4"><span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full ${done ? "bg-jade-dark text-white" : "bg-[#fdecea] text-[#b3261e]"}`}>{done ? <Check size={15} /> : <X size={15} />}</span><div className="flex-1"><div className="font-semibold">{t}</div>{!done && <div className="text-[12px] text-hero-grey">{detail}</div>}</div><Badge tone={who === "AI" ? "green" : "amber"}>{who}</Badge></div>)}</div>
    </div>
  </>);
}
