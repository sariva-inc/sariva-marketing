export function LogoMark({ size = 32 }: { size?: number }) {
  // Existing /sariva-mark.svg, unmodified; cropped to its rounded tile.
  const inner = Math.round((size * 180) / 124);
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center overflow-hidden"
      style={{ width: size, height: size, borderRadius: size * 0.24 }}
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/sariva-mark.svg" alt="" width={inner} height={inner} style={{ maxWidth: "none" }} />
    </span>
  );
}
