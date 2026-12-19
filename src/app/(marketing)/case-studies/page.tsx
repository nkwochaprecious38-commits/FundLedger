import Link from "next/link";
import { Shell } from "@/components/Shell";
import { CASES } from "@/content/resources";
export const metadata = { title: "Case Studies" };
export default function Page() {
  return (<Shell eyebrow="Case studies" title="How teams use FundLedger." sub="Illustrative scenarios showing the outcomes FundLedger is built for. Company names are fictional placeholders.">
    <div className="grid gap-5 md:grid-cols-2">{CASES.map((c) => <Link key={c.slug} href={`/case-study/${c.slug}`} className="reveal card p-8 transition hover:-translate-y-1"><div className="text-[64px] font-medium leading-none tracking-[-0.05em] text-sapphire">{c.big}</div><div className="mt-4 text-[13px] font-semibold text-hero-grey">{c.co}</div><h3 className="mt-1 text-[22px] font-semibold leading-snug tracking-tight">{c.head}</h3><div className="mt-5 font-semibold text-sapphire">Read the story →</div></Link>)}</div>
  </Shell>);
}
