interface LogoProps {
  variant?: "wordmark" | "beach";
  color?: string;
  scriptColor?: string;
  className?: string;
  title?: string;
}

/**
 * KIKI'S wordmark — drawn as geometric SVG paths to match the brand guide
 * (Roc Grotesk Wide Black, page 4/5). The signature is:
 *   • ultra-heavy stems
 *   • second K is MIRRORED (stem on right, diagonals pointing left)
 *   • tight letter spacing with the I's kissing the K stems
 *
 *   [ K ][ I ][ Ǩ (mirrored) ][ I ]['][ S ]
 */

// --- geometry -----------------------------------------------------------
const H = 300;        // letter cap height
const STEM = 74;      // stem thickness (very heavy — Black weight)
const K_W = 200;      // full K width (stem + diagonal span)
const I_W = STEM;     // I is just a stem
const GAP = 6;        // almost-touching
const S_W = 180;
const APO_W = 46;
const APO_H = H * 0.3;

/** Standard K — stem LEFT, diagonals RIGHT. Diagonals meet the stem at mid. */
function K({ x }: { x: number }) {
  const stemL = x;
  const stemR = x + STEM;
  const right = x + K_W;
  const mid = H / 2;
  // diagonal widths (the two slanted arms)
  const armW = STEM * 1.05;
  return (
    <>
      <rect x={stemL} y={0} width={STEM} height={H} />
      {/* upper arm: from mid of stem up to top-right */}
      <polygon
        points={`
          ${stemR - 2},${mid + armW * 0.35}
          ${stemR - 2},${mid - armW * 0.35}
          ${right - armW},0
          ${right},0
        `}
      />
      {/* lower arm */}
      <polygon
        points={`
          ${stemR - 2},${mid - armW * 0.35}
          ${stemR - 2},${mid + armW * 0.35}
          ${right - armW},${H}
          ${right},${H}
        `}
      />
    </>
  );
}

/** Mirrored K — stem RIGHT, diagonals LEFT. */
function KMirror({ x }: { x: number }) {
  const left = x;
  const stemL = x + K_W - STEM;
  const stemR = x + K_W;
  const mid = H / 2;
  const armW = STEM * 1.05;
  return (
    <>
      <rect x={stemL} y={0} width={STEM} height={H} />
      <polygon
        points={`
          ${stemL + 2},${mid + armW * 0.35}
          ${stemL + 2},${mid - armW * 0.35}
          ${left + armW},0
          ${left},0
        `}
      />
      <polygon
        points={`
          ${stemL + 2},${mid - armW * 0.35}
          ${stemL + 2},${mid + armW * 0.35}
          ${left + armW},${H}
          ${left},${H}
        `}
      />
    </>
  );
}

function I({ x }: { x: number }) {
  return <rect x={x} y={0} width={I_W} height={H} />;
}

/** Heavy grotesk S, built from five rectangles. */
function S({ x }: { x: number }) {
  const barH = STEM;
  const midY = H / 2 - barH / 2;
  return (
    <>
      {/* top bar */}
      <rect x={x} y={0} width={S_W} height={barH} />
      {/* upper-left stem */}
      <rect x={x} y={0} width={STEM} height={H / 2 + barH / 2} />
      {/* middle bar */}
      <rect x={x} y={midY} width={S_W} height={barH} />
      {/* lower-right stem */}
      <rect
        x={x + S_W - STEM}
        y={H / 2 - barH / 2}
        width={STEM}
        height={H / 2 + barH / 2}
      />
      {/* bottom bar */}
      <rect x={x} y={H - barH} width={S_W} height={barH} />
    </>
  );
}

/** Apostrophe — thick wedge sitting above the cap line. */
function Apostrophe({ x }: { x: number }) {
  return <rect x={x} y={0} width={APO_W} height={APO_H} rx="4" />;
}

export function Logo({
  variant = "wordmark",
  color = "currentColor",
  scriptColor = "var(--kiki-yellow)",
  className = "",
  title = "KIKI'S",
}: LogoProps) {
  const xK1 = 0;
  const xI1 = xK1 + K_W + GAP;
  const xK2 = xI1 + I_W + GAP;
  const xI2 = xK2 + K_W + GAP;
  const xApo = xI2 + I_W + GAP * 1.5;
  const xS = xApo + APO_W + GAP * 1.5;
  const totalW = xS + S_W;

  const pad = 18;
  // "Beach" script sits just below the wordmark's baseline, slightly
  // overlapping into the descender area — enough clearance for the script.
  const extraBottom = variant === "beach" ? 140 : 0;
  const viewW = totalW + pad * 2;
  const viewH = H + pad * 2 + extraBottom;

  // Position "Beach" under the right half of KIKI'S (starts around 2nd K,
  // extends past S), just a little below the baseline.
  const beachX = pad + xK2 + K_W * 0.1;
  const beachY = pad + H + 110;
  const beachRotate = -8;

  return (
    <svg
      viewBox={`0 0 ${viewW} ${viewH}`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <title>{title}</title>
      <g transform={`translate(${pad}, ${pad})`} fill={color}>
        <K x={xK1} />
        <I x={xI1} />
        <KMirror x={xK2} />
        <I x={xI2} />
        <Apostrophe x={xApo} />
        <S x={xS} />
      </g>

      {variant === "beach" && (
        <text
          x={beachX}
          y={beachY}
          fill={scriptColor}
          style={{
            fontFamily: "'Homemade Apple', 'Caveat Brush', var(--font-script)",
            fontWeight: 400,
            fontSize: "150px",
            letterSpacing: "-0.02em",
          }}
          transform={`rotate(${beachRotate} ${beachX} ${beachY})`}
        >
          Beach
        </text>
      )}
    </svg>
  );
}
