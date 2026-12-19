import Link from "next/link";
import { ArrowRight, Check, Star } from "lucide-react";
import type { PageContent, Section } from "@/content/types";
import { Mock } from "./Mock";
import { EmailCta } from "./home/Hero";
import { FaqList } from "./home/Home2";

export function CtaBand({ title = "Get an AI Accountant and AI CFO this month.", text = "See your own books in FundLedger on a 30-minute call." }: { title?: string; text?: string }) {
  return (
    <section className="hero-bg relative overflow-hidden py-24 text-white"><div className="stars" />
      <div className="relative mx-auto max-w-[900px] px-5 text-center">
        <h2 className="h-lg">{title}</h2><p className="lede mx-auto mt-5 max-w-[600px] !text-white/70">{text}</p>
        <div className="mt-8"><EmailCta dark /></div>
        <div className="mt-4 flex items-center justify-center gap-1 text-[12px] text-white/60"><Star size={12} className="text-gold" fill="currentColor" />30 minutes · No commitment</div>
      </div>
    </section>
  );
}

export function PageHero({ eyebrow, h1, accent, sub, cta, mock }: { eyebrow: string; h1: string; accent?: string; sub: string; cta?: [string, string]; mock?: PageContent["heroMock"] }) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-pearl pt-[140px] pb-20">
      <div className="dots absolute inset-0" />
      <div className={`frame frame-pad relative grid items-center gap-12 ${mock ? "lg:grid-cols-[1.1fr_1fr]" : ""}`}>
        <div className="fade-up">
          <div className="eyebrow">{eyebrow}</div>
          <h1 className="h-xl mt-5 !text-[clamp(38px,5.4vw,76px)]">{h1} {accent && <span className="text-hero-grey">{accent}</span>}</h1>
          <p className="lede mt-7 max-w-[640px]">{sub}</p>
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link href={cta?.[1] || "/demo/request"} className="btn btn-primary">{cta?.[0] || "Schedule a Demo"}</Link>
            <Link href="/signup" className="btn btn-ghost">Start free in the app <ArrowRight size={16} /></Link>
          </div>
        </div>
        {mock && <div className="fade-up" style={{ animationDelay: ".1s" }}><Mock kind={mock} /></div>}
      </div>
    </section>
  );
}

function Block({ s }: { s: Section }) {
  if (s.kind === "stats") return (
    <section className="border-b border-line bg-white py-14"><div className="frame frame-pad grid grid-cols-2 gap-8 lg:grid-cols-4">{s.items.map(([v, l]) => <div key={l} className="reveal"><div className="text-[48px] font-medium leading-none tracking-[-0.045em] text-sapphire">{v}</div><p className="mt-3 text-[14px] leading-snug text-champion">{l}</p></div>)}</div></section>
  );
  if (s.kind === "features") return (
    <section className="bg-white py-20"><div className="frame frame-pad">
      {s.eyebrow && <div className="eyebrow">{s.eyebrow}</div>}<h2 className="h-lg mt-4 max-w-[860px]">{s.title}</h2>{s.intro && <p className="lede mt-5 max-w-[720px]">{s.intro}</p>}
      <div className={`mt-12 grid gap-5 sm:grid-cols-2 ${s.cols === 4 ? "lg:grid-cols-4" : s.cols === 2 ? "" : "lg:grid-cols-3"}`}>
        {s.items.map(([t, d], i) => <div key={t} className="reveal card p-7 transition hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(22,35,36,.3)]"><div className="grid h-10 w-10 place-items-center rounded-lg bg-mist text-[13px] font-bold text-sapphire">{String(i + 1).padStart(2, "0")}</div><h3 className="mt-5 text-[19px] font-semibold tracking-tight">{t}</h3><p className="mt-2 text-[15px] leading-relaxed text-champion">{d}</p></div>)}
      </div></div></section>
  );
  if (s.kind === "split") {
    const dark = s.tone === "dark";
    return (
      <section className={`py-20 ${dark ? "bg-[#0f2224] text-white" : s.tone === "mint" ? "bg-[#e9f0f0]" : "bg-white"}`}><div className="frame frame-pad grid items-center gap-14 lg:grid-cols-2" style={dark ? { borderColor: "rgba(255,255,255,.08)" } : undefined}>
        <div className={s.flip ? "lg:order-2" : ""}>
          {s.eyebrow && <div className={`eyebrow ${dark ? "!text-white/60" : ""}`}>{s.eyebrow}</div>}<h2 className="h-lg mt-4 !text-[clamp(30px,3.6vw,48px)]">{s.title}</h2>
          <p className={`lede mt-5 ${dark ? "!text-white/70" : ""}`}>{s.text}</p>
          {s.points && <ul className="mt-6 space-y-3">{s.points.map((p) => <li key={p} className="flex gap-3 text-[16px]"><Check size={19} className="mt-0.5 shrink-0 text-jade-dark" />{p}</li>)}</ul>}
        </div>
        <div className="reveal text-onyx"><Mock kind={s.mock} dark={dark} /></div>
      </div></section>
    );
  }
  if (s.kind === "steps") return (
    <section className="border-y border-line bg-[#f3f7f7] py-20"><div className="frame frame-pad">
      {s.eyebrow && <div className="eyebrow">{s.eyebrow}</div>}<h2 className="h-lg mt-4 max-w-[800px]">{s.title}</h2>
      <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">{s.steps.map(([t, d], i) => <li key={t} className="reveal border-t-2 border-onyx pt-5"><div className="text-[12px] font-bold text-hero-grey">0{i + 1}</div><h3 className="mt-2 text-[20px] font-semibold tracking-tight">{t}</h3><p className="mt-2 text-[15px] text-champion">{d}</p></li>)}</ol>
    </div></section>
  );
  if (s.kind === "quote") return (
    <section className="bg-white py-20"><div className="frame frame-pad"><blockquote className="mx-auto max-w-[860px] text-center text-[clamp(24px,3vw,38px)] font-medium leading-[1.2] tracking-[-0.03em]">“{s.text}”<footer className="mt-6 text-[14px] font-normal tracking-normal text-hero-grey">{s.who}</footer></blockquote></div></section>
  );
  if (s.kind === "faq") return (
    <section className="bg-white py-20"><div className="frame frame-pad"><div className="eyebrow">FAQ</div><h2 className="h-lg mt-4 mb-10">{s.title || "Questions, answered."}</h2><FaqList items={s.items} /></div></section>
  );
  return null;
}

export function PageTemplate({ p }: { p: PageContent }) {
  return (
    <>
      <PageHero eyebrow={p.eyebrow} h1={p.h1} accent={p.accent} sub={p.sub} cta={p.cta} mock={p.heroMock} />
      {p.sections.map((s, i) => <Block key={i} s={s} />)}
      {p.related && <section className="bg-white pb-20"><div className="frame frame-pad"><div className="eyebrow mb-4">Keep exploring</div><div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">{p.related.map(([t, h]) => <Link key={h} href={h} className="card flex items-center justify-between p-5 font-semibold transition hover:bg-mist">{t}<ArrowRight size={16} /></Link>)}</div></div></section>}
      <CtaBand />
    </>
  );
}
