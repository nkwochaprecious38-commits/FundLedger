import Link from "next/link";
import { Logo } from "./Logo";
import { FOOTER } from "@/content/nav";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="frame frame-pad py-16">
        <div className="grid gap-12 lg:grid-cols-[1.1fr_3fr]">
          <div>
            <Logo size={26} />
            <address className="mt-6 text-[15px] not-italic leading-relaxed text-champion">
              FundLedger Inc.<br />Remote-first, serving U.S. businesses<br />
              <a href="mailto:hello@fundledger.app" className="underline underline-offset-4">hello@fundledger.app</a>
            </address>
            <p className="mt-6 max-w-[260px] text-[15px] font-semibold leading-snug">FundLedger's AI Bookkeeping saves founders 70+ hours a month</p>
          </div>
          <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-5">
            {FOOTER.map((c) => (
              <div key={c.heading}>
                <div className="eyebrow mb-4 !text-onyx">{c.heading}</div>
                <ul className="space-y-2.5">
                  {c.links.map(([t, h]) => <li key={h}><Link href={h} className="text-[14px] text-champion hover:text-onyx">{t}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-14 space-y-3 border-t border-line pt-8 text-[12px] leading-relaxed text-hero-grey">
          <p>*FundLedger is a financial technology and software company and is not a bank. FundLedger does not hold deposits, provide FDIC insurance or move money on its own; payment-related features route through licensed third-party processors where connected.</p>
          <p>AI-generated categorisations, reconciliations and answers can contain mistakes. Review important figures with a qualified accountant before relying on them for tax, audit or investor purposes.</p>
        </div>
        <div className="mt-8 flex flex-col items-start justify-between gap-4 text-[13px] text-champion md:flex-row md:items-center">
          <div>© {new Date().getFullYear()} FundLedger Inc. All rights reserved. · Made with care for founders</div>
          <div className="flex gap-5"><Link href="/legal/privacy-policy">Privacy</Link><Link href="/legal/terms-of-service">Terms</Link><Link href="/security">Security</Link><a href="https://www.linkedin.com">LinkedIn</a></div>
        </div>
      </div>
    </footer>
  );
}
