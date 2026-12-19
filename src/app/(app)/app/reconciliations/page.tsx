import { getCtx } from "@/lib/app";
import { ledgerBalance, n, r2, usd2, type Acct, type Txn } from "@/lib/finance";
import { PageHead, Empty } from "@/components/app/PageHead";
import { ActionForm, Badge, ActionButton } from "@/components/app/ui";
import { StatementForm } from "@/components/app/StatementForm";
import { createAccount, loadSample } from "../actions";

export default async function Page() {
  const c = await getCtx();
  const [{ data: ac }, { data: tx }] = await Promise.all([c.sb.from("fl_accounts").select("*").eq("org_id", c.org.id).order("created_at"), c.sb.from("fl_transactions").select("*").eq("org_id", c.org.id).order("posted_on", { ascending: false }).limit(3000)]);
  const A = (ac || []) as Acct[], T = (tx || []) as Txn[];
  return (<>
    <PageHead title="Reconciliations" sub="Statement balance against ledger balance. Matching is plain arithmetic, never generated, and an account only reconciles at a $0.00 difference." />
    {!A.length ? <Empty title="No accounts yet" text="Add a bank or card account below, or load the sample company."><ActionButton run={loadSample} className="btn btn-primary">Load sample company</ActionButton></Empty> : (
      <div className="space-y-5">{A.map((a) => {
        const led = ledgerBalance(a, T); const st = a.statement_balance === null ? null : n(a.statement_balance); const diff = st === null ? null : r2(st - led); const own = T.filter((t) => t.account_id === a.id);
        const hint = diff === null || diff === 0 ? null : own.find((t) => Math.abs(n(t.amount)) === Math.abs(diff)) ? `A ledger line of ${usd2(Math.abs(diff))} matches this difference exactly. Check whether it was recorded twice or with the wrong sign.` : diff < 0 ? `The statement is ${usd2(Math.abs(diff))} lower than your ledger. A charge of that size may be missing from the ledger: add it as a transaction.` : `The statement is ${usd2(diff)} higher than your ledger. A deposit or credit of that size may be missing from the ledger.`;
        return (
          <div key={a.id} className="card p-6">
            <div className="flex flex-wrap items-center justify-between gap-3"><div><b className="text-[18px]">{a.name}</b> <span className="text-hero-grey">••{a.mask}</span></div><Badge tone={a.status === "reconciled" ? "green" : diff === null ? "grey" : diff === 0 ? "blue" : "amber"}>{a.status === "reconciled" ? "Reconciled" : diff === null ? "No statement" : diff === 0 ? "Ready to reconcile" : "Difference"}</Badge></div>
            <div className="mt-4 grid gap-3 sm:grid-cols-3">{[["Statement balance", st === null ? "—" : usd2(st)], ["Ledger balance", usd2(led)], ["Difference", diff === null ? "—" : usd2(diff)]].map(([k, v], i) => <div key={k} className={`rounded-xl p-4 ${i === 2 && diff !== null && diff !== 0 ? "bg-gold-light" : "bg-mist"}`}><div className="text-[12px] text-hero-grey">{k}</div><div className="text-[22px] font-medium tracking-tight">{v}</div></div>)}</div>
            {hint && <p className="mt-3 rounded-lg bg-[#fff8ec] p-3 text-[13.5px] text-[#6b4a12]">💡 {hint}</p>}
            <div className="mt-5"><StatementForm id={a.id} balance={st} date={a.statement_date} canReconcile={diff === 0} reconciled={a.status === "reconciled"} /></div>
            <details className="mt-4"><summary className="cursor-pointer text-[13px] font-semibold text-sapphire">{own.length} ledger lines</summary><div className="mt-2 divide-y divide-line/60 text-[13px]">{own.slice(0, 40).map((t) => <div key={t.id} className="flex justify-between py-2"><span>{t.posted_on} · {t.vendor}</span><b>{usd2(n(t.amount))}</b></div>)}</div></details>
          </div>);
      })}</div>)}
    <div className="card mt-6 p-6"><b>Add an account</b><ActionForm action={createAccount} submit="Add account" className="mt-4 grid gap-3 sm:grid-cols-[1fr_110px_120px_160px_auto] sm:items-end"><div><label className="label">Name</label><input name="name" required className="input !h-10" /></div><div><label className="label">Last 4</label><input name="mask" maxLength={4} className="input !h-10" /></div><div><label className="label">Type</label><select name="kind" className="input !h-10"><option value="bank">Bank</option><option value="card">Card</option><option value="other">Other</option></select></div><div><label className="label">Opening balance</label><input name="opening" type="number" step="0.01" defaultValue="0" className="input !h-10" /></div></ActionForm></div>
  </>);
}
