import { useState } from "react";
import { Link } from "react-router";
import { Eye, EyeOff } from "lucide-react";
import { motion } from "motion/react";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { Reveal, TextMask } from "../components/Motion";
import { Sunburst, PalmFan } from "../components/Motifs";
import { Logo } from "../components/Logo";

const EASE = [0.22, 1, 0.36, 1] as const;

export function Login() {
  const [showPwd, setShowPwd] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(true);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Hook up to auth provider when backend is ready.
  };

  return (
    <div className="bg-[var(--kiki-cream)] text-[var(--kiki-ink)] min-h-screen">
      <Navbar />

      <section className="relative overflow-hidden bg-[var(--kiki-blush)] kiki-grain min-h-[100svh] pt-32 pb-20 flex items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -30 }}
          animate={{ opacity: 0.17, scale: 1, rotate: 0 }}
          transition={{ duration: 1.6, ease: EASE }}
          className="absolute -top-24 -right-24 kiki-spin-slow pointer-events-none"
        >
          <Sunburst size={400} color="var(--kiki-terracotta)" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 0.25, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: EASE }}
          className="absolute bottom-10 left-6 md:left-16 kiki-float pointer-events-none hidden sm:block"
        >
          <PalmFan size={200} color="var(--kiki-terracotta)" />
        </motion.div>

        <div className="kiki-container relative grid md:grid-cols-2 gap-12 items-center">
          {/* Left rail — brand intro */}
          <div className="hidden md:block">
            <Reveal>
              <p className="kiki-eyebrow opacity-70">Members Area</p>
            </Reveal>
            <Reveal
              delay={0.1}
              as="h1"
              className="mt-4 whitespace-nowrap pl-[0.1em]"
              style={{ fontWeight: 900, lineHeight: 0.95 }}
            >
              <TextMask text="Welcome" />
              <br />
              <span
                className="kiki-subheader uppercase text-[var(--kiki-terracotta)]"
                style={{ fontWeight: 700 }}
              >
                <TextMask text="Back." delay={0.2} />
              </span>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="mt-6 text-lg opacity-80 max-w-md">
                Sign in to manage your bookings, see Members-only events, and
                pick up where you left off on the coast.
              </p>
            </Reveal>
            <Reveal delay={0.45}>
              <div className="mt-10">
                <Logo
                  className="h-10 w-auto text-[var(--kiki-terracotta)]"
                  variant="wordmark"
                />
              </div>
            </Reveal>
          </div>

          {/* Right rail — form card */}
          <Reveal>
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.9, ease: EASE }}
              className="relative w-full max-w-lg ml-auto rounded-[2rem] bg-[var(--kiki-cream)] border border-[var(--border)] shadow-xl p-8 sm:p-10"
            >
              <p className="kiki-eyebrow opacity-100">Sign In</p>
              <h2
                className="mt-3 text-3xl sm:text-4xl"
                style={{ fontWeight: 900, lineHeight: 0.95 }}
              >
                Member
                <span
                  className="kiki-subheader uppercase text-[var(--kiki-terracotta)]"
                  style={{ fontWeight: 700 }}
                >
                  {" "}Login
                </span>
              </h2>

              <p className="mt-3 text-sm font-medium opacity-95">
                New user?{" "}
                <Link
                  to="/login#create"
                  className="text-[var(--kiki-terracotta)] font-medium hover:underline underline-offset-4"
                >
                  Create an account
                </Link>
              </p>

              <form onSubmit={onSubmit} className="mt-8 space-y-5">
                <div>
                  <label
                    htmlFor="email"
                    className="kiki-eyebrow text-[0.7rem] opacity-100"
                  >
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full px-4 py-3 rounded-2xl bg-white border border-[var(--border)] text-[var(--kiki-ink)] font-medium focus:outline-none focus:ring-2 focus:ring-[var(--kiki-terracotta)]/40 focus:border-[var(--kiki-terracotta)] transition placeholder:text-[var(--kiki-ink)]/55 placeholder:font-normal"
                  />
                </div>

                <div>
                  <label
                    htmlFor="password"
                    className="kiki-eyebrow text-[0.7rem] opacity-100"
                  >
                    Password
                  </label>
                  <div className="relative mt-2">
                    <input
                      id="password"
                      type={showPwd ? "text" : "password"}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-4 py-3 pr-11 rounded-2xl bg-white border border-[var(--border)] text-[var(--kiki-ink)] font-medium focus:outline-none focus:ring-2 focus:ring-[var(--kiki-terracotta)]/40 focus:border-[var(--kiki-terracotta)] transition placeholder:text-[var(--kiki-ink)]/55 placeholder:font-normal"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPwd((v) => !v)}
                      aria-label={showPwd ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 text-[var(--kiki-ink)]/60 hover:text-[var(--kiki-terracotta)] transition"
                    >
                      {showPwd ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between flex-wrap gap-3">
                  <label className="flex items-center gap-2 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(e) => setRemember(e.target.checked)}
                      className="peer sr-only"
                    />
                    <span
                      className={`w-5 h-5 rounded-md border border-[var(--border)] inline-flex items-center justify-center transition ${
                        remember
                          ? "bg-[var(--kiki-terracotta)] border-[var(--kiki-terracotta)]"
                          : "bg-white"
                      }`}
                      aria-hidden
                    >
                      {remember && (
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                          <path
                            d="M2 6.5l2.8 2.8L10 4"
                            stroke="var(--kiki-cream)"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </span>
                    <span className="text-sm font-medium opacity-95">Remember me</span>
                  </label>

                  <a
                    href="#forgot"
                    className="text-sm font-medium text-[var(--kiki-terracotta)] hover:underline underline-offset-4"
                  >
                    Forgot password?
                  </a>
                </div>

                <button
                  type="submit"
                  className="group relative w-full inline-flex items-center justify-center gap-2 bg-[var(--kiki-terracotta)] text-[var(--kiki-cream)] kiki-eyebrow tracking-[0.22em] px-6 py-4 rounded-full overflow-hidden transition-transform hover:scale-[1.01]"
                >
                  <span className="absolute inset-0 -translate-x-full bg-[var(--kiki-ink)] transition-transform duration-400 ease-out group-hover:translate-x-0" />
                  <span className="relative z-10">Sign In</span>
                  <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-[var(--kiki-yellow)] group-hover:scale-150 transition-transform" />
                </button>
              </form>

              <p className="mt-8 text-xs text-center opacity-90 leading-relaxed font-medium">
                Protected by Tali and subject to the{" "}
                <a href="#privacy" className="underline underline-offset-4 hover:text-[var(--kiki-terracotta)]">
                  Privacy Policy
                </a>{" "}
                and{" "}
                <a href="#terms" className="underline underline-offset-4 hover:text-[var(--kiki-terracotta)]">
                  Terms of Service
                </a>
                .
              </p>
            </motion.div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
