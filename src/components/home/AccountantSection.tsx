"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, Pause, Play, Sparkles, Star } from "lucide-react";

// Deterministic sample month: items handled per day (Oct 2026 starts on a Thursday).
const PER_DAY: Record<number, { c: number; r: number; k: number; x: number; tag?: string }> = {
  1: { c: 4, r: 1, k: 1, x: 0, tag: "REVERSALS" }, 2: { c: 3, r: 0, k: 0, x: 0 }, 3: { c: 5, r: 1, k: 0, x: 1 }, 4: { c: 2, r: 0, k: 0, x: 0 },
  5: { c: 6, r: 2, k: 0, x: 0 }, 6: { c: 4, r: 0, k: 1, x: 0 }, 7: { c: 5, r: 1, k: 0, x: 0 }, 8: { c: 3, r: 1, k: 0, x: 1 }, 9: { c: 7, r: 2, k: 0, x: 1 },
  10: { c: 2, r: 0, k: 0, x: 0 }, 11: { c: 1, r: 0, k: 0, x: 0 }, 12: { c: 5, r: 1, k: 0, x: 0 }, 13: { c: 6, r: 1, k: 1, x: 0 }, 14: { c: 4, r: 2, k: 0, x: 0 },
  15: { c: 5, r: 0, k: 0, x: 1 }, 16: { c: 3, r: 1, k: 0, x: 0 }, 17: { c: 4, r: 0, k: 0, x: 0 }, 18: { c: 2, r: 0, k: 0, x: 0 }, 19: { c: 3, r: 1, k: 0, x: 0 },
  20: { c: 6, r: 1, k: 1, x: 0 }, 21: { c: 5, r: 2, k: 0, x: 0 }, 22: { c: 4, r: 1, k: 0, x: 1 }, 23: { c: 3, r: 0, k: 0, x: 0 }, 24: { c: 2, r: 0, k: 0, x: 0 },
  25: { c: 1, r: 0, k: 0, x: 0 }, 26: { c: 5, r: 1, k: 0, x: 0 }, 27: { c: 6, r: 1, k: 1, x: 0 }, 28: { c: 4, r: 0, k: 0, x: 0 }, 29: { c: 5, r: 2, k: 0, x: 0 }, 30: { c: 3, r: 0, k: 0, x: 0 }, 31: { c: 4, r: 1, k: 1, x: 0 },
};
const LOG: Record<number, [string, string]> = {
  1: ["8:34 AM", "Reconciled Operating ••4821 through Oct 1"], 3: ["6:53 AM", "Matched a receipt to WeWork $6,800.00"], 5: ["6:05 AM", "Auto-reversed 11 September accruals so October bills post clean"],
  9: ["7:12 AM", "Sent Lumen Partners LLC $12,500 to an expert: confidence 61%"], 13: ["6:40 AM", "Recognized $3,000 of deferred revenue for Hooli annual plan"], 16: ["6:22 AM", "Coded 3 card transactions; 1 receipt still missing"],
  22: ["6:18 AM", "Matched a Stripe payout to 212 invoices"],
};
const THOUGHTS: [string, string][] = [["Pulled bank statement lines through the day.", ""], ["Matched every line to the ledger.", ""], ["Balances tie out with a $0.00 difference.", ""]];

export function AccountantSection() {
  const [day, setDay] = useState(1);
  const [play, setPlay] = useState(true);
  const [th, setTh] = useState(0);
  useEffect(() => { if (!play) return; const id = setInterval(() => setDay((d) => (d >= 31 ? 1 : d + 1)), 700); return () => clearInterval(id); }, [play]);
  useEffect(() => { setTh(0); const a = [setTimeout(() => setTh(1), 250), setTimeout(() => setTh(2), 500), setTimeout(() => setTh(3), 650)]; return () => a.forEach(clearTimeout); }, [day]);

  const sum = (k: "c" | "r" | "k" | "x") => Array.from({ length: day }, (_, i) => PER_DAY[i + 1][k]).reduce((a, b) => a + b, 0);
  const weekday = ["Thu", "Fri", "Sat", "Sun", "Mon", "Tue", "Wed"][(day - 1) % 7];
  const cells = [...Array(3).fill(null), ...Array.from({ length: 31 }, (_, i) => i + 1)]; // Mon-first grid, Oct 1 = Thursday
  const log = Object.entries(LOG).filter(([d]) => +d <= day).slice(-3).reverse();

  return (
    <section id="ai-accountant" className="scroll-mt-20 bg-white py-24">
      <div className="frame frame-pad">
        <div className="eyebrow">01 · AI Accountant</div>
        <h2 className="h-lg mt-5 max-w-[980px]">Your AI Accountant does the work. <span className="text-hero-grey">AI bookkeeping every day, not just at month-end.</span></h2>
        <p className="lede mt-6 max-w-[860px]">Bookkeeping, revenue recognition, prepaids, fixed assets, reconciliations, bills, accruals that reverse themselves, and the close, done as transactions and invoices land. Watch it work through October, one day at a time, and see its thinking as it goes.</p>

        <div className="card mt-12 overflow-hidden !rounded-[18px] shadow-[0_30px_70px_-30px_rgba(22,35,36,.25)]">
          <div className="grid lg:grid-cols-[1.25fr_1fr]">
            <div className="border-b border-line p-6 lg:border-b-0 lg:border-r">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3"><span className="flex items-center gap-1.5 rounded-full bg-jade-light px-2.5 py-1 text-[11px] font-semibold text-jade-dark"><i className="pulse-dot h-1.5 w-1.5 rounded-full bg-jade-dark" />AI working</span><b className="text-[15px]">Your AI Accountant · October 2026</b></div>
                <div className="flex items-center gap-3 text-[13px] text-champion">Books current through <b className="text-onyx">Oct {day}</b>
                  <button aria-label={play ? "Pause" : "Play"} onClick={() => setPlay((p) => !p)} className="grid h-8 w-8 place-items-center rounded-full border border-line hover:bg-mist">{play ? <Pause size={13} /> : <Play size={13} />}</button></div>
              </div>
              <div className="mt-5 grid grid-cols-7 gap-2 text-center text-[11px] font-semibold uppercase text-hero-grey">{["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => <div key={d}>{d}</div>)}</div>
              <div className="mt-2 grid grid-cols-7 gap-2">
                {cells.map((c, i) => c === null ? <div key={i} /> : (
                  <button key={i} onClick={() => { setPlay(false); setDay(c); }}
                    className={`h-[58px] rounded-lg border p-1.5 text-left text-[11px] transition ${c === day ? "border-onyx bg-jade-light shadow-[0_0_0_2px_var(--color-jade)]" : c < day ? "border-jade-dark/30 bg-jade-light/40" : "border-line text-hero-grey"}`}>
                    <span className="flex justify-between"><b>{c}</b>{c <= day && <span className="text-jade-dark">{PER_DAY[c].c}</span>}</span>
                    {c <= day && PER_DAY[c].tag && <span className="mt-1 block text-[8px] font-bold tracking-wide text-[#6b4fc9]">{PER_DAY[c].tag}</span>}
                  </button>))}
              </div>
              <div className="mt-6 border-t border-dashed border-line pt-5">
                <div className="flex items-center justify-between text-[13px]"><b>When are your books current?</b><span className="flex gap-4 text-[12px] text-champion"><span><i className="mr-1.5 inline-block h-2 w-2 rounded-sm bg-jade-dark" />FundLedger</span><span><i className="mr-1.5 inline-block h-2 w-2 rounded-sm bg-gold" />Traditional</span></span></div>
                <div className="mt-4 space-y-2 text-[12px]">
                  <div className="grid grid-cols-[84px_1fr] items-center gap-3"><span>FundLedger</span><div className="h-7 overflow-hidden rounded bg-mist"><div className="flex h-full items-center bg-jade-light px-2 text-[11px] text-jade-dark transition-all duration-500" style={{ width: (day / 31) * 100 + "%" }}>Current through Oct {day}</div></div></div>
                  <div className="grid grid-cols-[84px_1fr] items-center gap-3"><span>Traditional</span><div className="relative flex h-7 overflow-hidden rounded bg-mist text-[11px]"><span className="w-[68%] px-2 leading-7 text-hero-grey">Untouched until month-end</span><span className="flex-1 bg-[repeating-linear-gradient(135deg,#eeba7d_0_8px,#f7e0c4_8px_16px)] px-2 leading-7 font-semibold text-[#6b4a12]">Catch-up, often weeks</span></div></div>
                  <div className="grid grid-cols-[84px_1fr] text-[11px] text-hero-grey"><span /><div className="flex justify-between"><span>Oct 1</span><span>Oct 31</span><span>Nov 21</span></div></div>
                </div>
              </div>
            </div>

            <div className="bg-[#fbfdfd]">
              <div className="border-b border-line p-5"><div className="text-[11px] font-semibold uppercase tracking-wider text-jade-dark">October to date</div>
                <div className="mt-3 grid grid-cols-4 gap-2">
                  {[[sum("c"), "transactions coded"], [sum("r"), "receipts matched"], [sum("k"), "reconciliations run"], [sum("x"), "sent to an expert"]].map(([n, l], i) => (
                    <div key={l as string}><div className={`text-[26px] font-medium tracking-tight ${i === 3 ? "text-[#b8860b]" : ""}`}>{n}</div><div className="text-[11px] leading-tight text-hero-grey">{l}</div></div>))}
                </div></div>
              <div className="p-5">
                <div className="rounded-xl border border-[#d9ccf3] bg-white p-4 shadow-[0_6px_30px_-12px_rgba(120,80,220,.25)]">
                  <div className="flex items-center gap-2 text-[14px] font-semibold"><Sparkles size={15} className="text-[#7c4fd8]" />Thought process<span className="ml-auto text-[10px] font-normal text-hero-grey">Reconciling Operating ••4821</span></div>
                  <ol className="mt-3 space-y-2 text-[13px]">
                    {THOUGHTS.map(([t], i) => <li key={i} className={`flex gap-2.5 transition-opacity duration-300 ${th > i ? "opacity-100" : "opacity-25"}`}><span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#eee8fb] text-[10px] font-bold text-[#6b4fc9]">{i + 1}</span>{t}</li>)}
                  </ol>
                </div>
                <div className="mt-4 text-[11px] font-semibold uppercase text-hero-grey">{weekday}, Oct {day}</div>
                <div className="mt-2 min-h-[132px] space-y-2">
                  {log.length === 0 && <div className="rounded-lg border border-line bg-white px-3 py-2 text-[13px] text-hero-grey">Nothing yet. Press play.</div>}
                  {log.map(([d, [tm, tx]]) => <div key={d} className="fade-up flex gap-3 rounded-lg border border-line bg-white px-3 py-2 text-[13px]"><span className="w-[58px] shrink-0 text-[11px] text-hero-grey">{tm}</span>{tx}</div>)}
                </div>
                <div className="mt-3 text-[10px] uppercase tracking-wider text-hero-grey">Sample company data</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 text-[14px] text-champion">
          <span><b className="text-onyx">Deterministic first</b> reconciliation matching</span><span><b className="text-onyx">Every</b> auto-match keeps an audit trail</span><span><b className="text-onyx">One click</b> to settle a flagged account</span>
          <Link href="/ai-accountant-agent/month-end-close" className="flex items-center gap-2 font-semibold text-jade-dark">Explore AI month-end close <ArrowRight size={16} /></Link>
        </div>

        <div className="hero-bg relative mt-8 overflow-hidden rounded-2xl p-8 text-white md:p-10">
          <div className="stars" />
          <div className="relative grid items-center gap-8 lg:grid-cols-[1fr_auto_auto]">
            <div><h3 className="h-md">Want this running on your books next month?</h3><p className="mt-3 max-w-[420px] text-white/70">We'll show your own transactions coded, matched and reconciled, day by day.</p></div>
            <div className="rounded-xl border border-white/15 bg-white/5 p-4"><div className="flex gap-2">{["Sun 13", "Mon 14", "Tue 15", "Wed 16", "Thu 17", "Fri 18", "Sat 19"].map((d, i) => <div key={d} className={`w-11 rounded-md border py-1.5 text-center text-[10px] ${i < 4 ? "border-mint/60 bg-mint/10 text-white" : "border-white/15 text-white/40"}`}>{d.split(" ")[0].toUpperCase()}<b className="block text-[16px]">{d.split(" ")[1]}</b></div>)}</div><div className="mt-3 text-[13px] text-white/80">✓ Books current through yesterday</div></div>
            <div className="text-center"><Link href="/demo/request" className="btn btn-mint">Schedule a Demo</Link><div className="mt-3 flex items-center justify-center gap-1 text-[12px] text-white/60"><Star size={12} className="text-gold" fill="currentColor" />30 minutes · No commitment</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
