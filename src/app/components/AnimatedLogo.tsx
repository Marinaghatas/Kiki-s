import { motion, useReducedMotion } from "motion/react";

interface Props {
  className?: string;
  /** Accepted for call-site compatibility; the PNG has its own baked-in colors. */
  color?: string;
  scriptColor?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

/** Hero wordmark — uses the brand PNG at /kikis-logo.png with a polished
 *  entrance: a rise from below, fade-in, and a faint scale settle, followed
 *  by a continuous gentle float so the mark feels alive on the video bg. */
export function AnimatedLogo({ className }: Props) {
  const reduce = useReducedMotion();

  if (reduce) {
    return (
      <img
        src="/kikis-hero.png"
        alt="KIKI'S Beach"
        className={className}
      />
    );
  }

  return (
    <motion.img
      src="/kikis-hero.png"
      alt="KIKI'S Beach"
      className={className}
      initial={{ opacity: 0, y: 90, scale: 0.92 }}
      animate={{
        opacity: 1,
        y: [0, -10, 0],
        scale: 1,
      }}
      transition={{
        opacity: { duration: 0.9, delay: 0.2, ease: EASE },
        scale: { duration: 1.1, delay: 0.2, ease: EASE },
        y: {
          duration: 6,
          ease: "easeInOut",
          repeat: Infinity,
          // Start the float loop after the rise-up entrance settles.
          delay: 1.3,
          repeatType: "loop",
        },
      }}
    />
  );
}
