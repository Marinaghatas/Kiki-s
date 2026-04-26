import { useEffect } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface Props {
  open: boolean;
  onClose: () => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function HouseRulesModal({ open, onClose }: Props) {
  // Lock body scroll + close on Escape while open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="house-rules-title"
        >
          <div
            className="absolute inset-0 bg-[var(--kiki-ink)]/70 backdrop-blur-sm"
            onClick={onClose}
          />

          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.5, ease: EASE }}
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-[2rem] bg-[var(--kiki-cream)] text-[var(--kiki-ink)] border border-[var(--border)] shadow-2xl"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[var(--kiki-ink)] text-[var(--kiki-cream)] inline-flex items-center justify-center hover:bg-[var(--kiki-terracotta)] transition-colors"
            >
              <X size={18} />
            </button>

            <div className="p-8 sm:p-12">
              <p className="kiki-eyebrow opacity-70">House Rules</p>
              <h2
                id="house-rules-title"
                className="mt-3 text-3xl sm:text-5xl"
                style={{
                  fontFamily: "var(--font-display)",
                  fontWeight: 900,
                  letterSpacing: "-0.02em",
                  textTransform: "uppercase",
                  lineHeight: 1.02,
                }}
              >
                Our House
                <br />
                <span className="kiki-serif-italic normal-case text-[var(--kiki-terracotta)]">
                  Rules
                </span>
              </h2>

              <section className="mt-8">
                <h3
                  className="text-xl uppercase"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 900, letterSpacing: "-0.01em" }}
                >
                  Entrance
                </h3>
                <ul className="mt-4 space-y-3 text-[var(--kiki-ink)]/85">
                  {[
                    "Beach entrance is only for members.",
                    "Minimum age is 23+ on Thursdays, Fridays & Saturdays.",
                    "Minimum charge applies (except Hacienda residents on weekdays).",
                    "IDs must be shown at entry and inside.",
                    "Entry is not guaranteed even with reservation.",
                  ].map((line, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-[var(--kiki-terracotta)] shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="mt-8">
                <h3
                  className="text-xl uppercase"
                  style={{ fontFamily: "var(--font-display)", fontWeight: 900, letterSpacing: "-0.01em" }}
                >
                  General Regulations
                </h3>
                <ul className="mt-4 space-y-3 text-[var(--kiki-ink)]/85">
                  {[
                    "No violence, harassment, or drug use (ban applies).",
                    "Nannies are not allowed.",
                    "Pets up to 10kg allowed on weekdays (leash, until 7 pm).",
                    "Bouchon: 2500 EGP (weekends), 1000 EGP (weekdays).",
                  ].map((line, i) => (
                    <li key={i} className="flex gap-3">
                      <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-[var(--kiki-terracotta)] shrink-0" />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <p className="mt-10 text-sm opacity-70 kiki-serif-italic">
                Thank you for keeping the KIKI'S spirit alive.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
