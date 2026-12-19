export type PlanId = "starter" | "growth" | "scale";
export const PLANS: { id: PlanId; name: string; price: number; tagline: string; credits: number; txnLimit: number | null; seats: number; link: string; features: string[]; popular?: boolean }[] = [
  { id: "starter", name: "Starter", price: 47, tagline: "For pre-revenue companies and solo founders.", credits: 150, txnLimit: 500, seats: 2, link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER || "", features: ["AI categorization with confidence scores", "Receipt upload and matching", "Reconciliation for up to 3 accounts", "Bills and reimbursements", "AI CFO: runway, burn and spend", "150 AI credits per month", "500 transactions per month", "2 team seats"] },
  { id: "growth", name: "Growth", price: 57, tagline: "For revenue-generating teams that close monthly.", credits: 600, txnLimit: 2500, seats: 5, link: process.env.NEXT_PUBLIC_STRIPE_LINK_GROWTH || "", popular: true, features: ["Everything in Starter", "Unlimited reconciliation accounts", "Reports: P&L, cash flow and forecast", "Saved categorization rules", "Priority review queue", "600 AI credits per month", "2,500 transactions per month", "5 team seats"] },
  { id: "scale", name: "Scale", price: 97, tagline: "For multi-entity and high-volume finance teams.", credits: 2500, txnLimit: null, seats: 20, link: process.env.NEXT_PUBLIC_STRIPE_LINK_SCALE || "", features: ["Everything in Growth", "Unlimited transactions", "Board-ready report exports", "Audit log and period locks", "Dedicated onboarding", "2,500 AI credits per month", "20 team seats"] },
];
export const TRIAL = { credits: 25, txnLimit: 100, seats: 1 };
export const CREDIT_COST = { categorize: 1, receipt: 2, cfo: 3 } as const;
export const planById = (id?: string | null) => PLANS.find((p) => p.id === id);
