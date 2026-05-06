import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { Sunburst } from "./Motifs";

export function Footer() {
  return (
    <footer className="relative bg-[var(--kiki-blush)] text-[var(--kiki-ink)] overflow-hidden">
      <Sunburst
        size={520}
        color="var(--kiki-terracotta)"
        className="absolute top-40 -right-40 opacity-10 kiki-spin-slow"
      />

      <div className="kiki-container pt-12 pb-6 md:pt-20 md:pb-10 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-10 mb-8 md:mb-16 text-center md:text-left">
          <div className="col-span-2">
            <p className="kiki-eyebrow opacity-70 text-[0.65rem] md:text-xs">Summer 2026 · North Coast</p>
            <p className="kiki-subheader text-2xl md:text-4xl mt-3 md:mt-4 max-w-md mx-auto md:mx-0">
              A rhythm, a feeling, a shared experience.
            </p>
            <div className="flex gap-3 mt-5 md:mt-8 justify-center md:justify-start">
              {[Instagram, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-[var(--kiki-ink)] text-[var(--kiki-cream)] inline-flex items-center justify-center hover:bg-[var(--kiki-terracotta)] transition-colors"
                >
                  <Icon size={14} className="md:hidden" />
                  <Icon size={16} className="hidden md:inline" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="kiki-eyebrow opacity-70 mb-3 md:mb-4 text-[0.65rem] md:text-xs">Explore</h4>
            <ul className="space-y-1.5 md:space-y-2 text-sm md:text-base">
              {["Home", "Events", "Experiences", "Gallery", "Members Club"].map((l) => (
                <li key={l}>
                  <a
                    href={`#${l.toLowerCase().replace(" ", "")}`}
                    className="hover:text-[var(--kiki-terracotta)] transition-colors"
                  >
                    {l}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="kiki-eyebrow opacity-70 mb-3 md:mb-4 text-[0.65rem] md:text-xs">Contact</h4>
            <ul className="font-medium space-y-2 md:space-y-3 text-xs md:text-sm">
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <Mail size={12} className="md:hidden" />
                <Mail size={14} className="hidden md:inline" />
                hello@kikis.beach
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <Phone size={12} className="md:hidden" />
                <Phone size={14} className="hidden md:inline" />
                +20 100 000 0000
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <MapPin size={12} className="md:hidden" />
                <MapPin size={14} className="hidden md:inline" />
                North Coast, Egypt
              </li>
            </ul>
          </div>
        </div>

        {/* Brand mark — footer */}
        <div className="relative flex items-center justify-center py-4 md:py-8 border-t border-[var(--kiki-ink)]/15">
          <img
            src="/kikis-hero.png"
            alt="KIKI'S"
            loading="lazy"
            decoding="async"
            className="h-auto w-full max-w-[220px] md:max-w-[360px] object-contain"
          />
        </div>

        <div className="kiki-body-thin flex flex-col md:flex-row items-center justify-between mt-4 md:mt-8 gap-2 md:gap-3 text-[0.65rem] md:text-xs opacity-70">
          <p>© 2026 KIKI'S · Celebrating 10 Summers</p>
          <p className="kiki-subheader">by gnk·group</p>
        </div>
      </div>
    </footer>
  );
}
