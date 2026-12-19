import Link from "next/link";
import { Shell } from "@/components/Shell";
import { ALL_PAGES } from "@/content/pages";
export const metadata = { title: "Who we serve" };
export default function Page() {
  const ind = ALL_PAGES.filter((p) => p.slug.startsWith("industries/")); const roles = ALL_PAGES.filter((p) => p.slug.startsWith("for/"));
  const G = ({ t, items }: { t: string; items: typeof ind }) => (<><h2 className="h-md mb-5 mt-2">{t}</h2><div className="mb-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{items.map((p) => <Link key={p.slug} href={`/${p.slug}`} className="reveal card p-6 transition hover:-translate-y-1"><div className="eyebrow !text-jade-dark">{p.eyebrow.split("·")[1]?.trim() || p.eyebrow}</div><h3 className="mt-2 text-[18px] font-semibold leading-snug tracking-tight">{p.meta}</h3><p className="mt-2 line-clamp-2 text-[13.5px] text-champion">{p.sub}</p></Link>)}</div></>);
  return <Shell eyebrow="Who we serve" title="Built for the people and businesses who own the numbers." sub="Pick your industry or role to see how FundLedger fits."><G t="By role" items={roles} /><G t="By industry" items={ind} /></Shell>;
}
