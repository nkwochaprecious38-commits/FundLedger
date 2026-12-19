import { NextResponse } from "next/server";
import { z } from "zod";
import { createClient } from "@supabase/supabase-js";

const schema = z.object({ name: z.string().min(1).max(120), email: z.string().email().max(200), company: z.string().max(200).optional(), size: z.string().max(50).optional(), message: z.string().max(4000).optional(), topic: z.string().max(40).optional() });

export async function POST(req: Request) {
  const parsed = schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please check your details and try again." }, { status: 400 });
  const sb = createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, { auth: { persistSession: false } });
  const { error } = await sb.from("fl_demo_requests").insert(parsed.data);
  if (error) {
    console.error("demo_requests insert failed", error.message);
    return NextResponse.json({ error: "We couldn't save your request right now. Please email hello@fundledger.app." }, { status: 503 });
  }
  return NextResponse.json({ ok: true });
}
