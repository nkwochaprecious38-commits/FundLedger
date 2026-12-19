"use client";
import { useEffect, useRef, useState } from "react";
import { Sparkles, Users } from "lucide-react";
import { LogoMark } from "../Logo";

const STEPS = ["Categorize", "Expert review", "Reconcile", "Close", "Explain"];
const ROWS = [
  { v: "Amazon Web Services", s: "Oct 2 · ACH AWS EMEA", c: "Software", p: 99, a: -4182.6 },
  { v: "Gusto", s: "Oct 3 · Payroll run", c: "Payroll", p: 99, a: -48210 },
  { v: "Stripe payout", s: "Oct 3 · ACH in · matched to 212 invoices", c: "Revenue", p: 98, a: 18240 },
  { v: "Hooli · Inv #1042", s: "Oct 5 · ACH in · annual plan", c: "Deferred Rev.", p: 98, a: 36000 },
  { v: "Lumen Partners LLC", s: "Oct 9 · Wire out", c: "Legal & Prof.", p: 61, a: -12500, flag: true },
  { v: "Delta Air Lines", s: "Oct 14 · Card ••1170", c: "Travel", p: 97, a: -612.8 },
  { v: "WeWork", s: "Oct 15 · ACH", c: "Rent", p: 99, a: -7200 },
];
const ACCTS = ["Operating ••4821", "Payroll ••9033", "Corporate card ••1170", "Deferred revenue · Hooli"];
const money = (n: number) => (n < 0 ? "" : "+") + "$" + Math.abs(n).toLocaleString("en-US", { minimumFractionDigits: 2 });
const SIDE = [["Home"], ["Your AI agents", 1], ["AI CFO", 2], ["AI Accountant", 3], ["AI Close", 4, "OCT"], ["Transactions", 5], ["JE Schedules", 5], ["Revenue", 5], ["Receipts", 5], ["Flux Analysis", 5], ["Reconciliations", 5], ["Task Checklist", 5], ["Finance", 1], ["Reports", 6], ["Forecast", 6], ["Accounts payable", 1], ["Bills", 6], ["Reimbursements", 6]] as const;

export function HeroDemo() {
  const [step, setStep] = useState(0);
  const [t, setT] = useState(0);
  const paused = useRef(false);

  useEffect(() => {
    const id = setInterval(() => {
      if (paused.current) return;
      setT((x) => {
        if (x >= 12) { setStep((s) => (s + 1) % 5); return 0; }
        return x + 1;
      });
    }, 520);
    return () => clearInterval(id);
  }, []);
  const pick = (i: number) => { setStep(i); setT(0); paused.current = true; setTimeout(() => (paused.current = false), 9000); };

  // derived animation state
  const coded = step === 0 ? Math.min(7, t) : step === 1 ? 6 : 7;
  const progress = step === 0 ? Math.round((coded / 7) * 55) : step === 1 ? 68 : step === 2 ? 70 + Math.min(t, 8) * 3 : step >= 3 ? 100 : 0;
  const byAi = step === 0 ? progress : step === 1 ? 61 : step === 2 ? 70 : 86;
  const recon = step < 2 ? 0 : step === 2 ? Math.min(3, Math.floor(t / 3)) : 3;
  const reviewed = step >= 1 && !(step === 1 && t < 4);
  const rev = step >= 3 ? 12500 * 0 + 91740 : step >= 1 ? 54240 : 0;

  return (
    <div className="mx-auto w-full max-w-[1160px]">
      <div className="mx-auto mb-4 flex w-fit max-w-full gap-1 overflow-x-auto rounded-xl border border-white/15 bg-white/5 p-1 no-scrollbar" role="tablist">
        {STEPS.map((s, i) => (
          <button key={s} role="tab" aria-selected={step === i} onClick={() => pick(i)}
            className={`whitespace-nowrap rounded-lg px-4 py-2 text-[14px] font-medium transition ${step === i ? "bg-white text-onyx shadow" : "text-white/70 hover:text-white"}`}>
            <span className="mr-2 opacity-60">{i + 1}</span>{s}
          </button>
        ))}
      </div>

      <div id="demo" className="overflow-hidden rounded-[18px] bg-white text-onyx shadow-[0_40px_120px_-30px_rgba(0,0,0,.6)] ring-1 ring-white/20">
        <div className="grid md:grid-cols-[205px_1fr]">
          <aside className="hidden border-r border-line bg-[#fcfdfd] p-5 md:block">
            <div className="flex items-center gap-1.5"><LogoMark size={22} /><span className="text-[18px] font-bold tracking-tight text-[#142b4a]">FundLedger</span></div>
            <div className="mt-0.5 text-[11px] text-hero-grey">Pied Piper</div>
            <div className="mt-5 space-y-0.5 text-[13px]">
              {SIDE.map(([l, k, badge], i) =>
                k === 1 ? <div key={i} className="px-2 pb-1 pt-4 text-[11px] text-hero-grey">{l}</div> :
                <div key={i} className={`flex items-center justify-between rounded-md px-2 py-1.5 ${l === "AI Close" ? "bg-jade-light/60 font-medium" : "text-champion"}`}>
                  <span className="flex items-center gap-2">{l === "AI CFO" ? <Sparkles size={14} className="text-[#b85ed7]" /> : l === "AI Accountant" ? <Users size={14} /> : <i className="h-1.5 w-1.5 rounded-full bg-[#c5cfd0]" />}{l}</span>
                  {badge && <span className="rounded bg-jade/40 px-1 text-[9px] font-bold">{badge}</span>}
                </div>)}
            </div>
          </aside>

          <section className="min-h-[560px] bg-[#f8fafa] p-5 md:p-7">
            {step === 4 ? (
              <div className="mx-auto flex h-full max-w-[640px] flex-col justify-center gap-4 py-6">
                <div className="flex items-center gap-2 text-[13px] text-hero-grey"><Sparkles size={15} className="text-[#b85ed7]" />AI CFO · Books closed through Oct 31</div>
                <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-onyx px-4 py-3 text-[15px] text-white">Why is OpEx up this month?</div>
                <div className="max-w-[92%] rounded-2xl rounded-bl-sm border border-line bg-white p-4 text-[15px] leading-relaxed shadow-sm">
                  <div className="mb-2 text-[12px] font-semibold text-hero-grey">Steps taken</div>
                  <ol className="mb-3 space-y-1 text-[13px] text-champion">
                    {["Pulled Sept and Oct P&L from closed books.", "Compared OpEx by category.", "Traced the largest variance to a vendor."].map((x, i) => (
                      <li key={i} className={`flex gap-2 transition-opacity duration-500 ${t > i * 2 ? "opacity-100" : "opacity-20"}`}><b className="text-jade-dark">{i + 1}</b>{x}</li>))}
                  </ol>
                  <div className={`transition-opacity duration-500 ${t > 6 ? "opacity-100" : "opacity-0"}`}>OpEx is up <b>$12.5K</b> versus September, driven almost entirely by <b>Legal &amp; Professional</b>: one retainer payment to Lumen Partners LLC.</div>
                </div>
                <div className="rounded-xl border border-line bg-white px-4 py-3 text-[14px] text-hero-grey">Ask anything about your finances</div>
                <div className="text-center text-[11px] text-hero-grey">AI CFO can make mistakes. Check important info.</div>
              </div>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-3"><h3 className="text-[22px] font-medium tracking-tight">AI Close · October 2026</h3>
                    <span className="flex items-center gap-1.5 rounded-full bg-jade-light px-2.5 py-1 text-[11px] font-semibold text-jade-dark"><i className={`h-1.5 w-1.5 rounded-full bg-jade-dark ${step === 3 ? "" : "pulse-dot"}`} />{step === 3 ? "Closed" : "AI working"}</span></div>
                  <span className="flex items-center gap-1.5 rounded-lg bg-onyx px-3 py-2 text-[12px] font-semibold text-white"><Sparkles size={13} className="text-[#e089d9]" />Ask AI CFO</span>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <div className="card !rounded-xl p-4"><div className="text-[12px] text-hero-grey">Close progress</div>
                    <div className="mt-1 flex items-baseline gap-2"><b className="text-[28px] font-medium tracking-tight">{progress}%</b><span className="text-[12px] text-champion">{step === 3 ? "Books closed" : step === 2 ? "Reconciling…" : step === 1 ? "Awaiting review" : "Categorizing…"}</span></div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line"><div className="h-full rounded-full bg-jade-dark transition-all duration-500" style={{ width: progress + "%" }} /></div>
                    <div className="mt-2 flex gap-3 text-[11px] text-champion"><span>● By AI <b>{byAi}%</b></span><span>● By your accountant <b>{Math.max(0, progress - byAi)}%</b></span></div></div>
                  <div className="card !rounded-xl p-4"><div className="text-[12px] text-hero-grey">Transactions coded</div><div className="mt-1 text-[28px] font-medium tracking-tight">{coded}<span className="text-[13px] text-hero-grey"> / 7</span></div></div>
                  <div className="card !rounded-xl p-4"><div className="text-[12px] text-hero-grey">Revenue recognized</div><div className="mt-1 text-[28px] font-medium tracking-tight">${(coded >= 4 ? rev : 0).toLocaleString()}<span className="text-[13px] text-hero-grey"> Oct</span></div></div>
                  <div className="card !rounded-xl p-4"><div className="text-[12px] text-hero-grey">Accounts reconciled</div><div className="mt-1 text-[28px] font-medium tracking-tight">{recon}<span className="text-[13px] text-hero-grey"> / 3</span></div></div>
                </div>

                <div className="card relative mt-4 !rounded-xl p-0">
                  <div className="grid grid-cols-[1.5fr_1fr_.9fr_.8fr] gap-2 border-b border-line px-4 py-3 text-[10.5px] font-semibold uppercase tracking-wider text-hero-grey max-sm:grid-cols-[1.6fr_1fr_.8fr]"><span>Vendor</span><span>Category</span><span className="max-sm:hidden">AI confidence</span><span className="text-right">Amount</span></div>
                  {ROWS.map((r, i) => {
                    const done = i < coded && !(r.flag && !reviewed && step <= 1);
                    const flagged = r.flag && i < coded && !reviewed;
                    return (
                      <div key={r.v} className="grid grid-cols-[1.5fr_1fr_.9fr_.8fr] items-center gap-2 border-b border-line/70 px-4 py-2 text-[13px] last:border-0 max-sm:grid-cols-[1.6fr_1fr_.8fr]">
                        <div><div className="font-semibold">{r.v}</div><div className="text-[11px] text-hero-grey">{r.s}</div></div>
                        <div><span className={`inline-block rounded-full px-2.5 py-1 text-[12px] transition ${flagged ? "bg-gold-light font-semibold text-[#8a5a14]" : done ? "bg-jade-light text-jade-dark" : "bg-[#eef1f1] text-hero-grey"}`}>{flagged ? "Not sure" : done ? r.c : "Uncategorized"}</span></div>
                        <div className="flex items-center gap-2 max-sm:hidden"><div className="h-1 w-14 overflow-hidden rounded bg-line"><div className={`h-full transition-all duration-500 ${flagged ? "bg-gold" : "bg-jade-dark"}`} style={{ width: done || flagged ? (flagged ? 61 : r.p) + "%" : "0" }} /></div><span className="text-[11px] text-champion">{flagged ? "61%" : done ? (r.flag ? "Expert" : r.p + "%") : "—"}</span></div>
                        <div className={`text-right font-medium ${r.a > 0 ? "text-jade-dark" : ""}`}>{money(r.a)}</div>
                      </div>);
                  })}
                  {step === 1 && (
                    <div className="absolute inset-x-4 bottom-4 fade-up rounded-xl border border-line bg-white p-4 shadow-xl md:left-auto md:w-[380px]">
                      <div className="flex items-center gap-2"><span className="grid h-8 w-8 place-items-center rounded-full bg-sapphire text-[11px] font-bold text-white">AR</span><div><div className="text-[13px] font-semibold">Alex R. · Your reviewer</div><div className="text-[11px] text-hero-grey">{reviewed ? "Decision saved as a rule" : "Reviewing a flagged item"}</div></div></div>
                      <div className="mt-3 text-[12px] font-semibold">Lumen Partners LLC · $12,500</div>
                      <p className="mt-1 text-[12px] leading-relaxed text-champion">AI confidence 61%. Could be <u>Consulting</u> or <u>Legal &amp; Professional</u>. Contract on file is a legal retainer.</p>
                      <div className="mt-2 text-[12px] font-semibold text-jade-dark">{reviewed ? "✓ Legal & Professional · rule saved" : "Reviewing…"}</div>
                    </div>)}
                </div>
                <div className="mt-3 grid gap-3 sm:grid-cols-4">
                  {ACCTS.map((a, i) => (
                    <div key={a} className={`card flex items-center gap-2 !rounded-xl px-3 py-2.5 text-[12px] transition ${(step === 2 && i < recon + 1 && i < 3 && t % 3 !== 0 ? "" : "")} ${step >= 2 && i < (step === 2 ? recon : 4) ? "border-jade-dark/40 bg-jade-light/30" : "opacity-60"}`}>
                      <i className={`grid h-5 w-5 place-items-center rounded-full text-[10px] ${step >= 2 && i < (step === 2 ? recon : 4) ? "bg-jade-dark text-white" : "bg-line"}`}>{step >= 2 && i < (step === 2 ? recon : 4) ? "✓" : ""}</i>
                      <span><b className="block font-semibold">{a}</b><span className="text-hero-grey">{step >= 2 && i < (step === 2 ? recon : 4) ? "Reconciled · $0.00 diff" : "Waiting"}</span></span>
                    </div>))}
                </div>
                {step === 3 && <div className="fade-up mt-4 rounded-xl bg-onyx px-5 py-4 text-white"><b>October books closed</b><span className="ml-3 text-[13px] text-white/70">86% by AI · 14% by your accountant · signed off by your controller</span></div>}
              </>
            )}
            <div className="mt-4 text-[11px] uppercase tracking-wider text-hero-grey">Product demo · sample company data</div>
          </section>
        </div>
      </div>
    </div>
  );
}
