"use client";
import { useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";

function Form() {
  const sp = useSearchParams();
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("sending");
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    try {
      const r = await fetch("/api/demo", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(f) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error || "Something went wrong");
      setState("done");
    } catch (err) { setMsg((err as Error).message); setState("error"); }
  }
  if (state === "done") return <div className="card self-start p-10 text-onyx"><h2 className="h-md">Thank you!</h2><p className="mt-3 text-champion">Your request has been received. We'll email you within one business day to schedule your demo.</p></div>;
  return (
    <form onSubmit={submit} className="card space-y-4 self-start p-8 text-onyx">
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label">Full name</label><input name="name" required className="input" /></div><div><label className="label">Work email</label><input name="email" type="email" required defaultValue={sp.get("email") || ""} className="input" /></div></div>
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label">Company</label><input name="company" className="input" /></div><div><label className="label">Monthly expenses</label><select name="size" className="input"><option>Under $50K</option><option>$50K–$250K</option><option>$250K–$1M</option><option>Over $1M</option></select></div></div>
      <div><label className="label">What would you like to see?</label><textarea name="message" rows={4} className="input" defaultValue={sp.get("topic") === "affiliate" ? "I'm interested in the affiliate program." : ""} /></div>
      <input type="hidden" name="topic" value={sp.get("topic") || "demo"} />
      {state === "error" && <p role="alert" className="text-[14px] text-[#c0392b]">{msg}</p>}
      <button disabled={state === "sending"} className="btn btn-primary w-full">{state === "sending" ? "Sending…" : "Schedule a Demo"}</button>
      <p className="text-center text-[12px] text-hero-grey">30 minutes · No commitment</p>
    </form>
  );
}
export function DemoForm() { return <Suspense fallback={null}><Form /></Suspense>; }
