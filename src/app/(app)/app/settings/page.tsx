import { getCtx } from "@/lib/app";
import { PageHead } from "@/components/app/PageHead";
import { ActionForm, Badge } from "@/components/app/ui";
import { changePassword, updateProfile } from "../actions";

export default async function Page() {
  const c = await getCtx(); const { data: members } = await c.sb.from("fl_organization_members").select("user_id,role").eq("org_id", c.org.id);
  return (<>
    <PageHead title="Settings" sub="Your profile, workspace and security." />
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="card p-6"><b className="text-[17px]">Profile &amp; workspace</b>
        <ActionForm action={updateProfile} className="mt-4 space-y-4"><div><label className="label">Your name</label><input name="name" defaultValue={c.name} required className="input" /></div><div><label className="label">Company</label><input name="org" defaultValue={c.org.name} required className="input" /></div><div><label className="label">Email</label><input value={c.user.email || ""} disabled className="input bg-mist" /></div></ActionForm></div>
      <div className="card p-6"><b className="text-[17px]">Change password</b>
        <ActionForm action={changePassword} submit="Update password" className="mt-4 space-y-4"><div><label className="label">New password</label><input name="password" type="password" minLength={8} required autoComplete="new-password" className="input" /></div></ActionForm></div>
      <div className="card p-6 lg:col-span-2"><b className="text-[17px]">Team</b><p className="mt-1 text-[13px] text-hero-grey">{(members || []).length} of {c.limits.seats} seats used on the {c.limits.name} plan. Inviting teammates by email isn't available yet.</p>
        <ul className="mt-4 divide-y divide-line text-[14px]">{(members || []).map((m) => <li key={m.user_id} className="flex items-center justify-between py-3"><span>{m.user_id === c.user.id ? `${c.name} (you)` : m.user_id.slice(0, 8)}</span><Badge tone="blue">{m.role}</Badge></li>)}</ul></div>
    </div>
  </>);
}
