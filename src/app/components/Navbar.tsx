import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router";
import { Logo } from "./Logo";
import { HouseRulesModal } from "./HouseRulesModal";

/** A single nav entry. Discriminated by the kind of action it performs:
 *  - `to`       : react-router route
 *  - `section`  : smooth-scroll to a section id on the landing page
 *  - `action`   : custom callback (modals, etc.)
 *  - `cta`      : highlighted call-to-action — rendered as a pill button   */
type NavItem =
  | { kind: "to"; to: string; label: string }
  | { kind: "section"; section: string; label: string }
  | { kind: "action"; action: "rules"; label: string }
  | { kind: "cta"; href: string; label: string };

// Primary entries — always visible inline as direct buttons in the navbar.
const primaryItems: NavItem[] = [
  { kind: "to", to: "/events", label: "Program" },
  { kind: "section", section: "members", label: "Membership" },
  { kind: "action", action: "rules", label: "House Rules" },
];

// Secondary entries — tucked behind the hamburger on the right.
const secondaryItems: NavItem[] = [
  { kind: "section", section: "gallery", label: "Gallery" },
  { kind: "to", to: "/kikis-white", label: "Kiki's White" },
  { kind: "cta", href: "/login", label: "Book Now" },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();
  const panelRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);

  /** Smooth-scroll to a section id; navigate to "/" first if not there. */
  const scrollToSection = (id: string) => {
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // When we land on `/` with a hash from another route, scroll once mounted.
  useEffect(() => {
    if (location.pathname !== "/" || !location.hash) return;
    const id = location.hash.slice(1);
    const el = document.getElementById(id);
    if (!el) return;
    requestAnimationFrame(() => {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  }, [location.pathname, location.hash]);

  // refs avoid stale closures inside the rAF scroll handler
  const lastY = useRef(0);
  const ticking = useRef(false);
  const openRef = useRef(open);
  useEffect(() => {
    openRef.current = open;
  }, [open]);

  useEffect(() => {
    const SCROLLED_AT = 40;
    const HIDE_THRESHOLD = 8; // ignore micro-scrolls (trackpad jitter)
    const TOP_LOCK = 80; // never hide while at the very top

    // Pick whichever element is actually scrolling (handles overflow-x:hidden
    // on body, which can shift the scroll container off the document element).
    const getScrollY = () =>
      window.scrollY ||
      document.documentElement.scrollTop ||
      document.body.scrollTop ||
      0;

    const update = () => {
      const y = getScrollY();
      const diff = y - lastY.current;

      setIsScrolled(y > SCROLLED_AT);

      if (Math.abs(diff) > HIDE_THRESHOLD) {
        if (y < TOP_LOCK) {
          setHidden(false);
        } else if (diff > 0) {
          setHidden(true);
          if (openRef.current) setOpen(false);
        } else {
          setHidden(false);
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

    lastY.current = getScrollY();
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll, { capture: true } as any);
    };
  }, []);

  // Close on Escape, and on click outside the panel/trigger.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onMouseDown = (e: MouseEvent) => {
      const t = e.target as Node;
      if (
        panelRef.current &&
        !panelRef.current.contains(t) &&
        triggerRef.current &&
        !triggerRef.current.contains(t)
      ) {
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("mousedown", onMouseDown);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("mousedown", onMouseDown);
    };
  }, [open]);

  const close = () => setOpen(false);

  /** Inline navbar button — used for primary direct-visible links. */
  const renderInline = (item: NavItem) => {
    const baseClass =
      "group relative kiki-eyebrow text-[var(--kiki-ink)]/80 hover:text-[var(--kiki-terracotta)] transition-colors whitespace-nowrap";
    const underline = (
      <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-[var(--kiki-terracotta)] transition-[width] duration-300 group-hover:w-full" />
    );
    if (item.kind === "to") {
      return (
        <Link key={item.label} to={item.to} className={baseClass}>
          {item.label}
          {underline}
        </Link>
      );
    }
    if (item.kind === "section") {
      return (
        <button
          key={item.label}
          type="button"
          onClick={() => scrollToSection(item.section)}
          className={baseClass}
        >
          {item.label}
          {underline}
        </button>
      );
    }
    if (item.kind === "action") {
      return (
        <button
          key={item.label}
          type="button"
          onClick={() => setRulesOpen(true)}
          className={baseClass}
        >
          {item.label}
          {underline}
        </button>
      );
    }
    if (item.kind === "cta") {
      return (
        <a
          key={item.label}
          href={item.href}
          className="group relative inline-flex items-center justify-center gap-2 bg-[var(--kiki-terracotta)] text-[var(--kiki-cream)] kiki-eyebrow whitespace-nowrap px-5 py-2.5 rounded-full overflow-hidden transition-transform duration-300 hover:scale-[1.02]"
        >
          <span className="absolute inset-0 -translate-x-full bg-[var(--kiki-ink)] transition-transform duration-400 ease-out group-hover:translate-x-0" />
          <span className="relative z-10">{item.label}</span>
          <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-[var(--kiki-yellow)] group-hover:scale-150 transition-transform" />
        </a>
      );
    }
    return null;
  };

  /** Dropdown panel item — used for secondary/hamburger links. */
  const renderPanel = (item: NavItem) => {
    if (item.kind === "cta") {
      return (
        <div key={item.label} className="px-6 pt-3 pb-1">
          <a
            href={item.href}
            onClick={close}
            className="group relative flex items-center justify-center gap-2 bg-[var(--kiki-terracotta)] text-[var(--kiki-cream)] px-6 py-3 rounded-full overflow-hidden transition-transform duration-300 hover:scale-[1.02]"
          >
            <span className="absolute inset-0 -translate-x-full bg-[var(--kiki-ink)] transition-transform duration-400 ease-out group-hover:translate-x-0" />
            <span className="kiki-eyebrow relative z-10">{item.label}</span>
            <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-[var(--kiki-yellow)] group-hover:scale-150 transition-transform" />
          </a>
        </div>
      );
    }

    const linkClass =
      "block w-full text-left px-6 py-3 kiki-eyebrow text-[var(--kiki-ink)]/80 hover:bg-[var(--kiki-blush)] hover:text-[var(--kiki-terracotta)] hover:pl-7 transition-all duration-200";

    if (item.kind === "to") {
      return (
        <Link
          key={item.label}
          to={item.to}
          onClick={close}
          role="menuitem"
          className={linkClass}
        >
          {item.label}
        </Link>
      );
    }
    if (item.kind === "section") {
      return (
        <button
          key={item.label}
          type="button"
          role="menuitem"
          onClick={() => {
            close();
            scrollToSection(item.section);
          }}
          className={linkClass}
        >
          {item.label}
        </button>
      );
    }
    return (
      <button
        key={item.label}
        type="button"
        role="menuitem"
        onClick={() => {
          close();
          setRulesOpen(true);
        }}
        className={linkClass}
      >
        {item.label}
      </button>
    );
  };

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50"
        style={{
          transform: hidden ? "translate3d(0,-100%,0)" : "translate3d(0,0,0)",
          transition: "transform 500ms cubic-bezier(0.22, 1, 0.36, 1)",
          willChange: "transform",
        }}
      >
        <nav
          className={`transition-all duration-300 ${
            isScrolled
              ? "bg-[var(--kiki-cream)]/55 backdrop-blur-xl border-b border-[var(--border)]/40 shadow-sm"
              : "bg-[var(--kiki-cream)]/25 backdrop-blur-md"
          }`}
        >
          <div className="kiki-container">
            <div className="flex items-center justify-between gap-3 sm:gap-6 h-16 md:h-20">
              {/* Logo — left. Forces a full document load so the user lands
                  at the very top of `/` regardless of current route or scroll
                  position. Plain <a> + explicit handler bypasses react-router
                  client navigation; reload() handles the same-page case. */}
              <a
                href="/"
                onClick={(e) => {
                  e.preventDefault();
                  close();
                  if (window.location.pathname === "/") {
                    window.location.reload();
                  } else {
                    window.location.href = "/";
                  }
                }}
                className="flex items-center shrink-0"
                aria-label="KIKI'S home"
              >
                <Logo className="h-7 md:h-9 w-auto text-[var(--kiki-terracotta)]" />
              </a>

              {/* Right cluster — primary inline links + hamburger */}
              <div className="flex items-center gap-4 sm:gap-7">
                {/* Primary direct-visible buttons. Hidden on very small phones
                    to avoid crowding; shown from `sm` (640px) up. They appear
                    inside the hamburger panel as a fallback below `sm`. */}
                <div className="hidden sm:flex items-center gap-5 md:gap-7">
                  {primaryItems.map(renderInline)}
                </div>

                {/* Desktop only — secondary items also rendered inline so the
                    full nav is direct (no burger needed at md+). */}
                <div className="hidden md:flex items-center gap-5 md:gap-7">
                  {secondaryItems.map(renderInline)}
                </div>

                {/* Hamburger trigger — visible only below md (mobile/tablet) */}
                <button
                  ref={triggerRef}
                  type="button"
                  aria-label={open ? "Close menu" : "Open menu"}
                  aria-expanded={open}
                  aria-haspopup="menu"
                  aria-controls="primary-navigation"
                  onClick={() => setOpen((v) => !v)}
                  className="relative p-2 text-[var(--kiki-ink)] hover:text-[var(--kiki-terracotta)] transition-colors md:hidden"
                >
                  <span className="relative inline-block w-[22px] h-[22px]">
                    <Menu
                      size={22}
                      className={`absolute inset-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        open
                          ? "opacity-0 rotate-90 scale-75"
                          : "opacity-100 rotate-0 scale-100"
                      }`}
                    />
                    <X
                      size={22}
                      className={`absolute inset-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        open
                          ? "opacity-100 rotate-0 scale-100"
                          : "opacity-0 -rotate-90 scale-75"
                      }`}
                    />
                  </span>
                </button>
              </div>
            </div>
          </div>

          {/* Dropdown panel — secondary links. Below `sm`, primary items are
              prepended so they remain reachable on tiny viewports. */}
          <div
            id="primary-navigation"
            ref={panelRef}
            role="menu"
            aria-hidden={!open}
            className={`absolute left-0 right-0 origin-top transition-all ease-[cubic-bezier(0.22,1,0.36,1)] ${
              open
                ? "opacity-100 translate-y-0 scale-100 pointer-events-auto duration-300"
                : "opacity-0 -translate-y-2 scale-[0.98] pointer-events-none duration-200"
            }`}
          >
            <div className="kiki-container pt-2 pb-4 flex justify-end">
              <div className="w-full sm:max-w-sm rounded-2xl bg-[var(--kiki-cream)] border border-[var(--border)] shadow-2xl overflow-hidden py-3">
                <div
                  className={`flex flex-col transition-[max-height,opacity] duration-300 ease-out overflow-hidden ${
                    open ? "max-h-[80vh] opacity-100" : "max-h-0 opacity-0"
                  }`}
                >
                  {/* Below `sm`, primary items live inside the panel as a
                      fallback so they're never unreachable. */}
                  <div className="sm:hidden">
                    {primaryItems.map(renderPanel)}
                    <div className="my-1 mx-6 h-px bg-[var(--border)]" />
                  </div>

                  {secondaryItems.map(renderPanel)}
                </div>
              </div>
            </div>
          </div>
        </nav>
      </header>

      <HouseRulesModal open={rulesOpen} onClose={() => setRulesOpen(false)} />
    </>
  );
}
