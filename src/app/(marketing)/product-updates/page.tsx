import { Shell } from "@/components/Shell";
import { UPDATES } from "@/content/resources";
export const metadata = { title: "Product Updates" };
export default function Page() {
  return (<Shell eyebrow="Product updates" title="What's new in FundLedger." cta={false}>
    <ol className="relative mx-auto max-w-[760px] space-y-10 border-l border-line pl-8">{UPDATES.map(([d, t, x]) => <li key={t} className="relative"><i className="absolute -left-[37px] top-1.5 h-3 w-3 rounded-full bg-jade-dark ring-4 ring-white" /><div className="text-[13px] font-semibold text-hero-grey">{new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</div><h3 className="mt-1 text-[22px] font-semibold tracking-tight">{t}</h3><p className="mt-1 text-champion">{x}</p></li>)}</ol>
  </Shell>);
}
