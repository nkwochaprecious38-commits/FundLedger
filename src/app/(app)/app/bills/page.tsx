import { getCtx } from "@/lib/app";
import { CATEGORIES, n, usd2 } from "@/lib/finance";
import { PageHead } from "@/components/app/PageHead";
import { ActionButton, ActionForm, Badge } from "@/components/app/ui";
import { statusTone } from "@/components/app/tone";
import { AttachField } from "@/components/app/Uploader";
import { createBill, setBillStatus } from "../actions";

export default async function Page() {
  const c = await getCtx(); const { data } = await c.sb.from("fl_bills").select("*").eq("org_id", c.org.id).order("due_date", { ascending: true, nullsFirst: false });
  const B = data || []; const sum = (s: string) => B.filter((b) => b.status === s).reduce((a, b) => a + n(b.amount), 0); const today = new Date().toISOString().slice(0, 10);
  const aging = [["Current", (b: { due_date: string | null }) => !b.due_date || b.due_date >= today], ["1–30 days late", (b: { due_date: string | null }) => !!b.due_date && b.due_date < today && (Date.now() - +new Date(b.due_date)) / 864e5 <= 30], ["31+ days late", (b: { due_date: string | null }) => !!b.due_date && (Date.now() - +new Date(b.due_date)) / 864e5 > 30]] as const;
  return (<>
    <PageHead title="Bills" sub="Capture a bill, move it through approval, and paid bills land in your ledger. Duplicate vendor + invoice numbers are blocked." />
    <div className="grid gap-4 sm:grid-cols-4">{[["Open", sum("open")], ["Approved", sum("approved")], ["Scheduled", sum("scheduled")], ["Paid", sum("paid")]].map(([k, v]) => <div key={k as string} className="card p-5"><div className="text-[13px] text-hero-grey">{k}</div><div className="mt-1 text-[24px] font-medium tracking-tight">{usd2(v as number)}</div></div>)}</div>
    <div className="card mt-4 p-6"><b>Add a bill</b><ActionForm action={createBill} submit="Add bill" className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"><div><label className="label">Vendor</label><input name="vendor" required className="input" /></div><div><label className="label">Invoice #</label><input name="invoice" className="input" /></div><div><label className="label">Amount</label><input name="amount" type="number" step="0.01" min="0.01" required className="input" /></div><div><label className="label">Due date</label><input name="due" type="date" className="input" /></div><div><label className="label">Category</label><select name="category" className="input"><option value="">Choose later</option>{CATEGORIES.filter((x) => !["Revenue", "Deferred Revenue", "Transfers"].includes(x)).map((x) => <option key={x}>{x}</option>)}</select></div><AttachField orgId={c.org.id} folder="bills" /></ActionForm></div>
    <div className="card mt-4 overflow-x-auto"><table className="w-full min-w-[720px] text-left text-[14px]"><thead><tr className="border-b border-line text-[11px] uppercase tracking-wider text-hero-grey"><th className="p-4">Vendor</th><th className="p-4">Due</th><th className="p-4">Status</th><th className="p-4 text-right">Amount</th><th className="p-4" /></tr></thead>
      <tbody>{B.map((b) => <tr key={b.id} className="border-b border-line/60 last:border-0"><td className="p-4"><b>{b.vendor}</b><div className="text-[12px] text-hero-grey">{b.invoice_number || "No invoice #"}{b.category ? ` · ${b.category}` : ""}</div></td><td className="p-4 text-champion">{b.due_date || "—"}</td><td className="p-4"><Badge tone={statusTone(b.status)}>{b.status}</Badge></td><td className="p-4 text-right font-medium">{usd2(n(b.amount))}</td>
        <td className="p-4"><div className="flex justify-end gap-2">{b.status === "open" && <ActionButton run={setBillStatus} args={[b.id, "approved"]}>Approve</ActionButton>}{b.status === "approved" && <ActionButton run={setBillStatus} args={[b.id, "scheduled"]}>Schedule</ActionButton>}{b.status !== "paid" && <ActionButton run={setBillStatus} args={[b.id, "paid"]} className="btn btn-primary !h-9 !px-3 !text-[13px]">Mark paid</ActionButton>}</div></td></tr>)}
        {!B.length && <tr><td colSpan={5} className="p-10 text-center text-hero-grey">No bills yet.</td></tr>}</tbody></table></div>
    <div className="mt-4 grid gap-3 sm:grid-cols-3">{aging.map(([k, f]) => { const rows = B.filter((b) => b.status !== "paid" && f(b)); return <div key={k} className="card p-5"><div className="text-[13px] text-hero-grey">Payables aging · {k}</div><div className="mt-1 text-[22px] font-medium tracking-tight">{usd2(rows.reduce((a, b) => a + n(b.amount), 0))}</div><div className="text-[12px] text-hero-grey">{rows.length} bills</div></div>; })}</div>
    <p className="mt-3 text-[12px] text-hero-grey">Marking a bill paid records it in your ledger. FundLedger doesn't move money: connect a payment processor to send funds.</p>
  </>);
}
