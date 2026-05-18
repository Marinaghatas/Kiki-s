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
      className={`kiki-card group rounded-[2rem] overflow-hidden ${tones[tone]} ${className}`}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={title}
          loading="lazy"
          decoding="async"
          className="kiki-img-zoom w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-black/5 to-transparent opacity-90 group-hover:opacity-100 transition-opacity duration-500" />
        {badge && (
          <span className="absolute top-4 left-4 kiki-eyebrow text-[0.65rem] bg-[var(--kiki-yellow)] text-[var(--kiki-ink)] px-3 py-1.5 rounded-full shadow-[var(--shadow-soft)]">
            {badge}
          </span>
        )}
        <span
          className={`absolute top-4 right-4 kiki-eyebrow text-[0.7rem] px-3 py-1.5 rounded-full shadow-[var(--shadow-soft)] ${
            isDark ? "bg-[var(--kiki-cream)] text-[var(--kiki-ink)]" : "bg-[var(--kiki-ink)] text-[var(--kiki-cream)]"
          }`}
        >
          {price}
        </span>
      </div>

      <div className="p-6 md:p-7">
        <h3 className="kiki-title text-2xl md:text-3xl">
          {title}
        </h3>
        <p className="kiki-subheader text-lg mt-2 opacity-80">{location}</p>

        <div className="kiki-body-thin mt-5 flex items-center justify-between text-sm opacity-80">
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
          className={`mt-6 w-full inline-flex items-center justify-between px-5 py-3 rounded-full kiki-eyebrow transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:gap-3 ${
            isDark
              ? "bg-[var(--kiki-cream)] text-[var(--kiki-ink)] hover:bg-[var(--kiki-yellow)]"
              : "bg-[var(--kiki-ink)] text-[var(--kiki-cream)] hover:bg-[var(--kiki-terracotta)]"
          }`}
        >
          Reserve
          <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </button>
      </div>
    </article>
  );
}
