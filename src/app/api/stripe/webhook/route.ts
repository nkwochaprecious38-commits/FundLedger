import { NextResponse } from "next/server";
import { createHmac, timingSafeEqual } from "crypto";
import { supabaseAdmin } from "@/lib/supabase/admin";

export const runtime = "nodejs";

/** Stripe signature check: HMAC-SHA256 of `${timestamp}.${rawBody}` with the endpoint secret, 5-minute tolerance. */
function verify(raw: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(",").map((p) => p.split("=") as [string, string]));
  const t = parts["t"]; const sig = header.split(",").filter((p) => p.startsWith("v1=")).map((p) => p.slice(3)); if (!t || !sig.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 300) return false;
  const expected = createHmac("sha256", secret).update(`${t}.${raw}`).digest("hex");
  return sig.some((s) => s.length === expected.length && timingSafeEqual(Buffer.from(s), Buffer.from(expected)));
}
// Our three Payment Links are priced $47 / $57 / $97.
const PLAN_BY_AMOUNT: Record<number, "starter" | "growth" | "scale"> = { 4700: "starter", 5700: "growth", 9700: "scale" };

export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET;
  if (!secret || !process.env.SUPABASE_SERVICE_ROLE_KEY) return NextResponse.json({ error: "Webhook not configured (STRIPE_WEBHOOK_SECRET / SUPABASE_SERVICE_ROLE_KEY)." }, { status: 503 });
  const raw = await req.text();
  if (!verify(raw, req.headers.get("stripe-signature"), secret)) return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  const event = JSON.parse(raw); const obj = event.data?.object; const db = supabaseAdmin();

  if (event.type === "checkout.session.completed" && obj.payment_status === "paid") {
    const orgId = obj.client_reference_id as string | undefined; const plan = PLAN_BY_AMOUNT[obj.amount_total as number];
    if (!orgId || !plan) return NextResponse.json({ received: true, ignored: "no org reference or unknown amount" });
    const end = new Date(); end.setMonth(end.getMonth() + 1);
    const { error } = await db.from("fl_subscriptions").upsert({ org_id: orgId, plan, status: "active", stripe_customer_id: obj.customer ?? null, stripe_payment_id: obj.subscription ?? obj.payment_intent ?? obj.id, amount_paid: obj.amount_total, current_period_end: end.toISOString(), updated_at: new Date().toISOString() }, { onConflict: "org_id" });
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    await db.from("fl_notifications").insert({ org_id: orgId, title: `${plan[0].toUpperCase() + plan.slice(1)} plan activated`, body: "Stripe confirmed your payment.", href: "/app/billing" });
  } else if (event.type === "invoice.paid" && obj.customer) {
    const end = new Date((obj.lines?.data?.[0]?.period?.end ?? Date.now() / 1000 + 2592000) * 1000);
    await db.from("fl_subscriptions").update({ status: "active", current_period_end: end.toISOString(), updated_at: new Date().toISOString() }).eq("stripe_customer_id", obj.customer);
  } else if (event.type === "invoice.payment_failed" && obj.customer) {
    await db.from("fl_subscriptions").update({ status: "past_due", updated_at: new Date().toISOString() }).eq("stripe_customer_id", obj.customer);
  } else if (event.type === "customer.subscription.deleted" && obj.customer) {
    await db.from("fl_subscriptions").update({ status: "canceled", updated_at: new Date().toISOString() }).eq("stripe_customer_id", obj.customer);
  }
  return NextResponse.json({ received: true });
}
