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
  "group relative inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full kiki-eyebrow tracking-[0.22em] transition-all duration-300 overflow-hidden";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--kiki-terracotta)] text-[var(--kiki-cream)] hover:bg-[var(--kiki-ink)]",
  secondary:
    "bg-[var(--kiki-blush)] text-[var(--kiki-ink)] hover:bg-[var(--kiki-yellow)]",
  ghost:
    "bg-transparent border border-[var(--kiki-cream)] text-[var(--kiki-cream)] hover:bg-[var(--kiki-cream)] hover:text-[var(--kiki-ink)]",
  ink:
    "bg-[var(--kiki-ink)] text-[var(--kiki-cream)] hover:bg-[var(--kiki-terracotta)]",
  yellow:
    "bg-[var(--kiki-yellow)] text-[var(--kiki-ink)] hover:bg-[var(--kiki-ink)] hover:text-[var(--kiki-cream)]",
};

export function Button({
  children,
  variant = "primary",
  onClick,
  className = "",
  href,
}: ButtonProps) {
  const content = (
    <>
      <span className="relative z-10">{children}</span>
      <span className="relative z-10 w-1.5 h-1.5 rounded-full bg-current opacity-60 group-hover:scale-150 transition-transform" />
    </>
  );
  if (href) {
    return (
      <a href={href} className={`${base} ${variants[variant]} ${className}`}>
        {content}
      </a>
    );
  }
  return (
    <button onClick={onClick} className={`${base} ${variants[variant]} ${className}`}>
      {content}
    </button>
  );
}
