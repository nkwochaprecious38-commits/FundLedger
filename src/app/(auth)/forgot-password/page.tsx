"use client";
import Link from "next/link";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function Page() {
  const [sent, setSent] = useState(false); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const email = String(new FormData(e.currentTarget).get("email"));
    const { error } = await supabaseBrowser().auth.resetPasswordForEmail(email, { redirectTo: `${location.origin}/auth/callback?next=/reset-password` });
    setBusy(false); if (error) setErr(error.message); else setSent(true);
  }
  if (sent) return <><h1 className="h-md !text-[34px]">Check your email</h1><p className="mt-3 text-champion">If an account exists for that address, a reset link is on its way.</p><Link href="/login" className="btn btn-primary mt-8">Back to sign in</Link></>;
  return (<><h1 className="h-md !text-[34px]">Reset your password</h1><p className="mt-2 text-champion">Enter your email and we'll send a reset link.</p>
    <form onSubmit={submit} className="mt-8 space-y-4"><div><label className="label" htmlFor="email">Work email</label><input id="email" name="email" type="email" required className="input" /></div>
      {err && <p role="alert" className="rounded-lg bg-[#fdecea] px-3 py-2 text-[14px] text-[#b3261e]">{err}</p>}<button disabled={busy} className="btn btn-primary w-full">{busy ? "Sending…" : "Send reset link"}</button></form>
    <p className="mt-6 text-center text-[14px]"><Link href="/login" className="font-semibold text-sapphire">Back to sign in</Link></p></>);
}
