"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Bell, CreditCard, FileText, Home, Landmark, LayoutList, LineChart, LogOut, Menu, Receipt, Settings, Sparkles, TrendingUp, UserCog, Wallet, X, CheckSquare, Inbox } from "lucide-react";
import { Logo } from "../Logo";
import { supabaseBrowser } from "@/lib/supabase/client";

const GROUPS: { h?: string; items: [string, string, React.ElementType][] }[] = [
  { items: [["Home", "/app", Home]] },
  { h: "Your AI agents", items: [["AI CFO", "/app/cfo", Sparkles], ["AI Close", "/app/close", CheckSquare], ["Transactions", "/app/transactions", LayoutList], ["Review queue", "/app/review", Inbox], ["Receipts", "/app/receipts", Receipt], ["Reconciliations", "/app/reconciliations", Landmark]] },
  { h: "Finance", items: [["Reports", "/app/reports", FileText], ["Forecast", "/app/forecast", TrendingUp]] },
  { h: "Accounts payable", items: [["Bills", "/app/bills", Wallet], ["Reimbursements", "/app/reimbursements", UserCog]] },
  { h: "Account", items: [["Notifications", "/app/notifications", Bell], ["Billing & usage", "/app/billing", CreditCard], ["Settings", "/app/settings", Settings]] },
];

export function Sidebar({ org, plan, unread, creditsLeft, creditsTotal }: { org: string; plan: string; unread: number; creditsLeft: number; creditsTotal: number }) {
  const path = usePathname(); const [open, setOpen] = useState(false);
  const nav = (
    <div className="flex h-full flex-col">
      <div className="px-5 pt-5"><Link href="/app"><Logo size={22} /></Link><div className="mt-1 truncate text-[12px] text-hero-grey">{org}</div></div>
      <nav className="mt-4 flex-1 overflow-y-auto px-3 pb-4" aria-label="App">
        {GROUPS.map((g, i) => (
          <div key={i} className="mb-2">{g.h && <div className="px-3 pb-1 pt-3 text-[11px] text-hero-grey">{g.h}</div>}
            {g.items.map(([l, h, I]) => { const on = h === "/app" ? path === "/app" : path.startsWith(h); return (
              <Link key={h} href={h} onClick={() => setOpen(false)} className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-[14px] ${on ? "bg-jade-light/70 font-semibold text-onyx" : "text-champion hover:bg-mist"}`}><I size={16} strokeWidth={1.7} className={l === "AI CFO" ? "text-[#b85ed7]" : ""} />{l}{l === "Notifications" && unread > 0 && <span className="ml-auto rounded-full bg-onyx px-1.5 text-[10px] font-bold text-white">{unread}</span>}</Link>); })}
          </div>))}
      </nav>
      <div className="border-t border-line p-4"><div className="flex items-center justify-between text-[12px]"><b>{plan}</b><span className="text-hero-grey">{creditsLeft}/{creditsTotal} credits</span></div>
        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line"><div className="h-full bg-jade-dark" style={{ width: Math.min(100, (creditsLeft / Math.max(1, creditsTotal)) * 100) + "%" }} /></div>
        <button onClick={async () => { await supabaseBrowser().auth.signOut(); window.location.href = "/"; }} className="mt-4 flex items-center gap-2 text-[13px] text-champion hover:text-onyx"><LogOut size={15} />Sign out</button></div>
    </div>
  );
  return (<>
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[240px] border-r border-line bg-[#fcfdfd] lg:block">{nav}</aside>
    <div className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-line bg-white px-4 lg:hidden"><Link href="/app"><Logo size={20} /></Link><button aria-label="Menu" onClick={() => setOpen(true)}><Menu /></button></div>
    {open && <div className="fixed inset-0 z-50 lg:hidden"><div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} /><div className="absolute inset-y-0 left-0 w-[280px] bg-white shadow-2xl"><button aria-label="Close" className="absolute right-3 top-4" onClick={() => setOpen(false)}><X size={20} /></button>{nav}</div></div>}
  </>);
}
