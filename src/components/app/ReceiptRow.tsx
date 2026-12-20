"use client";
import { useState } from "react";
import { ActionButton, Badge, useToast } from "./ui";
import { statusTone } from "./tone";
import { extractReceipt, matchReceipt, saveReceiptDetails, unmatchReceipt } from "@/app/(app)/app/actions";
import { useRouter } from "next/navigation";

export function ReceiptRow({ rc, txns }: { rc: { id: string; file_name: string | null; vendor: string | null; amount: number | null; receipt_date: string | null; status: string; transaction_id: string | null }; txns: { id: string; label: string }[] }) {
  const [pick, setPick] = useState(""); const [edit, setEdit] = useState(false); const toast = useToast(); const r = useRouter();
  const [v, setV] = useState(rc.vendor || ""); const [a, setA] = useState(rc.amount?.toString() || ""); const [d, setD] = useState(rc.receipt_date || "");
  return (
    <div className="px-5 py-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div><div className="font-semibold">{rc.vendor || rc.file_name}</div><div className="text-[12px] text-hero-grey">{rc.file_name}{rc.receipt_date ? ` · ${rc.receipt_date}` : ""}{rc.amount ? ` · $${Number(rc.amount).toFixed(2)}` : ""}</div></div>
        <div className="flex flex-wrap items-center gap-2"><Badge tone={statusTone(rc.status)}>{rc.status}</Badge>
          {rc.status === "uploaded" && <ActionButton run={() => extractReceipt(rc.id)}>Read with AI</ActionButton>}
          {rc.status === "matched" ? <ActionButton run={() => unmatchReceipt(rc.id)}>Unmatch</ActionButton> : <><button className="btn btn-ghost !h-9 !px-3 !text-[13px]" onClick={() => setEdit(!edit)}>Edit details</button></>}</div>
      </div>
      {edit && <form className="mt-3 grid gap-2 sm:grid-cols-[1fr_120px_140px_auto]" onSubmit={async (e) => { e.preventDefault(); toast(await saveReceiptDetails(rc.id, v, parseFloat(a) || 0, d)); setEdit(false); r.refresh(); }}><input className="input !h-9" placeholder="Vendor" value={v} onChange={(e) => setV(e.target.value)} /><input className="input !h-9" placeholder="Amount" value={a} onChange={(e) => setA(e.target.value)} /><input type="date" className="input !h-9" value={d} onChange={(e) => setD(e.target.value)} /><button className="btn btn-primary !h-9 !text-[13px]">Save</button></form>}
      {rc.status !== "matched" && <div className="mt-3 flex flex-wrap gap-2"><select value={pick} onChange={(e) => setPick(e.target.value)} className="input !h-9 !w-auto max-w-full !text-[13px]"><option value="">Match to a charge…</option>{txns.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}</select>{pick && <ActionButton run={() => matchReceipt(rc.id, pick)} className="btn btn-primary !h-9 !px-3 !text-[13px]">Match</ActionButton>}</div>}
    </div>
  );
}
