import { Check, Sparkles, MessageSquare, FileText, Paperclip } from "lucide-react";
import type { MockKind } from "@/content/types";

const Row = ({ a, b, c, d, tone }: { a: string; b?: string; c?: string; d?: string; tone?: string }) => (
  <div className="flex items-center justify-between gap-3 border-b border-line/70 py-2.5 text-[13px] last:border-0">
    <div className="min-w-0"><div className="truncate font-semibold">{a}</div>{b && <div className="text-[11px] text-hero-grey">{b}</div>}</div>
    <div className="flex items-center gap-3">{c && <span className={`rounded-full px-2.5 py-1 text-[11px] ${tone || "bg-jade-light text-jade-dark"}`}>{c}</span>}{d && <span className="w-20 text-right font-medium">{d}</span>}</div>
  </div>
);
const Bar = ({ k, w, v }: { k: string; w: number; v: string }) => (
  <div className="mt-2.5 grid grid-cols-[92px_1fr_56px] items-center gap-3 text-[12px]"><span>{k}</span><div className="h-2 rounded bg-line"><div className="h-full rounded bg-sapphire" style={{ width: w + "%" }} /></div><b className="text-right">{v}</b></div>
);
const Head = ({ t, s }: { t: string; s?: string }) => <div className="mb-3 flex items-center justify-between"><b className="text-[15px]">{t}</b>{s && <span className="rounded-full bg-jade-light px-2.5 py-1 text-[11px] font-semibold text-jade-dark">{s}</span>}</div>;

export function Mock({ kind, dark = false }: { kind: MockKind; dark?: boolean }) {
  return (
    <div className={`card overflow-hidden !rounded-2xl p-5 shadow-[0_30px_70px_-30px_rgba(22,35,36,.35)] ${dark ? "!border-white/15" : ""}`}>
      {kind === "transactions" && <><Head t="Transactions · October" s="AI coded 6 of 7" />
        <Row a="Amazon Web Services" b="Oct 2 · ACH" c="Software · 99%" d="-$4,182.60" /><Row a="Gusto" b="Oct 3 · Payroll" c="Payroll · 99%" d="-$48,210" />
        <Row a="Lumen Partners LLC" b="Oct 9 · Wire" c="Needs review · 61%" d="-$12,500" tone="bg-gold-light text-[#8a5a14]" /><Row a="Delta Air Lines" b="Oct 14 · Card" c="Travel · 97%" d="-$612.80" /></>}
      {kind === "reconcile" && <><Head t="Reconciliation · Operating ••4821" s="$0.00 difference" />
        <div className="grid grid-cols-3 gap-3 text-center">{[["Statement", "$1,840,212.10"], ["Ledger", "$1,840,212.10"], ["Difference", "$0.00"]].map(([k, v]) => <div key={k} className="rounded-lg bg-mist p-3"><div className="text-[11px] text-hero-grey">{k}</div><b className="text-[15px]">{v}</b></div>)}</div>
        <div className="mt-4 space-y-2 text-[13px]">{["142 lines matched automatically", "3 lines matched by amount and date", "0 unmatched"].map((t) => <div key={t} className="flex gap-2"><Check size={16} className="text-jade-dark" />{t}</div>)}</div></>}
      {kind === "receipts" && <><Head t="Receipts" s="4 matched" />
        {[["WeWork", "Oct 15", "$7,200.00", "Matched"], ["Delta Air Lines", "Oct 14", "$612.80", "Matched"], ["Blue Bottle Coffee", "Oct 16", "$48.20", "Missing charge"]].map(([a, b, c, d]) => <Row key={a} a={a} b={b} c={d} d={c} tone={d === "Matched" ? undefined : "bg-gold-light text-[#8a5a14]"} />)}
        <div className="mt-3 flex items-center gap-2 rounded-lg border border-dashed border-line p-3 text-[12px] text-hero-grey"><Paperclip size={14} />Drop a receipt or forward it to your FundLedger inbox</div></>}
      {kind === "bills" && <><Head t="Bills" s="2 awaiting approval" />
        {[["Green coffee importer", "Due Oct 28", "Approved", "$2,340.00"], ["Cloud hosting", "Due Nov 2", "Needs approval", "$4,182.60"], ["Office lease", "Due Nov 1", "Scheduled", "$7,200.00"]].map(([a, b, c, d]) => <Row key={a} a={a} b={b} c={c} d={d} tone={c === "Needs approval" ? "bg-gold-light text-[#8a5a14]" : undefined} />)}</>}
      {kind === "ap" && <><Head t="Accounts payable" s="Aging" />{[["Current", 70, "$18.4K"], ["1–30 days", 40, "$7.9K"], ["31–60 days", 15, "$2.1K"], ["60+ days", 4, "$0.4K"]].map(([k, w, v]) => <Bar key={k as string} k={k as string} w={w as number} v={v as string} />)}</>}
      {kind === "reimb" && <><Head t="Reimbursements" s="Same-day review" />{[["Priya N.", "Client dinner · 3 receipts", "Approved", "$182.40"], ["Marcus T.", "Conference travel", "Pending", "$1,240.00"], ["Jo L.", "Software subscription", "Paid", "$49.00"]].map(([a, b, c, d]) => <Row key={a} a={a} b={b} c={c} d={d} tone={c === "Pending" ? "bg-gold-light text-[#8a5a14]" : undefined} />)}</>}
      {kind === "chat" && <div className="space-y-3"><div className="flex items-center gap-2 text-[12px] text-hero-grey"><Sparkles size={14} className="text-[#b85ed7]" />AI CFO · books closed through Oct 31</div>
        <div className="ml-auto w-fit rounded-2xl rounded-br-sm bg-onyx px-4 py-2.5 text-[14px] text-white">How much runway do we have?</div>
        <div className="max-w-[92%] rounded-2xl rounded-bl-sm bg-mist p-4 text-[14px]"><ol className="mb-2 space-y-1 text-[12px] text-champion"><li>1 · Cash balance: $1.84M</li><li>2 · Average burn, last 3 months: $204K</li><li>3 · $1.84M ÷ $204K = 9.0 months</li></ol><b>About 9 months of runway.</b></div></div>}
      {kind === "report" && <><Head t="Profit & loss · October" s="Board-ready" />{[["Revenue", 90, "$91.0K"], ["Cost of revenue", 28, "$24.9K"], ["Payroll", 68, "$48.2K"], ["Software", 24, "$14.9K"], ["Net burn", 55, "$204K"]].map(([k, w, v]) => <Bar key={k as string} k={k as string} w={w as number} v={v as string} />)}</>}
      {kind === "mcp" && <div className="space-y-3 font-mono text-[12px]"><div className="rounded-lg bg-onyx p-4 text-white/90"><div className="text-mint">$ fundledger mcp connect</div><div className="mt-1 text-white/60">✓ authenticated · read-only scope</div><div className="text-white/60">✓ tools: get_runway, list_transactions, close_status</div></div><div className="rounded-lg bg-mist p-4 text-champion"><b className="font-sans">Assistant</b><br />“Runway is 9.0 months based on October closed books.”</div></div>}
      {kind === "comments" && <div className="space-y-3 text-[13px]"><div className="flex gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-sapphire text-[11px] font-bold text-white">JL</span><div className="rounded-xl bg-mist p-3"><b>Jo L.</b> on Lumen Partners · $12,500<br />Is this the legal retainer?</div></div><div className="flex gap-3"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#508b7e] text-[11px] font-bold text-white">AR</span><div className="rounded-xl bg-jade-light/50 p-3"><b>Alex R.</b> Yes, contract attached. Coded to Legal &amp; Professional.</div></div><div className="flex items-center gap-2 text-[12px] text-hero-grey"><MessageSquare size={14} />Resolved · rule saved for future Lumen payments</div></div>}
      {kind === "close" && <><Head t="October close" s="Day 3 · 86% by AI" />{[["Bank and card accounts reconciled", "AI"], ["Accruals and JE schedules posted", "AI"], ["Flux analysis reviewed", "Expert"], ["Financial statements tied out", "Expert"]].map(([t, w]) => <div key={t} className="flex items-center justify-between border-b border-line/70 py-2.5 text-[13px] last:border-0"><span className="flex gap-2"><Check size={16} className="text-jade-dark" />{t}</span><span className="rounded bg-jade-light px-2 py-0.5 text-[11px] font-bold text-jade-dark">{w}</span></div>)}</>}
      {kind === "payroll" && <><Head t="Payroll run · Oct 31" s="Reviewed" />{[["Gross wages", "$38,400"], ["Employer taxes", "$3,820"], ["Benefits", "$6,000"], ["Posted to ledger", "3 journal entries"]].map(([k, v]) => <Row key={k} a={k} d={v} />)}</>}
      {kind === "tax" && <><Head t="Tax workpapers · 2026" s="On track" />{[["R&D credit estimate", "$60,000"], ["Estimated payments", "Q3 paid"], ["Sales tax nexus review", "Complete"], ["Year-end checklist", "9 of 14"]].map(([k, v]) => <Row key={k} a={k} d={v} />)}</>}
      {kind === "cfo" && <><Head t="Cash forecast · 12 months" s="Base case" />{[["Now", 100, "$1.84M"], ["+3 mo", 70, "$1.22M"], ["+6 mo", 42, "$0.74M"], ["+9 mo", 12, "$0.21M"]].map(([k, w, v]) => <Bar key={k as string} k={k as string} w={w as number} v={v as string} />)}</>}
      {kind === "team" && <><Head t="Your finance team" />{[["Dana K.", "Controller · owns your close", "AR"], ["Sam P.", "Bookkeeping manager", "SP"], ["Lee W.", "Bookkeeping analyst", "LW"]].map(([a, b, i]) => <div key={a} className="flex items-center gap-3 border-b border-line/70 py-3 last:border-0"><span className="grid h-9 w-9 place-items-center rounded-full bg-sapphire text-[11px] font-bold text-white">{i}</span><div><b className="text-[14px]">{a}</b><div className="text-[12px] text-hero-grey">{b}</div></div><FileText size={14} className="ml-auto text-hero-grey" /></div>)}</>}
    </div>
  );
}
