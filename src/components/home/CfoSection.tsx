"use client";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, Sparkles, Star } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, ResponsiveContainer, XAxis } from "recharts";

const QA: Record<string, { steps: string[]; a: string }> = {
  "How much runway do we have?": { steps: ["Read closed cash balance: $1.84M", "Averaged net burn Aug–Oct: $204K/mo", "Divided cash by burn → 9.0 months"], a: "About 9 months. At the current burn, cash-zero lands in July 2027." },
  "Why is OpEx up this month?": { steps: ["Compared Oct vs Sep by category", "Largest variance: Legal & Professional (+$12.5K)", "Traced to one vendor: Lumen Partners LLC"], a: "OpEx rose $12.5K, almost entirely a one-off legal retainer to Lumen Partners LLC." },
  "What are our top 3 expenses?": { steps: ["Ranked October spend by category", "Excluded transfers and owner draws"], a: "Payroll ($48.2K), Software ($14.9K) and Rent ($7.2K) make up 78% of operating spend." },
  "How much deferred revenue do we have?": { steps: ["Summed open revenue schedules", "Subtracted revenue recognized to date"], a: "$132K deferred, of which $11K recognizes in November." },
};
const burn = [{ m: "Jun", v: 166 }, { m: "Jul", v: 181 }, { m: "Aug", v: 192 }, { m: "Sep", v: 198 }, { m: "Oct", v: 204 }];
const rev = [{ m: "Jun", v: 61 }, { m: "Jul", v: 68 }, { m: "Aug", v: 74 }, { m: "Sep", v: 86 }, { m: "Oct", v: 91 }];
const CALL = [["Ask your AI CFO, right from home", "Type a question or tap a suggestion like “What is our projected cash runway?”"], ["Cash, kept current", "Synced from your bank feeds through the day, with the change since last month."], ["Watch the close happen", "How much of the month is closed, from transactions to revenue schedules, and how much the AI did versus your team."], ["Burn, runway and cash-zero date", "Know how many months you have and when cash runs out, without building a model."], ["Bills waiting on you", "Open, scheduled and paid bills in one place. Approve in a click."], ["Operating expenses, month by month", "See spend by category for every month, as the AI codes it."], ["Revenue and what changed", "Recognized revenue by month, with deferred revenue schedules posting on time and a written insight on what moved."], ["Where the money goes", "Your biggest expense categories, ranked, for any month."]];

export function CfoSection() {
  const qs = Object.keys(QA);
  const [q, setQ] = useState(qs[0]);
  const [busy, setBusy] = useState(false);
  const [shown, setShown] = useState(qs[0]);
  const [hot, setHot] = useState(1);
  const ask = (k: string) => { setQ(k); setBusy(true); setShown(""); setTimeout(() => { setShown(k); setBusy(false); }, 900); };
  const r = shown ? QA[shown] : null;
  const Dot = ({ n }: { n: number }) => <button onClick={() => setHot(n)} className={`absolute z-10 grid h-6 w-6 place-items-center rounded-full text-[11px] font-bold shadow ${hot === n ? "bg-onyx text-white ring-4 ring-jade/60" : "bg-white text-onyx ring-1 ring-line"}`} aria-label={`Callout ${n}`}>{n}</button>;
  return (
    <section id="ai-cfo" className="scroll-mt-20 bg-white py-24">
      <div className="frame frame-pad">
        <div className="eyebrow">03 · AI CFO</div>
        <h2 className="h-lg mt-5 max-w-[960px]">Ask your AI CFO anything. <span className="text-hero-grey">Get interactive insights and board-ready reports.</span></h2>
        <p className="lede mt-6 max-w-[860px]">Your AI CFO works from the books your AI Accountant closed and your experts audited. It shows every step, so you can trust the answer. Ask it anything below, then see it all come together on your dashboard.</p>

        <div className="mt-12 grid gap-5 lg:grid-cols-[1.4fr_1fr]">
          <div className="card p-6 shadow-[0_30px_70px_-30px_rgba(22,35,36,.25)]">
            <div className="flex items-center gap-2 text-[13px] text-hero-grey"><Sparkles size={15} className="text-[#b85ed7]" /><b className="text-onyx">AI CFO</b>Sample company · books closed through Oct 31</div>
            <div className="mt-4 flex flex-wrap gap-2">{qs.map((k) => <button key={k} onClick={() => ask(k)} className={`rounded-full border px-4 py-2 text-[13px] transition ${q === k ? "border-onyx bg-onyx text-white" : "border-line hover:bg-mist"}`}>{k}</button>)}</div>
            <div className="mt-5 min-h-[230px] rounded-xl bg-mist p-5">
              <div className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-onyx px-4 py-2.5 text-[14px] text-white">{q}</div>
              {busy && <div className="mt-4 flex gap-1.5 pl-2">{[0, 1, 2].map((i) => <i key={i} className="pulse-dot h-2 w-2 rounded-full bg-hero-grey" style={{ animationDelay: i * 0.2 + "s" }} />)}</div>}
              {r && <div className="fade-up mt-4 max-w-[92%] rounded-2xl rounded-bl-sm border border-line bg-white p-4"><div className="text-[11px] font-semibold uppercase tracking-wider text-hero-grey">Steps taken</div><ol className="mt-2 space-y-1.5 text-[13px] text-champion">{r.steps.map((s, i) => <li key={i} className="flex gap-2"><b className="text-jade-dark">{i + 1}</b>{s}</li>)}</ol><p className="mt-3 text-[15px] leading-snug"><b>{r.a}</b></p></div>}
            </div>
            <div className="mt-3 flex gap-2"><div className="h-[46px] flex-1 rounded-lg border border-line px-4 text-[14px] leading-[46px] text-hero-grey">Ask the AI CFO a question</div><Link href="/signup" className="btn btn-dark">Ask</Link></div>
            <div className="mt-2 text-[11px] text-hero-grey">AI CFO can make mistakes. Check important info. Sample company data.</div>
          </div>
          <div className="hero-bg relative overflow-hidden rounded-2xl p-7 text-white"><div className="stars" />
            <div className="relative"><div className="grid h-12 w-12 place-items-center rounded-xl bg-white/10"><Sparkles /></div>
              <h3 className="h-md mt-5">Also works with your AI assistant.</h3><p className="mt-3 text-white/70">FundLedger MCP connects your books to the AI assistant you already use, so the same closed numbers answer your questions in Claude, ChatGPT and more.</p>
              <Link href="/product/fundledger-mcp" className="btn btn-mint mt-6">FundLedger MCP <ArrowRight size={16} /></Link></div></div>
        </div>

        <div className="mt-20"><div className="eyebrow">AI reporting</div><h3 className="h-md mt-3 max-w-[760px]">Then see your whole business, live, on one dashboard.</h3>
          <p className="mt-3 max-w-[760px] text-champion">Every answer feeds your FundLedger dashboard: cash, burn, runway, the close, bills, spend and revenue, with AI insights on what changed and why.</p></div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div className="card relative overflow-hidden bg-[#f8fafa] p-5 shadow-[0_30px_70px_-30px_rgba(22,35,36,.25)]">
            <div className="relative grid gap-3 sm:grid-cols-3">
              <div className="card relative !rounded-xl p-4 sm:col-span-3"><Dot n={1} /><div className="ml-8 flex items-center gap-2 text-[14px] text-hero-grey"><Sparkles size={14} className="text-[#b85ed7]" />What is our projected cash runway?</div></div>
              <div className="card relative !rounded-xl p-4"><span className="absolute right-3 top-3"><Dot n={2} /></span><div className="text-[12px] text-hero-grey">Cash</div><div className="mt-1 text-[26px] font-medium tracking-tight">$1.84M</div><div className="text-[11px] text-jade-dark">▲ $62K vs last month</div></div>
              <div className="card relative !rounded-xl p-4"><span className="absolute right-3 top-3"><Dot n={3} /></span><div className="text-[12px] text-hero-grey">Close · October</div><div className="mt-1 text-[26px] font-medium tracking-tight">100%</div><div className="text-[11px] text-hero-grey">86% by AI</div></div>
              <div className="card relative !rounded-xl p-4"><span className="absolute right-3 top-3"><Dot n={4} /></span><div className="text-[12px] text-hero-grey">Runway</div><div className="mt-1 text-[26px] font-medium tracking-tight">9.0 mo</div><div className="text-[11px] text-hero-grey">Cash-zero Jul 2027</div></div>
              <div className="card relative !rounded-xl p-4"><span className="absolute right-3 top-3"><Dot n={5} /></span><div className="text-[12px] text-hero-grey">Bills</div><div className="mt-2 space-y-1 text-[12px]"><div className="flex justify-between"><span>Open</span><b>4</b></div><div className="flex justify-between"><span>Scheduled</span><b>2</b></div><div className="flex justify-between"><span>Paid</span><b>11</b></div></div></div>
              <div className="card relative !rounded-xl p-4"><span className="absolute right-3 top-3"><Dot n={6} /></span><div className="text-[12px] text-hero-grey">Operating expenses</div><div className="mt-2 h-20"><ResponsiveContainer width="100%" height="100%"><BarChart data={burn}><XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} /><Bar dataKey="v" fill="#508b7e" radius={[3, 3, 0, 0]} isAnimationActive={false} /></BarChart></ResponsiveContainer></div></div>
              <div className="card relative !rounded-xl p-4"><span className="absolute right-3 top-3"><Dot n={7} /></span><div className="text-[12px] text-hero-grey">Revenue</div><div className="mt-2 h-20"><ResponsiveContainer width="100%" height="100%"><AreaChart data={rev}><XAxis dataKey="m" tick={{ fontSize: 10 }} axisLine={false} tickLine={false} /><Area dataKey="v" stroke="#366170" fill="#d2e3e9" isAnimationActive={false} /></AreaChart></ResponsiveContainer></div></div>
              <div className="card relative !rounded-xl p-4 sm:col-span-3"><span className="absolute right-3 top-3"><Dot n={8} /></span><div className="text-[12px] text-hero-grey">Where the money goes · October</div>
                {[["Payroll", 78], ["Software", 24], ["Rent", 12], ["Legal & Prof.", 20]].map(([k, w]) => <div key={k as string} className="mt-2 grid grid-cols-[100px_1fr] items-center gap-3 text-[12px]"><span>{k}</span><div className="h-2 rounded bg-line"><div className="h-full rounded bg-sapphire" style={{ width: w + "%" }} /></div></div>)}</div>
            </div>
            <div className="mt-3 text-[10px] uppercase tracking-wider text-hero-grey">Real product layout · sample company</div>
          </div>
          <ol className="space-y-1">
            {CALL.map(([t, d], i) => <li key={t}><button onClick={() => setHot(i + 1)} className={`flex w-full gap-4 rounded-xl p-4 text-left transition ${hot === i + 1 ? "bg-mist" : "hover:bg-mist/60"}`}><span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-[12px] font-bold ${hot === i + 1 ? "bg-onyx text-white" : "border border-line"}`}>{i + 1}</span><span><b className="block text-[16px]">{t}</b>{hot === i + 1 && <span className="fade-up mt-1 block text-[14px] leading-snug text-champion">{d}</span>}</span></button></li>)}
          </ol>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl bg-mist p-8 md:flex-row md:items-center">
          <div><h3 className="h-md">Ask your AI CFO about your own numbers.</h3><p className="mt-2 text-champion">Runway, burn, what changed and why. We'll run your questions on your books in the demo.</p></div>
          <div className="flex flex-wrap items-center gap-3"><Link href="/demo/request" className="btn btn-primary">Schedule a Demo</Link><Link href="/ai-cfo-agent" className="btn btn-ghost">Explore the AI CFO</Link><span className="flex items-center gap-1 text-[12px] text-hero-grey"><Star size={12} className="text-gold" fill="currentColor" />30 minutes · No commitment</span></div>
        </div>
      </div>
    </section>
  );
}
