"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

export function LoginForm() {
  const r = useRouter(); const sp = useSearchParams();
  const [err, setErr] = useState(sp.get("error") === "link" ? "That link has expired. Request a new one." : ""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const f = new FormData(e.currentTarget);
    const { error } = await supabaseBrowser().auth.signInWithPassword({ email: String(f.get("email")), password: String(f.get("password")) });
    if (error) { setErr(error.message); setBusy(false); return; }
    r.replace(sp.get("next") || "/app"); r.refresh();
  }
  return (<>
    <h1 className="h-md !text-[34px]">Welcome back</h1><p className="mt-2 text-champion">Sign in to your FundLedger workspace.</p>
    <form onSubmit={submit} className="mt-8 space-y-4">
      <div><label className="label" htmlFor="email">Work email</label><input id="email" name="email" type="email" required autoComplete="email" className="input" /></div>
      <div><div className="flex justify-between"><label className="label" htmlFor="password">Password</label><Link href="/forgot-password" className="text-[13px] font-semibold text-sapphire">Forgot?</Link></div><input id="password" name="password" type="password" required autoComplete="current-password" className="input" /></div>
      {err && <p role="alert" className="rounded-lg bg-[#fdecea] px-3 py-2 text-[14px] text-[#b3261e]">{err}</p>}
      <button disabled={busy} className="btn btn-primary w-full">{busy ? "Signing in…" : "Sign in"}</button>
    </form>
    <p className="mt-6 text-center text-[14px] text-champion">New to FundLedger? <Link href="/signup" className="font-semibold text-sapphire">Create an account</Link></p>
  </>);
}
