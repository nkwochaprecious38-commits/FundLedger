import Link from "next/link";
import { Shell } from "@/components/Shell";
export const metadata = { title: "Events" };
export default function Page() {
  return (<Shell eyebrow="Events" title="Connect with us, face-to-face and online." sub="We host recurring product walkthroughs and finance workshops. Dates are shared with subscribers first.">
    <div className="grid gap-5 md:grid-cols-3">{[["Demo Days", "A monthly live walkthrough of the AI close, with Q&A."], ["Founder finance workshops", "Runway, fundraising metrics and board reporting, hands-on."], ["Accounting firm roundtables", "How firms use AI to review more client books."]].map(([t, d]) => <div key={t} className="reveal card p-7"><h3 className="text-[20px] font-semibold">{t}</h3><p className="mt-2 text-champion">{d}</p><Link href="/demo/request?topic=events" className="mt-5 inline-block font-semibold text-sapphire">Get notified →</Link></div>)}</div>
  </Shell>);
}
