import { getCtx } from "@/lib/app";
import { Sidebar } from "@/components/app/Sidebar";
import { ToastProvider } from "@/components/app/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "App", robots: { index: false } };

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const c = await getCtx();
  const { count } = await c.sb.from("fl_notifications").select("id", { count: "exact", head: true }).eq("org_id", c.org.id).eq("read", false);
  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#f8fafa]">
        <Sidebar org={c.org.name} plan={c.limits.name} unread={count || 0} creditsLeft={c.creditsLeft} creditsTotal={c.limits.credits} />
        <main className="lg:pl-[240px]"><div className="mx-auto max-w-[1180px] px-4 py-6 sm:px-8 sm:py-9">{children}</div></main>
      </div>
    </ToastProvider>
  );
}
