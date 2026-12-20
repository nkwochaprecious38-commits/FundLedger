import { getCtx } from "@/lib/app";
import { n, usd2, type Txn } from "@/lib/finance";
import { PageHead, Empty } from "@/components/app/PageHead";
import { Badge, ActionButton } from "@/components/app/ui";
import { CommentBox, ReviewControls } from "@/components/app/TxnParts";
import { deleteRule } from "../actions";

export default async function Page() {
  const c = await getCtx();
  const [{ data: q }, { data: rules }, { data: comments }] = await Promise.all([
    c.sb.from("fl_transactions").select("*").eq("org_id", c.org.id).eq("status", "needs_review").order("posted_on", { ascending: false }),
    c.sb.from("fl_rules").select("*").eq("org_id", c.org.id).order("created_at", { ascending: false }),
    c.sb.from("fl_comments").select("*").eq("org_id", c.org.id).order("created_at"),
  ]);
  const T = (q || []) as Txn[];
  return (<>
    <PageHead title="Review queue" sub="When the AI isn't sure, it doesn't guess. Decide once and save it as a rule so it posts automatically next time." />
    {!T.length ? <Empty title="Nothing waiting for review" text="Items below the 90% confidence bar will appear here after AI categorization." /> : (
      <div className="space-y-4">{T.map((t) => (
        <div key={t.id} className="card p-5">
          <div className="flex flex-wrap items-start justify-between gap-3"><div><div className="flex items-center gap-2"><b className="text-[17px]">{t.vendor}</b><Badge tone="amber">AI confidence {t.confidence}%</Badge></div><div className="text-[13px] text-hero-grey">{t.posted_on}{t.description ? ` · ${t.description}` : ""}</div></div><div className="text-[20px] font-medium">{usd2(n(t.amount))}</div></div>
          <p className="mt-3 rounded-lg bg-mist p-3 text-[13.5px] text-champion"><b>AI reasoning:</b> {t.reasoning || "No reasoning recorded."} <span className="text-hero-grey">Suggested: {t.category}</span></p>
          <div className="mt-4"><ReviewControls id={t.id} category={t.category} /></div>
          <div className="mt-4 space-y-2 border-t border-line pt-4">{(comments || []).filter((x) => x.transaction_id === t.id).map((x) => <div key={x.id} className="rounded-lg bg-[#f6f9f9] px-3 py-2 text-[13px]"><b>{x.author_name || "Teammate"}</b> <span className="text-hero-grey">{new Date(x.created_at).toLocaleDateString()}</span><br />{x.body}</div>)}<CommentBox id={t.id} /></div>
        </div>))}</div>)}
    <h2 className="mb-3 mt-10 text-[18px] font-semibold">Saved rules <span className="text-hero-grey">({(rules || []).length})</span></h2>
    {(rules || []).length ? <div className="card divide-y divide-line">{(rules || []).map((r) => <div key={r.id} className="flex items-center justify-between gap-3 px-5 py-3 text-[14px]"><span>Vendor contains <b>"{r.match}"</b> → <Badge tone="green">{r.category}</Badge></span><ActionButton run={deleteRule} args={[r.id]} confirm="Delete this rule?">Delete</ActionButton></div>)}</div> : <p className="text-[14px] text-hero-grey">No rules yet. Confirm a review decision with "Save as rule" ticked to create one.</p>}
  </>);
}
