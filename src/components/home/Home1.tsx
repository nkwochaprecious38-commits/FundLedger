"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Sparkles, UserCog, Users } from "lucide-react";

const STATS = [
  ["Scale", "Every line", "of every feed is read, coded and reasoned about by the AI Accountant."],
  ["Accuracy", "90%+", "confidence bar. High-confidence items post; the rest go to an expert, never a guess."],
  ["Speed", "Daily", "books kept current every day, not weeks after month-end."],
  ["Time savings", "70+ hrs", "of data entry and catch-up work taken off a typical founder's plate each month."],
  ["Transparency", "100%", "of AI decisions stored with their reasoning so you can audit any entry."],
];
const INTEGRATIONS = ["Bank feeds", "Credit cards", "Stripe", "Bills & receipts", "Payroll", "Cap table", "Inventory", "Spreadsheets & CSV", "Forwarded email", "QuickBooks Online", "Treasury accounts", "Expense reports"];

export function Stats() {
  return (
    <section className="border-b border-line bg-white py-14">
      <div className="frame frame-pad">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-5">
          {STATS.map(([k, v, d]) => (
            <div key={k} className="reveal">
              <div className="eyebrow">{k}</div>
              <div className="mt-3 text-[44px] font-medium leading-none tracking-[-0.04em] text-sapphire">{v}</div>
              <p className="mt-3 text-[14px] leading-snug text-champion">{d}</p>
            </div>))}
        </div>
        <div className="mt-14">
          <div className="eyebrow text-center">Connects to the tools finance teams already use</div>
          <div className="relative mt-6 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
            <div className="marquee flex w-max gap-4">
              {[...INTEGRATIONS, ...INTEGRATIONS].map((n, i) => <span key={i} className="rounded-full border border-line bg-pearl px-6 py-3 text-[15px] font-semibold text-champion">{n}</span>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const WORDS = "Your AI Accountant does the work. FundLedger experts make it smarter. Your AI CFO answers anything.".split(" ");
export function Scrub() {
  const ref = useRef<HTMLElement>(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const f = () => {
      const el = ref.current; if (!el) return;
      const r = el.getBoundingClientRect(); const total = r.height - window.innerHeight;
      setP(Math.min(1, Math.max(0, -r.top / Math.max(1, total))));
    };
    f(); window.addEventListener("scroll", f, { passive: true }); window.addEventListener("resize", f);
    return () => { window.removeEventListener("scroll", f); window.removeEventListener("resize", f); };
  }, []);
  const lit = p * (WORDS.length + 2);
  const bold = new Set(["AI", "Accountant", "FundLedger", "experts", "CFO"]);
  const step = p < 0.34 ? 0 : p < 0.67 ? 1 : 2;
  const steps = [[UserCog, "01", "AI Accountant", "Codes, reconciles and closes"], [Users, "02", "FundLedger Experts", "Audit it and make it smarter"], [Sparkles, "03", "AI CFO", "Answers anything, board-ready"]] as const;
  return (
    <section ref={ref} className="relative bg-white" style={{ height: "230vh" }}>
      <div className="sticky top-0 flex min-h-screen items-center overflow-hidden pt-20">
        <div className="dots absolute inset-0 opacity-70" />
        <div className="frame frame-pad relative w-full">
          <div className="eyebrow mb-8">Your future finance team</div>
          <h2 className="h-lg max-w-[1000px] !text-[clamp(34px,5.4vw,76px)] !leading-[1.04]">
            {WORDS.map((w, i) => {
              const on = i < lit; const b = bold.has(w.replace(/[.,]/g, ""));
              return <span key={i} className={`transition-colors duration-300 ${on ? (b ? "text-onyx" : "text-hero-grey") : "text-[#dcdfdf]"}`}>{w} </span>;
            })}
          </h2>
          <div className="mt-14 grid max-w-[1000px] gap-8 md:grid-cols-3">
            {steps.map(([Icon, n, t, d], i) => (
              <div key={n} className={`transition-opacity duration-500 ${i <= step ? "opacity-100" : "opacity-30"}`}>
                <div className="flex items-center gap-4"><span className="grid h-14 w-14 place-items-center rounded-xl border border-line bg-pearl"><Icon size={22} strokeWidth={1.5} /></span>
                  <span className="hidden h-px flex-1 bg-line md:block"><span className="block h-px bg-onyx transition-all duration-700" style={{ width: i < step ? "100%" : "0" }} /></span></div>
                <div className="mt-3 text-[11px] font-semibold text-hero-grey">{n}</div>
                <div className="font-semibold">{t}</div><div className="text-[14px] text-champion">{d}</div>
              </div>))}
          </div>
        </div>
      </div>
    </section>
  );
}

const ROLES = [
  { n: "01", icon: UserCog, t: "AI Accountant", s: "Does the work, every day", pts: ["Codes every expense and invoice, with its reasoning", "Matches receipts and reconciles accounts", "Posts accruals and deferred revenue, then runs the close"], rep: "data entry and catch-up bookkeeping", cta: "See it work", href: "/ai-accountant-agent" },
  { n: "02", icon: Users, t: "FundLedger Experts", s: "Audit it and make it smarter", pts: ["Review anything the AI isn't sure about", "Turn each decision into a rule for your books", "Your controller signs off every close"], rep: "hiring and managing a bookkeeping team", cta: "Meet the team", href: "/professionals" },
  { n: "03", icon: Sparkles, t: "AI CFO", s: "Answers anything, in seconds", pts: ["Runway, burn and spend on demand", "Shows the data and every step behind each answer", "Board-ready reports from closed books"], rep: "spreadsheets and waiting on answers", cta: "Ask it something", href: "/ai-cfo-agent" },
];
export function WhatIs() {
  return (
    <section className="bg-white py-24">
      <div className="frame frame-pad">
        <div className="eyebrow">What is FundLedger?</div>
        <h2 className="h-lg mt-5 max-w-[900px]">One AI accounting team, three roles. <span className="text-hero-grey">Two AI agents and the experts who run them.</span></h2>
        <p className="lede mt-6 max-w-[760px]">FundLedger is an AI accounting and AI bookkeeping platform for growing businesses. Every company gets a dedicated AI Accountant and AI CFO, deployed and managed with expert oversight, so your books close every month and every question gets an answer.</p>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {ROLES.map((r) => (
            <div key={r.n} className="reveal card flex flex-col p-7 transition hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(22,35,36,.3)]">
              <div className="flex items-center justify-between"><span className="grid h-12 w-12 place-items-center rounded-xl bg-mist"><r.icon size={22} strokeWidth={1.5} /></span><span className="text-[12px] font-semibold text-hero-grey">{r.n}</span></div>
              <h3 className="mt-6 text-[24px] font-semibold">{r.t}</h3><div className="text-champion">{r.s}</div>
              <ul className="mt-5 space-y-3">{r.pts.map((p) => <li key={p} className="flex gap-2.5 text-[15px] text-champion"><Check size={17} className="mt-0.5 shrink-0 text-jade-dark" />{p}</li>)}</ul>
              <div className="mt-6 rounded-lg bg-mist px-3 py-2 text-[13px] text-champion"><b>Replaces:</b> {r.rep}</div>
              <Link href={r.href} className="mt-auto flex items-center gap-2 pt-6 font-semibold text-sapphire">{r.cta}<ArrowRight size={16} /></Link>
            </div>))}
        </div>
      </div>
    </section>
  );
}
