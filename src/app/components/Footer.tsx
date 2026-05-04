import { Instagram, Facebook, Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "./Logo";
import { Sunburst } from "./Motifs";

export function Footer() {
  return (
    <footer className="relative bg-[var(--kiki-blush)] text-[var(--kiki-ink)] overflow-hidden">
      <Sunburst
        size={520}
        color="var(--kiki-terracotta)"
        className="absolute -top-40 -right-40 opacity-20 kiki-spin-slow"
      />

      <div className="kiki-container pt-20 pb-10 relative">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 mb-16 text-center md:text-left">
          <div className="col-span-2">
            <p className="kiki-eyebrow opacity-70">Summer 2026 · North Coast</p>
            <p className="kiki-subheader text-3xl md:text-4xl mt-4 max-w-md mx-auto md:mx-0">
              A rhythm, a feeling, a shared experience.
            </p>
            <div className="flex gap-3 mt-8 justify-center md:justify-start">
              {[Instagram, Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-full bg-[var(--kiki-ink)] text-[var(--kiki-cream)] inline-flex items-center justify-center hover:bg-[var(--kiki-terracotta)] transition-colors"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="kiki-eyebrow opacity-70 mb-4">Explore</h4>
            <ul className="space-y-2">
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
            <h4 className="kiki-eyebrow opacity-70 mb-4">Contact</h4>
            <ul className="kiki-body-thin space-y-3 text-sm">
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <Mail size={14} /> hello@kikis.beach
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <Phone size={14} /> +20 100 000 0000
              </li>
              <li className="flex items-center gap-2 justify-center md:justify-start">
                <MapPin size={14} /> North Coast, Egypt
              </li>
            </ul>
          </div>
        </div>

        {/* Giant wordmark-as-footer */}
        <div className="relative flex items-center justify-center py-8 border-t border-[var(--kiki-ink)]/15">
          <Logo
            variant="beach"
            className="w-full max-w-[92%] h-auto text-[var(--kiki-cream)]"
            color="#ffffff"
            scriptColor="var(--kiki-yellow)"
          />
        </div>

        <div className="kiki-body-thin flex flex-col md:flex-row items-center justify-between mt-8 gap-3 text-xs opacity-70">
          <p>© 2026 KIKI'S · Celebrating 10 Summers</p>
          <p className="kiki-subheader">by gnk·group</p>
        </div>
      </div>
    </footer>
  );
}
