import { ReactNode } from "react";

type ButtonVariant = "primary" | "secondary" | "ghost" | "ink" | "yellow";

interface ButtonProps {
  children: ReactNode;
  variant?: ButtonVariant;
  onClick?: () => void;
  className?: string;
  href?: string;
}

const base =
  "group relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full kiki-eyebrow tracking-[0.22em] overflow-hidden " +
  "transition-[transform,box-shadow,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] " +
  "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] " +
  "shadow-[var(--shadow-rest)] hover:shadow-[var(--shadow-soft)] " +
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--kiki-terracotta)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--kiki-cream)]";

/* Each variant defines:
   - resting bg/text
   - the sliding-fill color (var on the ::after via inline style? No — use a
     dedicated overlay span we control per-variant).
   We achieve "fill from left" by wrapping content with a translated overlay. */
const variants: Record<
  ButtonVariant,
  { base: string; fill: string; hoverText: string }
> = {
  primary: {
    base: "bg-[var(--kiki-terracotta)] text-[var(--kiki-cream)]",
    fill: "bg-[var(--kiki-ink)]",
    hoverText: "group-hover:text-[var(--kiki-cream)]",
  },
  secondary: {
    base: "bg-[var(--kiki-blush)] text-[var(--kiki-ink)]",
    fill: "bg-[var(--kiki-yellow)]",
    hoverText: "group-hover:text-[var(--kiki-ink)]",
  },
  ghost: {
    base: "bg-transparent border border-[var(--kiki-cream)] text-[var(--kiki-cream)]",
    fill: "bg-[var(--kiki-cream)]",
    hoverText: "group-hover:text-[var(--kiki-ink)]",
  },
  ink: {
    base: "bg-[var(--kiki-ink)] text-[var(--kiki-cream)]",
    fill: "bg-[var(--kiki-terracotta)]",
    hoverText: "group-hover:text-[var(--kiki-cream)]",
  },
  yellow: {
    base: "bg-[var(--kiki-yellow)] text-[var(--kiki-ink)]",
    fill: "bg-[var(--kiki-ink)]",
    hoverText: "group-hover:text-[var(--kiki-cream)]",
  },
};

export function Button({
  children,
  variant = "primary",
  onClick,
  className = "",
  href,
}: ButtonProps) {
  const v = variants[variant];
  const content = (
    <>
      {/* Sliding fill — reveals from left on hover */}
      <span
        aria-hidden
        className={`absolute inset-0 -translate-x-full group-hover:translate-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${v.fill}`}
      />
      <span className={`relative z-10 transition-colors duration-300 ${v.hoverText}`}>
        {children}
      </span>
      <span
        aria-hidden
        className={`relative z-10 w-1.5 h-1.5 rounded-full bg-current opacity-60 transition-transform duration-300 group-hover:scale-150 group-hover:translate-x-0.5 ${v.hoverText}`}
      />
    </>
  );
  if (href) {
    return (
      <a href={href} className={`${base} ${v.base} ${className}`}>
        {content}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={`${base} ${v.base} ${className}`}>
      {content}
    </button>
  );
}
