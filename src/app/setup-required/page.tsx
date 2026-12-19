import Link from "next/link";
import { redirect } from "next/navigation";
import { supabaseServer } from "@/lib/supabase/server";
import { Logo } from "@/components/Logo";
import { SignOutButton } from "./SignOutButton";

export const dynamic = "force-dynamic";
export const metadata = { title: "Workspace setup required", robots: { index: false } };

export default async function Page() {
  const sb = await supabaseServer(); const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const { data: mem } = await sb.from("fl_organization_members").select("org_id").eq("user_id", user.id).limit(1).maybeSingle();
  if (mem) redirect("/app");
  return (
    <div className="mx-auto flex min-h-screen max-w-[640px] flex-col justify-center px-6 py-16">
      <Link href="/"><Logo size={26} /></Link>
      <h1 className="h-md mt-10 !text-[32px]">Your workspace isn't ready yet</h1>
      <p className="mt-3 text-champion">You're signed in as <b>{user.email}</b>, but the FundLedger database schema hasn't been installed on this Supabase project (or your account was created before it was).</p>
      <ol className="mt-6 list-decimal space-y-2 pl-5 text-[15px] text-champion">
        <li>Open your Supabase project → <b>SQL Editor</b> → <b>New query</b>.</li>
        <li>Paste the contents of <code className="rounded bg-mist px-1.5 py-0.5">supabase/migrations/0001_fundledger_schema.sql</code> and press <b>Run</b>. It also creates a workspace for any existing user.</li>
        <li>Come back and refresh this page.</li>
      </ol>
      <div className="mt-8 flex gap-3"><Link href="/setup-required" className="btn btn-primary">I've run it, refresh</Link><SignOutButton /></div>
    </div>
  );
}
