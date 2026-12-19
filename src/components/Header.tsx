"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ChevronDown, Menu, UserCircle, X } from "lucide-react";
import { Logo } from "./Logo";
import { NAV, type NavItem } from "@/content/nav";

function Item({ it, depth = 0 }: { it: NavItem; depth?: number }) {
  return (
    <div className={depth ? "ml-3 border-l border-line pl-3" : ""}>
      <Link href={it.href} className="group block rounded-lg px-3 py-2 hover:bg-mist">
        <span className="flex items-center gap-2 text-[15px] font-semibold text-onyx">
          {it.title}
          {it.badge && <span className="rounded bg-jade-light px-1.5 py-0.5 text-[10px] font-bold uppercase text-jade-dark">{it.badge}</span>}
        </span>
        {it.desc && <span className="mt-0.5 block text-[13px] leading-snug text-hero-grey">{it.desc}</span>}
      </Link>
      {it.sub?.map((s) => <Item key={s.href} it={s} depth={depth + 1} />)}
    </div>
  );
}

export function Header() {
  const path = usePathname();
  const isHome = path === "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  useEffect(() => { setMobile(false); setOpen(null); }, [path]);
  useEffect(() => { document.body.style.overflow = mobile ? "hidden" : ""; }, [mobile]);

  const dark = isHome && !scrolled && !mobile;
  const enter = (l: string) => { if (timer.current) clearTimeout(timer.current); setOpen(l); };
  const leave = () => { timer.current = setTimeout(() => setOpen(null), 120); };

  return (
    <header className={`fixed inset-x-0 top-0 z-50 h-20 transition-colors duration-300 ${dark ? "bg-transparent text-white" : "bg-white/90 text-onyx shadow-[0_1px_0_var(--color-line)] backdrop-blur-md"}`}>
      <div className="flex h-full items-center justify-between px-5 lg:px-6">
        <Link href="/" aria-label="FundLedger home"><Logo light={dark} size={28} /></Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main">
          {NAV.map((g) =>
            g.href ? (
              <Link key={g.label} href={g.href} className="rounded-md px-3 py-2 text-[16px] opacity-90 hover:opacity-100">{g.label}</Link>
            ) : (
              <div key={g.label} className="relative" onMouseEnter={() => enter(g.label)} onMouseLeave={leave}>
                <button className="flex items-center gap-1 rounded-md px-3 py-2 text-[16px] opacity-90 hover:opacity-100" aria-expanded={open === g.label} onFocus={() => enter(g.label)}>
                  {g.label}<ChevronDown size={15} className={`transition-transform ${open === g.label ? "rotate-180" : ""}`} />
                </button>
                {open === g.label && (
                  <div className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 ${g.promo ? "w-[660px]" : g.groups!.length > 1 ? "w-[560px]" : "w-[360px]"}`}>
                    <div className="fade-up flex gap-2 rounded-2xl border border-line bg-white p-3 text-onyx shadow-[0_30px_60px_-20px_rgba(22,35,36,.25)]">
                      <div className="grid flex-1 gap-1" style={{ gridTemplateColumns: g.groups!.length > 1 ? "1fr 1fr" : "1fr" }}>
                        {g.groups!.map((gr, i) => (
                          <div key={i}>
                            {gr.heading && <div className="eyebrow px-3 pb-1 pt-2">{gr.heading}</div>}
                            {gr.items.map((it) => <Item key={it.href} it={it} />)}
                          </div>
                        ))}
                      </div>
                      {g.promo && (
                        <div className="hero-bg relative w-[230px] shrink-0 overflow-hidden rounded-xl p-5 text-white">
                          <div className="stars" />
                          <div className="relative">
                            <div className="text-[17px] font-semibold leading-snug tracking-tight">{g.promo.title}</div>
                            <p className="mt-2 text-[13px] text-white/70">{g.promo.text}</p>
                            <Link href={g.promo.href} className="btn btn-mint mt-5 !h-10 !px-4 !text-[14px]">{g.promo.cta}</Link>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          )}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <Link href="/login" className="flex items-center gap-2 text-[16px]"><UserCircle size={26} strokeWidth={1.4} />Sign in</Link>
          <Link href="/demo/request" className="btn btn-primary !h-[46px]">Schedule demo</Link>
        </div>
        <button className="lg:hidden" aria-label="Menu" onClick={() => setMobile((v) => !v)}>{mobile ? <X size={30} /> : <Menu size={30} />}</button>
      </div>

      {mobile && (
        <div className="fixed inset-x-0 bottom-0 top-20 overflow-y-auto bg-white px-5 pb-10 text-onyx lg:hidden">
          {NAV.map((g) => g.href ? (
            <Link key={g.label} href={g.href} className="block border-b border-line py-4 text-lg font-semibold">{g.label}</Link>
          ) : (
            <details key={g.label} className="border-b border-line py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between py-3 text-lg font-semibold">{g.label}<ChevronDown size={18} /></summary>
              <div className="pb-3">{g.groups!.map((gr, i) => <div key={i}>{gr.heading && <div className="eyebrow px-3 pt-3">{gr.heading}</div>}{gr.items.map((it) => <Item key={it.href} it={it} />)}</div>)}</div>
            </details>
          ))}
          <div className="mt-6 grid gap-3">
            <Link href="/login" className="btn btn-ghost">Sign in</Link>
            <Link href="/demo/request" className="btn btn-primary">Schedule demo</Link>
          </div>
        </div>
      )}
    </header>
  );
}
