"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { ActionButton, useToast } from "./ui";
import { reconcileAccount, setStatement } from "@/app/(app)/app/actions";

export function StatementForm({ id, balance, date, canReconcile, reconciled }: { id: string; balance: number | null; date: string | null; canReconcile: boolean; reconciled: boolean }) {
  const [b, setB] = useState(balance?.toString() ?? ""); const [d, setD] = useState(date ?? new Date().toISOString().slice(0, 10)); const toast = useToast(); const r = useRouter();
  return (
    <div className="flex flex-wrap items-end gap-2">
      <div><label className="label">Statement ending balance</label><input value={b} onChange={(e) => setB(e.target.value)} inputMode="decimal" className="input !h-10 !w-44" /></div>
      <div><label className="label">As of</label><input type="date" value={d} onChange={(e) => setD(e.target.value)} className="input !h-10 !w-40" /></div>
      <button className="btn btn-ghost !h-10 !text-[14px]" onClick={async () => { toast(await setStatement(id, parseFloat(b.replace(/[$,]/g, "")), d)); r.refresh(); }}>Save statement</button>
      {!reconciled && <ActionButton run={() => reconcileAccount(id)} className={`btn !h-10 !text-[14px] ${canReconcile ? "btn-primary" : "btn-ghost"}`}>Mark reconciled</ActionButton>}
    </div>
  );
}
