export function PageHead({ title, sub, children }: { title: string; sub?: string; children?: React.ReactNode }) {
  return (<div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><h1 className="text-[30px] font-medium tracking-[-0.035em]">{title}</h1>{sub && <p className="mt-1 max-w-[640px] text-[15px] text-champion">{sub}</p>}</div><div className="flex flex-wrap items-center gap-2">{children}</div></div>);
}
export function Empty({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (<div className="card flex flex-col items-center px-6 py-14 text-center"><div className="grid h-12 w-12 place-items-center rounded-xl bg-mist text-sapphire">✦</div><h3 className="mt-4 text-[18px] font-semibold">{title}</h3><p className="mt-1 max-w-[420px] text-[14px] text-champion">{text}</p><div className="mt-5 flex gap-2">{children}</div></div>);
}
