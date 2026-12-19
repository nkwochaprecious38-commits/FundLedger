import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { LEGAL } from "@/content/resources";
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(LEGAL).map((slug) => ({ slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const d = LEGAL[(await params).slug]; if (!d) notFound();
  return (<Shell eyebrow="Legal" title={d.title} sub="Last updated December 2026. Template language: have counsel review before launch." cta={false}><div className="prose-fl mx-auto max-w-[740px]">{d.body.map(([h, t]) => <div key={h}><h2>{h}</h2><p>{t}</p></div>)}</div></Shell>);
}
