interface MotifProps {
  className?: string;
  color?: string;
  size?: number | string;
}

interface PatternProps extends MotifProps {
  opacity?: number;
  bg?: string;
}

/* =========================================================================
   GRAPHIC ELEMENTS — backed by the four brand PNGs (ELM01–ELM04).
   Each PNG is opaque black; we render it through a CSS mask so any color
   from the website palette can tint it. The same component API is kept
   (className, color, size) so all existing call sites stay untouched.
   ========================================================================= */

const motifBase = (color: string, src: string, size: number | string) => {
  const sz = typeof size === "number" ? `${size}px` : size;
  return {
    width: sz,
    height: sz,
    backgroundColor: color,
    WebkitMaskImage: `url(${src})`,
    maskImage: `url(${src})`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
    display: "inline-block",
  } as React.CSSProperties;
};

/** Radiant sun — ELM01. Replaces the previous geometric sunburst.  */
export function Sunburst({ className, color = "var(--kiki-terracotta)", size = 120 }: MotifProps) {
  return (
    <span
      className={className}
      aria-hidden
      style={motifBase(color, "/elm01.png", size)}
    />
  );
}

/** Mandala disc — ELM02. Replaces the previous concentric petal mandala. */
export function Mandala({ className, color = "var(--kiki-terracotta)", size = 140 }: MotifProps) {
  return (
    <span
      className={className}
      aria-hidden
      style={motifBase(color, "/elm02.png", size)}
    />
  );
}

/** Diamond burst — ELM03. Replaces the previous leaf-petal diamond. */
export function DiamondBurst({ className, color = "var(--kiki-terracotta)", size = 140 }: MotifProps) {
  return (
    <span
      className={className}
      aria-hidden
      style={motifBase(color, "/elm03.png", size)}
    />
  );
}

/** Palm fan — ELM04. Replaces the previous frond-fan motif. */
export function PalmFan({ className, color = "var(--kiki-terracotta)", size = 140 }: MotifProps) {
  return (
    <span
      className={className}
      aria-hidden
      style={motifBase(color, "/elm04.png", size)}
    />
  );
}

/** Crane — fall-through to the palm fan element so any legacy import keeps
 *  rendering one of the four approved graphics. */
export function Crane({ className, color = "var(--kiki-terracotta)", size = 110 }: MotifProps) {
  return (
    <span
      className={className}
      aria-hidden
      style={motifBase(color, "/elm04.png", size)}
    />
  );
}

/* =========================================================================
   BACKGROUND PATTERNS — naturally-scattered tiles of the four new graphics.
   Replaces every legacy SVG pattern with a randomized scatter so the same
   four shapes appear softly across each section instead of full-bleed
   tile-perfect repeats. Component API (color, bg, opacity) is preserved.
   ========================================================================= */

/** Pseudo-random sequence — deterministic so SSR / re-renders stay stable.
 *  Cached per seed so 9 scatter sections don't recompute on each render. */
type ScatterItem = { x: number; y: number; r: number; s: number; src: string; o: number };
const scatterCache = new Map<number, ScatterItem[]>();
function scatter(seed: number): ScatterItem[] {
  const cached = scatterCache.get(seed);
  if (cached) return cached;
  const out: ScatterItem[] = [];
  const srcs = ["/elm01.png", "/elm02.png", "/elm03.png", "/elm04.png"];
  let v = seed;
  for (let i = 0; i < 18; i++) {
    v = (v * 9301 + 49297) % 233280;
    const x = (v / 233280) * 100;
    v = (v * 9301 + 49297) % 233280;
    const y = (v / 233280) * 100;
    v = (v * 9301 + 49297) % 233280;
    const r = (v / 233280) * 360;
    v = (v * 9301 + 49297) % 233280;
    const s = 60 + (v / 233280) * 140; // 60–200px
    v = (v * 9301 + 49297) % 233280;
    const idx = Math.floor((v / 233280) * srcs.length);
    v = (v * 9301 + 49297) % 233280;
    const o = 0.5 + (v / 233280) * 0.5; // 0.5–1.0 inside the parent opacity
    out.push({ x, y, r, s, src: srcs[idx], o });
  }
  scatterCache.set(seed, out);
  return out;
}

function ScatterField({
  className,
  color,
  bg,
  opacity,
  seed,
  density = 1,
}: PatternProps & { seed: number; density?: number }) {
  const items = scatter(seed).slice(0, Math.round(18 * density));
  return (
    <div
      className={className}
      aria-hidden
      style={{
        position: "absolute",
        inset: 0,
        opacity,
        background: bg,
        overflow: "hidden",
        pointerEvents: "none",
      }}
    >
      {items.map((it, i) => (
        <span
          key={i}
          className="kiki-motif-drift"
          style={{
            position: "absolute",
            left: `${it.x}%`,
            top: `${it.y}%`,
            width: `${it.s}px`,
            height: `${it.s}px`,
            transform: `translate(-50%, -50%) rotate(${it.r}deg)`,
            backgroundColor: color,
            WebkitMaskImage: `url(${it.src})`,
            maskImage: `url(${it.src})`,
            WebkitMaskSize: "contain",
            maskSize: "contain",
            WebkitMaskRepeat: "no-repeat",
            maskRepeat: "no-repeat",
            WebkitMaskPosition: "center",
            maskPosition: "center",
            opacity: it.o,
            animationDelay: `${(i % 7) * 0.6}s`,
          }}
        />
      ))}
    </div>
  );
}

export function WavyStripesPattern({
  className,
  color = "var(--kiki-terracotta)",
  bg = "transparent",
  opacity = 0.35,
}: PatternProps) {
  return <ScatterField className={className} color={color} bg={bg} opacity={opacity} seed={101} density={0.7} />;
}

export function PaintedStripesPattern({
  className,
  color = "var(--kiki-terracotta)",
  bg = "var(--kiki-cream)",
  opacity = 1,
}: PatternProps) {
  return <ScatterField className={className} color={color} bg={bg} opacity={opacity} seed={211} density={0.8} />;
}

export function WavyLinesDotsPattern({
  className,
  color = "var(--kiki-terracotta)",
  bg = "transparent",
  opacity = 0.35,
}: PatternProps) {
  return <ScatterField className={className} color={color} bg={bg} opacity={opacity} seed={307} density={0.65} />;
}

export function CheckerPattern({
  className,
  color = "var(--kiki-blush)",
  bg = "var(--kiki-cream)",
  opacity = 0.45,
}: PatternProps) {
  return <ScatterField className={className} color={color} bg={bg} opacity={opacity} seed={419} density={0.6} />;
}

export function RibbonSwirlsPattern({
  className,
  color = "var(--kiki-soft-pink)",
  bg = "transparent",
  opacity = 0.6,
}: PatternProps) {
  return <ScatterField className={className} color={color} bg={bg} opacity={opacity} seed={521} density={0.7} />;
}

export function OrganicSquigglesPattern({
  className,
  color = "var(--kiki-terracotta)",
  bg = "transparent",
  opacity = 0.5,
}: PatternProps) {
  return <ScatterField className={className} color={color} bg={bg} opacity={opacity} seed={613} density={0.7} />;
}

export function FishScalePattern({
  className,
  color = "var(--kiki-soft-pink)",
  bg = "transparent",
  opacity = 0.5,
}: PatternProps) {
  return <ScatterField className={className} color={color} bg={bg} opacity={opacity} seed={719} density={0.6} />;
}

export function LeafClusterPattern({
  className,
  color = "var(--kiki-terracotta)",
  bg = "transparent",
  opacity = 0.55,
}: PatternProps) {
  return <ScatterField className={className} color={color} bg={bg} opacity={opacity} seed={829} density={0.65} />;
}

export function CranePattern({
  className,
  color = "var(--kiki-terracotta)",
  bg = "transparent",
  opacity = 0.5,
}: PatternProps) {
  return <ScatterField className={className} color={color} bg={bg} opacity={opacity} seed={937} density={0.6} />;
}
