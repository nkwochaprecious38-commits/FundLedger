import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (<><Header /><main className="pt-0">{children}</main><Footer /><Reveal /></>);
}
