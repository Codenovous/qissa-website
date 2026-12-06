import { archPath } from "@/lib/arch";

type Props = { w?: number; h?: number; lobes?: number; inset?: number; className?: string; strokeWidth?: number };

/** Gold outline of a Mughal cusped arch; stretches to its box. */
export function Arch({ w = 200, h = 300, lobes = 6, inset = 0, className, strokeWidth = 1.4 }: Props) {
  const d = archPath(w, h, lobes);
  return (
    <svg className={className} viewBox={`-4 -4 ${w + 8} ${h + 8}`} preserveAspectRatio="none" aria-hidden="true">
      <path d={d} fill="none" stroke="currentColor" strokeWidth={strokeWidth} vectorEffect="non-scaling-stroke" />
      {inset > 0 && (
        <g transform={`translate(${inset},${inset * 1.4}) scale(${(w - 2 * inset) / w},${(h - inset * 1.4) / h})`}>
          <path d={d} fill="none" stroke="currentColor" strokeOpacity={0.55} strokeWidth={1} vectorEffect="non-scaling-stroke" />
        </g>
      )}
    </svg>
  );
}

/** Rendered once in the layout: clip-path used by `.arch-frame .win` (3:4 windows). */
export function ArchClipDefs() {
  const d = archPath(100, 133.33, 6, false);
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <clipPath id="qissa-arch-clip" clipPathUnits="objectBoundingBox">
        <path d={d} transform="scale(0.01 0.0075)" />
      </clipPath>
      <symbol id="qissa-corner" viewBox="0 0 100 100">
        <g fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M2 98 V20 Q2 2 20 2 H98" />
          <path d="M10 98 V26 Q10 10 26 10 H98" opacity=".6" />
          <path d="M22 22 q14 -2 20 8 q-12 2 -20 -8z M22 22 q-2 14 8 20 q2 -12 -8 -20z" />
          <circle cx="22" cy="22" r="2.5" fill="currentColor" />
          <path d="M46 6 l3 4 -3 4 -3 -4z M6 46 l4 3 -4 3 -4 -3z" fill="currentColor" />
        </g>
      </symbol>
    </svg>
  );
}

export function Corners() {
  return (
    <>
      {["tl", "tr", "bl", "br"].map((c) => (
        <svg key={c} className={`corner ${c}`} aria-hidden="true">
          <use href="#qissa-corner" />
        </svg>
      ))}
    </>
  );
}

export function Divider({ light = false, start = false }: { light?: boolean; start?: boolean }) {
  return (
    <div className={`divider${light ? " light" : ""}${start ? " start" : ""}`} aria-hidden="true">
      <i />
    </div>
  );
}
