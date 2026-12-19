"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Check, ChevronDown, Lock, Minus, Plus, ShieldCheck, Sparkles, Star, X } from "lucide-react";
import { EmailCta } from "./Hero";
import { HOME_FAQ } from "@/content/faq";

type V = "y" | "n" | "m" | "";
const COLS = [["Accounting software", "You do the bookkeeping"], ["Traditional bookkeeping firm", "People, monthly"], ["AI-only accounting tools", "You run the AI"], ["FundLedger", "Managed AI + experts"]];
const ROWS: [string, [V, string][]][] = [
  ["Who does the bookkeeping", [["n", "You or your team"], ["y", "The firm, by hand"], ["m", "The AI, with you fixing errors"], ["y", "Your AI Accountant, every day"]]],
  ["Who checks the work", [["n", "No one"], ["y", "A bookkeeper"], ["n", "You"], ["y", "Your reviewer and controller"]]],
  ["Month-end close", [["n", "DIY"], ["m", "Weeks after month-end"], ["m", "Depends on your setup"], ["y", "Closed every month, a little every day"]]],
  ["Answers about cash, burn, runway", [["m", "Build the report yourself"], ["m", "Email and wait"], ["m", "Dashboards"], ["y", "Ask your AI CFO, answer in seconds"]]],
  ["Setup and upkeep of the AI", [["", "Not applicable"], ["", "Not applicable"], ["n", "Your job"], ["y", "Deployed and managed for you"]]],
  ["Revenue recognition", [["", "Spreadsheet schedules"], ["", "Often extra"], ["", "Varies"], ["y", "Invoices coded, deferred revenue posted on schedule"]]],
  ["Accounts payable and receivable", [["", "Separate tools"], ["", "Often extra"], ["", "Varies"], ["y", "Bill tracking and approvals, included in every plan"]]],
  ["Employee reimbursements", [["", "Separate tools"], ["", "Often extra"], ["", "Varies"], ["y", "Included in every plan"]]],
] as unknown as [string, [V, string][]][];
const Ic = ({ v }: { v: V }) => v === "y" ? <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-jade-dark text-white"><Check size={11} strokeWidth={3} /></span> : v === "n" ? <X size={15} className="shrink-0 text-[#e0444f]" /> : v === "m" ? <span className="grid h-[18px] w-[18px] shrink-0 place-items-center rounded-full bg-line text-hero-grey"><Minus size={11} /></span> : <span className="w-[18px] shrink-0" />;

export function Compare() {
  return (
    <section className="bg-white py-24"><div className="frame frame-pad">
      <div className="eyebrow">Why FundLedger</div>
      <h2 className="h-lg mt-5 max-w-[800px]">AI bookkeeping software that does the work, <span className="text-hero-grey">not software you have to run.</span></h2>
      <p className="lede mt-6 max-w-[760px]">Accounting software makes you do the work. Firms make you wait. Most AI bookkeeping software makes you manage the AI. FundLedger is managed AI: the agents do the work, reviewers run and check the agents, and you get closed books and answers.</p>
      <div className="mt-3 text-[12px] text-hero-grey md:hidden">Swipe to compare →</div>
      <div className="card mt-10 overflow-x-auto !rounded-xl"><table className="w-full min-w-[920px] border-collapse text-left text-[14px]">
        <thead><tr><th className="w-[19%] px-5 py-6 align-top text-[14px] font-medium text-hero-grey">Compare</th>
          {COLS.map(([a, b], i) => <th key={a} className={`px-5 py-6 align-top font-medium ${i === 3 ? "bg-sapphire-dark text-white" : ""}`}>{a}<div className={`mt-1 text-[12px] font-normal ${i === 3 ? "text-white/70" : "text-hero-grey"}`}>{b}</div></th>)}</tr></thead>
        <tbody>{ROWS.map(([k, cells]) => <tr key={k} className="border-t border-line"><td className="px-5 py-5 font-medium">{k}</td>
          {cells.map(([v, t], i) => <td key={i} className={`px-5 py-5 align-top ${i === 3 ? "bg-[#f6f9f9]" : ""} ${v === "" ? "text-champion" : ""}`}><span className="flex items-start gap-2.5"><Ic v={v} /><span className="leading-snug">{t}</span></span></td>)}</tr>)}</tbody>
      </table></div>
      <div className="hero-bg relative mt-10 overflow-hidden rounded-2xl p-8 text-white md:p-12"><div className="stars" />
        <div className="relative flex flex-col items-start justify-between gap-6 md:flex-row md:items-center"><div><h3 className="h-md">Finance that runs itself.</h3><p className="mt-2 text-white/70">The autonomous finance platform for the office of the CFO.</p>
          <div className="mt-4 flex flex-wrap gap-2">{["Autonomous", "Close", "Revenue", "Spend", "Reporting"].map((t) => <span key={t} className="rounded-full border border-white/25 px-3 py-1.5 text-[12px]">{t}</span>)}</div></div>
          <div className="text-center"><Link href="/demo/request" className="btn btn-mint">Schedule a Demo</Link><div className="mt-2 flex items-center justify-center gap-1 text-[12px] text-white/60"><Star size={12} className="text-gold" fill="currentColor" />30 minutes · No commitment</div></div></div></div>
    </div></section>
  );
}

const WHO = [
  { t: "Founders & CEOs", d: "Stop doing your bookkeeper's job. Know your runway before the board asks.", pts: ["Books closed every month", "Runway and burn on demand", "Investor-ready reports"], href: "/for/founders-ceos", cta: "FundLedger for founders", chip: ["Ask AI CFO", "Runway", "18.0 months", "Cash-out April 2028"], tone: "from-[#d5e7e3] to-[#eaf3f1]" },
  { t: "CFOs & finance leaders", d: "Run a controlled close with an audit trail, without adding headcount.", pts: ["Accrual books, JE and revenue schedules", "Flux analysis that explains itself", "Controller review every month"], href: "/for/cfos", cta: "FundLedger for finance leaders", chip: ["AI Close", "October close", "100% complete", "Signed off"], tone: "from-[#d2e3e9] to-[#e8f1f4]" },
  { t: "Small business owners", d: "Clean books and paid bills, without learning accounting software.", pts: ["Bills read and tracked for you", "Receipts matched automatically", "A real accountant on your team"], href: "/for/small-business-owners", cta: "FundLedger for small businesses", chip: ["AI Bill Pay", "Bill approved", "Green coffee importer", "$2,340.00"], tone: "from-[#f7e0c4] to-[#fbefdd]" },
];
export function WhoFor() {
  return (
    <section className="bg-[#e9f0f0] py-24"><div className="frame frame-pad !border-[#d3dddd]">
      <div className="eyebrow">Who it's for</div><h2 className="h-lg mt-5 max-w-[820px]">Built for the people who own the numbers.</h2>
      <p className="lede mt-6 max-w-[720px]">From a founder doing the books at night to a finance lead running a board-ready close, FundLedger takes the accounting work off your plate.</p>
      <div className="mt-12 grid gap-5 lg:grid-cols-3">
        {WHO.map((w) => (
          <div key={w.t} className="reveal card flex flex-col overflow-hidden">
            <div className={`relative h-[230px] bg-gradient-to-br ${w.tone} p-5`}>
              <div className="absolute inset-x-5 bottom-5 rounded-xl bg-white p-4 shadow-xl"><div className="flex items-center gap-2 text-[12px] text-hero-grey"><Sparkles size={13} className="text-[#b85ed7]" />{w.chip[0]}</div><div className="mt-2 text-[13px] text-champion">{w.chip[1]}</div><div className="text-[28px] font-medium tracking-tight">{w.chip[2]}</div><div className="text-[12px] text-hero-grey">{w.chip[3]}</div></div>
            </div>
            <div className="flex flex-1 flex-col p-7"><h3 className="text-[24px] font-semibold">{w.t}</h3><p className="mt-2 text-champion">{w.d}</p>
              <ul className="mt-5 space-y-2.5">{w.pts.map((p) => <li key={p} className="flex gap-2.5 text-[15px]"><Check size={17} className="mt-0.5 shrink-0 text-jade-dark" />{p}</li>)}</ul>
              <Link href={w.href} className="mt-auto flex items-center gap-2 pt-6 font-semibold text-sapphire">{w.cta}<ArrowRight size={16} /></Link></div>
          </div>))}
      </div>
    </div></section>
  );
}

const RESULTS = [
  { co: "Northbeam Labs", big: "53 hrs", d: "saved every month after replacing a patchwork of spreadsheets and an outside bookkeeper.", q: "“I don't have to think about the financial space much anymore.”", who: "CEO, early-stage SaaS company", href: "/case-studies" },
  { co: "Harbor Analytics", big: "$20M", d: "Series A raised after consolidating finance tools and producing a monthly board report.", q: "", who: "Finance lead, data startup", href: "/case-studies" },
  { co: "Wayfinder Maps", big: "$60K", d: "in R&D tax credits, with under an hour of founder time on the filing.", q: "", who: "Co-founder, consumer app", href: "/case-studies" },
  { co: "Emberline", big: "$1.25M", d: "raised using the forecast and investor reports built from closed books.", q: "", who: "CEO, hardware startup", href: "/case-studies" },
];
export function Results() {
  return (
    <section className="border-t border-line bg-[#f3f7f7] py-24"><div className="frame frame-pad">
      <div className="eyebrow">Customer results</div><h2 className="h-lg mt-5 max-w-[880px]">Founders get their time back. <span className="text-hero-grey">Finance leaders get numbers they trust.</span></h2>
      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        {RESULTS.map((r, i) => (
          <div key={r.co} className={`reveal card flex flex-col p-8 ${i === 0 ? "lg:row-span-2 bg-gradient-to-br from-white to-[#e9f0f0]" : ""}`}>
            <div className="text-[15px] font-semibold text-hero-grey">{r.co}</div>
            <div className={`mt-4 font-medium tracking-[-0.045em] text-sapphire ${i === 0 ? "text-[88px] leading-none" : "text-[56px] leading-none"}`}>{r.big}</div>
            <p className="mt-4 max-w-[440px] text-[17px] leading-snug">{r.d}</p>
            {r.q && <blockquote className="mt-8 border-l-2 border-jade pl-4 text-[18px] leading-snug">{r.q}</blockquote>}
            <div className="mt-3 text-[13px] text-hero-grey">{r.who}</div>
            <Link href={r.href} className="mt-auto flex items-center gap-2 pt-6 font-semibold text-sapphire">Read the story <ArrowRight size={16} /></Link>
          </div>))}
      </div>
      <p className="mt-4 text-[12px] text-hero-grey">Illustrative scenarios showing the outcomes FundLedger is designed to deliver. Company names are fictional placeholders.</p>
      <div className="hero-bg relative mt-10 overflow-hidden rounded-2xl p-10 text-center text-white"><div className="stars" /><div className="relative"><h3 className="h-md mx-auto max-w-[640px]">Join the finance teams that close their books on FundLedger.</h3><p className="mt-3 text-white/70">See what your first month would look like, on your own numbers.</p><div className="mt-7"><EmailCta dark /></div><div className="mt-4 flex items-center justify-center gap-1 text-[12px] text-white/60"><Star size={12} className="text-gold" fill="currentColor" />30 minutes · No commitment</div></div></div>
    </div></section>
  );
}

export function SecuritySection() {
  const S = [[ShieldCheck, "Row-level security", "Every table is protected by Postgres row-level security. Each organization sees only its own data."], [Lock, "Encrypted everywhere", "TLS in transit and encrypted storage at rest on Supabase infrastructure."], [Check, "Siloed data", "Records and uploaded files are scoped to your organization, with private storage buckets."], [Sparkles, "Server-side AI", "AI calls run on the server. Keys never reach the browser and every call is logged against your plan."]] as const;
  return (
    <section className="bg-white py-20"><div className="frame frame-pad">
      <div className="eyebrow">Security</div><h2 className="h-lg mt-5">Your financial data stays yours.</h2>
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{S.map(([I, t, d]) => <div key={t} className="reveal card p-6"><I size={22} className="text-sapphire" strokeWidth={1.6} /><h3 className="mt-4 text-[18px] font-semibold">{t}</h3><p className="mt-2 text-[14px] leading-snug text-champion">{d}</p></div>)}</div>
      <Link href="/security" className="mt-6 inline-flex items-center gap-2 font-semibold text-sapphire">How we protect your data <ArrowRight size={16} /></Link>
    </div></section>
  );
}

export function FaqList({ items, limit }: { items: [string, string][]; limit?: number }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y divide-line border-y border-line">
      {items.slice(0, limit).map(([q, a], i) => (
        <div key={q}><button onClick={() => setOpen(open === i ? null : i)} aria-expanded={open === i} className="flex w-full items-center justify-between gap-6 py-5 text-left text-[18px] font-semibold tracking-tight">{q}{open === i ? <Minus size={20} className="shrink-0" /> : <Plus size={20} className="shrink-0" />}</button>
          <div className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr] pb-5" : "grid-rows-[0fr]"}`}><p className="overflow-hidden text-[16px] leading-relaxed text-champion">{a}</p></div></div>))}
    </div>
  );
}
export function FaqSection() {
  const G = [["Category", "AI accounting and AI bookkeeping software"], ["AI agents", "AI Accountant, AI CFO"], ["Human layer", "Reviewer queue, controller sign-off, add-on services"], ["Ledger", "FundLedger ledger with CSV import"], ["Pricing", "From $47/month"], ["Time saved", "70+ hours a month on bookkeeping, on average"], ["Support", "Email and in-app comments"], ["AI credits", "Included on every plan"]];
  return (
    <section className="border-t border-line bg-[#f3f7f7] py-24"><div className="frame frame-pad">
      <div className="eyebrow">FAQ</div><h2 className="h-lg mt-5 max-w-[800px]">AI accounting and AI bookkeeping questions, answered.</h2>
      <div className="card mt-10 p-6"><h3 className="text-[18px] font-semibold">FundLedger at a glance</h3><dl className="mt-4 grid gap-x-10 gap-y-3 sm:grid-cols-2">{G.map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-b border-line/70 pb-2 text-[14px]"><dt className="text-hero-grey">{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}</dl></div>
      <div className="mt-8"><FaqList items={HOME_FAQ} /></div>
    </div></section>
  );
}

export function FinalCta() {
  return (
    <section className="hero-bg relative overflow-hidden py-28 text-white"><div className="stars" />
      <div className="relative mx-auto max-w-[1100px] px-5 text-center"><div className="eyebrow !text-white/60">Get started</div>
        <h2 className="h-lg mx-auto mt-5 max-w-[800px]">Get an AI Accountant and AI CFO this month.</h2>
        <p className="lede mx-auto mt-5 max-w-[640px] !text-white/70">See your own books in FundLedger on a 30-minute call. We'll show you what the AI would do with last month's transactions.</p>
        <div className="mt-9"><EmailCta dark /></div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-[14px] text-white/70"><span>Live in days, not months</span><span>Managed by expert reviewers</span><span>From $47/month</span></div>
        <div className="mx-auto mt-12 max-w-[420px] rounded-2xl border border-white/15 bg-white/5 p-5 text-left"><div className="text-[12px] text-white/50">Evening · Founder at home</div><b className="mt-1 block text-[18px]">October books closed</b><div className="text-[13px] text-white/70">86% by AI · 14% by your accountant</div></div>
      </div></section>
  );
}

export function ActRail() {
  const [on, setOn] = useState<string>("");
  const [show, setShow] = useState(false);
  useEffect(() => {
    const ids = ["ai-accountant", "managed-ai", "ai-cfo"];
    const f = () => {
      let cur = ""; for (const id of ids) { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top < window.innerHeight * 0.4) cur = id; }
      const last = document.getElementById("ai-cfo"); const end = last ? last.getBoundingClientRect().bottom < window.innerHeight * 0.4 : false;
      setOn(cur); setShow(!!cur && !end);
    };
    f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f);
  }, []);
  const L = [["ai-accountant", "AI Accountant"], ["managed-ai", "FundLedger Experts"], ["ai-cfo", "AI CFO"]];
  return (
    <nav aria-label="Sections" className={`fixed left-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-4 transition-opacity xl:flex ${show ? "opacity-100" : "pointer-events-none opacity-0"}`}>
      {L.map(([id, t]) => <a key={id} href={`#${id}`} className={`flex items-center gap-2 border-l-2 py-6 pl-2 text-[10px] font-bold uppercase tracking-[0.14em] [writing-mode:vertical-rl] rotate-180 ${on === id ? "border-onyx text-onyx" : "border-line text-hero-grey"}`}>{t}</a>)}
    </nav>
  );
}
