import Link from "next/link";
import type { Metadata } from "next";
import { Check } from "lucide-react";
import { PLANS } from "@/lib/plans";
import { CtaBand } from "@/components/PageTemplate";
import { FaqList } from "@/components/home/Home2";

export const metadata: Metadata = { title: "Pricing", description: "Simple monthly pricing for AI bookkeeping and AI accounting: Starter, Growth and Scale." };

const COMPARE: [string, string, string][] = [
  ["AI-powered", "Automated receipt analysis, reconciliation matching, transaction categorization and duplicate detection.", "Manual entry, or rules you maintain yourself."],
  ["All-in-one workspace", "Dashboard, bills, reimbursements, receipts, reconciliations and reports.", "A different tool for each."],
  ["Review layer", "Low-confidence items go to a reviewer queue.", "You find the errors at month-end."],
  ["Daily bookkeeping", "Books kept current every day with a fast close.", "Batch catch-up each month."],
  ["Real-time insight", "Burn, runway, cash flow, OpEx and AP at a glance.", "Build reports by hand."],
  ["Custom reports", "P&L, cash summary and forecast on demand.", "Spreadsheet exports."],
  ["Onboarding", "Sample company and CSV import in minutes.", "Weeks of setup."],
];
const FAQS: [string, string][] = [
  ["How do I choose the right plan?", "Starter suits pre-revenue companies and solo founders. Growth fits revenue-generating teams that close monthly. Scale is for multi-entity and high-volume teams. Plans differ by transaction volume, AI credit allowance and team size."],
  ["What are AI credits?", "AI credits meter the paid AI work: 1 credit categorizes a batch of up to 20 transactions, 2 credits read a receipt and 3 credits answer an AI CFO question. Credits reset monthly. Deterministic features such as reconciliation, reports and rules don't use credits."],
  ["Can I change plans?", "Yes. Upgrade from the Billing page at any time."],
  ["Which countries do you support?", "Currently U.S.-based entities only."],
  ["Does each entity need its own subscription?", "Yes. Each business or location gets its own workspace and plan."],
  ["Which accounting software do you sync with?", "FundLedger maintains its own ledger and imports transactions via CSV. Accounting-software syncs are on the roadmap."],
  ["How is payment confirmed?", "Payments are handled by Stripe. Your plan is activated only when Stripe's signed webhook confirms the payment, not when you return to the site."],
  ["Is there a free trial?", "Every new workspace starts with a trial allowance (25 AI credits and 100 transactions) so you can try the product on your own data."],
];

export default function Pricing() {
  return (
    <>
      <section className="hero-bg relative overflow-hidden pb-24 pt-[150px] text-white"><div className="stars" />
        <div className="relative mx-auto max-w-[1280px] px-5">
          <div className="text-center"><div className="mx-auto mb-6 w-fit rounded-md border border-white/20 bg-white/5 px-4 py-2 text-[11.5px] font-semibold uppercase tracking-[0.1em]">Pricing</div>
            <h1 className="h-xl !text-[clamp(38px,5.6vw,80px)]">Simple pricing for <span className="grad-text">AI bookkeeping.</span></h1>
            <p className="lede mx-auto mt-6 max-w-[620px] !text-white/75">One monthly price. Every plan includes the AI Accountant, AI CFO, receipts, bills and reimbursements.</p></div>
          <div className="mx-auto mt-14 grid max-w-[1120px] gap-5 lg:grid-cols-3">
            {PLANS.map((p) => (
              <div key={p.id} className={`relative flex flex-col rounded-2xl p-8 ${p.popular ? "bg-white text-onyx shadow-[0_40px_80px_-30px_rgba(111,220,188,.5)] ring-2 ring-mint" : "border border-white/15 bg-white/[.06] text-white"}`}>
                {p.popular && <span className="absolute -top-3 left-8 rounded-full bg-mint px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-onyx">Most popular</span>}
                <h2 className="text-[22px] font-semibold">{p.name}</h2><p className={`mt-1 text-[14px] ${p.popular ? "text-champion" : "text-white/65"}`}>{p.tagline}</p>
                <div className="mt-6 flex items-baseline gap-1"><span className="text-[56px] font-medium leading-none tracking-[-0.05em]">${p.price}</span><span className={p.popular ? "text-hero-grey" : "text-white/60"}>/month</span></div>
                <Link href={`/signup?plan=${p.id}`} className={`btn mt-7 ${p.popular ? "btn-primary" : "btn-mint"}`}>Get started with {p.name}</Link>
                <ul className="mt-7 space-y-3">{p.features.map((f) => <li key={f} className="flex gap-2.5 text-[14.5px]"><Check size={17} className={`mt-0.5 shrink-0 ${p.popular ? "text-jade-dark" : "text-mint"}`} />{f}</li>)}</ul>
              </div>))}
          </div>
          <p className="mt-8 text-center text-[13px] text-white/60">Checkout runs in Stripe test mode while the store is being set up. Need custom volume? <Link href="/demo/request" className="underline">Talk to us</Link>.</p>
        </div>
      </section>
      <section className="bg-white py-24"><div className="frame frame-pad">
        <div className="eyebrow">Compare</div><h2 className="h-lg mt-4">FundLedger vs your current bookkeeping solution.</h2>
        <div className="card mt-10 overflow-x-auto"><table className="w-full min-w-[760px] text-left text-[14.5px]"><thead><tr><th className="p-5" /><th className="bg-sapphire-dark p-5 font-semibold text-white">FundLedger</th><th className="p-5 font-semibold text-champion">Other bookkeeping software + a bookkeeper</th></tr></thead>
          <tbody>{COMPARE.map(([k, a, b]) => <tr key={k} className="border-t border-line"><td className="p-5 font-semibold">{k}</td><td className="bg-[#f6f9f9] p-5">{a}</td><td className="p-5 text-champion">{b}</td></tr>)}</tbody></table></div>
      </div></section>
      <section className="border-t border-line bg-[#f3f7f7] py-24"><div className="frame frame-pad"><div className="eyebrow">FAQs</div><h2 className="h-lg mt-4 mb-10">Pricing questions, answered.</h2><FaqList items={FAQS} /></div></section>
      <CtaBand />
    </>
  );
}
