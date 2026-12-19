"use server";
import { revalidatePath } from "next/cache";
import { z } from "zod";
import { getCtx, type Ctx } from "@/lib/app";
import { CATEGORIES, computeMetrics, ledgerBalance, n, r2, usd2, type Acct, type Txn } from "@/lib/finance";
import { CREDIT_COST } from "@/lib/plans";
import { AiNotConfigured, aiConfigured, geminiJSON } from "@/lib/gemini";

export type R = { ok: boolean; message: string };
const ok = (message: string): R => { revalidatePath("/app", "layout"); return { ok: true, message }; };
const fail = (message: string): R => ({ ok: false, message });
const errMsg = (e: unknown) => (e instanceof Error ? e.message : "Something went wrong.");
const CONFIDENCE_BAR = 90;

async function notify(c: Ctx, title: string, body?: string, href?: string) { await c.sb.from("fl_notifications").insert({ org_id: c.org.id, title, body, href }); }
async function spend(c: Ctx, kind: keyof typeof CREDIT_COST, meta?: object) {
  const cost = CREDIT_COST[kind];
  await c.sb.from("fl_usage_events").insert({ org_id: c.org.id, user_id: c.user.id, kind, credits: cost, meta });
}
const needCredits = (c: Ctx, kind: keyof typeof CREDIT_COST) => c.creditsLeft >= CREDIT_COST[kind] ? null : fail(`Not enough AI credits (${c.creditsLeft} left, ${CREDIT_COST[kind]} needed). Upgrade on the Billing page.`);

// ───────────── sample company ─────────────
export async function loadSample(): Promise<R> {
  const c = await getCtx();
  const { count } = await c.sb.from("fl_transactions").select("id", { count: "exact", head: true }).eq("org_id", c.org.id);
  if ((count || 0) > 0) return fail("This workspace already has transactions. Sample data is only loaded into an empty workspace.");
  const { data: accts, error } = await c.sb.from("fl_accounts").insert([
    { org_id: c.org.id, name: "Operating", mask: "4821", kind: "bank", opening_balance: 2100000 },
    { org_id: c.org.id, name: "Payroll", mask: "9033", kind: "bank", opening_balance: 180000 },
    { org_id: c.org.id, name: "Corporate card", mask: "1170", kind: "card", opening_balance: 0 },
  ]).select();
  if (error || !accts) return fail("Could not create accounts: " + (error?.message || "unknown error") + ". Have you run the SQL migration?");
  const [op, pay, card] = accts.map((a) => a.id as string);
  const now = new Date(); const rows: Record<string, unknown>[] = [];
  const mult = [0.92, 1, 1.06];
  for (let i = 0; i < 3; i++) {
    const d = new Date(now.getFullYear(), now.getMonth() - (2 - i), 1); const ym = d.toISOString().slice(0, 7); const k = mult[i];
    const add = (day: number, vendor: string, description: string, amount: number, account: string, extra: Record<string, unknown> = {}) =>
      rows.push({ org_id: c.org.id, account_id: account, posted_on: `${ym}-${String(day).padStart(2, "0")}`, vendor, description, amount: r2(amount), status: "uncategorized", source: "import", ...extra });
    add(2, "Amazon Web Services", "ACH AWS EMEA", -4182.6 * k, op); add(3, "Gusto", "Payroll run", -48210, pay); add(3, "Stripe payout", "ACH in · matched to 212 invoices", 18240 * k, op);
    add(5, "Hooli", "Inv #1042 · annual plan", 36000 * (i === 2 ? 1 : 0.4), op); add(7, "WeWork", "ACH rent", -7200, op); add(9, "Delta Air Lines", "Card ••1170", -612.8 * k, card);
    add(10, "Notion Labs", "Workspace subscription", -96, card); add(11, "Slack", "Pro plan", -312.5, card); add(12, "Google Ads", "Campaign spend", -3420 * k, card);
    add(14, "Linear", "Team plan", -140, card); add(15, "Gusto", "Payroll run", -48210, pay); add(16, "Zoom", "Business plan", -49.9, card);
    add(18, "Stripe payout", "ACH in · 188 invoices", 22100 * k, op); add(20, "Blue Bottle Coffee", "Client meeting", -48.2, card);
    add(22, "Transfer to payroll", "Internal transfer", -50000, op, { category: "Transfers", status: "approved", source: "manual", confidence: 100, reasoning: "Internal transfer between own accounts." });
    add(22, "Transfer from operating", "Internal transfer", 50000, pay, { category: "Transfers", status: "approved", source: "manual", confidence: 100, reasoning: "Internal transfer between own accounts." });
    if (i === 2) add(9, "Lumen Partners LLC", "Wire out", -12500, op);
  }
  const { data: ins, error: e2 } = await c.sb.from("fl_transactions").insert(rows).select("*");
  if (e2 || !ins) return fail("Could not create transactions: " + e2?.message);
  // statement balances: Operating and Payroll tie exactly; the card is $48.20 short to demonstrate a reconciliation difference.
  for (const a of accts as Acct[]) {
    const led = ledgerBalance(a, ins as Txn[]);
    await c.sb.from("fl_accounts").update({ statement_balance: a.name === "Corporate card" ? r2(led - 48.2) : led, statement_date: new Date().toISOString().slice(0, 10) }).eq("id", a.id);
  }
  const t = (m: number, day: number) => new Date(now.getFullYear(), now.getMonth() + m, day).toISOString().slice(0, 10);
  await c.sb.from("fl_bills").insert([
    { org_id: c.org.id, vendor: "Green coffee importer", invoice_number: "INV-2231", amount: 2340, due_date: t(0, 28), status: "approved", category: "Office & Supplies" },
    { org_id: c.org.id, vendor: "Cloud hosting", invoice_number: "CH-8841", amount: 4182.6, due_date: t(1, 2), status: "open", category: "Cloud & Hosting" },
    { org_id: c.org.id, vendor: "Office lease", invoice_number: "L-1101", amount: 7200, due_date: t(1, 1), status: "scheduled", category: "Rent" },
  ]);
  await c.sb.from("fl_reimbursements").insert([
    { org_id: c.org.id, employee_name: "Priya N.", description: "Client dinner", amount: 182.4, category: "Meals & Entertainment", status: "approved" },
    { org_id: c.org.id, employee_name: "Marcus T.", description: "Conference travel", amount: 1240, category: "Travel", status: "pending" },
  ]);
  await notify(c, "Sample company loaded", `${ins.length} transactions across 3 accounts are ready. Run AI categorization to begin.`, "/app/transactions");
  return ok(`Loaded ${ins.length} sample transactions. Run AI categorization next.`);
}

// ───────────── transactions ─────────────
const rowSchema = z.object({ date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), vendor: z.string().min(1).max(200), description: z.string().max(300).optional(), amount: z.number().finite(), account: z.string().max(100).optional() });
export async function importTransactions(rows: unknown): Promise<R> {
  const c = await getCtx();
  const parsed = z.array(rowSchema).min(1).max(2000).safeParse(rows);
  if (!parsed.success) return fail("The file has rows with a missing or invalid date (use YYYY-MM-DD), vendor or amount.");
  const { count } = await c.sb.from("fl_transactions").select("id", { count: "exact", head: true }).eq("org_id", c.org.id).gte("created_at", c.monthStart.toISOString());
  if (c.limits.txnLimit !== null && (count || 0) + parsed.data.length > c.limits.txnLimit) return fail(`This import would exceed your ${c.limits.name} plan limit of ${c.limits.txnLimit} transactions this month.`);
  const { data: accts } = await c.sb.from("fl_accounts").select("id,name").eq("org_id", c.org.id);
  const byName = new Map((accts || []).map((a) => [a.name.toLowerCase(), a.id]));
  const { error } = await c.sb.from("fl_transactions").insert(parsed.data.map((r) => ({ org_id: c.org.id, account_id: (r.account && byName.get(r.account.toLowerCase())) || null, posted_on: r.date, vendor: r.vendor, description: r.description || null, amount: r2(r.amount), status: "uncategorized", source: "import" })));
  if (error) return fail(error.message);
  return ok(`Imported ${parsed.data.length} transactions.`);
}
export async function addTransaction(_: unknown, f: FormData): Promise<R> {
  const amount = parseFloat(String(f.get("amount"))); const vendor = String(f.get("vendor") || "").trim(); const date = String(f.get("date") || "");
  if (!vendor || !Number.isFinite(amount) || !/^\d{4}-\d{2}-\d{2}$/.test(date)) return fail("Enter a vendor, a valid date and an amount.");
  const c = await getCtx();
  const acct = String(f.get("account") || "");
  const { error } = await c.sb.from("fl_transactions").insert({ org_id: c.org.id, account_id: acct || null, posted_on: date, vendor, description: String(f.get("description") || "") || null, amount: r2(amount), status: "uncategorized", source: "manual" });
  return error ? fail(error.message) : ok("Transaction added.");
}

export async function categorizeAll(): Promise<R> {
  const c = await getCtx();
  const [{ data: pending }, { data: rules }] = await Promise.all([
    c.sb.from("fl_transactions").select("*").eq("org_id", c.org.id).eq("status", "uncategorized").order("posted_on").limit(400),
    c.sb.from("fl_rules").select("match,category").eq("org_id", c.org.id),
  ]);
  if (!pending?.length) return fail("Nothing to categorize: every transaction already has a category.");
  let byRule = 0, byAi = 0, review = 0; const rest: Txn[] = [];
  for (const t of pending as Txn[]) {
    const hit = (rules || []).find((r) => t.vendor.toLowerCase().includes(r.match));
    if (hit) { await c.sb.from("fl_transactions").update({ category: hit.category, confidence: 100, status: "approved", source: "rule", reasoning: `Matched your saved rule for "${hit.match}".` }).eq("id", t.id); byRule++; } else rest.push(t);
  }
  let aiError = "";
  if (rest.length) {
    if (!aiConfigured()) aiError = "AI is not configured (GEMINI_API_KEY is missing), so only saved rules were applied.";
    else {
      const batches: Txn[][] = []; for (let i = 0; i < rest.length; i += 20) batches.push(rest.slice(i, i + 20));
      let left = c.creditsLeft;
      for (const b of batches) {
        if (left < CREDIT_COST.categorize) { aiError = "You ran out of AI credits partway through. Upgrade on the Billing page to continue."; break; }
        try {
          const out = await geminiJSON({
            system: `You are a careful bookkeeper categorizing business transactions for a startup. Use ONLY these categories: ${CATEGORIES.join(", ")}. Positive amounts are money in, negative are money out. Revenue means customer payments. Give an honest confidence 0-100; use below 90 when the vendor or purpose is genuinely ambiguous. Give a one-sentence reason.`,
            parts: [{ text: JSON.stringify(b.map((t) => ({ id: t.id, vendor: t.vendor, description: t.description, amount: n(t.amount), date: t.posted_on }))) }],
            schema: { type: "object", properties: { results: { type: "array", items: { type: "object", properties: { id: { type: "string" }, category: { type: "string", enum: [...CATEGORIES] }, confidence: { type: "integer" }, reasoning: { type: "string" } }, required: ["id", "category", "confidence", "reasoning"] } } }, required: ["results"] },
            validate: z.object({ results: z.array(z.object({ id: z.string(), category: z.enum(CATEGORIES), confidence: z.number().int().min(0).max(100), reasoning: z.string().max(400) })) }),
          });
          const ids = new Set(b.map((t) => t.id));
          for (const x of out.results) {
            if (!ids.has(x.id)) continue;
            const status = x.confidence >= CONFIDENCE_BAR ? "ai_coded" : "needs_review";
            await c.sb.from("fl_transactions").update({ category: x.category, confidence: x.confidence, status, source: "ai", reasoning: x.reasoning }).eq("id", x.id);
            if (status === "ai_coded") byAi++; else review++;
          }
          await spend(c, "categorize", { batch: b.length }); left -= CREDIT_COST.categorize;
        } catch (e) { aiError = e instanceof AiNotConfigured ? e.message : "AI categorization failed: " + errMsg(e); break; }
      }
    }
  }
  if (byAi + byRule + review > 0) await notify(c, "Categorization finished", `${byRule} by rules, ${byAi} by AI, ${review} need your review.`, "/app/transactions");
  const msg = `Categorized ${byRule + byAi + review} transactions: ${byRule} by rules, ${byAi} by AI, ${review} sent to review.` + (aiError ? " " + aiError : "");
  return byRule + byAi + review > 0 ? ok(msg) : fail(aiError || "Nothing was categorized.");
}
export async function approveTxn(id: string): Promise<R> {
  const c = await getCtx(); const { error } = await c.sb.from("fl_transactions").update({ status: "approved", source: "expert" }).eq("id", id).eq("org_id", c.org.id);
  return error ? fail(error.message) : ok("Approved.");
}
export async function approveAllHighConfidence(): Promise<R> {
  const c = await getCtx(); const { data, error } = await c.sb.from("fl_transactions").update({ status: "approved" }).eq("org_id", c.org.id).eq("status", "ai_coded").select("id");
  return error ? fail(error.message) : ok(`Approved ${data?.length || 0} AI-coded transactions.`);
}
export async function overrideTxn(id: string, category: string, saveRule: boolean): Promise<R> {
  if (!(CATEGORIES as readonly string[]).includes(category)) return fail("Unknown category.");
  const c = await getCtx();
  const { data: t, error } = await c.sb.from("fl_transactions").update({ category, status: "approved", confidence: 100, source: "expert", reasoning: "Set by a reviewer." }).eq("id", id).eq("org_id", c.org.id).select("vendor").single();
  if (error || !t) return fail(error?.message || "Not found.");
  if (saveRule) {
    const match = t.vendor.toLowerCase().trim();
    await c.sb.from("fl_rules").upsert({ org_id: c.org.id, match, category }, { onConflict: "org_id,match" });
    // apply the new rule to other still-pending lines from this vendor
    await c.sb.from("fl_transactions").update({ category, confidence: 100, status: "approved", source: "rule", reasoning: `Matched your saved rule for "${match}".` }).eq("org_id", c.org.id).in("status", ["uncategorized", "needs_review"]).ilike("vendor", `%${match}%`);
    return ok(`Saved. "${t.vendor}" will now be coded as ${category} automatically.`);
  }
  return ok("Category updated.");
}
export async function deleteRule(id: string): Promise<R> { const c = await getCtx(); const { error } = await c.sb.from("fl_rules").delete().eq("id", id).eq("org_id", c.org.id); return error ? fail(error.message) : ok("Rule deleted."); }
export async function addComment(txnId: string, body: string): Promise<R> {
  const t = body.trim(); if (!t) return fail("Write a comment first."); const c = await getCtx();
  const { error } = await c.sb.from("fl_comments").insert({ org_id: c.org.id, transaction_id: txnId, user_id: c.user.id, author_name: c.name, body: t.slice(0, 2000) });
  return error ? fail(error.message) : ok("Comment added.");
}

// ───────────── reconciliation ─────────────
export async function createAccount(_: unknown, f: FormData): Promise<R> {
  const name = String(f.get("name") || "").trim(); if (!name) return fail("Give the account a name.");
  const c = await getCtx(); const { error } = await c.sb.from("fl_accounts").insert({ org_id: c.org.id, name, mask: String(f.get("mask") || "") || null, kind: String(f.get("kind") || "bank"), opening_balance: parseFloat(String(f.get("opening") || "0")) || 0 });
  return error ? fail(error.message) : ok("Account added.");
}
export async function setStatement(accountId: string, balance: number, date: string): Promise<R> {
  if (!Number.isFinite(balance)) return fail("Enter a valid statement balance.");
  const c = await getCtx(); const { error } = await c.sb.from("fl_accounts").update({ statement_balance: r2(balance), statement_date: date || null, status: "open", reconciled_at: null }).eq("id", accountId).eq("org_id", c.org.id);
  return error ? fail(error.message) : ok("Statement balance saved.");
}
export async function reconcileAccount(accountId: string): Promise<R> {
  const c = await getCtx();
  const [{ data: a }, { data: tx }] = await Promise.all([c.sb.from("fl_accounts").select("*").eq("id", accountId).eq("org_id", c.org.id).single(), c.sb.from("fl_transactions").select("account_id,amount").eq("org_id", c.org.id).eq("account_id", accountId)]);
  if (!a || a.statement_balance === null) return fail("Enter the statement balance first.");
  const diff = r2(n(a.statement_balance) - ledgerBalance(a as Acct, (tx || []) as Txn[]));
  if (diff !== 0) return fail(`Can't reconcile: the difference is ${usd2(diff)}. It must be $0.00.`);
  await c.sb.from("fl_accounts").update({ status: "reconciled", reconciled_at: new Date().toISOString() }).eq("id", accountId);
  return ok(`${a.name} reconciled with a $0.00 difference.`);
}

// ───────────── receipts ─────────────
export async function registerReceipt(path: string, fileName: string): Promise<R & { id?: string }> {
  const c = await getCtx(); if (!path.startsWith(c.org.id + "/")) return fail("Invalid file path.");
  const { data, error } = await c.sb.from("fl_receipts").insert({ org_id: c.org.id, file_path: path, file_name: fileName, status: "uploaded" }).select("id").single();
  if (error) return fail(error.message); revalidatePath("/app", "layout"); return { ok: true, message: "Uploaded.", id: data.id };
}
async function autoMatch(c: Ctx, receiptId: string, vendor: string | null, amount: number | null, date: string | null) {
  if (amount === null) return null;
  const { data: cands } = await c.sb.from("fl_transactions").select("id,vendor,posted_on,amount").eq("org_id", c.org.id).is("receipt_id", null).eq("amount", -Math.abs(amount));
  const best = (cands || []).map((t) => { const dd = date ? Math.abs((new Date(t.posted_on).getTime() - new Date(date).getTime()) / 864e5) : 99; const vm = vendor && (t.vendor.toLowerCase().includes(vendor.toLowerCase().slice(0, 5)) || vendor.toLowerCase().includes(t.vendor.toLowerCase().slice(0, 5))); return { t, score: (vm ? 0 : 10) + dd }; }).filter((x) => x.score <= 20).sort((a, b) => a.score - b.score)[0];
  if (!best) return null;
  await c.sb.from("fl_transactions").update({ receipt_id: receiptId }).eq("id", best.t.id); await c.sb.from("fl_receipts").update({ transaction_id: best.t.id, status: "matched" }).eq("id", receiptId);
  return best.t;
}
export async function extractReceipt(id: string): Promise<R> {
  const c = await getCtx(); const low = needCredits(c, "receipt"); if (low) return low;
  if (!aiConfigured()) return fail("AI is not configured (GEMINI_API_KEY is missing). You can still match this receipt by hand.");
  const { data: rc } = await c.sb.from("fl_receipts").select("*").eq("id", id).eq("org_id", c.org.id).single(); if (!rc?.file_path) return fail("Receipt not found.");
  const { data: file, error } = await c.sb.storage.from("fl-documents").download(rc.file_path); if (error || !file) return fail("Could not read the uploaded file.");
  const mime = file.type || "image/jpeg"; if (!/^(image\/|application\/pdf)/.test(mime)) return fail("Only images and PDFs can be read.");
  try {
    const out = await geminiJSON({
      system: "Extract the merchant name, the total amount paid (a positive number), the receipt date (YYYY-MM-DD) and currency from this receipt. If a value is not visible use null. Do not guess.",
      parts: [{ inlineData: { mimeType: mime, data: Buffer.from(await file.arrayBuffer()).toString("base64") } }, { text: "Extract the receipt fields." }],
      schema: { type: "object", properties: { vendor: { type: "string", nullable: true }, amount: { type: "number", nullable: true }, date: { type: "string", nullable: true }, currency: { type: "string", nullable: true } }, required: ["vendor", "amount", "date", "currency"] },
      validate: z.object({ vendor: z.string().nullable(), amount: z.number().nullable(), date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).nullable(), currency: z.string().nullable() }),
    });
    await spend(c, "receipt", { receipt: id });
    await c.sb.from("fl_receipts").update({ vendor: out.vendor, amount: out.amount, receipt_date: out.date, currency: out.currency || "USD", extracted: out, status: "extracted" }).eq("id", id);
    const m = await autoMatch(c, id, out.vendor, out.amount, out.date);
    if (!m) await c.sb.from("fl_receipts").update({ status: "unmatched" }).eq("id", id);
    return ok(m ? `Read ${out.vendor} ${usd2(out.amount || 0)} and matched it to the ${m.vendor} charge.` : `Read ${out.vendor ?? "the receipt"} ${out.amount ? usd2(out.amount) : ""}. No matching charge yet; match it by hand if needed.`);
  } catch (e) { return fail(errMsg(e)); }
}
export async function matchReceipt(receiptId: string, txnId: string): Promise<R> {
  const c = await getCtx();
  await c.sb.from("fl_transactions").update({ receipt_id: receiptId }).eq("id", txnId).eq("org_id", c.org.id);
  const { error } = await c.sb.from("fl_receipts").update({ transaction_id: txnId, status: "matched" }).eq("id", receiptId).eq("org_id", c.org.id);
  return error ? fail(error.message) : ok("Receipt matched.");
}
export async function unmatchReceipt(receiptId: string): Promise<R> {
  const c = await getCtx(); await c.sb.from("fl_transactions").update({ receipt_id: null }).eq("receipt_id", receiptId).eq("org_id", c.org.id);
  await c.sb.from("fl_receipts").update({ transaction_id: null, status: "unmatched" }).eq("id", receiptId).eq("org_id", c.org.id); return ok("Receipt unmatched.");
}
export async function saveReceiptDetails(id: string, vendor: string, amount: number, date: string): Promise<R> {
  const c = await getCtx(); const { error } = await c.sb.from("fl_receipts").update({ vendor, amount: r2(amount), receipt_date: date || null, status: "extracted" }).eq("id", id).eq("org_id", c.org.id);
  if (error) return fail(error.message); const m = await autoMatch(c, id, vendor, amount, date || null); return ok(m ? "Saved and matched to a charge." : "Saved.");
}

// ───────────── bills & reimbursements ─────────────
export async function createBill(_: unknown, f: FormData): Promise<R> {
  const vendor = String(f.get("vendor") || "").trim(); const amount = parseFloat(String(f.get("amount"))); if (!vendor || !(amount > 0)) return fail("Enter a vendor and an amount above zero.");
  const c = await getCtx(); const { error } = await c.sb.from("fl_bills").insert({ org_id: c.org.id, vendor, invoice_number: String(f.get("invoice") || "").trim() || null, amount: r2(amount), due_date: String(f.get("due") || "") || null, category: String(f.get("category") || "") || null, file_path: String(f.get("file_path") || "") || null, notes: String(f.get("notes") || "") || null });
  if (error?.code === "23505") return fail("A bill with this vendor and invoice number already exists. Duplicate blocked.");
  return error ? fail(error.message) : ok("Bill added.");
}
export async function setBillStatus(id: string, status: "approved" | "scheduled" | "paid" | "open"): Promise<R> {
  const c = await getCtx(); const { data: b } = await c.sb.from("fl_bills").select("*").eq("id", id).eq("org_id", c.org.id).single(); if (!b) return fail("Bill not found.");
  if (b.status === "paid") return fail("This bill is already paid.");
  const patch: Record<string, unknown> = { status }; if (status === "paid") patch.paid_at = new Date().toISOString();
  const { error } = await c.sb.from("fl_bills").update(patch).eq("id", id); if (error) return fail(error.message);
  if (status === "paid") await c.sb.from("fl_transactions").insert({ org_id: c.org.id, posted_on: new Date().toISOString().slice(0, 10), vendor: b.vendor, description: `Bill ${b.invoice_number || ""} paid`.trim(), amount: -n(b.amount), category: b.category, confidence: b.category ? 100 : null, status: b.category ? "approved" : "uncategorized", source: "manual", reasoning: b.category ? "Category set on the bill." : null });
  return ok(status === "paid" ? "Marked paid and recorded in your ledger." : `Bill ${status}.`);
}
export async function createReimbursement(_: unknown, f: FormData): Promise<R> {
  const amount = parseFloat(String(f.get("amount"))); const who = String(f.get("employee") || "").trim(); const desc = String(f.get("description") || "").trim();
  if (!who || !desc || !(amount > 0)) return fail("Enter the employee, a description and an amount above zero.");
  const c = await getCtx(); const { error } = await c.sb.from("fl_reimbursements").insert({ org_id: c.org.id, employee_name: who, description: desc, amount: r2(amount), category: String(f.get("category") || "") || null, expense_date: String(f.get("date") || "") || new Date().toISOString().slice(0, 10), receipt_path: String(f.get("file_path") || "") || null, submitted_by: c.user.id });
  return error ? fail(error.message) : ok("Reimbursement submitted.");
}
export async function setReimbStatus(id: string, status: "approved" | "rejected" | "paid"): Promise<R> {
  const c = await getCtx(); const { data: r } = await c.sb.from("fl_reimbursements").select("*").eq("id", id).eq("org_id", c.org.id).single(); if (!r) return fail("Not found.");
  if (r.status === "paid") return fail("Already paid.");
  if (status === "paid" && r.status !== "approved") return fail("Approve the claim before marking it paid.");
  const { error } = await c.sb.from("fl_reimbursements").update({ status }).eq("id", id); if (error) return fail(error.message);
  if (status === "paid") await c.sb.from("fl_transactions").insert({ org_id: c.org.id, posted_on: new Date().toISOString().slice(0, 10), vendor: r.employee_name, description: `Reimbursement: ${r.description}`, amount: -n(r.amount), category: r.category, confidence: r.category ? 100 : null, status: r.category ? "approved" : "uncategorized", source: "manual" });
  return ok(status === "paid" ? "Marked paid and recorded in your ledger." : `Claim ${status}.`);
}

// ───────────── close ─────────────
export async function closeMonth(period: string): Promise<R> {
  const c = await getCtx(); const [{ data: tx }, { data: ac }] = await Promise.all([c.sb.from("fl_transactions").select("status,posted_on").eq("org_id", c.org.id), c.sb.from("fl_accounts").select("status").eq("org_id", c.org.id)]);
  const open = (tx || []).filter((t) => t.status === "uncategorized" || t.status === "needs_review").length; const unrec = (ac || []).filter((a) => a.status !== "reconciled").length;
  if (open) return fail(`${open} transactions still need a category or review.`); if (unrec) return fail(`${unrec} accounts are not reconciled yet.`); if (!(ac || []).length) return fail("Add and reconcile at least one account first.");
  const { error } = await c.sb.from("fl_closes").upsert({ org_id: c.org.id, period, status: "closed", closed_by: c.user.id, closed_at: new Date().toISOString() }, { onConflict: "org_id,period" });
  if (error) return fail(error.message); await notify(c, "Month closed", `${period} was signed off.`, "/app/close"); return ok("Month closed and signed off.");
}
export async function reopenMonth(period: string): Promise<R> { const c = await getCtx(); const { error } = await c.sb.from("fl_closes").update({ status: "open", closed_at: null }).eq("org_id", c.org.id).eq("period", period); return error ? fail(error.message) : ok("Month reopened."); }

// ───────────── AI CFO ─────────────
export type CfoAnswer = R & { answer?: string; steps?: string[] };
export async function askCfo(question: string): Promise<CfoAnswer> {
  const q = question.trim().slice(0, 600); if (q.length < 3) return fail("Ask a question first.");
  const c = await getCtx(); const low = needCredits(c, "cfo"); if (low) return low;
  const [{ data: tx }, { data: ac }] = await Promise.all([c.sb.from("fl_transactions").select("*").eq("org_id", c.org.id).order("posted_on", { ascending: false }).limit(1500), c.sb.from("fl_accounts").select("*").eq("org_id", c.org.id)]);
  const m = computeMetrics((tx || []) as Txn[], (ac || []) as Acct[]);
  if (!(tx || []).length) return fail("There's no data yet. Load the sample company or import transactions, then ask again.");
  if (!aiConfigured()) return { ok: false, message: "AI is not configured (GEMINI_API_KEY is missing). Here are the computed figures instead.", answer: `Cash ${usd2(m.cash)}. Average monthly net burn ${usd2(m.burn)}. ${m.runway ? `Runway ${m.runway} months (cash-zero ${m.zeroDate}).` : "Not burning cash."}`, steps: ["Summed account opening balances and all transactions.", "Averaged net burn over the last 3 months."] };
  const vendors = new Map<string, number>(); for (const t of (tx || []) as Txn[]) if (n(t.amount) < 0 && t.category !== "Transfers") vendors.set(t.vendor, (vendors.get(t.vendor) || 0) + -n(t.amount));
  const context = { today: new Date().toISOString().slice(0, 10), cash: m.cash, averageMonthlyNetBurn: m.burn, runwayMonths: m.runway, cashZeroDate: m.zeroDate, monthlyTotals: m.series, latestMonthTopExpenseCategories: m.topCategories, topVendorsBySpend: [...vendors.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([vendor, amount]) => ({ vendor, amount: r2(amount) })), openItems: { uncategorized: m.uncategorized, needsReview: m.needsReview }, recentTransactions: (tx || []).slice(0, 60).map((t) => ({ date: t.posted_on, vendor: t.vendor, amount: n(t.amount), category: t.category })) };
  try {
    const out = await geminiJSON({
      system: "You are FundLedger's AI CFO. Answer the founder's question using ONLY the JSON financial data provided. Every number you cite must appear in the data or be a direct difference of two provided numbers; never invent or estimate figures. If the data cannot answer the question, say so plainly. Mention if there are uncategorized or unreviewed transactions that could affect the answer. Be concise and specific. Return 2-4 short 'steps' describing which data you used.",
      parts: [{ text: `Financial data:\n${JSON.stringify(context)}\n\nQuestion: ${q}` }],
      schema: { type: "object", properties: { answer: { type: "string" }, steps: { type: "array", items: { type: "string" } } }, required: ["answer", "steps"] },
      validate: z.object({ answer: z.string().min(1).max(2500), steps: z.array(z.string().max(300)).max(6) }),
    });
    await spend(c, "cfo", { q: q.slice(0, 80) });
    await c.sb.from("fl_cfo_messages").insert([{ org_id: c.org.id, user_id: c.user.id, role: "user", content: q }, { org_id: c.org.id, user_id: c.user.id, role: "assistant", content: out.answer, steps: out.steps }]);
    revalidatePath("/app", "layout"); return { ok: true, message: "", answer: out.answer, steps: out.steps };
  } catch (e) { return fail(errMsg(e)); }
}

// ───────────── account ─────────────
export async function markNotificationsRead(): Promise<R> { const c = await getCtx(); await c.sb.from("fl_notifications").update({ read: true }).eq("org_id", c.org.id).eq("read", false); return ok("All caught up."); }
export async function updateProfile(_: unknown, f: FormData): Promise<R> {
  const c = await getCtx(); const name = String(f.get("name") || "").trim().slice(0, 120); const org = String(f.get("org") || "").trim().slice(0, 120);
  if (!name || !org) return fail("Name and company can't be empty.");
  await c.sb.from("fl_profiles").update({ full_name: name }).eq("id", c.user.id);
  const { error } = await c.sb.from("fl_organizations").update({ name: org }).eq("id", c.org.id);
  return error ? fail(error.message) : ok("Settings saved.");
}
export async function changePassword(_: unknown, f: FormData): Promise<R> {
  const pw = String(f.get("password") || ""); if (pw.length < 8) return fail("Use at least 8 characters.");
  const c = await getCtx(); const { error } = await c.sb.auth.updateUser({ password: pw }); return error ? fail(error.message) : { ok: true, message: "Password updated." };
}
