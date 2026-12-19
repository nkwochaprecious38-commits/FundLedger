// FundLedger mark: three leaf-shaped bars (teal, gold, navy) rebuilt as SVG from the supplied logo
// so it stays crisp and can switch to a light wordmark on dark backgrounds.
export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size * 1.0} viewBox="0 0 64 64" fill="none" aria-hidden>
      <path d="M2 40c0-8 6-15 14-17v26c0 6-3 10-8 12C4 59 2 52 2 40Z" fill="#3a8b8c" />
      <path d="M20 22c0-6 4-11 10-13v34c0 6-4 11-10 13V22Z" fill="#2f7d82" />
      <path d="M36 14c0-5 5-10 12-11 1 9-1 16-6 20-3 2-6 2-6 2V14Z" fill="#c9a96e" />
      <path d="M36 28c6-1 12-1 14 0 1 11-1 22-8 29-3 3-6 4-6 4V28Z" fill="#142b4a" />
    </svg>
  );
}
export function Logo({ light = false, size = 30 }: { light?: boolean; size?: number }) {
  return (
    <span className="inline-flex items-center gap-2" aria-label="FundLedger">
      <LogoMark size={size + 6} />
      <span style={{ fontSize: size * 0.9, letterSpacing: "-0.04em" }} className={`font-bold leading-none ${light ? "text-white" : "text-[#142b4a]"}`}>
        FundLedger
      </span>
    </span>
  );
}
