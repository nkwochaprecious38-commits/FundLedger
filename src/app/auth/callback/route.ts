import { NextResponse } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
// Exchanges the emailed recovery/confirmation code for a session, then redirects.
export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const next = url.searchParams.get("next") || "/app";
  if (code) { const sb = await supabaseServer(); const { error } = await sb.auth.exchangeCodeForSession(code); if (error) return NextResponse.redirect(new URL("/login?error=link", url.origin)); }
  return NextResponse.redirect(new URL(next.startsWith("/") ? next : "/app", url.origin));
}
