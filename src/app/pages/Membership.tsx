import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Button } from "../components/Button";
import { Reveal, TextMask } from "../components/Motion";
import { Sunburst, PalmFan } from "../components/Motifs";
import { motion } from "motion/react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Standalone Members Club page. Uses the same graphic-element treatment
 *  as the Program / Kiki's White ComingSoon page so the brand voice stays
 *  consistent across all secondary routes. */
export function Membership() {
  return (
    <div className="bg-[var(--kiki-cream)] text-[var(--kiki-ink)] min-h-screen">
      <Navbar />

      <section
        id="members"
        className="relative kiki-section px-6 bg-[var(--kiki-blush)] kiki-grain text-[var(--kiki-ink)] overflow-hidden min-h-[100svh] flex items-center pt-32 md:pt-36"
      >
        {/* Top-right Sunburst — same scale, color, easing as the ComingSoon page */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -30 }}
          animate={{ opacity: 0.2, scale: 1, rotate: 0 }}
          transition={{ duration: 1.6, ease: EASE }}
          className="absolute -top-24 -right-24 kiki-spin-slow pointer-events-none"
        >
          <Sunburst size={420} color="var(--kiki-terracotta)" />
        </motion.div>

        {/* Bottom-left PalmFan — float animation, hidden under sm */}
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 0.27, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: EASE }}
          className="absolute bottom-10 left-6 md:left-16 kiki-float pointer-events-none hidden sm:block"
        >
          <PalmFan size={220} color="var(--kiki-terracotta)" />
        </motion.div>

        <div className="kiki-container relative max-w-4xl text-center mx-auto">
          <Reveal>
            <span className="kiki-eyebrow opacity-70 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--kiki-terracotta)]/60" />
              Exclusive Access
              <span className="h-px w-8 bg-[var(--kiki-terracotta)]/60" />
            </span>
          </Reveal>
          <Reveal
            delay={0.1}
            as="h1"
            className="mt-2"
            style={{ fontWeight: 900, lineHeight: 0.9 }}
          >
            <TextMask text="Join The" />
          </Reveal>
          <Reveal delay={0.3}>
            <p
              className="kiki-subheader uppercase text-5xl md:text-7xl text-[var(--kiki-terracotta)] -mt-7 md:-mt-11"
              style={{ lineHeight: 0.9, fontWeight: 700 }}
            >
              Members Club
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <p className="mt-4 text-lg md:text-xl opacity-75 max-w-xl mx-auto">
              Priority reservations, private events, and season-long perks
              reserved for our inner circle. Applications open for summer 2026.
            </p>
          </Reveal>
          <Reveal delay={0.5}>
            <div className="mt-6 flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary">Apply Now</Button>
              <Button variant="secondary">Member Benefits</Button>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
