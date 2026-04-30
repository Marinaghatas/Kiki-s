import { useEffect, useRef, useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";
import { Logo } from "./Logo";
import { HouseRulesModal } from "./HouseRulesModal";

// Items in the Home dropdown — each redirects to its own route.
const homeMenu = [
  { to: "/events", label: "Events" },
  { to: "/kikis-white", label: "Kiki's White" },
  { to: "/login", label: "Login" },
];

// Landing-page section anchors. `id` matches the section's id on the page.
const links = [
  { id: "members", label: "Membership" },
  { id: "gallery", label: "Gallery" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [homeOpen, setHomeOpen] = useState(false);
  const [mobileHomeOpen, setMobileHomeOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);

  const homeWrapRef = useRef<HTMLDivElement | null>(null);
  const homeCloseTimer = useRef<number | null>(null);

  const navigate = useNavigate();
  const location = useLocation();

  /** Smooth-scroll to a section id. If we're not on the landing page,
   *  navigate there first and let the in-page effect below handle the scroll. */
  const scrollToSection = (id: string) => {
    setOpen(false); // close mobile menu if open
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // When we land on `/` with a hash (e.g. arriving from another route), scroll
  // smoothly to that section once the DOM is mounted.
  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;
    const id = location.hash.slice(1);
    const el = document.getElementById(id);
    if (!el) return;
    // Defer one frame so layout is ready before scrolling.
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, [location.pathname, location.hash]);

  // Open immediately, close with a generous grace delay so the user can move
  // the cursor from the trigger button down to the dropdown panel without it
  // snapping shut mid-traverse.
  const HOME_CLOSE_DELAY = 320;
  const openHomeMenu = () => {
    if (homeCloseTimer.current) {
      window.clearTimeout(homeCloseTimer.current);
      homeCloseTimer.current = null;
    }
    setHomeOpen(true);
  };
  const scheduleCloseHomeMenu = () => {
    if (homeCloseTimer.current) window.clearTimeout(homeCloseTimer.current);
    homeCloseTimer.current = window.setTimeout(() => {
      setHomeOpen(false);
      homeCloseTimer.current = null;
    }, HOME_CLOSE_DELAY);
  };

  // refs avoid stale closures inside the rAF scroll handler
  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const SCROLLED_AT = 40;
    const HIDE_THRESHOLD = 8; // ignore micro-scrolls (trackpad jitter)
    const TOP_LOCK = 80; // never hide while at the very top

    const update = () => {
      const y = window.scrollY;
      const diff = y - lastY.current;

      setIsScrolled(y > SCROLLED_AT);

      if (Math.abs(diff) > HIDE_THRESHOLD) {
        if (y < TOP_LOCK) {
          setHidden(false);
        } else if (diff > 0) {
          setHidden(true); // scrolling down → hide
          if (open) setOpen(false); // close mobile menu when hiding
          setHomeOpen(false);
        } else {
          setHidden(false); // scrolling up → show
        }
        lastY.current = y;
      }
      ticking.current = false;
    };

    const onScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(update);
        ticking.current = true;
      }
    };

    lastY.current = window.scrollY;
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  // Click-outside to close the Home dropdown
  useEffect(() => {
    if (!homeOpen) return;
    const onClick = (e: MouseEvent) => {
      if (
        homeWrapRef.current &&
        !homeWrapRef.current.contains(e.target as Node)
      ) {
        setHomeOpen(false);
      }
    };
    window.addEventListener("mousedown", onClick);
    return () => window.removeEventListener("mousedown", onClick);
  }, [homeOpen]);

  // Clear any pending close timer if the component unmounts.
  useEffect(() => {
    return () => {
      if (homeCloseTimer.current) window.clearTimeout(homeCloseTimer.current);
    };
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          hidden ? "-translate-y-full" : "translate-y-0"
        }`}
      >
        {/* Marquee ticker */}
        <div className="bg-[var(--kiki-ink)] text-[var(--kiki-cream)] py-2 overflow-hidden">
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
          className={`transition-all duration-300 ${
            isScrolled
              ? "bg-[var(--kiki-cream)]/95 backdrop-blur-xl border-b border-[var(--border)] shadow-sm"
              : "bg-[var(--kiki-cream)]/70 backdrop-blur-md"
          }`}
        >
          <div className="kiki-container">
            <div className="flex items-center justify-between h-16 md:h-20">
              <Link to="/" className="flex items-center" aria-label="KIKI'S home">
                <Logo className="h-7 md:h-9 w-auto text-[var(--kiki-terracotta)]" />
              </Link>

              <div className="hidden md:flex items-center gap-9">
                {/* Home dropdown */}
                <div
                  ref={homeWrapRef}
                  className="relative"
                  onMouseEnter={openHomeMenu}
                  onMouseLeave={scheduleCloseHomeMenu}
                  onFocus={openHomeMenu}
                  onBlur={scheduleCloseHomeMenu}
                >
                  <Link
                    to="/"
                    onClick={() => setHomeOpen(false)}
                    aria-expanded={homeOpen}
                    aria-haspopup="menu"
                    className="group relative kiki-eyebrow inline-flex items-center gap-1.5 text-[var(--kiki-ink)]/80 hover:text-[var(--kiki-terracotta)] transition-colors"
                  >
                    Home
                    <ChevronDown
                      size={14}
                      className={`transition-transform duration-300 ${
                        homeOpen ? "rotate-180" : ""
                      }`}
                    />
                    <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[var(--kiki-terracotta)] transition-[width] duration-300 group-hover:w-full" />
                  </Link>

                  <div
                    role="menu"
                    className={`absolute top-full left-1/2 -translate-x-1/2 min-w-[240px] origin-top transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      homeOpen
                        ? "opacity-100 translate-y-0 scale-100 pointer-events-auto"
                        : "opacity-0 -translate-y-1 scale-[0.98] pointer-events-none"
                    }`}
                    onMouseEnter={openHomeMenu}
                    onMouseLeave={scheduleCloseHomeMenu}
                  >
                    {/* Invisible hover-bridge so the cursor doesn't leave the
                        wrapper when traversing button → panel. Wider than the
                        panel so diagonal cursor paths still stay inside. */}
                    <div
                      aria-hidden
                      className="absolute -top-3 left-1/2 -translate-x-1/2 h-5 w-[260px]"
                    />
                    <div className="mt-2 rounded-2xl bg-[var(--kiki-cream)] border border-[var(--border)] shadow-2xl overflow-hidden py-2">
                      {homeMenu.map((m) => (
                        <Link
                          key={m.to}
                          to={m.to}
                          onClick={() => setHomeOpen(false)}
                          role="menuitem"
                          className="block px-6 py-3 kiki-eyebrow text-[var(--kiki-ink)]/80 hover:bg-[var(--kiki-blush)] hover:text-[var(--kiki-terracotta)] hover:pl-7 transition-all duration-200"
                        >
                          {m.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {links.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => scrollToSection(l.id)}
                    className="group relative kiki-eyebrow text-[var(--kiki-ink)]/80 hover:text-[var(--kiki-terracotta)] transition-colors"
                  >
                    {l.label}
                    <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[var(--kiki-terracotta)] transition-[width] duration-300 group-hover:w-full" />
                  </button>
                ))}

                {/* House Rules — opens modal */}
                <button
                  type="button"
                  onClick={() => setRulesOpen(true)}
                  className="group relative kiki-eyebrow text-[var(--kiki-ink)]/80 hover:text-[var(--kiki-terracotta)] transition-colors"
                >
                  House Rules
                  <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[var(--kiki-terracotta)] transition-[width] duration-300 group-hover:w-full" />
                </button>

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
              <div className="kiki-container py-4 flex flex-col gap-2">
                {/* Mobile: Home group — Link navigates, chevron button toggles. */}
                <div>
                  <div className="flex items-center justify-between">
                    <Link
                      to="/"
                      onClick={() => setOpen(false)}
                      className="flex-1 py-2 kiki-eyebrow text-[var(--kiki-ink)]/80"
                    >
                      Home
                    </Link>
                    <button
                      type="button"
                      aria-label={mobileHomeOpen ? "Collapse Home menu" : "Expand Home menu"}
                      aria-expanded={mobileHomeOpen}
                      onClick={() => setMobileHomeOpen((v) => !v)}
                      className="p-2 -mr-2 text-[var(--kiki-ink)]/80"
                    >
                      <ChevronDown
                        size={18}
                        className={`transition-transform duration-300 ${
                          mobileHomeOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                  </div>
                  <div
                    className={`overflow-hidden transition-[max-height,opacity] duration-300 ease-out ${
                      mobileHomeOpen ? "max-h-64 opacity-100" : "max-h-0 opacity-0"
                    }`}
                  >
                    <div className="pl-4 mt-1 mb-1 flex flex-col gap-1 border-l border-[var(--border)]">
                      {homeMenu.map((m) => (
                        <Link
                          key={m.to}
                          to={m.to}
                          onClick={() => {
                            setOpen(false);
                            setMobileHomeOpen(false);
                          }}
                          className="kiki-eyebrow py-2 text-[var(--kiki-ink)]/75"
                        >
                          {m.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>

                {links.map((l) => (
                  <button
                    key={l.id}
                    type="button"
                    onClick={() => scrollToSection(l.id)}
                    className="text-left kiki-eyebrow py-2 text-[var(--kiki-ink)]/80"
                  >
                    {l.label}
                  </button>
                ))}

                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    setRulesOpen(true);
                  }}
                  className="text-left kiki-eyebrow py-2 text-[var(--kiki-ink)]/80"
                >
                  House Rules
                </button>

                <a
                  href="#book"
                  className="bg-[var(--kiki-terracotta)] text-[var(--kiki-cream)] text-center py-3 rounded-full kiki-eyebrow mt-2"
                >
                  Book Now
                </a>
              </div>
            </div>
          )}
        </nav>
      </header>

      <HouseRulesModal
        open={rulesOpen}
        onClose={() => setRulesOpen(false)}
      />
    </>
  );
}
