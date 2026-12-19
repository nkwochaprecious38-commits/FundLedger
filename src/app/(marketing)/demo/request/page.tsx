import type { Metadata } from "next";
import { DemoForm } from "./DemoForm";
export const metadata: Metadata = { title: "Schedule a demo" };
export default function DemoPage() {
  return (
    <section className="hero-bg relative min-h-screen overflow-hidden pb-24 pt-[140px] text-white"><div className="stars" />
      <div className="relative mx-auto grid max-w-[1180px] gap-14 px-5 lg:grid-cols-[1fr_1fr]">
        <div><div className="mb-6 w-fit rounded-md border border-white/20 bg-white/5 px-4 py-2 text-[11.5px] font-semibold uppercase tracking-[0.1em]">Schedule a demo</div>
          <h1 className="h-xl !text-[clamp(36px,5vw,68px)]">See FundLedger on <span className="grad-text">your own numbers.</span></h1>
          <p className="lede mt-6 max-w-[520px] !text-white/75">A 30-minute call. We'll show what the AI would do with last month's transactions. No commitment.</p>
          <ul className="mt-8 space-y-3 text-[16px] text-white/85">{["Your transactions coded, matched and reconciled", "Your AI CFO answering your questions", "A walkthrough of pricing and setup"].map((t) => <li key={t} className="flex gap-3"><span className="text-mint">✓</span>{t}</li>)}</ul></div>
        <DemoForm />
      </div></section>
  );
}
