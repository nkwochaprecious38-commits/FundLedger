import "server-only";
import { redirect } from "next/navigation";
import { supabaseServer } from "./supabase/server";
import { planById, PLANS, TRIAL } from "./plans";

export async function getCtx() {
  const sb = await supabaseServer();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const q = () => sb.from("fl_organization_members").select("org_id, role, fl_organizations(id, name)").eq("user_id", user.id).limit(1).maybeSingle();
  let { data: mem } = await q();
  if (!mem) { await sb.rpc("fl_ensure_workspace"); mem = (await q()).data; } // users from other apps in a shared project get a workspace on first visit
  if (!mem) redirect("/setup-required"); // schema not installed
  const org = (Array.isArray(mem.fl_organizations) ? mem.fl_organizations[0] : mem.fl_organizations) as unknown as { id: string; name: string };
  const { data: sub } = await sb.from("fl_subscriptions").select("*").eq("org_id", org.id).maybeSingle();
  const active = sub?.status === "active" ? planById(sub.plan) : undefined;
  const limits = active ? { name: active.name, credits: active.credits, txnLimit: active.txnLimit, seats: active.seats } : { name: "Trial", credits: TRIAL.credits, txnLimit: TRIAL.txnLimit, seats: TRIAL.seats };
  const monthStart = new Date(); monthStart.setDate(1); monthStart.setHours(0, 0, 0, 0);
  const { data: usage } = await sb.from("fl_usage_events").select("credits").eq("org_id", org.id).gte("created_at", monthStart.toISOString());
  const used = (usage || []).reduce((s, u) => s + (u.credits || 0), 0);
  const { data: profile } = await sb.from("fl_profiles").select("full_name").eq("id", user.id).maybeSingle();
  return { sb, user, org, role: mem.role as string, sub, plan: active, limits, creditsUsed: used, creditsLeft: Math.max(0, limits.credits - used), name: profile?.full_name || user.email!.split("@")[0], monthStart };
}
export type Ctx = Awaited<ReturnType<typeof getCtx>>;
export { PLANS };
