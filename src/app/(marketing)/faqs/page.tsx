import { Shell } from "@/components/Shell";
import { FaqList } from "@/components/home/Home2";
import { HOME_FAQ } from "@/content/faq";
export const metadata = { title: "FAQs" };
const MORE: [string, string][] = [["How do bills and reimbursements work?", "Add a bill or claim, attach the document and route it through approval. Approved items post to your ledger."], ["How many users can I add?", "Starter includes 2 seats, Growth 5 and Scale 20."], ["Can I export my data?", "Yes, transactions and reports export as CSV."], ["What are your support hours?", "Weekdays 9am to 6pm Pacific, with replies aimed within one business day."], ["Is FundLedger GDPR compliant?", "FundLedger currently supports U.S.-based entities and is not marketed for GDPR-regulated use."]];
export default function Page() { return <Shell eyebrow="FAQs" title="Frequently asked questions."><FaqList items={[...HOME_FAQ, ...MORE]} /></Shell>; }
