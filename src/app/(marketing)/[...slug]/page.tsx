import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ALL_PAGES, PAGE_MAP } from "@/content/pages";
import { PageTemplate } from "@/components/PageTemplate";

export const dynamicParams = false;
export function generateStaticParams() { return ALL_PAGES.map((p) => ({ slug: p.slug.split("/") })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }): Promise<Metadata> {
  const p = PAGE_MAP.get((await params).slug.join("/"));
  return p ? { title: p.meta, description: p.sub } : {};
}
export default async function Page({ params }: { params: Promise<{ slug: string[] }> }) {
  const p = PAGE_MAP.get((await params).slug.join("/"));
  if (!p) notFound();
  return <PageTemplate p={p} />;
}
