import { motion, useReducedMotion } from "motion/react";

interface Props {
  className?: string;
  color?: string;
  scriptColor?: string;
}

/**
 * Hero-only animated wordmark. Each letter mask-reveals upward in sequence,
 * then "Beach" draws in with a fade+slide. Same geometry as Logo.tsx so it
 * reads identically on the page.
 */
const H = 300;
const STEM = 74;
const K_W = 200;
const I_W = STEM;
const GAP = 6;
const S_W = 180;
const APO_W = 46;
const APO_H = H * 0.3;
const EASE = [0.22, 1, 0.36, 1] as const;

function K({ x }: { x: number }) {
  const stemR = x + STEM;
  const right = x + K_W;
  const mid = H / 2;
  const armW = STEM * 1.05;
  return (
    <>
      <rect x={x} y={0} width={STEM} height={H} />
      <polygon
        points={`${stemR - 2},${mid + armW * 0.35} ${stemR - 2},${mid - armW * 0.35} ${right - armW},0 ${right},0`}
      />
      <polygon
        points={`${stemR - 2},${mid - armW * 0.35} ${stemR - 2},${mid + armW * 0.35} ${right - armW},${H} ${right},${H}`}
      />
    </>
  );
}

function KMirror({ x }: { x: number }) {
  const left = x;
  const stemL = x + K_W - STEM;
  const mid = H / 2;
  const armW = STEM * 1.05;
  return (
    <>
      <rect x={stemL} y={0} width={STEM} height={H} />
      <polygon
        points={`${stemL + 2},${mid + armW * 0.35} ${stemL + 2},${mid - armW * 0.35} ${left + armW},0 ${left},0`}
      />
      <polygon
        points={`${stemL + 2},${mid - armW * 0.35} ${stemL + 2},${mid + armW * 0.35} ${left + armW},${H} ${left},${H}`}
      />
    </>
  );
}

function S({ x }: { x: number }) {
  const barH = STEM;
  const midY = H / 2 - barH / 2;
  return (
    <>
      <rect x={x} y={0} width={S_W} height={barH} />
      <rect x={x} y={0} width={STEM} height={H / 2 + barH / 2} />
      <rect x={x} y={midY} width={S_W} height={barH} />
      <rect x={x + S_W - STEM} y={H / 2 - barH / 2} width={STEM} height={H / 2 + barH / 2} />
      <rect x={x} y={H - barH} width={S_W} height={barH} />
    </>
  );
}

export function AnimatedLogo({
  className,
  color = "currentColor",
  scriptColor = "var(--kiki-terracotta)",
}: Props) {
  const reduce = useReducedMotion();

  const xK1 = 0;
  const xI1 = xK1 + K_W + GAP;
  const xK2 = xI1 + I_W + GAP;
  const xI2 = xK2 + K_W + GAP;
  const xApo = xI2 + I_W + GAP * 1.5;
  const xS = xApo + APO_W + GAP * 1.5;
  const totalW = xS + S_W;

  const pad = 18;
  const extraBottom = 140;
  const viewW = totalW + pad * 2;
  const viewH = H + pad * 2 + extraBottom;

  const beachX = pad + xK2 + K_W * 0.1;
  const beachY = pad + H + 110;

  // Letter-reveal configuration. Each letter gets its own clipPath rect
  // that wipes from bottom to top.
  const letters = [
    { id: "k1", x: xK1, w: K_W, el: <K x={xK1} /> },
    { id: "i1", x: xI1, w: I_W, el: <rect x={xI1} y={0} width={I_W} height={H} /> },
    { id: "k2", x: xK2, w: K_W, el: <KMirror x={xK2} /> },
    { id: "i2", x: xI2, w: I_W, el: <rect x={xI2} y={0} width={I_W} height={H} /> },
    { id: "apo", x: xApo, w: APO_W, el: <rect x={xApo} y={0} width={APO_W} height={APO_H} rx="4" /> },
    { id: "s", x: xS, w: S_W, el: <S x={xS} /> },
  ];

  return (
    <svg
      viewBox={`0 0 ${viewW} ${viewH}`}
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="KIKI'S Beach"
      className={className}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {letters.map((l) => (
          <clipPath id={`clip-${l.id}`} key={l.id}>
            <rect x={l.x - 4} y={-4} width={l.w + 8} height={H + 8} />
          </clipPath>
        ))}
      </defs>

      <g transform={`translate(${pad}, ${pad})`} fill={color}>
        {letters.map((l, i) => (
          <g key={l.id} clipPath={`url(#clip-${l.id})`}>
            <motion.g
              initial={reduce ? false : { y: H + 20 }}
              animate={{ y: 0 }}
              transition={{
                duration: 0.9,
                delay: 0.15 + i * 0.08,
                ease: EASE,
              }}
            >
              {l.el}
            </motion.g>
          </g>
        ))}
      </g>

      <motion.text
        x={beachX}
        y={beachY}
        fill={scriptColor}
        initial={reduce ? false : { opacity: 0, y: 20, rotate: -8 }}
        animate={{ opacity: 1, y: 0, rotate: -8 }}
        transition={{ duration: 1.2, delay: 1.1, ease: EASE }}
        style={{
          fontFamily: "'Homemade Apple', 'Caveat Brush', var(--font-script)",
          fontWeight: 400,
          fontSize: "150px",
          letterSpacing: "-0.02em",
          transformOrigin: `${beachX}px ${beachY}px`,
        }}
      >
        Beach
      </motion.text>
    </svg>
  );
}
