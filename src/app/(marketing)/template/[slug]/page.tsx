import { notFound } from "next/navigation";
import { Shell } from "@/components/Shell";
import { Tools } from "./Tools";
const TITLES: Record<string, [string, string]> = {
  "startup-financial-model-template": ["Startup financial model template", "A 24-month model with your assumptions. Preview it here and download the CSV."],
  "startup-company-valuation-calculator": ["Startup company valuation calculator", "A rough revenue-multiple range. A starting point for a conversation, not an appraisal."],
  "convertible-note-template": ["Convertible note calculator", "See how a note converts into shares at your next priced round."],
};
export const dynamicParams = false;
export const generateStaticParams = () => Object.keys(TITLES).map((slug) => ({ slug }));
export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const t = TITLES[slug]; if (!t) notFound();
  return <Shell eyebrow="Free tool" title={t[0]} sub={t[1]}><Tools slug={slug} /></Shell>;
}
