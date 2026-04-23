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
      className={`relative rounded-[2rem] p-8 md:p-10 border border-[var(--border)] ${tones[tone]}`}
    >
      <Quote className="opacity-30 mb-4" size={32} />
      <blockquote className="kiki-serif-italic text-xl md:text-2xl leading-snug">
        “{quote}”
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-4">
        <img
          src={image}
          alt={name}
          loading="lazy"
          decoding="async"
          className="w-12 h-12 rounded-full object-cover"
        />
        <div>
          <div
            className="uppercase text-sm"
            style={{ fontFamily: "var(--font-display)", fontWeight: 700, letterSpacing: "0.05em" }}
          >
            {name}
          </div>
          <div className="kiki-eyebrow opacity-70 text-[0.65rem]">{role}</div>
        </div>
      </figcaption>
    </figure>
  );
}
