"use client";
import { useMemo, useState } from "react";
import { Shell } from "@/components/Shell";

const f = (n: number) => "$" + Math.round(n).toLocaleString("en-US");
const num = (v: string) => Math.max(0, parseFloat(v.replace(/[^0-9.]/g, "")) || 0);

export default function Page() {
  const [v, setV] = useState({ wages: "600000", pct: "70", contractors: "80000", supplies: "30000", cloud: "40000", prior: "0" });
  const set = (k: string) => (e: React.ChangeEvent<HTMLInputElement>) => setV({ ...v, [k]: e.target.value });
  const r = useMemo(() => {
    const qWages = num(v.wages) * Math.min(100, num(v.pct)) / 100;
    const qre = qWages + num(v.contractors) * 0.65 + num(v.supplies) + num(v.cloud);
    const prior = num(v.prior);
    const asc = prior > 0 ? Math.max(0, qre - prior * 0.5) * 0.14 : qre * 0.06;
    return { qWages, qre, asc, offset: Math.min(asc, 500000) };
  }, [v]);
  const field = (k: keyof typeof v, label: string, hint?: string) => (<div><label className="label">{label}</label><input className="input" inputMode="decimal" value={v[k]} onChange={set(k)} />{hint && <p className="mt-1 text-[12px] text-hero-grey">{hint}</p>}</div>);
  return (
    <Shell eyebrow="Free tool" title="R&D tax credit calculator." sub="A quick estimate of the federal R&D credit using the Alternative Simplified Credit method." cta>
      <div className="grid gap-8 lg:grid-cols-[1.2fr_1fr]">
        <div className="card space-y-5 p-8"><div className="grid gap-5 sm:grid-cols-2">{field("wages", "Total employee wages", "W-2 wages for staff who work on R&D")}{field("pct", "% of time spent on qualified R&D", "0–100")}{field("contractors", "Contractor spend on R&D", "65% is treated as qualified")}{field("supplies", "Supplies used in R&D")}{field("cloud", "Cloud & compute used in R&D")}{field("prior", "Average QREs, prior 3 years", "Enter 0 if none")}</div></div>
        <div className="hero-bg relative overflow-hidden rounded-2xl p-8 text-white"><div className="stars" /><div className="relative">
          <div className="text-[12px] font-semibold uppercase tracking-wider text-white/60">Estimated federal credit</div>
          <div className="mt-2 text-[64px] font-medium leading-none tracking-[-0.05em] text-mint">{f(r.asc)}</div>
          <dl className="mt-6 space-y-2 text-[14px]"><div className="flex justify-between"><dt className="text-white/65">Qualified wages</dt><dd>{f(r.qWages)}</dd></div><div className="flex justify-between"><dt className="text-white/65">Total qualified research expenses</dt><dd>{f(r.qre)}</dd></div><div className="flex justify-between"><dt className="text-white/65">Usable against payroll tax (cap $500K)</dt><dd>{f(r.offset)}</dd></div></dl>
          <p className="mt-6 text-[12px] leading-relaxed text-white/55">Estimate only. Uses 14% of QREs above 50% of the prior 3-year average (6% of QREs if none). Excludes state credits, §280C adjustments and eligibility rules. Confirm with a tax professional.</p></div></div>
      </div>
    </Shell>
  );
}
