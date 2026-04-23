import { ArrowUpRight, Calendar, MapPin } from "lucide-react";

interface EventCardProps {
  image: string;
  title: string;
  date: string;
  time: string;
  location: string;
  price: string;
  badge?: string;
  tone?: "cream" | "terracotta" | "blush" | "ink";
  className?: string;
}

const tones: Record<NonNullable<EventCardProps["tone"]>, string> = {
  cream: "bg-[var(--kiki-cream)] text-[var(--kiki-ink)]",
  terracotta: "bg-[var(--kiki-terracotta)] text-[var(--kiki-cream)]",
  blush: "bg-[var(--kiki-blush)] text-[var(--kiki-ink)]",
  ink: "bg-[var(--kiki-ink)] text-[var(--kiki-cream)]",
};

export function EventCard({
  image,
  title,
  date,
  time,
  location,
  price,
  badge,
  tone = "cream",
  className = "",
}: EventCardProps) {
  const isDark = tone === "terracotta" || tone === "ink";
  return (
    <article
      className={`group relative rounded-[2rem] overflow-hidden border border-[var(--border)] transition-all duration-500 hover:-translate-y-1.5 ${tones[tone]} ${className}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
        {badge && (
          <span className="absolute top-4 left-4 kiki-eyebrow text-[0.65rem] bg-[var(--kiki-yellow)] text-[var(--kiki-ink)] px-3 py-1.5 rounded-full">
            {badge}
          </span>
        )}
        <span
          className={`absolute top-4 right-4 kiki-eyebrow text-[0.7rem] px-3 py-1.5 rounded-full ${
            isDark ? "bg-[var(--kiki-cream)] text-[var(--kiki-ink)]" : "bg-[var(--kiki-ink)] text-[var(--kiki-cream)]"
          }`}
        >
          {price}
        </span>
      </div>

      <div className="p-6 md:p-7">
        <h3
          className="text-2xl md:text-3xl uppercase leading-none"
          style={{ fontFamily: "var(--font-display)", fontWeight: 900, letterSpacing: "-0.02em" }}
        >
          {title}
        </h3>
        <p className="kiki-serif-italic text-lg mt-2 opacity-80">{location}</p>

        <div className="mt-5 flex items-center justify-between text-sm opacity-80">
          <span className="inline-flex items-center gap-2">
            <Calendar size={14} />
            {date}
          </span>
          <span className="inline-flex items-center gap-2">
            <MapPin size={14} />
            {time}
          </span>
        </div>

        <button
          className={`mt-6 w-full inline-flex items-center justify-between px-5 py-3 rounded-full kiki-eyebrow transition-colors ${
            isDark
              ? "bg-[var(--kiki-cream)] text-[var(--kiki-ink)] hover:bg-[var(--kiki-yellow)]"
              : "bg-[var(--kiki-ink)] text-[var(--kiki-cream)] hover:bg-[var(--kiki-terracotta)]"
          }`}
        >
          Reserve
          <ArrowUpRight size={16} />
        </button>
      </div>
    </article>
  );
}
