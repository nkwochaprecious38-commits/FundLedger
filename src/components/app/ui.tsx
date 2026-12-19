"use client";
import { createContext, useActionState, useContext, useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import type { R } from "@/app/(app)/app/actions";

type Toast = { id: number; ok: boolean; text: string };
const Ctx = createContext<(r: Pick<R, "ok" | "message">) => void>(() => {});
export const useToast = () => useContext(Ctx);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [list, setList] = useState<Toast[]>([]);
  const push = (r: Pick<R, "ok" | "message">) => { if (!r.message) return; const id = Date.now() + Math.random(); setList((l) => [...l, { id, ok: r.ok, text: r.message }]); setTimeout(() => setList((l) => l.filter((t) => t.id !== id)), 6500); };
  return (<Ctx.Provider value={push}>{children}
    <div className="fixed bottom-5 right-5 z-[100] flex w-[min(420px,calc(100vw-40px))] flex-col gap-2" aria-live="polite">
      {list.map((t) => <div key={t.id} role="status" className={`fade-up flex gap-3 rounded-xl border bg-white p-4 text-[14px] shadow-xl ${t.ok ? "border-jade-dark/40" : "border-[#e6b4ae]"}`}>{t.ok ? <CheckCircle2 size={18} className="mt-0.5 shrink-0 text-jade-dark" /> : <XCircle size={18} className="mt-0.5 shrink-0 text-[#c0392b]" />}<span>{t.text}</span></div>)}
    </div></Ctx.Provider>);
}

/** Button that runs a server action, shows a spinner and toasts the result. */
export function ActionButton({ run, children, className = "btn btn-ghost !h-9 !px-3 !text-[13px]", confirm }: { run: () => Promise<R>; children: React.ReactNode; className?: string; confirm?: string }) {
  const [pending, start] = useTransition(); const toast = useToast(); const r = useRouter();
  return <button disabled={pending} className={className + " disabled:opacity-60"} onClick={() => { if (confirm && !window.confirm(confirm)) return; start(async () => { toast(await run()); r.refresh(); }); }}>{pending && <Loader2 size={14} className="animate-spin" />}{children}</button>;
}

/** Form bound to a server action (prev, FormData) => R. Resets on success. */
export function ActionForm({ action, children, className, submit = "Save", submitClass = "btn btn-primary" }: { action: (p: unknown, f: FormData) => Promise<R>; children: React.ReactNode; className?: string; submit?: string; submitClass?: string }) {
  const toast = useToast(); const r = useRouter(); const ref = useRef<HTMLFormElement>(null);
  const [, act, pending] = useActionState(async (_: unknown, f: FormData) => { const res = await action(null, f); toast(res); if (res.ok) { ref.current?.reset(); r.refresh(); } return res; }, null);
  return <form ref={ref} action={act} className={className}>{children}<button disabled={pending} className={submitClass}>{pending ? "Saving…" : submit}</button></form>;
}

export function Badge({ tone = "grey", children }: { tone?: "green" | "amber" | "grey" | "red" | "blue"; children: React.ReactNode }) {
  const c = { green: "bg-jade-light text-jade-dark", amber: "bg-gold-light text-[#8a5a14]", grey: "bg-[#eef1f1] text-champion", red: "bg-[#fdecea] text-[#b3261e]", blue: "bg-sapphire-light text-sapphire-dark" }[tone];
  return <span className={`inline-block whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-medium ${c}`}>{children}</span>;
}
export const statusTone = (s: string) => (s === "approved" || s === "paid" || s === "matched" || s === "reconciled" || s === "closed" || s === "active" ? "green" : s === "needs_review" || s === "pending" || s === "open" || s === "unmatched" ? "amber" : s === "rejected" || s === "past_due" || s === "canceled" ? "red" : s === "ai_coded" || s === "scheduled" || s === "extracted" ? "blue" : "grey") as "green" | "amber" | "grey" | "red" | "blue";

export function Progress({ value, tone = "bg-jade-dark" }: { value: number; tone?: string }) { return <div className="h-2 overflow-hidden rounded-full bg-line"><div className={`h-full rounded-full transition-all ${tone}`} style={{ width: Math.min(100, Math.max(0, value)) + "%" }} /></div>; }
