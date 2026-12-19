import type { PageContent, Section } from "./types";

const stats = (...i: [string, string][]): Section => ({ kind: "stats", items: i });
const faq = (...i: [string, string][]): Section => ({ kind: "faq", items: i });
const REL_AGENTS: [string, string][] = [["AI Accountant Agent", "/ai-accountant-agent"], ["AI CFO Agent", "/ai-cfo-agent"], ["AI Month-end Close", "/ai-accountant-agent/month-end-close"], ["Pricing", "/pricing"]];

export const PRODUCT_PAGES: PageContent[] = [
  {
    slug: "ai-accountant-agent", meta: "AI Accountant Agent", eyebrow: "AI Accountant Agent", h1: "An AI accountant that does the work,", accent: "every single day.",
    sub: "Entries, reconciliations, receipt matching and accuracy checks, handled as transactions land. Anything the AI isn't sure about goes to a reviewer instead of becoming a guess.", heroMock: "transactions",
    sections: [
      stats(["Daily", "books kept current, not weeks after month-end"], ["90%+", "confidence needed before an entry posts on its own"], ["100%", "of decisions saved with their reasoning"], ["0", "invented numbers: reconciliation maths is deterministic"]),
      { kind: "features", eyebrow: "What it does", title: "The work of a bookkeeping team, done as the data arrives.", cols: 3, items: [
        ["Categorizes every transaction", "Reads vendor, memo, amount and history, applies your saved rules first and asks the AI only for what the rules don't cover."],
        ["Matches receipts to charges", "Extracts vendor, date and total from receipts and ties each one to the right transaction by amount and date."],
        ["Reconciles accounts", "Compares statement and ledger balances, matches lines and shows the exact difference, down to the cent."],
        ["Posts accruals and deferred revenue", "Starts revenue schedules from invoices and keeps recognition on time every month."],
        ["Flags what it can't decide", "Below the confidence bar, the item lands in the review queue with the reasoning attached."],
        ["Learns from every correction", "Each reviewer decision becomes a rule, so the same vendor posts cleanly next time."],
      ] },
      { kind: "split", eyebrow: "Transactions", title: "Categorized the moment they land.", text: "Every new line is coded with a category, a confidence score and a written reason. High-confidence items post. The rest wait for a person.", points: ["Rules run before the model, so repeat vendors are instant and free", "Confidence and reasoning stored on every line", "Bulk approve, override or create a rule in one click"], mock: "transactions" },
      { kind: "split", eyebrow: "Reconciliation", title: "Every account, matched to the bank.", text: "Statement balance against ledger balance, line by line. When the difference is zero the account closes; when it isn't, you see exactly which lines don't match.", points: ["Matching is deterministic, not generated", "Unmatched lines surfaced with suggested matches", "One-click sign-off when the difference is $0.00"], mock: "reconcile", flip: true, tone: "mint" },
      { kind: "steps", eyebrow: "How it works", title: "From raw feed to closed month in four moves.", steps: [["Ingest", "Import a CSV or add transactions and receipts as they happen."], ["Code", "Rules and AI assign categories with confidence scores."], ["Review", "Low-confidence items go to the queue for a reviewer."], ["Close", "Reconcile accounts and mark the month closed."]] },
      faq(["Does the AI post entries without review?", "Only above the confidence bar (90% by default). Everything below is held for review."], ["Can I see why the AI chose a category?", "Yes. Every categorization stores its reasoning, confidence and the rule or model that produced it."], ["What happens when I correct the AI?", "Your correction is saved as a rule for that vendor, so the same transaction is handled automatically next time."]),
    ], related: REL_AGENTS,
  },
  {
    slug: "ai-accountant-agent/month-end-close", meta: "AI Month-end Close", eyebrow: "AI Month-end Close", h1: "Close your books faster,", accent: "a little every day.",
    sub: "The close stops being a month-end scramble. Transactions, receipts and reconciliations are worked daily, so day one of the close is mostly sign-off.", heroMock: "close",
    sections: [
      stats(["Day 3", "typical close date once daily bookkeeping is running"], ["3", "workstreams: transactions, receipts, reconciliations"], ["1", "controller sign-off per month"], ["Audit", "trail on every entry"]),
      { kind: "split", eyebrow: "Close checklist", title: "A live checklist that fills itself in.", text: "Each close task shows who did it, the AI or a person, and when. You see exactly what's left, and nothing slips through to next month.", points: ["Progress by AI vs by reviewer", "Reconciled accounts counted automatically", "Locked periods once signed off"], mock: "close" },
      { kind: "features", title: "Everything a controller checks, already prepared.", cols: 3, items: [["Transactions", "All lines coded or queued, with the count of items still waiting."], ["Reconciliations", "Every bank and card account compared, with differences explained."], ["Receipts", "Charges missing a receipt listed so they can be chased before close."], ["Accruals & deferrals", "Schedules posted and reversed on time."], ["Flux analysis", "Month-over-month changes explained in plain language."], ["Sign-off", "A named reviewer closes the period and the books lock."]] },
      faq(["What does 'closed' mean in FundLedger?", "All transactions are categorized, every account is reconciled to a $0.00 difference and a reviewer has signed off. Closed months are used by the AI CFO for reporting."], ["Can I reopen a month?", "Yes. Reopening is logged so the audit trail stays intact."]),
    ], related: [["Transactions", "/ai-accountant-agent/month-end-close/transactions"], ["Reconciliation", "/ai-accountant-agent/month-end-close/reconciliation"], ["Receipts", "/ai-accountant-agent/month-end-close/receipts"], ["AI CFO Agent", "/ai-cfo-agent"]],
  },
  {
    slug: "ai-accountant-agent/month-end-close/transactions", meta: "AI Transaction Categorization", eyebrow: "Month-end close · Transactions", h1: "Every transaction", accent: "categorized the moment it lands.",
    sub: "Rules first, AI second, a person for anything uncertain. Categories, confidence and reasoning on every line.", heroMock: "transactions",
    sections: [
      { kind: "features", title: "Categorization you can audit.", cols: 3, items: [["Rules before models", "Vendor and keyword rules run first. They're instant, free and fully predictable."], ["Structured AI output", "When rules don't match, the model returns a validated category, confidence and reason."], ["A confidence bar", "At or above 90% the line posts. Below it, the line waits in review."], ["One-click overrides", "Change a category and save it as a rule in the same click."], ["Bulk actions", "Approve, recode or re-run categorization across many lines."], ["Full history", "See who or what coded each line, and when it changed."]] },
      { kind: "split", title: "Low-confidence items go to a person, not a guess.", text: "The review queue shows the vendor, amount, the AI's best two guesses and its reasoning, so a reviewer can decide in seconds.", mock: "comments", flip: true, tone: "mint" },
      faq(["Which categories are used?", "A standard startup chart: Software, Payroll, Rent, Legal & Professional, Travel, Marketing, Revenue and more. You can add rules for your own."], ["Is the AI the only thing deciding?", "No. Saved rules take priority, and nothing below the confidence bar is posted automatically."]),
    ], related: REL_AGENTS,
  },
  {
    slug: "ai-accountant-agent/month-end-close/reconciliation", meta: "AI Reconciliation", eyebrow: "Month-end close · Reconciliation", h1: "Every account,", accent: "matched to the bank.",
    sub: "Statement balance against ledger balance, line by line, with deterministic matching and a clear audit trail.", heroMock: "reconcile",
    sections: [
      { kind: "features", title: "Reconciliation that shows its work.", cols: 3, items: [["Deterministic matching", "Amounts and dates are compared with arithmetic, not language models."], ["Difference to the cent", "See statement, ledger and the exact remaining difference."], ["Unmatched lines surfaced", "Anything that doesn't tie is listed with candidate matches."], ["Multiple accounts", "Operating, payroll, cards and deferred revenue tracked separately."], ["Sign-off", "Mark an account reconciled only when the difference is zero."], ["History", "Every reconciliation is saved with the balances it used."]] },
      { kind: "split", title: "Zero difference, or you see exactly why not.", text: "Enter the statement ending balance, and FundLedger totals the ledger for the period and tells you whether it ties.", points: ["Statement vs ledger on one screen", "Per-account status", "Blocked from sign-off until balanced"], mock: "reconcile" },
      faq(["Does it connect to my bank?", "Bank-feed sync isn't live yet. Import statements as CSV and FundLedger reconciles them against your ledger."]),
    ], related: REL_AGENTS,
  },
  {
    slug: "ai-accountant-agent/month-end-close/receipts", meta: "AI Receipt Matching", eyebrow: "Month-end close · Receipts", h1: "Every receipt,", accent: "matched to its charge.",
    sub: "Upload a receipt and the AI reads the vendor, date and total, then ties it to the right transaction.", heroMock: "receipts",
    sections: [
      { kind: "features", title: "From photo to matched charge.", cols: 3, items: [["Upload anywhere", "Drag in PDFs and images; they're stored privately for your organization."], ["AI extraction", "Vendor, date, total and currency are extracted as validated structured data."], ["Smart matching", "Matches by amount first, then date proximity and vendor similarity."], ["Missing receipt alerts", "Charges without a receipt are listed before you close."], ["Audit-ready storage", "The original file stays attached to the transaction."], ["Manual override", "Match or unmatch by hand when the evidence is ambiguous."]] },
      { kind: "split", title: "Stop chasing receipts at month-end.", text: "Unmatched receipts and receipt-less charges sit side by side, so follow-ups happen while memories are fresh.", mock: "receipts", flip: true, tone: "mint" },
      faq(["What file types work?", "Images and PDFs up to 10 MB."], ["Is extraction guaranteed correct?", "No. Extracted values are shown for confirmation, and matching uses deterministic amount and date checks."]),
    ], related: REL_AGENTS,
  },
  {
    slug: "ai-accountant-agent/accounts-payable", meta: "AI Accounts Payable", eyebrow: "AI Accounts Payable", h1: "Every payable,", accent: "handled automatically.",
    sub: "Capture bills, route them for approval and keep your payables aging accurate without re-keying invoices.", heroMock: "ap",
    sections: [
      { kind: "features", title: "Accounts payable without the inbox archaeology.", cols: 3, items: [["Bill capture", "Add a bill and attach the invoice; details are stored against the vendor."], ["Approvals", "Move bills from open to approved to scheduled to paid with a clear trail."], ["Due-date visibility", "See what's due this week and what's overdue."], ["Vendor history", "Every bill, payment and note per vendor."], ["Aging report", "Current, 1–30, 31–60 and 60+ day buckets."], ["Ledger sync", "Paid bills become categorized ledger transactions."]] },
      { kind: "split", title: "Know what you owe, and when.", text: "The payables view totals open, scheduled and paid bills so cash planning starts from real obligations.", mock: "ap" },
      faq(["Does FundLedger move money?", "Not directly. Marking a bill paid records the payment in your ledger; actual payment rails depend on the processors you connect."]),
    ], related: [["AI Bill Pay", "/product/bill-pay"], ["Reimbursements", "/product/employee-reimbursements"], ["AI Accountant Agent", "/ai-accountant-agent"], ["Pricing", "/pricing"]],
  },
  {
    slug: "ai-cfo-agent", meta: "AI CFO Agent", eyebrow: "AI CFO Agent", h1: "Ask your AI CFO anything.", accent: "Trust the answer.",
    sub: "Runway, burn, spend by vendor, why expenses changed: answered from your closed books, with every step shown.", heroMock: "chat",
    sections: [
      stats(["Seconds", "from question to answer"], ["Closed", "books only: the AI CFO works from reviewed data"], ["Every step", "shown so you can check the work"], ["Exact", "figures calculated in code, then explained by the AI"]),
      { kind: "split", eyebrow: "Ask", title: "A CFO that answers in plain language.", text: "Ask about runway, burn, revenue, top vendors or what changed this month. The AI CFO pulls your data, runs the calculation and writes the answer.", points: ["Numbers computed deterministically from your ledger", "The AI explains; it never invents figures", "Follow-up questions keep their context"], mock: "chat" },
      { kind: "features", title: "Insight on demand, always current.", cols: 3, items: [["Runway & burn", "Cash, average burn and the month cash runs out."], ["Spend analysis", "Top categories and vendors, month over month."], ["Revenue", "Recognized and deferred revenue with movement notes."], ["Variance explanations", "Written explanations of what changed and why."], ["Forecasting", "Straightforward projections from your actual burn."], ["Board-ready reports", "P&L and cash summaries you can share."]] },
      { kind: "split", eyebrow: "Reports", title: "Board-ready reports from closed books.", text: "Generate profit & loss and cash summaries for any closed month, with the AI's written commentary alongside the numbers.", mock: "report", flip: true, tone: "mint" },
      faq(["Can the AI CFO be wrong?", "It can misread a question or summarize poorly, which is why it shows its steps and why the numbers come from deterministic calculations you can verify."], ["Does it use open months?", "Answers are based on your ledger as it stands; closed months are flagged as reviewed."]),
    ], related: [["AI Financial Reporting", "/ai-cfo-agent/financial-reporting"], ["FundLedger MCP", "/product/fundledger-mcp"], ["Fractional CFO", "/service/fractional-cfo-services"], ["Pricing", "/pricing"]],
  },
  {
    slug: "ai-cfo-agent/financial-reporting", meta: "AI Financial Reporting", eyebrow: "AI Financial Reporting", h1: "Every statement,", accent: "always current.",
    sub: "Profit & loss, cash flow and balance summaries generated from your ledger the moment books update.", heroMock: "report",
    sections: [
      { kind: "features", title: "Reports that build themselves.", cols: 3, items: [["Profit & loss", "Revenue, cost of revenue and operating expenses by month."], ["Cash flow", "Inflows, outflows and net burn per period."], ["Balance summary", "Cash and payables positions at period end."], ["Month comparisons", "Side-by-side months with variance highlighted."], ["AI commentary", "Plain-language notes on what moved."], ["Export", "Download CSV for investors and advisors."]] },
      { kind: "split", title: "Investor updates without the spreadsheet weekend.", text: "Pick a month and get the numbers and the narrative in one place.", mock: "report", flip: true },
      faq(["Are these audited financials?", "No. They're management reports generated from your books and should be reviewed by a qualified accountant before external use."]),
    ], related: [["AI CFO Agent", "/ai-cfo-agent"], ["Balance sheet", "/ai-cfo-agent/financial-reporting/balance-sheet"], ["Month-end close", "/ai-accountant-agent/month-end-close"], ["Pricing", "/pricing"]],
  },
  {
    slug: "ai-cfo-agent/financial-reporting/balance-sheet", meta: "AI Balance Sheet", eyebrow: "Financial reporting · Balance sheet", h1: "A balance sheet", accent: "you can actually trust.",
    sub: "Assets, liabilities and equity summarized from reconciled accounts, so the figures tie to the bank.", heroMock: "report",
    sections: [{ kind: "features", title: "Built on reconciled accounts.", cols: 3, items: [["Cash tied to bank", "Cash balances come from reconciled accounts, not estimates."], ["Payables", "Open bills roll into liabilities automatically."], ["Deferred revenue", "Unrecognized revenue held as a liability until earned."]] }, faq(["Is the balance sheet complete?", "FundLedger's summary covers cash, payables and deferred revenue from your ledger. Full GAAP statements require your accountant's review."])],
    related: [["AI Financial Reporting", "/ai-cfo-agent/financial-reporting"], ["AI CFO Agent", "/ai-cfo-agent"], ["Reconciliation", "/ai-accountant-agent/month-end-close/reconciliation"], ["Pricing", "/pricing"]],
  },
  {
    slug: "product/ai-bookkeeping", meta: "AI Bookkeeping", eyebrow: "AI Bookkeeping", h1: "Your books, automated", accent: "and always accurate.",
    sub: "Daily bookkeeping that categorizes, matches and reconciles for you, with people reviewing the hard calls.", heroMock: "transactions",
    sections: [
      stats(["Daily", "bookkeeping, not catch-up"], ["70+ hrs", "typical monthly time saved"], ["1 click", "to approve or override"], ["24/7", "AI coverage on every new transaction"]),
      { kind: "features", title: "Everything bookkeeping needs, in one place.", cols: 3, items: [["Transactions", "Imported, categorized and reviewed."], ["Receipts", "Captured and matched."], ["Reconciliations", "Account by account."], ["Bills", "Approved and tracked."], ["Reimbursements", "Submitted and approved."], ["Reports", "P&L and cash, always current."]] },
      { kind: "steps", title: "Set up in an afternoon.", steps: [["Create your workspace", "Sign up and name your company."], ["Bring in data", "Load the sample company or import CSV."], ["Let the AI work", "Run categorization and review the queue."], ["Close the month", "Reconcile and sign off."]] },
      faq(["Is this software or a service?", "Both: software that does the work, with a review layer for what it can't decide."]),
    ], related: REL_AGENTS,
  },
  {
    slug: "product/bill-pay", meta: "AI Bill Pay", eyebrow: "AI Bill Pay", h1: "The smartest and fastest way", accent: "to handle your bills.",
    sub: "Capture, approve and track bills with AI reading the invoice details, so nothing is re-keyed and nothing is paid twice.", heroMock: "bills",
    sections: [
      { kind: "features", title: "Bills from invoice to paid.", cols: 3, items: [["Invoice capture", "Attach the invoice and store the vendor, amount and due date."], ["Multi-step approvals", "Move each bill through open, approved, scheduled and paid."], ["Duplicate protection", "Same vendor, same invoice number, same amount is flagged."], ["Due-date calendar", "See what's due and what's late."], ["Ledger posting", "Paid bills hit the ledger with the right category."], ["Vendor records", "A clean history per vendor."]] },
      { kind: "split", title: "Approve in a click.", text: "Open, scheduled and paid bills live in one list. Approvers see what's waiting and act on it.", mock: "bills", flip: true, tone: "mint" },
      faq(["Does Bill Pay send ACH payments?", "In this release, payment status is tracked in FundLedger. Connecting a payment processor to move funds is a roadmap item."]),
    ], related: [["AI Accounts Payable", "/ai-accountant-agent/accounts-payable"], ["Reimbursements", "/product/employee-reimbursements"], ["Pricing", "/pricing"], ["AI Bookkeeping", "/product/ai-bookkeeping"]],
  },
  {
    slug: "product/employee-reimbursements", meta: "AI Reimbursements", eyebrow: "AI Reimbursements", h1: "Quick payouts for employees,", accent: "clean books for you.",
    sub: "Employees submit expenses with receipts; approvers review; approved amounts land in your ledger already categorized.", heroMock: "reimb",
    sections: [
      { kind: "features", title: "Expense reports without the back-and-forth.", cols: 3, items: [["Simple submission", "Add an amount, description and receipt in seconds."], ["Approval flow", "Pending, approved, paid and rejected states with a clear owner."], ["Receipt required", "Attach evidence to every claim."], ["Auto-categorization", "The AI suggests the category so books stay clean."], ["Per-employee history", "See everything one person has claimed."], ["Ledger-ready", "Approved claims post as expenses."]] },
      { kind: "split", title: "Every claim, one queue.", text: "Approvers get a single queue with receipts alongside, so decisions take seconds instead of email threads.", mock: "reimb" },
      faq(["Does it pay employees?", "FundLedger tracks and approves reimbursements and records the payout; funds movement depends on the processor you connect."]),
    ], related: [["AI Bill Pay", "/product/bill-pay"], ["Receipts", "/ai-accountant-agent/month-end-close/receipts"], ["Pricing", "/pricing"], ["AI Bookkeeping", "/product/ai-bookkeeping"]],
  },
  {
    slug: "product/fundledger-mcp", meta: "FundLedger MCP", eyebrow: "FundLedger MCP · New", h1: "Connect your books to", accent: "Claude, Codex and more.",
    sub: "A read-only Model Context Protocol server that lets the AI assistants you already use answer questions from your closed books.", heroMock: "mcp",
    sections: [
      { kind: "features", title: "Your numbers, inside your assistant.", cols: 3, items: [["Read-only by design", "Assistants can query; they can't change your books."], ["Scoped access", "Tokens are tied to your organization."], ["Same numbers everywhere", "Answers come from the same deterministic calculations as the AI CFO."]] },
      { kind: "split", title: "Ask in the tool you're already in.", text: "Runway, spend and close status without opening another tab.", mock: "mcp", flip: true, tone: "mint" },
      faq(["Is MCP available today?", "FundLedger MCP is on the roadmap and listed here as upcoming. The in-app AI CFO is available now."]),
    ], related: [["AI CFO Agent", "/ai-cfo-agent"], ["Pricing", "/pricing"], ["Security", "/security"], ["Commenting", "/product/commenting"]],
  },
  {
    slug: "product/commenting", meta: "Commenting", eyebrow: "Commenting · New", h1: "One comment.", accent: "Zero back-and-forth.",
    sub: "Ask a question on the exact transaction in question. Your reviewer answers there, and the answer becomes a rule.", heroMock: "comments",
    sections: [
      { kind: "features", title: "Context stays with the transaction.", cols: 3, items: [["Comment on any line", "No more screenshots and email chains."], ["Mentions", "Pull in the right person."], ["Answers become rules", "A resolved question can be saved so it never gets asked again."]] },
      { kind: "split", title: "Resolve it once.", text: "Questions and answers live next to the data they're about, with a permanent trail.", mock: "comments" },
      faq(["Who can comment?", "Everyone in your organization."]),
    ], related: [["AI Accountant Agent", "/ai-accountant-agent"], ["Transactions", "/ai-accountant-agent/month-end-close/transactions"], ["FundLedger MCP", "/product/fundledger-mcp"], ["Pricing", "/pricing"]],
  },
  {
    slug: "service/fractional-cfo-services", meta: "Fractional CFO Services", eyebrow: "Services · Fractional CFO", h1: "Expert financial planning", accent: "built for your business.",
    sub: "A senior finance partner for budgeting, forecasting, fundraising prep and board reporting, working from books that are already clean.", heroMock: "cfo",
    sections: [
      { kind: "features", title: "What a fractional CFO covers.", cols: 3, items: [["Budgets & forecasts", "Plans tied to your actual burn and hiring."], ["Fundraising support", "Models, data rooms and investor-ready reporting."], ["Board packages", "Monthly reports with commentary."], ["Unit economics", "CAC, payback, margins and cohorts."], ["Cash planning", "Runway scenarios and spend guardrails."], ["Finance operations", "Process, controls and tooling."]] },
      { kind: "split", title: "Strategy on top of clean books.", text: "Because the AI Accountant keeps books current, your CFO spends time on decisions, not cleanup.", mock: "cfo", flip: true, tone: "mint" },
      faq(["How is this priced?", "Services are quoted per engagement. Request a call and we'll scope it with you."]),
    ], related: [["Tax Accountant", "/service/startup-tax-accountant"], ["Payroll", "/service/startup-payroll-services"], ["AI CFO Agent", "/ai-cfo-agent"], ["Other services", "/other-services"]],
  },
  {
    slug: "service/startup-tax-accountant", meta: "Tax Accountant Services", eyebrow: "Services · Tax", h1: "Maximize credits and stay compliant", accent: "with a tax pro.",
    sub: "Tax preparation, R&D credit support and compliance reviewed by a credentialed accountant, working from your reconciled books.", heroMock: "tax",
    sections: [
      { kind: "features", title: "Taxes without the scramble.", cols: 3, items: [["Federal & state filings", "Prepared from reconciled books."], ["R&D tax credits", "Qualified spend identified and documented."], ["Estimated payments", "Quarterly amounts calculated and tracked."], ["Sales tax review", "Nexus checks and filing support."], ["Year-end checklist", "Nothing missed at close."], ["Audit support", "Workpapers organized and ready."]] },
      { kind: "split", title: "Credits start with good books.", text: "Categorized payroll and vendor spend is the raw material for credits. FundLedger keeps it tidy all year.", mock: "tax" },
      faq(["Does the AI file my taxes?", "No. A credentialed professional prepares and reviews filings."]),
    ], related: [["Fractional CFO", "/service/fractional-cfo-services"], ["Payroll", "/service/startup-payroll-services"], ["R&D Calculator", "/r-d-calculator"], ["Other services", "/other-services"]],
  },
  {
    slug: "service/startup-payroll-services", meta: "Payroll Services", eyebrow: "Services · Payroll", h1: "Expert payroll support", accent: "you can count on.",
    sub: "Payroll runs reviewed by a person and posted to your ledger as clean journal entries.", heroMock: "payroll",
    sections: [{ kind: "features", title: "Payroll that reconciles.", cols: 3, items: [["Run review", "Gross wages, taxes and benefits checked each cycle."], ["Ledger posting", "Journal entries created for every run."], ["Contractor payments", "1099 tracking built in."], ["Compliance reminders", "Deadlines and filings on your calendar."], ["Provider friendly", "Works alongside the payroll provider you use."], ["Year-end forms", "W-2 and 1099 preparation support."]] }, { kind: "split", title: "Payroll and books in agreement.", text: "Every run ties to a ledger entry so payroll never drifts from the bank.", mock: "payroll", flip: true, tone: "mint" }, faq(["Do you replace my payroll provider?", "No. We review runs and keep the ledger accurate."])],
    related: [["Fractional CFO", "/service/fractional-cfo-services"], ["Tax Accountant", "/service/startup-tax-accountant"], ["Other services", "/other-services"], ["Pricing", "/pricing"]],
  },
  {
    slug: "other-services", meta: "Other Services", eyebrow: "Services", h1: "More ways we", accent: "support your finance team.",
    sub: "Beyond bookkeeping, FundLedger offers specialist help when you need it.", sections: [{ kind: "features", title: "Add-on services.", cols: 3, items: [["Budgeting & planning", "Annual budgets and rolling forecasts."], ["Audit readiness", "Workpapers and documentation."], ["Clean-up projects", "Catch up multi-month backlogs."], ["Revenue recognition", "Schedules for subscriptions and contracts."], ["Entity & multi-entity support", "Consolidations and intercompany."], ["Investor reporting", "Standardized monthly updates."]] }],
    related: [["Fractional CFO", "/service/fractional-cfo-services"], ["Tax Accountant", "/service/startup-tax-accountant"], ["Payroll", "/service/startup-payroll-services"], ["Pricing", "/pricing"]],
  },
  {
    slug: "budgeting", meta: "AI Budgeting", eyebrow: "Budgeting", h1: "Budgets that follow", accent: "your real numbers.",
    sub: "Compare plan against actuals automatically, using categorized spend from your books.", heroMock: "cfo",
    sections: [{ kind: "features", title: "Plan vs actual, without the spreadsheet.", cols: 3, items: [["Category budgets", "Set monthly targets by category."], ["Live variance", "See over and under spend as transactions post."], ["Runway scenarios", "Test hiring and spend changes."]] }],
    related: [["AI CFO Agent", "/ai-cfo-agent"], ["Fractional CFO", "/service/fractional-cfo-services"], ["Pricing", "/pricing"], ["Reports", "/ai-cfo-agent/financial-reporting"]],
  },
];
