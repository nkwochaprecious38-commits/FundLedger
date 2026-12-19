import { notFound } from "next/navigation";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { CASES } from "@/content/resources";
export const dynamicParams = false;
export const generateStaticParams = () => CASES.map((p) => ({ slug: p.slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const c = CASES.find((x) => x.slug === slug); if (!c) notFound();
  return (<Shell eyebrow={`Case study · ${c.co}`} title={c.head} sub={`${c.who} · illustrative scenario`}>
    <div className="mx-auto max-w-[740px]"><div className="text-[96px] font-medium leading-none tracking-[-0.05em] text-sapphire">{c.big}</div><div className="prose-fl mt-8">{c.body.map((t) => <p key={t}>{t}</p>)}</div><Link href="/case-studies" className="mt-6 inline-block font-semibold text-sapphire">← All case studies</Link></div>
  </Shell>);
}
