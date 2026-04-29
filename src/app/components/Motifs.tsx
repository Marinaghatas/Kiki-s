interface MotifProps {
  className?: string;
  color?: string;
  size?: number | string;
}

const base = (color: string) => ({ fill: color, stroke: "none" });

/* =========================================================================
   GRAPHIC ELEMENTS — single-symbol motifs
   Based on the Brand Guidelines "Graphic Elements" page:
   PalmFan · DiamondBurst · Mandala disc · Radiant Sun
   ========================================================================= */

/** Radiant sun: long wavy rays around a dotted mandala core (pg 3, far right). */
export function Sunburst({ className, color = "var(--kiki-terracotta)", size = 120 }: MotifProps) {
  const longRays = 18;
  const dots = 28;
  return (
    <svg viewBox="-60 -60 120 120" width={size} height={size} className={className} aria-hidden>
      <g {...base(color)}>
        {/* long, slightly tapered, wavy rays */}
        {Array.from({ length: longRays }).map((_, i) => {
          const a = (i / longRays) * 360;
          return (
            <path
              key={`r-${i}`}
              transform={`rotate(${a})`}
              d="M-2.4 -28 Q -4 -42 -1.6 -52 Q 0 -56 1.6 -52 Q 4 -42 2.4 -28 Z"
            />
          );
        })}
        {/* inner ring */}
        <circle r="22" />
        <circle r="18" fill="var(--kiki-cream)" />
        {/* dot ring (mandala-ish) */}
        {Array.from({ length: dots }).map((_, i) => (
          <circle
            key={`d-${i}`}
            r="1.4"
            cx="0"
            cy="-15"
            transform={`rotate(${(i / dots) * 360})`}
          />
        ))}
        {/* core */}
        <circle r="6" />
        <circle r="2.5" fill="var(--kiki-cream)" />
      </g>
    </svg>
  );
}

/** Stylized palm fan (pg 3, far left) — fronds fanning from a thin trunk. */
export function PalmFan({ className, color = "var(--kiki-terracotta)", size = 140 }: MotifProps) {
  const fronds = 23;
  return (
    <svg viewBox="-70 -10 140 150" width={size} height={size} className={className} aria-hidden>
      <g {...base(color)}>
        {Array.from({ length: fronds }).map((_, i) => {
          const t = (i - (fronds - 1) / 2) / ((fronds - 1) / 2);
          const angle = t * 92;
          const len = 72 - Math.abs(t) * 14;
          const w = 3.4 - Math.abs(t) * 1.2;
          return (
            <path
              key={i}
              transform={`rotate(${angle})`}
              d={`M0 0 Q ${w * 1.2} ${-len * 0.5} 0 ${-len} Q ${-w * 1.2} ${-len * 0.5} 0 0 Z`}
            />
          );
        })}
        {/* trunk */}
        <path d="M-1.6 0 L1.6 0 L4 130 L-4 130 Z" />
      </g>
    </svg>
  );
}

/** Diamond-shaped sunburst (pg 3, second). Leaf-like petals radiating from center. */
export function DiamondBurst({ className, color = "var(--kiki-terracotta)", size = 140 }: MotifProps) {
  const petals = 16;
  return (
    <svg viewBox="-70 -70 140 140" width={size} height={size} className={className} aria-hidden>
      <g {...base(color)}>
        {Array.from({ length: petals }).map((_, i) => {
          const a = (i / petals) * 360;
          const t = i % 4;
          const len = t === 0 ? 60 : t === 2 ? 50 : 38;
          const w = t === 0 ? 9 : 6;
          return (
            <path
              key={i}
              transform={`rotate(${a})`}
              d={`M0 -10 Q ${w} ${-len * 0.55} 0 ${-len} Q ${-w} ${-len * 0.55} 0 -10 Z`}
            />
          );
        })}
        <rect x="-5" y="-5" width="10" height="10" transform="rotate(45)" />
      </g>
    </svg>
  );
}

/** Mandala disc (pg 3, third) — concentric petal rings. */
export function Mandala({ className, color = "var(--kiki-terracotta)", size = 140 }: MotifProps) {
  const outer = 22;
  const middle = 16;
  return (
    <svg viewBox="-70 -70 140 140" width={size} height={size} className={className} aria-hidden>
      <g {...base(color)}>
        {/* outer ring of petals */}
        {Array.from({ length: outer }).map((_, i) => (
          <ellipse
            key={`o-${i}`}
            cx="0"
            cy="-54"
            rx="3.6"
            ry="11"
            transform={`rotate(${(i / outer) * 360})`}
          />
        ))}
        {/* inner petal ring */}
        {Array.from({ length: middle }).map((_, i) => (
          <ellipse
            key={`m-${i}`}
            cx="0"
            cy="-32"
            rx="2.6"
            ry="7"
            transform={`rotate(${(i / middle) * 360 + 8})`}
          />
        ))}
        {/* center flower */}
        {Array.from({ length: 6 }).map((_, i) => (
          <ellipse
            key={`c-${i}`}
            cx="0"
            cy="-10"
            rx="2.4"
            ry="5"
            transform={`rotate(${(i / 6) * 360})`}
          />
        ))}
        <circle r="3" />
      </g>
    </svg>
  );
}

/** Crane with spread wings (used in the Crane brand pattern). */
export function Crane({ className, color = "var(--kiki-terracotta)", size = 110 }: MotifProps) {
  return (
    <svg viewBox="0 0 160 140" width={size} height={size} className={className} aria-hidden>
      <g {...base(color)}>
        {/* head + long beak */}
        <path d="M80 14 Q 84 6 96 4 L 110 6 L 96 14 Q 88 18 84 26 Z" />
        {/* neck */}
        <path d="M76 22 Q 78 50 80 80 L 84 80 Q 84 50 82 22 Z" />
        {/* body */}
        <ellipse cx="80" cy="92" rx="16" ry="20" />
        {/* left wing — feathered fan */}
        {Array.from({ length: 9 }).map((_, i) => {
          const a = -10 - i * 9;
          const len = 60 - i * 1.5;
          return (
            <path
              key={`lw-${i}`}
              transform={`translate(70 78) rotate(${a})`}
              d={`M0 0 Q -4 ${-len * 0.55} 0 ${-len} Q 4 ${-len * 0.55} 0 0 Z`}
            />
          );
        })}
        {/* right wing — feathered fan */}
        {Array.from({ length: 9 }).map((_, i) => {
          const a = 10 + i * 9;
          const len = 60 - i * 1.5;
          return (
            <path
              key={`rw-${i}`}
              transform={`translate(90 78) rotate(${a})`}
              d={`M0 0 Q -4 ${-len * 0.55} 0 ${-len} Q 4 ${-len * 0.55} 0 0 Z`}
            />
          );
        })}
        {/* tail feathers */}
        {Array.from({ length: 5 }).map((_, i) => (
          <path
            key={`t-${i}`}
            transform={`translate(80 110) rotate(${-12 + i * 6})`}
            d="M0 0 Q -2 14 0 28 Q 2 14 0 0 Z"
          />
        ))}
      </g>
    </svg>
  );
}

/* =========================================================================
   BRAND PATTERNS — repeating, full-bleed background tiles
   ========================================================================= */

/** Wavy vertical stripes — kept for legacy use as a subtle texture. */
export function WavyStripesPattern({
  className,
  color = "var(--kiki-terracotta)",
  opacity = 0.35,
}: MotifProps & { opacity?: number }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="100%"
      height="100%"
      aria-hidden
      style={{ opacity }}
    >
      <defs>
        <pattern id="kikiWavy" x="0" y="0" width="40" height="120" patternUnits="userSpaceOnUse">
          <path
            d="M20 0 Q 10 30 20 60 T 20 120"
            stroke={color}
            strokeWidth="3"
            fill="none"
            strokeLinecap="round"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#kikiWavy)" />
    </svg>
  );
}

/* ==========================================================================
   The 6 SUGGESTED PATTERNS from the brand guidelines, recreated 1:1.
   Palette: terracotta (#E35F40) on cream (#FCF8EF), or soft-pink on cream.
   Background plate is included so each tile reads at full strength like
   the reference; pass `bg="transparent"` to overlay them on a custom surface.
   ========================================================================== */

interface PatternProps extends MotifProps {
  opacity?: number;
  bg?: string;
}

/** 1 — Painted terracotta vertical stripes on cream (pg 2, top-left). */
export function PaintedStripesPattern({
  className,
  color = "var(--kiki-terracotta)",
  bg = "var(--kiki-cream)",
  opacity = 1,
}: PatternProps) {
  return (
    <svg className={className} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden style={{ opacity }}>
      <defs>
        <pattern id="kikiPaintStripes" width="80" height="200" patternUnits="userSpaceOnUse">
          {/* dark painted stripe */}
          <path
            d="M14 0 Q 11 50 15 100 Q 12 150 14 200 L 30 200 Q 33 150 29 100 Q 32 50 30 0 Z"
            fill={color}
          />
          {/* lighter painted stripe (slightly faded) */}
          <path
            d="M50 0 Q 47 50 51 100 Q 48 150 50 200 L 66 200 Q 69 150 65 100 Q 68 50 66 0 Z"
            fill={color}
            opacity="0.78"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={bg} />
      <rect width="100%" height="100%" fill="url(#kikiPaintStripes)" />
    </svg>
  );
}

/** 2 — Wavy hand-drawn vertical lines with thin dotted columns (pg 2, top-middle). */
export function WavyLinesDotsPattern({
  className,
  color = "var(--kiki-terracotta)",
  bg = "var(--kiki-cream)",
  opacity = 1,
}: PatternProps) {
  return (
    <svg className={className} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden style={{ opacity }}>
      <defs>
        <pattern id="kikiWavyDots" width="120" height="240" patternUnits="userSpaceOnUse">
          {/* hand-drawn wavy lines */}
          <path d="M20 0 Q 14 60 22 120 Q 16 180 20 240" stroke={color} strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M60 0 Q 66 60 58 120 Q 64 180 60 240" stroke={color} strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M100 0 Q 94 60 102 120 Q 96 180 100 240" stroke={color} strokeWidth="5" fill="none" strokeLinecap="round" />
          {/* thin dotted columns between */}
          {Array.from({ length: 30 }).map((_, i) => (
            <circle key={`d1-${i}`} cx="40" cy={4 + i * 8} r="1.1" fill="#1a1a1a" />
          ))}
          {Array.from({ length: 30 }).map((_, i) => (
            <circle key={`d2-${i}`} cx="80" cy={4 + i * 8} r="1.1" fill="#1a1a1a" />
          ))}
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={bg} />
      <rect width="100%" height="100%" fill="url(#kikiWavyDots)" />
    </svg>
  );
}

/** 3 — Soft offset blush checkerboard on cream (pg 2, top-right). */
export function CheckerPattern({
  className,
  color = "var(--kiki-blush)",
  bg = "var(--kiki-cream)",
  opacity = 1,
}: PatternProps) {
  return (
    <svg className={className} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden style={{ opacity }}>
      <defs>
        <pattern id="kikiCheck" width="160" height="160" patternUnits="userSpaceOnUse">
          <rect x="0"  y="0"   width="80" height="80" fill={color} opacity="0.55" />
          <rect x="80" y="80"  width="80" height="80" fill={color} opacity="0.55" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={bg} />
      <rect width="100%" height="100%" fill="url(#kikiCheck)" />
    </svg>
  );
}

/** 4 — Large soft-pink ribbon swirls on cream (pg 2, bottom-left). */
export function RibbonSwirlsPattern({
  className,
  color = "var(--kiki-soft-pink)",
  bg = "var(--kiki-cream)",
  opacity = 1,
}: PatternProps) {
  return (
    <svg className={className} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden style={{ opacity }}>
      <defs>
        <pattern id="kikiRibbon" width="520" height="520" patternUnits="userSpaceOnUse">
          {/* fat looping ribbon */}
          <path
            d="M-40 360
               C 60 360 120 260 120 200
               C 120 120 60 60 140 60
               C 220 60 240 160 200 220
               C 160 280 60 280 60 220
               C 60 160 140 140 200 180
               C 280 230 320 360 420 360
               C 520 360 560 280 560 220"
            stroke={color}
            strokeWidth="56"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={bg} />
      <rect width="100%" height="100%" fill="url(#kikiRibbon)" />
    </svg>
  );
}

/** 5 — Abstract organic squiggles & blobs (pg 2, bottom-middle). */
export function OrganicSquigglesPattern({
  className,
  color = "var(--kiki-terracotta)",
  bg = "var(--kiki-cream)",
  opacity = 1,
}: PatternProps) {
  return (
    <svg className={className} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden style={{ opacity }}>
      <defs>
        <pattern id="kikiSquiggle" width="320" height="320" patternUnits="userSpaceOnUse">
          <g fill={color}>
            {/* swooshes */}
            <path d="M30 50 Q 80 10 130 60 Q 100 90 60 80 Q 20 80 30 50 Z" />
            <path d="M180 30 Q 230 20 260 60 Q 240 90 200 80 Q 170 70 180 30 Z" />
            {/* circles */}
            <circle cx="180" cy="120" r="14" />
            <circle cx="80"  cy="170" r="10" />
            <circle cx="270" cy="200" r="9" />
            {/* rings */}
            <path d="M150 150 a 18 18 0 1 1 0.1 0 Z M150 150 a 9 9 0 1 0 -0.1 0 Z" fillRule="evenodd" />
            {/* swirls */}
            <path d="M40 220 Q 70 190 100 220 Q 130 250 100 270 Q 70 290 50 270 Q 30 250 40 220 Z" />
            <path d="M220 250 Q 250 230 280 260 Q 290 290 260 300 Q 230 310 220 280 Q 215 260 220 250 Z" />
            {/* commas / drops */}
            <path d="M120 110 Q 130 100 140 110 Q 145 130 130 130 Q 115 130 120 110 Z" />
            <path d="M250 140 Q 260 130 270 140 Q 275 160 260 160 Q 245 160 250 140 Z" />
            <path d="M70 280 Q 80 270 90 280 Q 95 300 80 300 Q 65 300 70 280 Z" />
            <path d="M200 200 Q 215 195 220 210 Q 218 225 205 225 Q 195 220 200 200 Z" />
            {/* small flick marks */}
            <path d="M30 130 q 8 -4 14 0 q -2 8 -8 8 q -8 -2 -6 -8 Z" />
            <path d="M280 80 q 8 -4 14 0 q -2 8 -8 8 q -8 -2 -6 -8 Z" />
            <path d="M170 290 q 8 -4 14 0 q -2 8 -8 8 q -8 -2 -6 -8 Z" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={bg} />
      <rect width="100%" height="100%" fill="url(#kikiSquiggle)" />
    </svg>
  );
}

/** 6 — Fish-scale / organic mosaic in soft-pink line on cream (pg 2, bottom-right). */
export function FishScalePattern({
  className,
  color = "var(--kiki-soft-pink)",
  bg = "var(--kiki-cream)",
  opacity = 1,
}: PatternProps) {
  return (
    <svg className={className} width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden style={{ opacity }}>
      <defs>
        <pattern id="kikiScale" width="44" height="22" patternUnits="userSpaceOnUse">
          {/* row 1 — scallops */}
          <path d="M0 22 Q 11 0 22 22 Q 33 0 44 22" stroke={color} strokeWidth="1.4" fill="none" />
          {/* row 2 — offset scallops creating a woven scale look */}
          <path d="M-22 11 Q -11 -11 0 11 Q 11 -11 22 11 Q 33 -11 44 11 Q 55 -11 66 11" stroke={color} strokeWidth="1.4" fill="none" />
          {/* tiny radial lines inside scales for the hand-drawn feel */}
          <path d="M11 22 Q 11 14 6 12" stroke={color} strokeWidth="0.7" fill="none" />
          <path d="M11 22 Q 11 14 16 12" stroke={color} strokeWidth="0.7" fill="none" />
          <path d="M33 22 Q 33 14 28 12" stroke={color} strokeWidth="0.7" fill="none" />
          <path d="M33 22 Q 33 14 38 12" stroke={color} strokeWidth="0.7" fill="none" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={bg} />
      <rect width="100%" height="100%" fill="url(#kikiScale)" />
    </svg>
  );
}

/** Scattered leaf clusters (pg 1, top-left tile). */
export function LeafClusterPattern({
  className,
  color = "var(--kiki-terracotta)",
  opacity = 0.55,
}: MotifProps & { opacity?: number }) {
  // 5 leaves arranged like a small bunch
  const cluster = (
    <g>
      {Array.from({ length: 5 }).map((_, i) => {
        const a = -40 + i * 20;
        return (
          <ellipse
            key={i}
            cx="0"
            cy="-10"
            rx="3.2"
            ry="8"
            transform={`rotate(${a})`}
            fill={color}
          />
        );
      })}
    </g>
  );
  return (
    <svg className={className} width="100%" height="100%" aria-hidden style={{ opacity }}>
      <defs>
        <pattern id="kikiLeaves" width="180" height="180" patternUnits="userSpaceOnUse">
          <g transform="translate(35 40)">{cluster}</g>
          <g transform="translate(140 90) rotate(180)">{cluster}</g>
          <g transform="translate(70 150) rotate(45)">{cluster}</g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#kikiLeaves)" />
    </svg>
  );
}

/** Repeating crane tile (pg 1, top-right). */
export function CranePattern({
  className,
  color = "var(--kiki-terracotta)",
  opacity = 0.5,
}: MotifProps & { opacity?: number }) {
  return (
    <svg className={className} width="100%" height="100%" aria-hidden style={{ opacity }}>
      <defs>
        <pattern id="kikiCrane" width="160" height="140" patternUnits="userSpaceOnUse">
          <g fill={color}>
            <g transform="translate(0 0)">
              {/* mini crane silhouette inline (kept minimal so the tile stays light) */}
              <path d="M80 14 Q 84 6 96 4 L 110 6 L 96 14 Q 88 18 84 26 Z" />
              <path d="M76 22 Q 78 50 80 80 L 84 80 Q 84 50 82 22 Z" />
              <ellipse cx="80" cy="92" rx="14" ry="18" />
              {Array.from({ length: 8 }).map((_, i) => {
                const a = -10 - i * 9;
                const len = 56 - i * 1.5;
                return (
                  <path
                    key={`l-${i}`}
                    transform={`translate(70 78) rotate(${a})`}
                    d={`M0 0 Q -4 ${-len * 0.55} 0 ${-len} Q 4 ${-len * 0.55} 0 0 Z`}
                  />
                );
              })}
              {Array.from({ length: 8 }).map((_, i) => {
                const a = 10 + i * 9;
                const len = 56 - i * 1.5;
                return (
                  <path
                    key={`r-${i}`}
                    transform={`translate(90 78) rotate(${a})`}
                    d={`M0 0 Q -4 ${-len * 0.55} 0 ${-len} Q 4 ${-len * 0.55} 0 0 Z`}
                  />
                );
              })}
            </g>
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#kikiCrane)" />
    </svg>
  );
}

