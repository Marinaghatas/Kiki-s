import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Sunburst, PalmFan, Mandala } from "../components/Motifs";
import { Reveal, TextMask } from "../components/Motion";
import { Button } from "../components/Button";
import { motion } from "motion/react";

interface Props {
  eyebrow: string;
  title: string;
  /** When true, render the title on a single line instead of stacking each
   *  word vertically. Used by short titles (e.g. Kiki's White). */
  singleLine?: boolean;
}

/** Reusable "See you in Summer 2026!" page used by Memberships,
 *  Events and Kiki's White routes. Stays on-brand: blush surface,
 *  motifs, italic serif accent, terracotta CTAs. */
export function ComingSoon({ eyebrow, title, singleLine = false }: Props) {
  return (
    <div className="bg-[var(--kiki-cream)] text-[var(--kiki-ink)] min-h-screen">
      <Navbar />

      <section className="relative overflow-hidden bg-[var(--kiki-blush)] kiki-grain min-h-[100svh] flex items-center justify-center pt-32 pb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -30 }}
          animate={{ opacity: 0.4, scale: 1, rotate: 0 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -top-24 -right-24 kiki-spin-slow pointer-events-none"
        >
          <Sunburst size={420} color="var(--kiki-terracotta)" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 0.55, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-10 left-6 md:left-16 kiki-float pointer-events-none hidden sm:block"
        >
          <PalmFan size={220} color="var(--kiki-terracotta)" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 0.3, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-1/3 right-6 md:right-20 hidden md:block kiki-float pointer-events-none"
        >
          <Mandala size={170} color="var(--kiki-terracotta)" />
        </motion.div>

        <div className="kiki-container relative text-center w-full max-w-5xl mx-auto flex flex-col items-center">
          <Reveal>
            <p className="kiki-eyebrow opacity-70">{eyebrow}</p>
          </Reveal>

          {singleLine ? (
            <Reveal delay={0.1} as="h1" className="mt-5 text-center w-full px-[0.1em] text-[clamp(2rem,11vw,7.5rem)] break-words">
              <TextMask text={title} />
            </Reveal>
          ) : (
            <Reveal delay={0.1} as="h1" className="mt-5 text-center w-full flex flex-col items-center text-[clamp(2rem,9vw,7.5rem)] leading-[0.95]">
              {title.split(" ").map((word, i) => (
                <span key={i} className="block text-center w-full whitespace-nowrap">
                  <TextMask text={word} delay={i * 0.08} />
                </span>
              ))}
            </Reveal>
          )}

          <Reveal delay={0.3}>
            <p
              className="kiki-subheader text-[clamp(1.5rem,6vw,3.75rem)] mt-8 text-[var(--kiki-terracotta)] text-center"
              style={{ lineHeight: 1.05 }}
            >
              See you in Summer 2026!
            </p>
          </Reveal>

          <Reveal delay={0.45}>
            <p className="mt-8 max-w-xl mx-auto opacity-75 text-base md:text-lg text-center">
              We're putting the finishing touches on this season. Sign up for
              the Members Club to be the first to know when bookings open.
            </p>
          </Reveal>

          <Reveal delay={0.6}>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button variant="primary" href="/">
                Back to Home
              </Button>
              <Button variant="secondary" href="/login">
                Member Login
              </Button>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
