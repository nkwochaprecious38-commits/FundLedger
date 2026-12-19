"use client";
import { useMemo, useState } from "react";
import { Download } from "lucide-react";

const f = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const num = (v: string) => Math.max(0, parseFloat(v.replace(/[^0-9.]/g, "")) || 0);
function useForm<T extends Record<string, string>>(init: T) {
  const [v, setV] = useState(init);
  const inp = (k: keyof T, label: string, hint?: string) => (<div key={String(k)}><label className="label">{label}</label><input className="input" inputMode="decimal" value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} />{hint && <p className="mt-1 text-[12px] text-hero-grey">{hint}</p>}</div>);
  return { v, inp };
}
const Out = ({ rows, note }: { rows: [string, string][]; note: string }) => (<div className="hero-bg relative overflow-hidden rounded-2xl p-8 text-white"><div className="stars" /><div className="relative"><dl className="space-y-4">{rows.map(([k, x], i) => <div key={k} className={i === 0 ? "" : "flex justify-between text-[15px]"}>{i === 0 ? <><dt className="text-[12px] font-semibold uppercase tracking-wider text-white/60">{k}</dt><dd className="mt-2 text-[44px] font-medium leading-none tracking-[-0.04em] text-mint">{x}</dd></> : <><dt className="text-white/65">{k}</dt><dd>{x}</dd></>}</div>)}</dl><p className="mt-6 text-[12px] leading-relaxed text-white/55">{note}</p></div></div>);

function Valuation() {
  const { v, inp } = useForm({ arr: "1200000", growth: "80", margin: "70" });
  const r = useMemo(() => { const g = num(v.growth), m = num(v.margin); const base = 4 + Math.min(g, 200) / 20 + (m >= 70 ? 1 : 0); return { lo: num(v.arr) * (base * 0.75), hi: num(v.arr) * (base * 1.25), mult: base }; }, [v]);
  return <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]"><div className="card space-y-5 p-8">{inp("arr", "Annual recurring revenue (ARR)")}{inp("growth", "Year-over-year growth (%)")}{inp("margin", "Gross margin (%)")}</div><Out rows={[["Indicative valuation range", `${f(r.lo)} – ${f(r.hi)}`], ["Implied ARR multiple", `${r.mult.toFixed(1)}x (±25%)`]]} note="A simple heuristic: a base multiple adjusted for growth and margin. Real valuations depend on market conditions, retention, team and more. Not financial advice." /></div>;
}
function Convertible() {
  const { v, inp } = useForm({ principal: "250000", rate: "6", months: "12", discount: "20", cap: "8000000", pre: "10000000", shares: "8000000" });
  const r = useMemo(() => {
    const p = num(v.principal), interest = p * (num(v.rate) / 100) * (num(v.months) / 12), amt = p + interest;
    const price = num(v.pre) / num(v.shares), discPrice = price * (1 - num(v.discount) / 100), capPrice = num(v.cap) / num(v.shares);
    const conv = Math.min(discPrice, capPrice || discPrice); return { amt, interest, conv, shares: amt / conv, which: conv === capPrice ? "valuation cap" : "discount" };
  }, [v]);
  return <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]"><div className="card grid gap-5 p-8 sm:grid-cols-2">{inp("principal", "Note principal")}{inp("rate", "Interest rate (% per year)")}{inp("months", "Months outstanding")}{inp("discount", "Discount (%)")}{inp("cap", "Valuation cap")}{inp("pre", "Next round pre-money valuation")}{inp("shares", "Fully diluted shares pre-round")}</div><Out rows={[["Shares issued on conversion", Math.round(r.shares).toLocaleString("en-US")], ["Principal + accrued interest", f(r.amt)], ["Accrued interest", f(r.interest)], ["Conversion price", "$" + r.conv.toFixed(4)], ["Governing term", r.which]]} note="Simplified simple-interest conversion. Real notes have specific definitions; see your legal documents and counsel." /></div>;
}
function Model() {
  const { v, inp } = useForm({ rev: "20000", g: "10", cogs: "25", opex: "60000", ogr: "2", cash: "1000000" });
  const rows = useMemo(() => { let rev = num(v.rev), opex = num(v.opex), cash = num(v.cash); return Array.from({ length: 24 }, (_, i) => { const gp = rev * (1 - num(v.cogs) / 100); const net = gp - opex; cash += net; const row = { m: i + 1, rev, gp, opex, net, cash }; rev *= 1 + num(v.g) / 100; opex *= 1 + num(v.ogr) / 100; return row; }); }, [v]);
  const zero = rows.find((r) => r.cash <= 0);
  const dl = () => { const csv = ["Month,Revenue,Gross profit,Operating expenses,Net cash flow,Ending cash", ...rows.map((r) => [r.m, r.rev, r.gp, r.opex, r.net, r.cash].map((x) => Math.round(+x)).join(","))].join("\n"); const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = "fundledger-financial-model.csv"; a.click(); };
  return <div className="space-y-8"><div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]"><div className="card grid gap-5 p-8 sm:grid-cols-2">{inp("rev", "Starting monthly revenue")}{inp("g", "Monthly revenue growth (%)")}{inp("cogs", "Cost of revenue (% of revenue)")}{inp("opex", "Starting monthly operating expenses")}{inp("ogr", "Monthly opex growth (%)")}{inp("cash", "Starting cash")}</div><Out rows={[["Cash-zero month", zero ? `Month ${zero.m}` : "Beyond 24 months"], ["Month-24 revenue", f(rows[23].rev)], ["Month-24 ending cash", f(rows[23].cash)]]} note="A simple 24-month projection from your assumptions." /></div>
    <button onClick={dl} className="btn btn-primary"><Download size={16} />Download CSV</button>
    <div className="card overflow-x-auto"><table className="w-full min-w-[640px] text-right text-[13px]"><thead><tr className="border-b border-line text-hero-grey"><th className="p-3 text-left">Month</th><th className="p-3">Revenue</th><th className="p-3">Gross profit</th><th className="p-3">Opex</th><th className="p-3">Net</th><th className="p-3">Cash</th></tr></thead><tbody>{rows.slice(0, 12).map((r) => <tr key={r.m} className="border-b border-line/60"><td className="p-3 text-left">{r.m}</td><td className="p-3">{f(r.rev)}</td><td className="p-3">{f(r.gp)}</td><td className="p-3">{f(r.opex)}</td><td className={`p-3 ${r.net < 0 ? "text-[#c0392b]" : ""}`}>{f(r.net)}</td><td className="p-3 font-medium">{f(r.cash)}</td></tr>)}</tbody></table></div></div>;
}
export function Tools({ slug }: { slug: string }) { return slug.includes("valuation") ? <Valuation /> : slug.includes("convertible") ? <Convertible /> : <Model />; }
