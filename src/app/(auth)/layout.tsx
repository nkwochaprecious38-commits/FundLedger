import Link from "next/link";
import { Logo } from "@/components/Logo";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.05fr]">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Link href="/"><Logo size={26} /></Link>
        <div className="mx-auto flex w-full max-w-[420px] flex-1 flex-col justify-center py-12">{children}</div>
        <p className="text-[12px] text-hero-grey">© {new Date().getFullYear()} FundLedger Inc.</p>
      </div>
      <div className="hero-bg relative hidden overflow-hidden lg:block"><div className="stars" />
        <div className="relative flex h-full flex-col justify-center p-16 text-white">
          <h2 className="h-lg !text-[clamp(32px,3.4vw,52px)]">Your future finance team, <span className="grad-text">ready when you are.</span></h2>
          <ul className="mt-8 space-y-4 text-[17px] text-white/80">{["An AI Accountant that codes and reconciles daily", "A review queue for anything it isn't sure about", "An AI CFO that shows its work"].map((t) => <li key={t} className="flex gap-3"><span className="text-mint">✓</span>{t}</li>)}</ul>
          <div className="mt-12 max-w-[420px] rounded-2xl border border-white/15 bg-white/5 p-5"><div className="text-[12px] text-white/50">AI Close · October</div><b className="mt-1 block text-[28px] font-medium tracking-tight">100% complete</b><div className="text-[13px] text-white/70">86% by AI · 14% by your reviewer</div></div>
        </div>
      </div>
    </div>
  );
}
