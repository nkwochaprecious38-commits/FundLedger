import { CtaBand } from "./PageTemplate";
export function Shell({ eyebrow, title, sub, children, cta = true }: { eyebrow: string; title: string; sub?: string; children: React.ReactNode; cta?: boolean }) {
  return (<>
    <section className="relative overflow-hidden border-b border-line bg-pearl pb-16 pt-[140px]"><div className="dots absolute inset-0" />
      <div className="frame frame-pad relative"><div className="eyebrow">{eyebrow}</div><h1 className="h-xl mt-4 max-w-[980px] !text-[clamp(36px,5vw,70px)]">{title}</h1>{sub && <p className="lede mt-6 max-w-[700px]">{sub}</p>}</div></section>
    <section className="bg-white py-16"><div className="frame frame-pad">{children}</div></section>
    {cta && <CtaBand />}
  </>);
}
