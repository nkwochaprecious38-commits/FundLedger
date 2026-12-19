import { getCtx } from "@/lib/app";
import { n, usd2 } from "@/lib/finance";
import { PageHead } from "@/components/app/PageHead";
import { ReceiptUploader } from "@/components/app/Uploader";
import { ReceiptRow } from "@/components/app/ReceiptRow";

export default async function Page() {
  const c = await getCtx();
  const [{ data: rcs }, { data: tx }] = await Promise.all([c.sb.from("fl_receipts").select("*").eq("org_id", c.org.id).order("created_at", { ascending: false }), c.sb.from("fl_transactions").select("id,vendor,posted_on,amount,receipt_id").eq("org_id", c.org.id).lt("amount", 0).order("posted_on", { ascending: false }).limit(400)]);
  const noReceipt = (tx || []).filter((t) => !t.receipt_id && n(t.amount) <= -75);
  const options = (tx || []).filter((t) => !t.receipt_id).map((t) => ({ id: t.id, label: `${t.posted_on} · ${t.vendor} · ${usd2(n(t.amount))}` }));
  const matched = (rcs || []).filter((r) => r.status === "matched").length;
  return (<>
    <PageHead title="Receipts" sub="Upload a receipt and the AI reads the vendor, date and total, then matches it to the right charge by amount and date." />
    <ReceiptUploader orgId={c.org.id} />
    <div className="mt-4 grid gap-3 sm:grid-cols-3">{[["Receipts", (rcs || []).length], ["Matched", matched], ["Charges ≥ $75 missing a receipt", noReceipt.length]].map(([k, v]) => <div key={k as string} className="card p-5"><div className="text-[13px] text-hero-grey">{k}</div><div className="mt-1 text-[28px] font-medium tracking-tight">{v}</div></div>)}</div>
    <div className="card mt-6 divide-y divide-line">{(rcs || []).length ? (rcs || []).map((rc) => <ReceiptRow key={rc.id} rc={rc} txns={options} />) : <p className="p-10 text-center text-[14px] text-hero-grey">No receipts yet.</p>}</div>
    {noReceipt.length > 0 && <><h2 className="mb-3 mt-8 text-[18px] font-semibold">Charges missing a receipt</h2><div className="card divide-y divide-line">{noReceipt.slice(0, 12).map((t) => <div key={t.id} className="flex justify-between px-5 py-3 text-[14px]"><span><b>{t.vendor}</b> <span className="text-hero-grey">{t.posted_on}</span></span><b>{usd2(n(t.amount))}</b></div>)}</div></>}
  </>);
}
