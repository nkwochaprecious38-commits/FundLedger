export type NavItem = { href: string; title: string; desc?: string; badge?: string; sub?: NavItem[] };
export type NavGroup = { label: string; href?: string; groups?: { heading?: string; items: NavItem[] }[]; promo?: { title: string; text: string; cta: string; href: string } };

export const NAV: NavGroup[] = [
  { label: "AI Agents", groups: [{ items: [
    { href: "/ai-accountant-agent", title: "AI Accountant Agent", desc: "Automates accounting's heavy lifting: entries, reconciliations and accuracy checks.", sub: [
      { href: "/ai-accountant-agent/month-end-close", title: "AI Month-end Close", desc: "Close your books faster", sub: [
        { href: "/ai-accountant-agent/month-end-close/transactions", title: "Transactions", desc: "Categorized the moment they land." },
        { href: "/ai-accountant-agent/month-end-close/reconciliation", title: "Reconciliation", desc: "Every account, matched to the bank." },
        { href: "/ai-accountant-agent/month-end-close/receipts", title: "Receipts", desc: "Every receipt, matched to its charge." } ] } ] },
    { href: "/ai-cfo-agent", title: "AI CFO Agent", desc: "Financial strategy, forecasting and insights; on demand and always up to date.", sub: [
      { href: "/ai-cfo-agent/financial-reporting", title: "AI Financial Reporting", desc: "Every statement, always current" } ] },
  ] }] },
  { label: "Product", groups: [{ items: [
    { href: "/product/ai-bookkeeping", title: "AI Bookkeeping", desc: "Your books, automated and always accurate" },
    { href: "/ai-accountant-agent/accounts-payable", title: "AI Accounts Payable", desc: "Every payable, handled automatically" },
    { href: "/product/bill-pay", title: "AI Bill Pay", desc: "The smartest and fastest way to pay your bills" },
    { href: "/product/employee-reimbursements", title: "AI Reimbursements", desc: "Quick payouts for employees, clean books for you" },
    { href: "/product/fundledger-mcp", title: "FundLedger MCP", desc: "Connect your books to Claude, Codex and more", badge: "New" },
    { href: "/product/commenting", title: "Commenting", desc: "One comment. Zero back-and-forth.", badge: "New" },
  ] }], promo: { title: "AI Bookkeeping & AI Accounting. Done Right.", text: "An AI Accountant and AI CFO, backed by finance experts.", cta: "Get Demo", href: "/demo/request" } },
  { label: "Services", groups: [{ items: [
    { href: "/service/fractional-cfo-services", title: "Fractional CFO", desc: "Expert financial planning built for your business" },
    { href: "/service/startup-tax-accountant", title: "Tax Accountant", desc: "Maximize credits and stay compliant with a tax pro" },
    { href: "/service/startup-payroll-services", title: "Payroll", desc: "Get expert payroll support you can count on" },
  ] }] },
  { label: "Who we serve", groups: [
    { items: [
      { href: "/industries/professional-services-accounting", title: "Professional Services", desc: "Books for consulting firms, agencies and client-service firms" },
      { href: "/industries/saas-accounting", title: "SaaS", desc: "Revenue recognition, metrics and a monthly close" },
      { href: "/industries/tech-company-accounting", title: "Tech & AI", desc: "GAAP books with cloud and R&D spend tracked" },
      { href: "/industries/startup-accounting-software", title: "Startups", desc: "Bookkeeping, tax and CFO support for founders" } ] },
    { heading: "By role", items: [
      { href: "/for/founders-ceos", title: "Founders & CEOs" }, { href: "/for/small-business-owners", title: "Small business owners" }, { href: "/for/cfos", title: "CFOs & finance leaders" } ] },
  ] },
  { label: "For Firms", groups: [{ items: [
    { href: "/industries/accounting-firms", title: "Accounting Firms", desc: "AI that closes more client books with the same team" },
    { href: "/for/accountants", title: "Accountants & CPAs", desc: "AI drafts each client's close for you to review" },
    { href: "/for/bookkeepers", title: "Bookkeepers", desc: "Review client books instead of keying them in" },
  ] }] },
  { label: "Company", groups: [{ items: [
    { href: "/why-fundledger", title: "Why FundLedger?", desc: "The philosophy behind managed AI bookkeeping" },
    { href: "/about-us", title: "About Us", desc: "Our story, values and the leaders behind FundLedger" },
    { href: "/professionals", title: "FundLedger Professionals", desc: "Meet the finance experts who back your AI Accountant and AI CFO" },
    { href: "/customer-testimonials", title: "Customer Testimonials", desc: "Hear from businesses on how they use FundLedger" },
  ] }] },
  { label: "Resources", groups: [
    { items: [
      { href: "/resources", title: "Resource Hub", desc: "Resources to take your financial operations to the next level." },
      { href: "/case-studies", title: "Case Studies", desc: "See how companies use FundLedger" },
      { href: "/events", title: "Events", desc: "Connect with us face-to-face" } ] },
    { heading: "Free tools", items: [
      { href: "/template/startup-financial-model-template", title: "Startup financial model template" },
      { href: "/template/startup-company-valuation-calculator", title: "Startup company valuation calculator" },
      { href: "/template/convertible-note-template", title: "Convertible note template" },
      { href: "/r-d-calculator", title: "R&D Calculator" } ] },
  ] },
  { label: "Pricing", href: "/pricing" },
];

export const FOOTER = [
  { heading: "Products", links: [
    ["AI Bookkeeping", "/product/ai-bookkeeping"], ["AI Accounts Payable", "/ai-accountant-agent/accounts-payable"], ["AI Financial Reporting", "/ai-cfo-agent/financial-reporting"],
    ["AI Month-End Close", "/ai-accountant-agent/month-end-close"], ["AI Bill Pay", "/product/bill-pay"], ["Reimbursements", "/product/employee-reimbursements"],
    ["AI CFO Agent", "/ai-cfo-agent"], ["AI Accountant Agent", "/ai-accountant-agent"], ["Transactions", "/ai-accountant-agent/month-end-close/transactions"],
    ["Reconciliation", "/ai-accountant-agent/month-end-close/reconciliation"], ["Receipts", "/ai-accountant-agent/month-end-close/receipts"], ["FundLedger MCP", "/product/fundledger-mcp"], ["Commenting", "/product/commenting"] ] },
  { heading: "Services", links: [["Fractional CFO", "/service/fractional-cfo-services"], ["Business taxes", "/service/startup-tax-accountant"], ["Payroll", "/service/startup-payroll-services"], ["Other services", "/other-services"]] },
  { heading: "Company", links: [["Why FundLedger?", "/why-fundledger"], ["Testimonials", "/customer-testimonials"], ["About us", "/about-us"], ["Pricing", "/pricing"], ["FundLedger professionals", "/professionals"], ["Affiliate Program", "/affiliate-program"], ["Careers", "/careers"], ["Locations", "/location"]] },
  { heading: "Resources", links: [["Resource hub", "/resources"], ["Blogs", "/blogs"], ["Product Updates", "/product-updates"], ["Case studies", "/case-studies"], ["Events", "/events"], ["FAQs", "/faqs"]] },
  { heading: "Legal", links: [["Security", "/security"], ["Terms of service", "/legal/terms-of-service"], ["Privacy policy", "/legal/privacy-policy"], ["General disclosure", "/legal/general-disclosure"]] },
] as const;
