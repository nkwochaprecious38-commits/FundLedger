import { Hero } from "@/components/home/Hero";
import { Stats, Scrub, WhatIs } from "@/components/home/Home1";
import { AccountantSection } from "@/components/home/AccountantSection";
import { ExpertsSection } from "@/components/home/ExpertsSection";
import { CfoSection } from "@/components/home/CfoSection";
import { Compare, WhoFor, Results, SecuritySection, FaqSection, FinalCta, ActRail } from "@/components/home/Home2";

export default function Home() {
  return (
    <>
      <Hero /><Stats /><Scrub /><WhatIs />
      <AccountantSection /><ExpertsSection /><CfoSection />
      <Compare /><WhoFor /><Results /><SecuritySection /><FaqSection /><FinalCta />
      <ActRail />
    </>
  );
}
