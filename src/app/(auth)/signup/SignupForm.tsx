"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

export function SignupForm() {
  const r = useRouter(); const sp = useSearchParams(); const plan = sp.get("plan");
  const [err, setErr] = useState(""); const [busy, setBusy] = useState(false); const [sent, setSent] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const f = new FormData(e.currentTarget);
    const { data, error } = await supabaseBrowser().auth.signUp({
      email: String(f.get("email")), password: String(f.get("password")),
      options: { data: { app: "fundledger", full_name: String(f.get("name")), company_name: String(f.get("company")) }, emailRedirectTo: `${location.origin}/auth/callback` },
    });
    if (error) { setErr(error.message); setBusy(false); return; }
    if (!data.session) { setSent(true); setBusy(false); return; } // email confirmation is enabled on the project
    r.replace(plan ? `/app/billing?plan=${plan}` : "/app"); r.refresh();
  }
  if (sent) return <><h1 className="h-md !text-[34px]">Check your email</h1><p className="mt-3 text-champion">We sent a confirmation link. Open it to finish creating your workspace, then sign in.</p><Link href="/login" className="btn btn-primary mt-8">Go to sign in</Link></>;
  return (<>
    <h1 className="h-md !text-[34px]">Create your workspace</h1><p className="mt-2 text-champion">Start with a trial: 25 AI credits and 100 transactions, no card needed.{plan && <> You'll pick the <b className="capitalize">{plan}</b> plan next.</>}</p>
    <form onSubmit={submit} className="mt-8 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label" htmlFor="name">Your name</label><input id="name" name="name" required className="input" autoComplete="name" /></div><div><label className="label" htmlFor="company">Company</label><input id="company" name="company" required className="input" autoComplete="organization" /></div></div>
      <div><label className="label" htmlFor="email">Work email</label><input id="email" name="email" type="email" required autoComplete="email" className="input" /></div>
      <div><label className="label" htmlFor="password">Password</label><input id="password" name="password" type="password" required minLength={8} autoComplete="new-password" className="input" /><p className="mt-1 text-[12px] text-hero-grey">At least 8 characters.</p></div>
      {err && <p role="alert" className="rounded-lg bg-[#fdecea] px-3 py-2 text-[14px] text-[#b3261e]">{err}</p>}
      <button disabled={busy} className="btn btn-primary w-full">{busy ? "Creating…" : "Create account"}</button>
      <p className="text-[12px] text-hero-grey">By continuing you agree to the <Link href="/legal/terms-of-service" className="underline">Terms</Link> and <Link href="/legal/privacy-policy" className="underline">Privacy Policy</Link>.</p>
    </form>
    <p className="mt-6 text-center text-[14px] text-champion">Already have an account? <Link href="/login" className="font-semibold text-sapphire">Sign in</Link></p>
  </>);
}
