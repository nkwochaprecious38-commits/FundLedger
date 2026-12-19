import Link from "next/link";
import { getCtx } from "@/lib/app";
import { PageHead, Empty } from "@/components/app/PageHead";
import { ActionButton } from "@/components/app/ui";
import { markNotificationsRead } from "../actions";

export default async function Page() {
  const c = await getCtx(); const { data } = await c.sb.from("fl_notifications").select("*").eq("org_id", c.org.id).order("created_at", { ascending: false }).limit(100); const N = data || [];
  return (<>
    <PageHead title="Notifications"><ActionButton run={markNotificationsRead}>Mark all read</ActionButton></PageHead>
    {!N.length ? <Empty title="You're all caught up" text="Categorization results, closes and plan changes will show up here." /> : <div className="card divide-y divide-line">{N.map((x) => <div key={x.id} className="flex gap-3 px-5 py-4"><i className={`mt-2 h-2 w-2 shrink-0 rounded-full ${x.read ? "bg-line" : "bg-jade-dark"}`} /><div className="flex-1"><b>{x.title}</b><div className="text-[14px] text-champion">{x.body}</div><div className="mt-1 text-[12px] text-hero-grey">{new Date(x.created_at).toLocaleString()}</div></div>{x.href && <Link href={x.href} className="text-[13px] font-semibold text-sapphire">Open</Link>}</div>)}</div>}
  </>);
}
