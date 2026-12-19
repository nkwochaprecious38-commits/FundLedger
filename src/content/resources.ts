export type Post = { slug: string; title: string; tag: string; date: string; read: string; excerpt: string; body: [string, string][] };
export const POSTS: Post[] = [
  { slug: "what-is-ai-accounting", title: "What is AI accounting? A complete guide for founders", tag: "Bookkeeping & Accounting", date: "2026-11-18", read: "7 min", excerpt: "AI accounting goes beyond autocomplete. Here's what agents actually do, where they fail and how to evaluate them.", body: [
    ["From software you operate to agents that operate", "Traditional accounting software records what you tell it. AI accounting software acts: it reads a bank line, decides what it was for, explains why, and posts the entry when it is confident enough."],
    ["What an AI accountant does", "Categorizes transactions, matches receipts to charges, reconciles accounts, drafts accruals and deferred-revenue schedules, and prepares the month-end close. The best implementations keep a full audit trail of every decision."],
    ["Where AI should not be trusted", "Arithmetic and matching must be deterministic. A language model should never be the thing that decides whether a bank balance ties out. Use AI for judgement under ambiguity and code for sums."],
    ["How to evaluate a tool", "Ask: What happens below the confidence bar? Can I see the reasoning? Does a correction become a rule? Are calculations done in code? Where is my data stored?"],
  ] },
  { slug: "month-end-close-automation", title: "Month-end close automation: what to automate first", tag: "Bookkeeping & Accounting", date: "2026-11-04", read: "6 min", excerpt: "A practical order of operations for shrinking your close from weeks to days.", body: [
    ["Start with transactions", "Uncategorized transactions are the biggest source of close delay. Rules plus AI categorization removes most of the manual work."],
    ["Then receipts", "Missing receipts surface at the worst moment. Match them continuously instead of in a month-end scramble."],
    ["Reconciliation last, but daily", "Reconcile as you go so each month starts from a known-good balance."],
    ["Finish with review", "Humans should spend their time on flagged items, flux analysis and sign-off, not data entry."],
  ] },
  { slug: "how-much-does-a-fractional-cfo-cost", title: "How much does a fractional CFO cost?", tag: "Fractional CFO", date: "2026-10-21", read: "5 min", excerpt: "Typical engagement models and what drives the price up or down.", body: [
    ["Pricing models", "Most fractional CFOs charge a monthly retainer, an hourly rate, or a project fee. Retainers are most common for ongoing board and investor work."],
    ["What changes the price", "Company complexity, number of entities, fundraising activity and how clean the books are when the CFO arrives."],
    ["Why clean books matter", "A CFO working on reconciled books spends hours on strategy. A CFO working on messy books spends them on cleanup, at CFO rates."],
  ] },
  { slug: "business-tax-planning-strategies", title: "Business tax planning strategies for startups", tag: "Business Taxes", date: "2026-10-08", read: "6 min", excerpt: "Credits, deductions and timing decisions worth discussing with your tax professional.", body: [
    ["Track qualifying R&D spend early", "Engineer payroll, contractors and cloud costs may qualify. Categorize them consistently from day one."],
    ["Plan estimated payments", "Underpayment penalties are avoidable with a quarterly calendar."],
    ["Keep receipts attached", "Documentation is what turns a deduction into a defensible deduction."],
    ["Talk to a professional", "This article is general information, not tax advice."],
  ] },
  { slug: "financial-reporting-automation-strategies", title: "10 AI financial reporting automation strategies", tag: "Bookkeeping & Accounting", date: "2026-09-25", read: "8 min", excerpt: "Ten ways to turn closed books into board-ready reporting automatically.", body: [
    ["1–3: Standardize the inputs", "A fixed chart of categories, saved rules and a locked close make every report comparable month to month."],
    ["4–6: Automate the statements", "Generate P&L, cash flow and balance summaries directly from the ledger."],
    ["7–10: Add narrative", "Variance explanations, runway scenarios and written commentary turn numbers into decisions."],
  ] },
  { slug: "accounts-payable-software-for-startups", title: "Choosing accounts payable software for startups", tag: "Accounts Payable", date: "2026-09-10", read: "5 min", excerpt: "What to look for in AP tooling when you have five vendors or five hundred.", body: [
    ["Capture without re-keying", "Invoice details should be extracted once and reused everywhere."],
    ["Approvals that match how you work", "Simple states with a clear owner beat complex workflows nobody uses."],
    ["Duplicate protection", "The cheapest bill to pay is the one you don't pay twice."],
  ] },
];
export const CASES = [
  { slug: "northbeam-labs", co: "Northbeam Labs", big: "53 hrs", head: "How an all-in-one finance workspace saved 53 hours per month", who: "CEO & Co-founder", body: ["Northbeam was juggling spreadsheets, an outside bookkeeper and three disconnected tools.", "After moving to FundLedger, categorization and receipt matching ran daily and the close dropped to a Day 3 review.", "The founder reclaimed about 53 hours a month, mostly previously spent chasing receipts and rebuilding reports."] },
  { slug: "harbor-analytics", co: "Harbor Analytics", big: "$20M", head: "Consolidating finance tools ahead of a Series A", who: "Finance Lead", body: ["Harbor needed investor-ready numbers fast.", "A single ledger, monthly sign-off and board reports built from closed books gave diligence teams what they asked for.", "The company went on to close its Series A."] },
  { slug: "wayfinder-maps", co: "Wayfinder Maps", big: "$60K", head: "Collecting R&D tax credits with under an hour of founder time", who: "Co-founder & CEO", body: ["Wayfinder's engineering payroll and cloud spend were already categorized consistently.", "That made credit documentation straightforward and cut filing effort dramatically."] },
  { slug: "emberline", co: "Emberline", big: "$1.25M", head: "Raising a seed round with real-time investor reporting", who: "CEO", body: ["Emberline's investors wanted monthly numbers they could trust.", "Forecasts and reports built on reconciled books shortened the fundraising process."] },
];
export const UPDATES = [
  ["2026-12-01", "AI CFO answers with visible steps", "Every AI CFO answer now lists the data it pulled and the calculation it ran."], ["2026-11-15", "Saved rules from review", "Approving a flagged transaction can now create a rule in the same click."],
  ["2026-11-02", "Receipt matching", "Upload receipts and let FundLedger extract and match them to charges."], ["2026-10-18", "Reconciliation sign-off", "Accounts reconcile only when the difference is exactly $0.00."],
  ["2026-10-01", "Bills & reimbursements", "Approval workflows for payables and employee claims."], ["2026-09-12", "Usage and credits", "A usage page shows AI credits used against your plan."],
] as const;
export const LEGAL: Record<string, { title: string; body: [string, string][] }> = {
  "terms-of-service": { title: "Terms of Service", body: [["1. Agreement", "By creating an account or using FundLedger you agree to these terms. If you use FundLedger on behalf of a company, you confirm you may bind it."], ["2. The service", "FundLedger provides AI-assisted bookkeeping and reporting software. Output is generated automatically and may contain errors; you are responsible for reviewing it before relying on it."], ["3. Not professional advice", "FundLedger does not provide legal, tax or investment advice. Consult a qualified professional for those decisions."], ["4. Subscriptions", "Paid plans are billed monthly through Stripe. Plans activate when payment is confirmed and renew until cancelled."], ["5. Your data", "You own your data. You grant FundLedger the rights needed to host and process it to provide the service."], ["6. Acceptable use", "Don't misuse the service, attempt to access other organizations' data, or use it unlawfully."], ["7. Liability", "To the maximum extent permitted by law, FundLedger is provided as is and its liability is limited to fees paid in the prior 12 months."], ["8. Changes", "We may update these terms and will notify you of material changes."]] },
  "privacy-policy": { title: "Privacy Policy", body: [["What we collect", "Account details (name, email), company information, the financial data you upload or enter, and basic usage and device data."], ["How we use it", "To provide and improve FundLedger, process AI requests you initiate, bill you, and keep the service secure."], ["AI processing", "When you use AI features, the minimum data needed for the request is sent to our AI provider from our servers."], ["Sharing", "We share data with service providers (hosting, authentication, payments, AI) under agreements that limit their use. We do not sell personal data."], ["Retention and deletion", "We retain data while your account is active. You can request export or deletion by emailing hello@fundledger.app."], ["Your rights", "Depending on where you live you may have rights to access, correct, delete or port your data."], ["Contact", "hello@fundledger.app"]] },
  "general-disclosure": { title: "General Disclosure", body: [["Not a bank", "FundLedger is a software company and is not a bank, broker or financial adviser. We do not hold deposits or move customer funds."], ["AI output", "AI-generated categorizations, extractions and answers can be wrong. Verify important figures with a qualified accountant."], ["Reports", "Reports are management information, not audited or reviewed financial statements."], ["Third-party services", "Payments are processed by Stripe. Authentication and data hosting are provided by Supabase."]] },
};
