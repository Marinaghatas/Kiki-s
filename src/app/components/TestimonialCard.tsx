import { Quote } from "lucide-react";

interface TestimonialCardProps {
  quote: string;
  name: string;
  role: string;
  image: string;
  tone?: "cream" | "blush" | "terracotta" | "yellow";
}

const tones: Record<NonNullable<TestimonialCardProps["tone"]>, string> = {
  cream: "bg-[var(--kiki-cream)] text-[var(--kiki-ink)]",
  blush: "bg-[var(--kiki-blush)] text-[var(--kiki-ink)]",
  terracotta: "bg-[var(--kiki-terracotta)] text-[var(--kiki-cream)]",
  yellow: "bg-[var(--kiki-yellow)] text-[var(--kiki-ink)]",
};

export function TestimonialCard({
  quote,
  name,
  role,
  image,
  tone = "cream",
}: TestimonialCardProps) {
  return (
    <figure
      className={`kiki-card group rounded-[1.25rem] p-5 md:p-6 ${tones[tone]}`}
    >
      <Quote
        className="opacity-30 mb-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-60 group-hover:-rotate-6"
        size={20}
      />
      <blockquote className="kiki-subheader text-sm md:text-base leading-snug">
        “{quote}”
      </blockquote>
      <figcaption className="mt-5 flex items-center gap-3">
        <img
          src={image}
          alt={name}
          loading="lazy"
          decoding="async"
          className="w-9 h-9 rounded-full object-cover ring-1 ring-[var(--kiki-ink)]/10 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
        />
        <div>
          <div className="kiki-eyebrow text-xs tracking-[0.08em]">
            {name}
          </div>
          <div className="kiki-eyebrow opacity-70 text-[0.55rem]">{role}</div>
        </div>
      </figcaption>
    </figure>
  );
}
