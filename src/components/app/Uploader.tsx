"use client";
import { useRef, useState } from "react";
import { Loader2, Paperclip, Upload } from "lucide-react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase/client";
import { useToast } from "./ui";
import { extractReceipt, registerReceipt } from "@/app/(app)/app/actions";

const OK = /^(image\/(png|jpe?g|webp|gif|heic)|application\/pdf)$/;
async function upload(orgId: string, folder: string, file: File) {
  if (!OK.test(file.type)) throw new Error("Only images and PDFs are supported.");
  if (file.size > 10 * 1024 * 1024) throw new Error("Files must be 10 MB or smaller.");
  const path = `${orgId}/${folder}/${crypto.randomUUID()}-${file.name.replace(/[^\w.\-]/g, "_")}`;
  const { error } = await supabaseBrowser().storage.from("fl-documents").upload(path, file, { contentType: file.type });
  if (error) throw new Error(error.message.includes("not found") ? "Storage bucket missing. Run the SQL migration." : error.message);
  return path;
}

export function ReceiptUploader({ orgId }: { orgId: string }) {
  const ref = useRef<HTMLInputElement>(null); const [busy, setBusy] = useState(""); const toast = useToast(); const r = useRouter(); const [drag, setDrag] = useState(false);
  async function handle(files: FileList | null) {
    if (!files?.length) return;
    for (const f of Array.from(files)) {
      try {
        setBusy(`Uploading ${f.name}…`); const path = await upload(orgId, "receipts", f);
        const reg = await registerReceipt(path, f.name); if (!reg.ok || !reg.id) { toast(reg); continue; }
        setBusy(`Reading ${f.name}…`); toast(await extractReceipt(reg.id));
      } catch (e) { toast({ ok: false, message: (e as Error).message }); }
    }
    setBusy(""); r.refresh(); if (ref.current) ref.current.value = "";
  }
  return (
    <div onDragOver={(e) => { e.preventDefault(); setDrag(true); }} onDragLeave={() => setDrag(false)} onDrop={(e) => { e.preventDefault(); setDrag(false); handle(e.dataTransfer.files); }}
      className={`flex flex-col items-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${drag ? "border-jade-dark bg-jade-light/40" : "border-line bg-white"}`}>
      <input ref={ref} type="file" multiple accept="image/*,application/pdf" hidden onChange={(e) => handle(e.target.files)} />
      <Upload className="text-sapphire" /><p className="mt-3 font-semibold">Drop receipts here, or choose files</p><p className="text-[13px] text-hero-grey">Images and PDFs up to 10 MB. Each read costs 2 AI credits.</p>
      <button disabled={!!busy} onClick={() => ref.current?.click()} className="btn btn-primary mt-4 !h-10">{busy ? <><Loader2 size={15} className="animate-spin" />{busy}</> : "Choose files"}</button>
    </div>
  );
}

/** Attach a file to a form: uploads immediately and stores the path in a hidden input. */
export function AttachField({ orgId, folder }: { orgId: string; folder: string }) {
  const [path, setPath] = useState(""); const [name, setName] = useState(""); const [busy, setBusy] = useState(false); const toast = useToast();
  return (<div><label className="label">Attachment (optional)</label><input type="hidden" name="file_path" value={path} />
    <label className="input flex cursor-pointer items-center gap-2 !text-[13px] text-champion">{busy ? <Loader2 size={14} className="animate-spin" /> : <Paperclip size={14} />}{name || "Attach invoice or receipt"}
      <input type="file" hidden accept="image/*,application/pdf" onChange={async (e) => { const f = e.target.files?.[0]; if (!f) return; setBusy(true); try { setPath(await upload(orgId, folder, f)); setName(f.name); } catch (er) { toast({ ok: false, message: (er as Error).message }); } setBusy(false); }} /></label></div>);
}
