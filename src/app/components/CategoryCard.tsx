import { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";

interface CategoryCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  image: string;
  tone?: "cream" | "terracotta" | "blush" | "ink" | "yellow" | "sky";
}

const tones: Record<NonNullable<CategoryCardProps["tone"]>, string> = {
  cream: "bg-[var(--kiki-cream)] text-[var(--kiki-ink)]",
  terracotta: "bg-[var(--kiki-terracotta)] text-[var(--kiki-cream)]",
  blush: "bg-[var(--kiki-blush)] text-[var(--kiki-ink)]",
  ink: "bg-[var(--kiki-ink)] text-[var(--kiki-cream)]",
  yellow: "bg-[var(--kiki-yellow)] text-[var(--kiki-ink)]",
  sky: "bg-[var(--kiki-sky)] text-[var(--kiki-ink)]",
};

export function CategoryCard({
  icon,
  title,
  description,
  image,
  tone = "cream",
}: CategoryCardProps) {
  return (
    <article
      className={`kiki-card group rounded-[2rem] p-6 md:p-7 flex flex-col justify-between min-h-[22rem] overflow-hidden ${tones[tone]}`}
    >
      <div className="flex items-start justify-between">
        <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-current/10 backdrop-blur-sm transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110 group-hover:rotate-3">
          <span className="opacity-90">{icon}</span>
        </span>
        <ArrowUpRight
          className="opacity-60 transition-all duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:opacity-100 group-hover:-translate-y-1 group-hover:translate-x-1"
        />
      </div>

      <div className="relative mt-6 rounded-2xl overflow-hidden aspect-[16/10]">
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="kiki-img-zoom w-full h-full object-cover"
          style={{ filter: "saturate(0.9) contrast(1.02)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      <div className="mt-5">
        <h3 className="kiki-title text-2xl md:text-3xl">
          {title}
        </h3>
        <p className="kiki-subheader text-base mt-2 opacity-80 max-w-xs">
          {description}
        </p>
      </div>
    </article>
  );
}
