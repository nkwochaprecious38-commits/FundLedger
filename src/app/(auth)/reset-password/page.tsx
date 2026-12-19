"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function Page() {
  const r = useRouter(); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr("");
    const pw = String(new FormData(e.currentTarget).get("password"));
    const { error } = await supabaseBrowser().auth.updateUser({ password: pw });
    if (error) { setErr(error.message); setBusy(false); return; }
    r.replace("/app"); r.refresh();
  }
  return (<><h1 className="h-md !text-[34px]">Choose a new password</h1><p className="mt-2 text-champion">Use at least 8 characters.</p>
    <form onSubmit={submit} className="mt-8 space-y-4"><div><label className="label" htmlFor="password">New password</label><input id="password" name="password" type="password" minLength={8} required autoComplete="new-password" className="input" /></div>
      {err && <p role="alert" className="rounded-lg bg-[#fdecea] px-3 py-2 text-[14px] text-[#b3261e]">{err}</p>}<button disabled={busy} className="btn btn-primary w-full">{busy ? "Saving…" : "Update password"}</button></form></>);
}
