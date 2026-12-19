"use client";
import { useEffect, useRef, useState } from "react";
import { Loader2, Send, Sparkles } from "lucide-react";
import { useRouter } from "next/navigation";
import { askCfo } from "@/app/(app)/app/actions";
import { useToast } from "./ui";

type M = { role: "user" | "assistant"; content: string; steps?: string[] | null };
const SUGGEST = ["How much runway do we have?", "Why is spend up this month?", "What are our top 5 vendors by spend?", "How much did we spend on software last month?"];

export function CfoChat({ initial, left, initialQ }: { initial: M[]; left: number; initialQ?: string }) {
  const [msgs, setMsgs] = useState<M[]>(initial); const [q, setQ] = useState(initialQ || ""); const [busy, setBusy] = useState(false); const toast = useToast(); const r = useRouter(); const end = useRef<HTMLDivElement>(null);
  useEffect(() => { end.current?.scrollIntoView({ behavior: "smooth" }); }, [msgs, busy]);
  async function send(text: string) {
    const t = text.trim(); if (!t || busy) return; setQ(""); setBusy(true); setMsgs((m) => [...m, { role: "user", content: t }]);
    const res = await askCfo(t);
    if (res.answer) setMsgs((m) => [...m, { role: "assistant", content: res.answer!, steps: res.steps }]); else { setMsgs((m) => m.slice(0, -1)); setQ(t); }
    if (res.message) toast(res); setBusy(false); r.refresh();
  }
  return (
    <div className="card flex h-[calc(100vh-230px)] min-h-[520px] flex-col overflow-hidden">
      <div className="flex-1 space-y-4 overflow-y-auto p-5">
        {!msgs.length && <div className="mx-auto max-w-[520px] py-10 text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-[#f3ecfb]"><Sparkles className="text-[#8a4fd8]" /></div><h3 className="mt-4 text-[20px] font-semibold">Ask anything about your finances</h3><p className="mt-1 text-[14px] text-champion">Numbers are calculated from your ledger in code. The AI explains them and shows its steps.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">{SUGGEST.map((s) => <button key={s} onClick={() => send(s)} className="rounded-full border border-line px-4 py-2 text-[13px] hover:bg-mist">{s}</button>)}</div></div>}
        {msgs.map((m, i) => m.role === "user" ? <div key={i} className="ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-sm bg-onyx px-4 py-2.5 text-[14.5px] text-white">{m.content}</div> :
          <div key={i} className="max-w-[88%] rounded-2xl rounded-bl-sm border border-line bg-white p-4 text-[14.5px] leading-relaxed shadow-sm">{m.steps?.length ? <><div className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-hero-grey">Steps taken</div><ol className="mb-3 space-y-1 text-[13px] text-champion">{m.steps.map((s, k) => <li key={k} className="flex gap-2"><b className="text-jade-dark">{k + 1}</b>{s}</li>)}</ol></> : null}<div className="whitespace-pre-wrap">{m.content}</div></div>)}
        {busy && <div className="flex items-center gap-2 pl-2 text-[13px] text-hero-grey"><Loader2 size={15} className="animate-spin" />Working through your books…</div>}<div ref={end} />
      </div>
      <form className="border-t border-line p-3" onSubmit={(e) => { e.preventDefault(); send(q); }}>
        <div className="flex gap-2"><input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask the AI CFO a question" maxLength={600} className="input" aria-label="Question" /><button disabled={busy || !q.trim()} className="btn btn-dark" aria-label="Send"><Send size={16} /></button></div>
        <div className="mt-2 flex justify-between text-[11px] text-hero-grey"><span>AI CFO can make mistakes. Check important info.</span><span>3 credits per question · {left} left</span></div>
      </form>
    </div>
  );
}
