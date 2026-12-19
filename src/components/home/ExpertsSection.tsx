"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, BookMarked, Inbox, Landmark, Package, Receipt, Sparkles, Star, Users, Wallet } from "lucide-react";

const SOURCES = [[Landmark, "Bank and card feeds", "Checking, cards, treasury investments"], [Receipt, "Bills and receipts", "AP, expense receipts, reimbursements"], [Wallet, "Invoices and Stripe", "AR, payouts, subscriptions"], [Users, "Payroll and cap table", "Gusto, Rippling, Carta"], [Package, "Inventory", "Counts, purchases, cost of goods"], [Inbox, "Inbox and spreadsheets", "Forwarded docs, Excel, CSV"]] as const;
const STEPS = [["Your AI Accountant does the work.", "It codes every expense and invoice from your bank feeds, inbox and spreadsheets, starts revenue schedules, and posts what it's sure of."], ["An expert reviews the rest.", "Anything below the bar lands in their queue. One click settles it."], ["Your books get smarter.", "The decision becomes a rule for your books, so next time it posts at 99%."], ["Ask your AI CFO anything.", "Detailed answers from books your team already checked."]];

export function ExpertsSection() {
  const [i, setI] = useState(0);
  useEffect(() => { const id = setInterval(() => setI((x) => (x + 1) % 4), 2600); return () => clearInterval(id); }, []);
  const [pct, setPct] = useState(0);
  useEffect(() => { const id = setInterval(() => setPct((p) => (p >= 100 ? 0 : p + 4)), 120); return () => clearInterval(id); }, []);
  const chk = [["Bank and card accounts reconciled", "AI", 25], ["Accruals and JE schedules posted", "AI", 50], ["Flux analysis reviewed", "Expert", 75], ["Financial statements tied out", "Expert", 100]] as const;
  return (
    <section id="managed-ai" className="scroll-mt-20 bg-[#0f2224] py-24 text-white">
      <div className="frame frame-pad !border-white/10">
        <div className="eyebrow !text-white/60">02 · FundLedger Experts</div>
        <h2 className="h-lg mt-5 max-w-[980px]">Experts audit the work, <span className="text-white/50">and make the AI smarter for your business.</span></h2>
        <p className="lede mt-6 max-w-[800px] !text-white/70">When the AI isn't sure, it doesn't guess. An expert decides, and that decision becomes a rule for your books. Every correction makes it smarter for your business.</p>

        <div className="mt-12 grid gap-4 lg:grid-cols-[1fr_auto_1fr_auto_1fr]">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-2">
            {SOURCES.map(([Ic, t, d]) => <div key={t} className="rounded-xl border border-white/10 bg-white/[.04] p-4"><Ic size={18} className="text-mint" /><div className="mt-3 text-[14px] font-semibold">{t}</div><div className="mt-0.5 text-[12px] leading-snug text-white/55">{d}</div></div>)}
          </div>
          <div className="hidden items-center lg:flex"><ArrowRight className="text-white/30" /></div>
          <div className="space-y-3">
            <div className="rounded-xl border border-mint/30 bg-mint/[.07] p-4"><div className="text-[11px] font-semibold uppercase tracking-wider text-mint">AI Accountant · Codes it</div>
              {[["AWS · $4,182.60", "Software 99%"], ["Hooli · Inv #1042 · $36,000", "Deferred Rev. 98%"]].map(([a, b]) => <div key={a} className="mt-2 flex justify-between rounded-lg bg-white/5 px-3 py-2 text-[13px]"><span>{a}</span><b className="text-mint">{b}</b></div>)}
              <div className="mt-2 flex justify-between rounded-lg border border-gold/50 bg-gold/10 px-3 py-2 text-[13px]"><span>Lumen Partners · $12,500</span><b className="text-gold">Not sure · 61%</b></div></div>
            <div className={`rounded-xl border p-4 transition ${i >= 1 ? "border-white/40 bg-white/10" : "border-white/10 bg-white/[.03]"}`}><div className="flex items-center gap-2 text-[13px]"><span className="grid h-7 w-7 place-items-center rounded-full bg-sapphire text-[10px] font-bold">AR</span><b>Expert</b><span className="text-white/50">· One click</span></div><div className="mt-2 text-[13px] text-white/70">Contract is a legal retainer → <b className="text-white">Legal &amp; Prof.</b></div></div>
          </div>
          <div className="hidden items-center lg:flex"><ArrowRight className="text-white/30" /></div>
          <div className="space-y-3">
            <div className={`rounded-xl border p-4 transition ${i >= 2 ? "border-mint/40 bg-mint/[.07]" : "border-white/10"}`}><div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-mint"><BookMarked size={14} />Rule saved · For your books</div><div className="mt-2 text-[14px]">Lumen + "retainer" → <b>Legal &amp; Prof.</b></div></div>
            <div className={`rounded-xl border p-4 transition ${i >= 3 ? "border-white/40 bg-white/10" : "border-white/10"}`}><div className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-[#e089d9]"><Sparkles size={14} />AI CFO · Answers</div><div className="mt-2 text-[14px]">Why is OpEx up?</div><div className="text-[13px] text-white/70">+$12.5K · Legal</div></div>
          </div>
        </div>

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {STEPS.map(([t, d], k) => <li key={t} className={`border-t pt-5 transition ${i === k ? "border-mint" : "border-white/15 opacity-60"}`}><div className="text-[12px] font-semibold text-mint">0{k + 1}</div><div className="mt-2 text-[19px] font-semibold leading-snug">{t}</div><p className="mt-2 text-[14px] text-white/65">{d}</p></li>)}
        </ol>

        <div className="mt-16 grid items-center gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <h3 className="h-md">Meet the accountants who would review your books.</h3>
            <p className="mt-4 text-white/65">Every customer gets a dedicated controller, bookkeeping manager and bookkeeping analyst.</p>
            <div className="mt-6 flex items-center gap-3">{["AR", "DK", "JL"].map((x, k) => <span key={x} className="-ml-2 grid h-11 w-11 place-items-center rounded-full border-2 border-[#0f2224] text-[12px] font-bold first:ml-0" style={{ background: ["#366170", "#508b7e", "#855682"][k] }}>{x}</span>)}<span className="grid h-11 w-11 place-items-center rounded-full border border-white/30">+</span><span className="ml-2 text-[14px] text-white/70">Reviewed by your FundLedger experts</span></div>
            <div className="mt-8 flex flex-wrap items-center gap-5"><Link href="/demo/request" className="btn btn-mint">Schedule a Demo</Link><span className="flex items-center gap-1 text-[13px] text-white/60"><Star size={13} className="text-gold" fill="currentColor" />30 minutes · No commitment</span></div>
            <div className="mt-10 grid gap-6 sm:grid-cols-3">
              {[["Dedicated", "Controller, manager and analyst assigned to your books."], ["Lower costs", "AI does the repetitive work and experts handle the judgment, so you protect your gross margin as you grow."], ["Fast start", "Connect your accounts and we deploy the agents on your chart of accounts."]].map(([k, d]) => <div key={k}><div className="text-[24px] font-medium tracking-tight text-mint">{k}</div><p className="mt-1 text-[13px] leading-snug text-white/60">{d}</p></div>)}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/[.05] p-6">
            <div className="flex items-center justify-between"><div><div className="text-[12px] text-white/50">Your controller</div><b className="text-[18px]">October close · Day 3</b></div><b className="text-[34px] font-medium tracking-tight text-mint">{Math.min(100, pct)}%</b></div>
            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/10"><div className="h-full bg-mint transition-all duration-150" style={{ width: pct + "%" }} /></div>
            <ul className="mt-5 space-y-3">{chk.map(([t, who, at]) => <li key={t} className="flex items-center justify-between rounded-lg bg-white/5 px-4 py-3 text-[14px]"><span className="flex items-center gap-3"><i className={`grid h-5 w-5 place-items-center rounded-full text-[10px] ${pct >= at ? "bg-mint text-onyx" : "border border-white/30"}`}>{pct >= at ? "✓" : ""}</i>{t}</span><span className={`rounded px-2 py-0.5 text-[11px] font-bold ${who === "AI" ? "bg-mint/20 text-mint" : "bg-gold/20 text-gold"}`}>{who}</span></li>)}</ul>
            <div className="mt-5 flex items-center justify-between rounded-lg bg-white/10 px-4 py-3 text-[14px]"><span className="flex items-center gap-2"><span className="grid h-7 w-7 place-items-center rounded-full bg-[#508b7e] text-[10px] font-bold">DK</span>Signed off by your controller</span><b>86% by AI · 14% by experts</b></div>
          </div>
        </div>
        <div className="mt-16 grid gap-8 border-t border-white/10 pt-10 lg:grid-cols-[1fr_1.4fr]">
          <h3 className="h-md">Real experts, closing your books every month</h3>
          <div><p className="text-white/65">Every FundLedger customer gets a finance team: a controller who owns your close, a bookkeeping manager and a bookkeeping analyst. They review what the AI flags, sign off the close and answer the questions only a person should.</p>
            <div className="mt-5 flex flex-wrap gap-2">{["Dedicated controller", "Bookkeeping manager", "Bookkeeping analyst", "Add-ons: fractional CFO, tax, payroll"].map((c) => <span key={c} className="rounded-full border border-white/20 px-4 py-2 text-[13px]">{c}</span>)}</div></div>
        </div>
      </div>
    </section>
  );
}
