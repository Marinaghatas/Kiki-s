interface MotifProps {
  className?: string;
  color?: string;
  size?: number | string;
}

const base = (color: string) => ({ fill: color, stroke: "none" });

export function Sunburst({ className, color = "var(--kiki-terracotta)", size = 120 }: MotifProps) {
  const rays = Array.from({ length: 24 });
  return (
    <svg viewBox="-60 -60 120 120" width={size} height={size} className={className} aria-hidden>
      <g {...base(color)}>
        {rays.map((_, i) => {
          const a = (i / rays.length) * 360;
          return (
            <rect
              key={i}
              x="-1.6"
              y="-52"
              width="3.2"
              height={i % 2 === 0 ? 28 : 18}
              transform={`rotate(${a})`}
              rx="1.2"
            />
          );
        })}
        <circle r="16" />
        <circle r="10" fill="var(--kiki-cream)" />
        <circle r="4" fill={color} />
      </g>
    </svg>
  );
}

export function PalmFan({ className, color = "var(--kiki-terracotta)", size = 140 }: MotifProps) {
  const fronds = 19;
  return (
    <svg viewBox="-70 -10 140 150" width={size} height={size} className={className} aria-hidden>
      <g {...base(color)}>
        {Array.from({ length: fronds }).map((_, i) => {
          const t = (i - (fronds - 1) / 2) / ((fronds - 1) / 2);
          const angle = t * 85;
          const len = 70 - Math.abs(t) * 18;
          return (
            <ellipse
              key={i}
              cx="0"
              cy={-len / 2}
              rx="4"
              ry={len / 2}
              transform={`rotate(${angle})`}
            />
          );
        })}
        <path d="M-2 0 L2 0 L5 130 L-5 130 Z" />
      </g>
    </svg>
  );
}

export function Mandala({ className, color = "var(--kiki-terracotta)", size = 140 }: MotifProps) {
  const petals = 18;
  return (
    <svg viewBox="-70 -70 140 140" width={size} height={size} className={className} aria-hidden>
      <g {...base(color)}>
        {Array.from({ length: petals }).map((_, i) => (
          <ellipse
            key={`o-${i}`}
            cx="0"
            cy="-54"
            rx="3.5"
            ry="12"
            transform={`rotate(${(i / petals) * 360})`}
          />
        ))}
        {Array.from({ length: petals }).map((_, i) => (
          <ellipse
            key={`m-${i}`}
            cx="0"
            cy="-36"
            rx="2.5"
            ry="8"
            transform={`rotate(${(i / petals) * 360 + 10})`}
          />
        ))}
        {Array.from({ length: petals }).map((_, i) => (
          <ellipse
            key={`i-${i}`}
            cx="0"
            cy="-20"
            rx="2"
            ry="5"
            transform={`rotate(${(i / petals) * 360})`}
          />
        ))}
        <circle r="6" />
      </g>
    </svg>
  );
}

export function Crane({ className, color = "var(--kiki-terracotta)", size = 110 }: MotifProps) {
  return (
    <svg viewBox="0 0 120 80" width={size} height={size} className={className} aria-hidden>
      <g {...base(color)}>
        {/* body */}
        <ellipse cx="60" cy="54" rx="10" ry="6" />
        {/* neck + head */}
        <path d="M60 50 Q 64 32 72 22 L 80 18 L 78 24 L 72 28 Q 66 40 64 52 Z" />
        {/* wings */}
        <path d="M58 54 Q 30 20 4 18 Q 30 30 40 46 Q 24 44 8 42 Q 28 52 42 54 Q 30 60 14 62 Q 32 66 46 58 Z" />
        <path d="M62 54 Q 90 20 116 18 Q 90 30 80 46 Q 96 44 112 42 Q 92 52 78 54 Q 90 60 106 62 Q 88 66 74 58 Z" />
        {/* tail */}
        <path d="M56 58 L 42 70 L 50 60 Z" />
      </g>
    </svg>
  );
}

/* Full-bleed repeating pattern using wavy stripes (page 12). */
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

export function CheckerPattern({
  className,
  color = "var(--kiki-blush)",
  opacity = 0.6,
}: MotifProps & { opacity?: number }) {
  return (
    <svg className={className} width="100%" height="100%" aria-hidden style={{ opacity }}>
      <defs>
        <pattern id="kikiCheck" width="60" height="60" patternUnits="userSpaceOnUse">
          <rect width="30" height="30" fill={color} />
          <rect x="30" y="30" width="30" height="30" fill={color} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#kikiCheck)" />
    </svg>
  );
}
