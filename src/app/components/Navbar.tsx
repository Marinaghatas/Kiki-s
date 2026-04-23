import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "./Logo";

const links = [
  { href: "#home", label: "Home" },
  { href: "#events", label: "Events" },
  { href: "#experiences", label: "Experiences" },
  { href: "#members", label: "Members Club" },
  { href: "#gallery", label: "Gallery" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Marquee ticker */}
      <div className="bg-[var(--kiki-ink)] text-[var(--kiki-cream)] py-2 overflow-hidden relative z-50">
        <div className="kiki-marquee">
          {Array.from({ length: 2 }).map((_, g) => (
            <div key={g} className="flex items-center gap-12 pr-12 shrink-0">
              {[
                "SUMMER 2026",
                "· 10 YEARS OF KIKI'S ·",
                "NORTH COAST",
                "· KIKI'S BEACH ·",
                "MEMBERS CLUB OPEN",
                "· SAHEL SEASON ·",
                "BOOK YOUR SUMMER",
                "· KIKI'S BEACH ·",
              ].map((t, i) => (
                <span
                  key={i}
                  className="kiki-eyebrow text-[0.7rem] tracking-[0.3em]"
                >
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <nav
        className={`sticky top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? "bg-[var(--kiki-cream)]/90 backdrop-blur-xl border-b border-[var(--border)]"
            : "bg-[var(--kiki-cream)]/60 backdrop-blur-md"
        }`}
      >
        <div className="kiki-container">
          <div className="flex items-center justify-between h-16 md:h-20">
            <a href="#home" className="flex items-center" aria-label="KIKI'S home">
              <Logo className="h-7 md:h-9 w-auto text-[var(--kiki-terracotta)]" />
            </a>

            <div className="hidden md:flex items-center gap-9">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="group relative kiki-eyebrow text-[var(--kiki-ink)]/80 hover:text-[var(--kiki-terracotta)] transition-colors"
                >
                  {l.label}
                  <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[var(--kiki-terracotta)] transition-[width] duration-300 group-hover:w-full" />
                </a>
              ))}
              <a
                href="#book"
                className="group relative inline-flex items-center gap-2 bg-[var(--kiki-terracotta)] text-[var(--kiki-cream)] px-5 py-2.5 rounded-full overflow-hidden transition-transform duration-300 hover:scale-[1.03]"
              >
                <span className="absolute inset-0 -translate-x-full bg-[var(--kiki-ink)] transition-transform duration-400 ease-out group-hover:translate-x-0" />
                <span className="kiki-eyebrow relative z-10">Book Now</span>
                <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-[var(--kiki-yellow)] group-hover:scale-150 transition-transform" />
              </a>
            </div>

            <button
              className="md:hidden p-2 text-[var(--kiki-ink)]"
              onClick={() => setOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {open && (
          <div className="md:hidden border-t border-[var(--border)] bg-[var(--kiki-cream)]">
            <div className="kiki-container py-4 flex flex-col gap-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="kiki-eyebrow py-2 text-[var(--kiki-ink)]/80"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#book"
                className="bg-[var(--kiki-terracotta)] text-[var(--kiki-cream)] text-center py-3 rounded-full kiki-eyebrow"
              >
                Book Now
              </a>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
