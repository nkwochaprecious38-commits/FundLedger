"use client";
import { useRef, useState } from "react";
import { Loader2, Sparkles, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { ActionButton, ActionForm, useToast } from "./ui";
import { addComment, approveAllHighConfidence, approveTxn, categorizeAll, importTransactions, overrideTxn } from "@/app/(app)/app/actions";
import { CATEGORIES } from "@/lib/finance";

function parseCsv(text: string): string[][] {
  const rows: string[][] = []; let row: string[] = [], cur = "", q = false;
  for (let i = 0; i < text.length; i++) { const ch = text[i];
    if (q) { if (ch === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += ch; }
    else if (ch === '"') q = true; else if (ch === ",") { row.push(cur); cur = ""; } else if (ch === "\n" || ch === "\r") { if (ch === "\r" && text[i + 1] === "\n") i++; row.push(cur); cur = ""; if (row.some((x) => x.trim())) rows.push(row); row = []; } else cur += ch; }
  row.push(cur); if (row.some((x) => x.trim())) rows.push(row); return rows;
}
const normDate = (s: string) => { const t = s.trim(); if (/^\d{4}-\d{2}-\d{2}$/.test(t)) return t; const m = t.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/); if (m) return `${m[3]}-${m[1].padStart(2, "0")}-${m[2].padStart(2, "0")}`; return t; };

export function ImportCsv() {
  const toast = useToast(); const r = useRouter(); const ref = useRef<HTMLInputElement>(null); const [busy, setBusy] = useState(false);
  async function onFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return; setBusy(true);
    try {
      const rows = parseCsv(await file.text()); const head = rows[0].map((h) => h.trim().toLowerCase());
      const col = (...names: string[]) => head.findIndex((h) => names.includes(h));
      const [d, v, de, a, ac] = [col("date", "posted", "posted_on"), col("vendor", "payee", "name", "merchant"), col("description", "memo", "details"), col("amount"), col("account")];
      if (d < 0 || v < 0 || a < 0) { toast({ ok: false, message: "The CSV needs date, vendor and amount columns." }); return; }
      const data = rows.slice(1).map((x) => ({ date: normDate(x[d] || ""), vendor: (x[v] || "").trim(), description: de >= 0 ? x[de]?.trim() : undefined, amount: parseFloat((x[a] || "").replace(/[$,\s]/g, "").replace(/^\((.*)\)$/, "-$1")), account: ac >= 0 ? x[ac]?.trim() : undefined }));
      toast(await importTransactions(data)); r.refresh();
    } catch { toast({ ok: false, message: "Could not read that file." }); } finally { setBusy(false); if (ref.current) ref.current.value = ""; }
  }
  return <><input ref={ref} type="file" accept=".csv,text/csv" hidden onChange={onFile} /><button onClick={() => ref.current?.click()} disabled={busy} className="btn btn-ghost !h-10 !text-[14px]">{busy ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}Import CSV</button></>;
}
export const CategorizeButton = () => <ActionButton run={categorizeAll} className="btn btn-primary !h-10 !text-[14px]"><Sparkles size={15} />Run AI categorization</ActionButton>;
export const ApproveAllButton = () => <ActionButton run={approveAllHighConfidence} className="btn btn-ghost !h-10 !text-[14px]">Approve all AI-coded</ActionButton>;

export function AddTxnForm({ accounts, action }: { accounts: { id: string; name: string }[]; action: (p: unknown, f: FormData) => Promise<{ ok: boolean; message: string }> }) {
  return (
    <ActionForm action={action} submit="Add" className="grid gap-3 sm:grid-cols-[130px_1fr_1fr_120px_auto] sm:items-end">
      <div><label className="label">Date</label><input name="date" type="date" required className="input !h-10" /></div>
      <div><label className="label">Vendor</label><input name="vendor" required className="input !h-10" /></div>
      <div><label className="label">Account</label><select name="account" className="input !h-10"><option value="">None</option>{accounts.map((a) => <option key={a.id} value={a.id}>{a.name}</option>)}</select></div>
      <div><label className="label">Amount (− out)</label><input name="amount" type="number" step="0.01" required className="input !h-10" /></div>
    </ActionForm>
  );
}

export function ReviewControls({ id, category }: { id: string; category: string | null }) {
  const [cat, setCat] = useState(category || "Other"); const [rule, setRule] = useState(true);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <select value={cat} onChange={(e) => setCat(e.target.value)} className="input !h-9 !w-auto !text-[13px]" aria-label="Category">{CATEGORIES.map((c) => <option key={c}>{c}</option>)}</select>
      <label className="flex items-center gap-1.5 text-[12px] text-champion"><input type="checkbox" checked={rule} onChange={(e) => setRule(e.target.checked)} />Save as rule</label>
      <ActionButton run={() => overrideTxn(id, cat, rule)} className="btn btn-primary !h-9 !px-3 !text-[13px]">Confirm</ActionButton>
      {cat === category && <ActionButton run={() => approveTxn(id)} className="btn btn-ghost !h-9 !px-3 !text-[13px]">Approve as is</ActionButton>}
    </div>
  );
}
export function CommentBox({ id }: { id: string }) {
  const [t, setT] = useState(""); const toast = useToast(); const r = useRouter();
  return <form className="flex gap-2" onSubmit={async (e) => { e.preventDefault(); const res = await addComment(id, t); toast(res); if (res.ok) { setT(""); r.refresh(); } }}><input value={t} onChange={(e) => setT(e.target.value)} placeholder="Add a comment…" className="input !h-9 !text-[13px]" /><button className="btn btn-ghost !h-9 !px-3 !text-[13px]">Post</button></form>;
}
