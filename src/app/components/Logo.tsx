interface LogoProps {
  variant?: "wordmark" | "beach";
  color?: string;
  scriptColor?: string;
  className?: string;
  title?: string;
}

/* ---------------------------------------------------------------------------
   KIKI'S wordmark — drawn as geometric SVG paths to match the reference:
   ultra-heavy stems, second K mirrored, thick apostrophe, custom heavy S.
   No font dependency; scales crisply at any size.
   --------------------------------------------------------------------------- */

const H = 300;
const STEM = 78;
const K_W = 230;
const I_W = STEM;
const GAP = 4;
const S_W = 210;
const APO_W = 52;
const APO_H = H * 0.32;

function K({ x }: { x: number }) {
  const stemL = x;
  const stemR = x + STEM;
  const right = x + K_W;
  const mid = H / 2;
  const arm = STEM * 1.0;
  return (
    <>
      <rect x={stemL} y={0} width={STEM} height={H} />
      <polygon
        points={`
          ${stemR - 2},${mid + arm * 0.4}
          ${stemR - 2},${mid - arm * 0.4}
          ${right - arm},0
          ${right},0
        `}
      />
      <polygon
        points={`
          ${stemR - 2},${mid - arm * 0.4}
          ${stemR - 2},${mid + arm * 0.4}
          ${right - arm},${H}
          ${right},${H}
        `}
      />
    </>
  );
}

function KMirror({ x }: { x: number }) {
  const left = x;
  const stemL = x + K_W - STEM;
  const mid = H / 2;
  const arm = STEM * 1.0;
  return (
    <>
      <rect x={stemL} y={0} width={STEM} height={H} />
      <polygon
        points={`
          ${stemL + 2},${mid + arm * 0.4}
          ${stemL + 2},${mid - arm * 0.4}
          ${left + arm},0
          ${left},0
        `}
      />
      <polygon
        points={`
          ${stemL + 2},${mid - arm * 0.4}
          ${stemL + 2},${mid + arm * 0.4}
          ${left + arm},${H}
          ${left},${H}
        `}
      />
    </>
  );
}

function I({ x }: { x: number }) {
  return <rect x={x} y={0} width={I_W} height={H} />;
}

function Apostrophe({ x }: { x: number }) {
  return <rect x={x} y={0} width={APO_W} height={APO_H} rx="6" />;
}

function S({ x }: { x: number }) {
  const r = STEM * 0.85;
  const w = S_W;
  const stem = STEM;
  const half = H / 2;
  return (
    <g>
      <path
        d={`M ${x} ${0}
            H ${x + w - r}
            Q ${x + w} ${0} ${x + w} ${r}
            V ${stem}
            H ${x}
            Z`}
      />
      <rect x={x} y={0} width={stem} height={half + stem * 0.5} />
      <rect x={x} y={half - stem * 0.5} width={w} height={stem} />
      <rect x={x + w - stem} y={half - stem * 0.5} width={stem} height={half + stem * 0.5} />
      <path
        d={`M ${x + r} ${H - stem}
            H ${x + w}
            V ${H}
            H ${x + r}
            Q ${x} ${H} ${x} ${H - r}
            V ${H - stem}
            Z`}
      />
    </g>
  );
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
  const xApo = xI2 + I_W + GAP * 1.2;
  const xS = xApo + APO_W + GAP * 1.2;
  const totalW = xS + S_W;

  const pad = 18;
  const extraBottom = variant === "beach" ? 140 : 0;
  const viewW = totalW + pad * 2;
  const viewH = H + pad * 2 + extraBottom;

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
      style={{ fontFamily: "'Manrope', sans-serif" }}
    >
      <title>{title}</title>
      {/* The brand raster is used by default (terracotta-baked PNG). When a
          custom `color` is passed (anything other than the default
          "currentColor"), render the geometric SVG paths instead so the
          wordmark can be tinted (e.g. white in the footer). */}
      {color === "currentColor" ? (
        <image
          href="/kikis-logo.png"
          x={pad}
          y={pad}
          width={totalW}
          height={H}
          preserveAspectRatio="xMidYMid meet"
        />
      ) : (
        <g transform={`translate(${pad}, ${pad})`} fill={color}>
          <K x={xK1} />
          <I x={xI1} />
          <KMirror x={xK2} />
          <I x={xI2} />
          <Apostrophe x={xApo} />
          <S x={xS} />
        </g>
      )}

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
