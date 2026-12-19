import { notFound } from "next/navigation";
import Link from "next/link";
import { Shell } from "@/components/Shell";
import { POSTS } from "@/content/resources";
export const dynamicParams = false;
export const generateStaticParams = () => POSTS.map((p) => ({ slug: p.slug }));
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) { const { slug } = await params; const p = POSTS.find((x) => x.slug === slug); return p ? { title: p.title, description: p.excerpt } : {}; }
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const p = POSTS.find((x) => x.slug === slug); if (!p) notFound();
  return (<Shell eyebrow={`${p.tag} · ${p.read} read`} title={p.title} sub={p.excerpt}>
    <article className="prose-fl mx-auto max-w-[740px]">{p.body.map(([h, t]) => <div key={h}><h2>{h}</h2><p>{t}</p></div>)}<p className="mt-10 border-t border-line pt-6 text-[14px]"><Link href="/blogs" className="font-semibold text-sapphire">← All articles</Link></p></article>
  </Shell>);
}
