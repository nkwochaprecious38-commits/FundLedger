"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Play, ShieldCheck, Star } from "lucide-react";
import { HeroDemo } from "./HeroDemo";

export function EmailCta({ dark = false, id }: { dark?: boolean; id?: string }) {
  const [email, setEmail] = useState("");
  const r = useRouter();
  return (
    <form id={id} onSubmit={(e) => { e.preventDefault(); r.push("/demo/request" + (email ? `?email=${encodeURIComponent(email)}` : "")); }}
      className={`mx-auto flex w-full max-w-[534px] flex-col gap-2 rounded-[22px] border p-1.5 sm:flex-row sm:items-center sm:rounded-full ${dark ? "border-white/20 bg-white/10" : "border-line bg-white"}`}>
      <input type="email" required placeholder="Work email" value={email} onChange={(e) => setEmail(e.target.value)} aria-label="Work email"
        className={`h-[52px] flex-1 rounded-full bg-transparent px-5 text-[17px] outline-none ${dark ? "text-white placeholder:text-white/50" : "placeholder:text-hero-grey"}`} />
      <button className="btn btn-mint !h-[52px] !rounded-full !px-6 !text-[16px]">Schedule a Demo</button>
    </form>
  );
}

export function Hero() {
  return (
    <section className="hero-bg relative overflow-hidden pb-24 pt-[150px] text-white">
      <div className="stars" />
      <div className="relative mx-auto max-w-[1280px] px-5 text-center">
        <div className="fade-up mx-auto mb-9 w-fit rounded-md border border-white/20 bg-white/5 px-4 py-2 text-[11.5px] font-semibold uppercase tracking-[0.1em] text-white/85">AI Accountant · AI CFO · Expert review</div>
        <h1 className="h-xl fade-up mx-auto max-w-[1000px]" style={{ animationDelay: ".05s" }}>
          AI Bookkeeping<br />&amp; AI Accounting,<br /><span className="grad-text">done for you.</span>
        </h1>
        <p className="lede fade-up mx-auto mt-8 max-w-[720px] !text-white/80" style={{ animationDelay: ".1s" }}>
          Meet your future finance team. Your <Link href="/ai-accountant-agent" className="text-white underline decoration-white/40 underline-offset-4">AI Accountant</Link> does the work. FundLedger experts audit it and make it smarter for your business. Your <Link href="/ai-cfo-agent" className="text-white underline decoration-white/40 underline-offset-4">AI CFO</Link> answers anything, with board-ready reports.
        </p>
        <div className="fade-up mt-10" style={{ animationDelay: ".15s" }}><EmailCta dark /></div>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 text-[14px] text-white/70 md:flex-row md:gap-8">
          <span>30-minute call · See FundLedger on your own numbers · No commitment</span>
          <a href="#demo" className="flex items-center gap-3 font-semibold text-white"><span className="grid h-9 w-9 place-items-center rounded-full border border-white/40"><Play size={13} fill="white" /></span>Take the tour: watch the AI close a month</a>
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[14px] text-white/65">
          <span className="flex items-center gap-1 text-gold">{[0, 1, 2, 3, 4].map((i) => <Star key={i} size={14} fill="currentColor" />)}<span className="ml-2 text-white/65">Built for founders, finance leads and accounting firms</span></span>
          <span>Daily books, not month-end catch-up</span>
          <span className="flex items-center gap-1.5"><ShieldCheck size={16} />Row-level security on every record</span>
        </div>
        <div className="mt-14"><HeroDemo /></div>
      </div>
    </section>
  );
}
