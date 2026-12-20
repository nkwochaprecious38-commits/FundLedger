import { getCtx } from "@/lib/app";
import { CATEGORIES, n, usd2 } from "@/lib/finance";
import { PageHead } from "@/components/app/PageHead";
import { ActionButton, ActionForm, Badge } from "@/components/app/ui";
import { statusTone } from "@/components/app/tone";
import { AttachField } from "@/components/app/Uploader";
import { createReimbursement, setReimbStatus } from "../actions";

export default async function Page() {
  const c = await getCtx(); const { data } = await c.sb.from("fl_reimbursements").select("*").eq("org_id", c.org.id).order("created_at", { ascending: false }); const R = data || [];
  return (<>
    <PageHead title="Reimbursements" sub="Submit expense claims with receipts, approve or reject them, and paid claims post to your ledger." />
    <div className="card p-6"><b>Submit a claim</b><ActionForm action={createReimbursement} submit="Submit claim" className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"><div><label className="label">Employee</label><input name="employee" required className="input" /></div><div><label className="label">Description</label><input name="description" required className="input" /></div><div><label className="label">Amount</label><input name="amount" type="number" step="0.01" min="0.01" required className="input" /></div><div><label className="label">Expense date</label><input name="date" type="date" className="input" /></div><div><label className="label">Category</label><select name="category" className="input"><option value="">Choose later</option>{CATEGORIES.filter((x) => !["Revenue", "Deferred Revenue", "Transfers"].includes(x)).map((x) => <option key={x}>{x}</option>)}</select></div><AttachField orgId={c.org.id} folder="reimbursements" /></ActionForm></div>
    <div className="card mt-4 overflow-x-auto"><table className="w-full min-w-[700px] text-left text-[14px]"><thead><tr className="border-b border-line text-[11px] uppercase tracking-wider text-hero-grey"><th className="p-4">Employee</th><th className="p-4">Description</th><th className="p-4">Status</th><th className="p-4 text-right">Amount</th><th className="p-4" /></tr></thead>
      <tbody>{R.map((r) => <tr key={r.id} className="border-b border-line/60 last:border-0"><td className="p-4 font-semibold">{r.employee_name}</td><td className="p-4 text-champion">{r.description}<div className="text-[12px] text-hero-grey">{r.expense_date}{r.category ? ` · ${r.category}` : ""}{r.receipt_path ? " · receipt attached" : ""}</div></td><td className="p-4"><Badge tone={statusTone(r.status)}>{r.status}</Badge></td><td className="p-4 text-right font-medium">{usd2(n(r.amount))}</td>
        <td className="p-4"><div className="flex justify-end gap-2">{r.status === "pending" && <><ActionButton run={setReimbStatus} args={[r.id, "approved"]}>Approve</ActionButton><ActionButton run={setReimbStatus} args={[r.id, "rejected"]}>Reject</ActionButton></>}{r.status === "approved" && <ActionButton run={setReimbStatus} args={[r.id, "paid"]} className="btn btn-primary !h-9 !px-3 !text-[13px]">Mark paid</ActionButton>}</div></td></tr>)}
        {!R.length && <tr><td colSpan={5} className="p-10 text-center text-hero-grey">No claims yet.</td></tr>}</tbody></table></div>
  </>);
}
