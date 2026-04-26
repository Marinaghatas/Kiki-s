import { Navbar } from "./components/Navbar";
import { Button } from "./components/Button";
import { EventCard } from "./components/EventCard";
import { CategoryCard } from "./components/CategoryCard";
import { TestimonialCard } from "./components/TestimonialCard";
import { Footer } from "./components/Footer";
import { AnimatedLogo } from "./components/AnimatedLogo";
import {
  Sunburst,
  PalmFan,
  Mandala,
  Crane,
  WavyStripesPattern,
  CheckerPattern,
} from "./components/Motifs";
import {
  Reveal,
  Stagger,
  StaggerItem,
  Parallax,
  HoverLift,
  TextMask,
} from "./components/Motion";
import {
  Waves,
  Anchor,
  Sparkles,
  Sun,
  PartyPopper,
  Ship,
  ArrowDown,
} from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";

const IMG = {
  hero: "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1600&q=80",
  feature:
    "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=1200&q=80",
  yacht:
    "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&q=80",
  sunset:
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=1200&q=80",
  pool: "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=1200&q=80",
  cocktails:
    "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=1200&q=80",
  dance:
    "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=1200&q=80",
  gallery1:
    "https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=900&q=80",
  gallery2:
    "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=900&q=80",
  gallery3:
    "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=900&q=80",
  gallery4:
    "https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900&q=80",
  gallery5:
    "https://images.unsplash.com/photo-1470165301023-58dab8118cc9?w=900&q=80",
  gallery6:
    "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900&q=80",
  gallery7:
    "https://images.unsplash.com/photo-1551024709-8f23befc6f87?w=900&q=80",
  gallery8:
    "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=900&q=80",
};

export default function App() {
  const heroRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const { scrollYProgress: heroProg } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroY = useTransform(heroProg, [0, 1], [0, 120]);
  const heroOpacity = useTransform(heroProg, [0, 1], [1, 0]);

  // Trim hero video to 0:46 and loop smoothly. Native <video loop> only
  // restarts at duration end, so we manually wrap when the trim point is hit.
  const VIDEO_END = 46;
  const handleVideoTimeUpdate = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.currentTime >= VIDEO_END) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  };

  return (
    <div className="bg-[var(--kiki-cream)] text-[var(--kiki-ink)] min-h-screen">
      <Navbar />

      {/* ============================================================
          HERO — editorial, on-brand (video bg + huge wordmark)
         ============================================================ */}
      <section
        id="home"
        ref={heroRef}
        className="relative overflow-hidden bg-[var(--kiki-ink)] kiki-grain min-h-[100svh]"
      >
        {/* Background video — autoplay/muted/looped (trimmed to 0:46) */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover pointer-events-none"
          src="https://kikisexperience.com/assets/img/byGanz%20KIKI%20s%20Summer%20Experience%20(1080p).mp4#t=0,46"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onTimeUpdate={handleVideoTimeUpdate}
          poster="https://images.unsplash.com/photo-1519046904884-53103b34b206?w=1920&q=80"
          aria-hidden="true"
        />

        {/* Dark gradient overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/40 to-black/70 pointer-events-none" />
        {/* Brand-tinted multiply layer for warmth */}
        <div className="absolute inset-0 bg-[var(--kiki-terracotta)]/15 mix-blend-multiply pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, scale: 0.8, rotate: -30 }}
          animate={{ opacity: 0.25, scale: 1, rotate: 0 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute -top-24 -right-24 kiki-spin-slow pointer-events-none"
        >
          <Sunburst size={420} color="var(--kiki-yellow)" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 0.4, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="absolute bottom-10 left-6 md:left-16 kiki-float pointer-events-none hidden sm:block"
        >
          <PalmFan size={240} color="var(--kiki-cream)" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 0.3, scale: 1 }}
          transition={{ duration: 1.4, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="absolute top-1/3 right-6 md:right-20 hidden md:block kiki-float pointer-events-none"
        >
          <Mandala size={180} color="var(--kiki-cream)" />
        </motion.div>

        <motion.div
          style={{ y: heroY, opacity: heroOpacity }}
          className="kiki-container relative text-[var(--kiki-cream)] pt-12 md:pt-16 pb-24 md:pb-32 min-h-[100svh] flex flex-col"
        >
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="flex items-center justify-between mb-10 md:mb-12"
          >
            <span className="kiki-eyebrow opacity-80">Welcome To</span>
            <span className="kiki-eyebrow opacity-80">
              10 Summers · Est. 2016
            </span>
          </motion.div>

          <div className="flex flex-col items-center text-center my-auto">
            <AnimatedLogo
              className="w-full max-w-[980px] h-auto text-[var(--kiki-cream)]"
              scriptColor="var(--kiki-yellow)"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="kiki-serif-italic text-2xl md:text-4xl mt-8 md:mt-10 max-w-3xl text-[var(--kiki-cream)]"
            >
              A place where the day unfolds effortlessly and every moment flows
              into the next.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.85, y: 0 }}
              transition={{ duration: 1, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 max-w-xl text-sm md:text-base text-[var(--kiki-cream)]"
            >
              From sun-soaked mornings on the beach to long afternoons around
              the table, and into nights filled with music and energy — KIKI'S
              is more than a destination. It is a rhythm, a feeling, a shared
              experience.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 2, ease: [0.22, 1, 0.36, 1] }}
              className="mt-10 flex flex-col sm:flex-row gap-4"
            >
              <Button variant="primary" href="#events">
                Explore Season
              </Button>
              <Button variant="ghost" href="#members">
                Join Members Club
              </Button>
            </motion.div>
          </div>

          <motion.a
            href="#events"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 1, delay: 2.3 }}
            whileHover={{ opacity: 1, y: 2 }}
            className="mt-10 inline-flex flex-col items-center gap-2 kiki-eyebrow self-center text-[var(--kiki-cream)]"
          >
            See More
            <ArrowDown size={14} className="animate-bounce" />
          </motion.a>
        </motion.div>
      </section>

      {/* ============================================================
          MARQUEE STRIP — transition
         ============================================================ */}
      <section className="bg-[var(--kiki-terracotta)] text-[var(--kiki-cream)] py-6 overflow-hidden border-y border-[var(--kiki-ink)]/10">
        <div className="kiki-marquee">
          {Array.from({ length: 2 }).map((_, g) => (
            <div key={g} className="flex items-center gap-10 pr-10 shrink-0">
              {Array.from({ length: 6 }).map((_, i) => (
                <span
                  key={i}
                  className="inline-flex items-center gap-10 text-3xl md:text-5xl uppercase"
                  style={{
                    fontFamily: "var(--font-display)",
                    fontWeight: 900,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Summer 2026
                  <Sunburst size={36} color="var(--kiki-yellow)" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* ============================================================
          10-YEAR ANNIVERSARY STRIP
         ============================================================ */}
      <section className="relative py-24 md:py-32 px-6 bg-[var(--kiki-cream)] overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <WavyStripesPattern color="var(--kiki-blush)" />
        </div>
        <div className="kiki-container relative grid md:grid-cols-[auto_1fr] items-center gap-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.7 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-[12rem] md:text-[18rem] leading-[0.8] text-[var(--kiki-terracotta)]"
            style={{
              fontFamily: "var(--font-display)",
              fontWeight: 900,
              letterSpacing: "-0.06em",
            }}
          >
            10
          </motion.div>
          <div>
            <Reveal delay={0.1}>
              <p className="kiki-eyebrow opacity-70">A Decade By The Sea</p>
            </Reveal>
            <Reveal delay={0.2} as="h2" className="mt-4">
              <TextMask text="Ten Summers," />
              <br />
              <span className="kiki-serif-italic normal-case text-[var(--kiki-terracotta)]">
                <TextMask text="One Feeling." delay={0.3} />
              </span>
            </Reveal>
            <Reveal delay={0.4}>
              <p className="mt-6 max-w-xl text-base md:text-lg opacity-75">
                Celebrating 10 summers, this season aims to reintroduce KIKI'S as
                a complete experience — beyond the party, and back to the full
                expression of a North Coast summer.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================
          FEATURED EVENTS — bento grid
         ============================================================ */}
      <section id="events" className="relative py-24 md:py-32 px-6 bg-[var(--kiki-blush)]">
        <div className="kiki-container">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
            <div>
              <Reveal>
                <p className="kiki-eyebrow opacity-70">Summer Programme</p>
              </Reveal>
              <Reveal delay={0.1} as="h2" className="mt-3">
                <TextMask text="Featured" />
                <br />
                <span className="kiki-serif-italic normal-case text-[var(--kiki-terracotta)]">
                  <TextMask text="Experiences" delay={0.2} />
                </span>
              </Reveal>
            </div>
            <Reveal delay={0.3}>
              <p className="max-w-md opacity-75">
                Intimate beach gatherings, long afternoons by the water, and
                nights that keep going. Pick your rhythm.
              </p>
            </Reveal>
          </div>

          <Stagger className="grid grid-cols-1 md:grid-cols-6 gap-5 md:gap-6">
            <StaggerItem className="md:col-span-4 md:row-span-2">
              <HoverLift className="h-full">
                <EventCard
                  className="h-full"
                  tone="terracotta"
                  image={IMG.feature}
                  title="Sunset Beach Party"
                  date="15 · 05 · 26"
                  time="6 PM – 2 AM"
                  location="KIKI'S Beach, North Coast"
                  price="$75"
                  badge="Opening Night"
                />
              </HoverLift>
            </StaggerItem>
            <StaggerItem className="md:col-span-2">
              <HoverLift>
                <EventCard
                  tone="cream"
                  image={IMG.yacht}
                  title="Yacht Sunset"
                  date="22 · 05 · 26"
                  time="5 – 10 PM"
                  location="Marina Bay"
                  price="$150"
                  badge="VIP"
                />
              </HoverLift>
            </StaggerItem>
            <StaggerItem className="md:col-span-2">
              <HoverLift>
                <EventCard
                  tone="blush"
                  image={IMG.pool}
                  title="Pool Paradise"
                  date="05 · 06 · 26"
                  time="8 PM – 4 AM"
                  location="Tropical Resort"
                  price="$90"
                />
              </HoverLift>
            </StaggerItem>
            <StaggerItem className="md:col-span-3">
              <HoverLift>
                <EventCard
                  tone="blush"
                  image={IMG.sunset}
                  title="Ocean Breeze"
                  date="12 · 06 · 26"
                  time="2 – 11 PM"
                  location="Coastal Bay"
                  price="$65"
                  badge="New"
                />
              </HoverLift>
            </StaggerItem>
            <StaggerItem className="md:col-span-3">
              <HoverLift>
                <EventCard
                  tone="ink"
                  image={IMG.dance}
                  title="Tropical Summer Bash"
                  date="25 · 06 · 26"
                  time="7 PM – 3 AM"
                  location="Paradise Beach"
                  price="$85"
                  badge="Popular"
                />
              </HoverLift>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* ============================================================
          MEMBERS CLUB — the PDF's featured CTA
         ============================================================ */}
      <section
        id="members"
        className="relative py-28 md:py-36 px-6 bg-[var(--kiki-terracotta)] text-[var(--kiki-cream)] overflow-hidden"
      >
        <Mandala
          size={520}
          color="var(--kiki-cream)"
          className="absolute -left-40 -bottom-40 opacity-15 kiki-spin-slow"
        />
        <Sunburst
          size={300}
          color="var(--kiki-yellow)"
          className="absolute -top-20 right-8 opacity-80 kiki-float"
        />

        <div className="kiki-container relative max-w-4xl text-center">
          <Reveal>
            <p className="kiki-eyebrow opacity-80">Exclusive Access</p>
          </Reveal>
          <Reveal delay={0.1} as="h2" className="mt-4">
            <TextMask text="Join The" />
          </Reveal>
          <Reveal delay={0.3}>
            <p
              className="kiki-serif-italic text-5xl md:text-7xl text-[var(--kiki-yellow)] mt-2"
              style={{ lineHeight: 1 }}
            >
              Members Club
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <p className="mt-8 text-lg md:text-xl opacity-90 max-w-xl mx-auto">
              Priority reservations, private events, and season-long perks
              reserved for our inner circle. Applications open for summer 2026.
            </p>
          </Reveal>
          <Reveal delay={0.5}>
            <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="yellow">Apply Now</Button>
              <Button variant="ghost">Member Benefits</Button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ============================================================
          EXPERIENCES — categories
         ============================================================ */}
      <section id="experiences" className="relative py-24 md:py-32 px-6 bg-[var(--kiki-cream)]">
        <Parallax amount={40} className="absolute top-10 right-10 opacity-30">
          <Crane size={140} color="var(--kiki-terracotta)" />
        </Parallax>
        <div className="kiki-container">
          <div className="text-center mb-14">
            <Reveal>
              <p className="kiki-eyebrow opacity-70">What We Offer</p>
            </Reveal>
            <Reveal delay={0.1} as="h2" className="mt-3">
              <TextMask text="Choose Your" />
              <br />
              <span className="kiki-serif-italic normal-case text-[var(--kiki-terracotta)]">
                <TextMask text="Rhythm" delay={0.2} />
              </span>
            </Reveal>
          </div>

          <Stagger className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {[
              { tone: "terracotta" as const, icon: <Waves size={24} />, title: "Beach Parties", description: "Dance under the stars with your toes in the sand at our exclusive beach events.", image: IMG.feature },
              { tone: "blush" as const, icon: <Ship size={24} />, title: "Yacht Events", description: "Sail into the sunset with luxury yacht experiences and ocean views.", image: IMG.yacht },
              { tone: "ink" as const, icon: <Sparkles size={24} />, title: "VIP Nights", description: "Premium nightlife with exclusive access and bottle service.", image: IMG.dance },
              { tone: "yellow" as const, icon: <Sun size={24} />, title: "Pool Parties", description: "Daytime pool sets and tropical cocktails until golden hour.", image: IMG.pool },
              { tone: "sky" as const, icon: <PartyPopper size={24} />, title: "Festival Vibes", description: "Massive celebrations with live DJs and festival atmospheres.", image: IMG.cocktails },
              { tone: "cream" as const, icon: <Anchor size={24} />, title: "Sunset Cruises", description: "Relax and unwind with breathtaking sunset views on the water.", image: IMG.sunset },
            ].map((c) => (
              <StaggerItem key={c.title}>
                <HoverLift>
                  <CategoryCard {...c} />
                </HoverLift>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ============================================================
          NIGHTS — the high-contrast dark moment
         ============================================================ */}
      <section className="relative py-24 md:py-32 px-6 bg-[var(--kiki-ink)] text-[var(--kiki-cream)] overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <WavyStripesPattern color="var(--kiki-terracotta)" />
        </div>
        <div className="kiki-container relative grid md:grid-cols-2 gap-12 items-center">
          <div>
            <Reveal>
              <p className="kiki-eyebrow opacity-70">After Dark</p>
            </Reveal>
            <Reveal delay={0.1} as="h2" className="mt-3">
              <TextMask text="Nights Made" />
              <br />
              <span className="kiki-serif-italic normal-case text-[var(--kiki-yellow)]">
                <TextMask text="For Dancing." delay={0.2} />
              </span>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="mt-6 text-lg opacity-80 max-w-md">
                When the sun dips, KIKI'S shifts. Residents, guest DJs, and a
                programme curated for the long nights of the North Coast.
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="mt-8">
                <Button variant="yellow">Tonight's Line-up</Button>
              </div>
            </Reveal>
          </div>
          <Parallax amount={40} className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-[2rem] overflow-hidden aspect-[4/5]"
            >
              <img
                src={IMG.dance}
                alt="KIKI'S nights"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
                style={{ filter: "saturate(0.8) contrast(1.05)" }}
              />
            </motion.div>
            <Sunburst
              size={140}
              color="var(--kiki-yellow)"
              className="absolute -top-8 -left-8 kiki-spin-slow"
            />
          </Parallax>
        </div>
      </section>

      {/* ============================================================
          GALLERY — editorial masonry-ish grid
         ============================================================ */}
      <section id="gallery" className="relative py-24 md:py-32 px-6 bg-[var(--kiki-cream)]">
        <div className="absolute inset-0 opacity-20">
          <CheckerPattern color="var(--kiki-blush)" opacity={0.5} />
        </div>
        <div className="kiki-container relative">
          <div className="flex items-end justify-between mb-12">
            <div>
              <Reveal>
                <p className="kiki-eyebrow opacity-70">Memories</p>
              </Reveal>
              <Reveal delay={0.1} as="h2" className="mt-3">
                <TextMask text="Gallery of" />
                <br />
                <span className="kiki-serif-italic normal-case text-[var(--kiki-terracotta)]">
                  <TextMask text="Good Vibes" delay={0.2} />
                </span>
              </Reveal>
            </div>
            <Reveal delay={0.3}>
              <a href="#" className="kiki-eyebrow hidden md:inline-block opacity-70 hover:opacity-100">
                View archive →
              </a>
            </Reveal>
          </div>

          <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4">
            {[
              { src: IMG.gallery1, span: "md:row-span-2 md:col-span-2 aspect-square md:aspect-auto" },
              { src: IMG.gallery2, span: "aspect-square" },
              { src: IMG.gallery3, span: "aspect-square" },
              { src: IMG.gallery4, span: "aspect-square" },
              { src: IMG.gallery5, span: "aspect-square" },
              { src: IMG.gallery6, span: "md:col-span-2 aspect-square md:aspect-[2/1]" },
              { src: IMG.gallery7, span: "aspect-square" },
              { src: IMG.gallery8, span: "aspect-square" },
            ].map((g, i) => (
              <StaggerItem
                key={i}
                className={`relative rounded-2xl overflow-hidden group cursor-pointer ${g.span}`}
              >
                <motion.img
                  src={g.src}
                  alt={`Gallery ${i + 1}`}
                  loading="lazy"
                  decoding="async"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                  className="w-full h-full object-cover"
                  style={{ filter: "saturate(0.9) contrast(1.02)" }}
                />
                <div className="absolute inset-0 bg-[var(--kiki-terracotta)]/0 group-hover:bg-[var(--kiki-terracotta)]/30 transition-colors" />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ============================================================
          TESTIMONIALS
         ============================================================ */}
      <section className="py-24 md:py-32 px-6 bg-[var(--kiki-blush)]">
        <div className="kiki-container">
          <div className="text-center mb-14">
            <Reveal>
              <p className="kiki-eyebrow opacity-70">Word On The Beach</p>
            </Reveal>
            <Reveal delay={0.1} as="h2" className="mt-3">
              <span className="kiki-serif-italic normal-case text-[var(--kiki-terracotta)]">
                <TextMask text="Loved" />
              </span>{" "}
              <TextMask text="By Regulars" delay={0.2} />
            </Reveal>
          </div>

          <Stagger className="grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
            <StaggerItem>
              <HoverLift>
                <TestimonialCard
                  tone="cream"
                  quote="Best sunset I've spent in years. The music, the cocktails, the people — KIKI'S gets it."
                  name="Sarah Martinez"
                  role="Member"
                  image="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop"
                />
              </HoverLift>
            </StaggerItem>
            <StaggerItem>
              <HoverLift>
                <TestimonialCard
                  tone="terracotta"
                  quote="The yacht day was flawless. It felt personal, never rushed — exactly the KIKI'S feeling."
                  name="James Chen"
                  role="Regular"
                  image="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
                />
              </HoverLift>
            </StaggerItem>
            <StaggerItem>
              <HoverLift>
                <TestimonialCard
                  tone="yellow"
                  quote="Ten years in and somehow KIKI'S keeps reinventing what a summer on the coast can be."
                  name="Emily Rodriguez"
                  role="VIP Member"
                  image="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop"
                />
              </HoverLift>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* ============================================================
          FINAL CTA
         ============================================================ */}
      <section
        id="book"
        className="relative py-28 md:py-36 px-6 bg-[var(--kiki-yellow)] text-[var(--kiki-ink)] overflow-hidden"
      >
        <PalmFan
          size={260}
          color="var(--kiki-terracotta)"
          className="absolute left-8 bottom-0 opacity-70 kiki-float"
        />
        <Mandala
          size={260}
          color="var(--kiki-terracotta)"
          className="absolute right-8 top-10 opacity-70 kiki-spin-slow"
        />
        <div className="kiki-container relative text-center max-w-3xl">
          <Reveal>
            <p className="kiki-eyebrow opacity-70">Book Your Summer</p>
          </Reveal>
          <Reveal delay={0.1} as="h2" className="mt-4">
            <TextMask text="Ready To Feel It?" />
          </Reveal>
          <Reveal delay={0.3}>
            <p className="kiki-serif-italic text-2xl md:text-3xl mt-6 opacity-80">
              Reserve your seat at the table — the summer's about to begin.
            </p>
          </Reveal>
          <Reveal delay={0.4}>
            <div className="mt-10">
              <Button variant="ink">Reserve Now</Button>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}
