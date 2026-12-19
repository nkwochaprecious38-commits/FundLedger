import Link from "next/link";
import { Shell } from "@/components/Shell";
import { POSTS } from "@/content/resources";
export const metadata = { title: "Blog" };
export default function Page() {
  return (<Shell eyebrow="Blog" title="Bookkeeping, accounting and finance, explained." cta={false}>
    <div className="divide-y divide-line border-y border-line">{POSTS.map((p) => <Link key={p.slug} href={`/blog/${p.slug}`} className="grid gap-2 py-7 transition hover:bg-mist/60 md:grid-cols-[180px_1fr_90px] md:px-3"><span className="eyebrow !text-jade-dark">{p.tag}</span><span><b className="text-[20px] tracking-tight">{p.title}</b><span className="mt-1 block text-[14px] text-champion">{p.excerpt}</span></span><span className="text-[13px] text-hero-grey md:text-right">{p.read}</span></Link>)}</div>
  </Shell>);
}
