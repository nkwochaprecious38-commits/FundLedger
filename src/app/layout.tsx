import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: { default: "FundLedger: AI Bookkeeping & AI Accounting, done for you", template: "%s | FundLedger" },
  description: "FundLedger pairs an AI Accountant and an AI CFO with expert review so your books close every month and every finance question gets an answer.",
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body>{children}</body></html>);
}
