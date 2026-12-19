import { getCtx } from "@/lib/app";
import { PageHead } from "@/components/app/PageHead";
import { CfoChat } from "@/components/app/CfoChat";
import { aiConfigured } from "@/lib/gemini";

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q } = await searchParams; const c = await getCtx();
  const { data } = await c.sb.from("fl_cfo_messages").select("role,content,steps").eq("org_id", c.org.id).order("created_at", { ascending: false }).limit(20);
  return (<>
    <PageHead title="AI CFO" sub="Runway, burn, spend by vendor, what changed and why. Figures come from your ledger; the AI explains them." />
    {!aiConfigured() && <div className="mb-4 rounded-xl border border-[#f0d9a8] bg-[#fff8ec] p-4 text-[14px] text-[#6b4a12]"><b>AI isn't configured on this server yet.</b> Set <code>GEMINI_API_KEY</code> to enable answers. Until then the AI CFO returns the computed figures only.</div>}
    <CfoChat initial={(data || []).reverse() as never} left={c.creditsLeft} initialQ={q} />
  </>);
}
