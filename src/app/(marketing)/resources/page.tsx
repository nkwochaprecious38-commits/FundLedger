import Link from "next/link";
import { Shell } from "@/components/Shell";
import { POSTS, CASES } from "@/content/resources";
export const metadata = { title: "Resource Hub" };
const TOOLS = [["Startup financial model template", "/template/startup-financial-model-template"], ["Startup company valuation calculator", "/template/startup-company-valuation-calculator"], ["Convertible note template", "/template/convertible-note-template"], ["R&D Calculator", "/r-d-calculator"]];
export default function Page() {
  return (<Shell eyebrow="Resource hub" title="Resources to take your financial operations further." sub="Guides, case studies, product updates and free tools.">
    <h2 className="h-md mb-6">Latest articles</h2>
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{POSTS.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="reveal card group p-6 transition hover:-translate-y-1"><div className="eyebrow !text-jade-dark">{p.tag}</div><h3 className="mt-3 text-[20px] font-semibold leading-snug tracking-tight">{p.title}</h3><p className="mt-3 text-[14px] text-champion">{p.excerpt}</p><div className="mt-5 text-[13px] font-semibold text-sapphire">Read more →</div></Link>)}</div>
    <h2 className="h-md mb-6 mt-16">Free tools</h2>
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{TOOLS.map(([t, h]) => <Link key={h} href={h} className="card p-6 font-semibold transition hover:bg-mist">{t}</Link>)}</div>
    <h2 className="h-md mb-6 mt-16">Case studies</h2>
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">{CASES.map((c) => <Link key={c.slug} href={`/case-study/${c.slug}`} className="card p-6 transition hover:-translate-y-1"><div className="text-[40px] font-medium tracking-tight text-sapphire">{c.big}</div><div className="mt-2 font-semibold">{c.co}</div><p className="mt-1 text-[13px] text-champion">{c.head}</p></Link>)}</div>
  </Shell>);
}
