import { Navbar } from "./components/Navbar";
import { Button } from "./components/Button";
import { TestimonialCard } from "./components/TestimonialCard";
import { Footer } from "./components/Footer";
import { AnimatedLogo } from "./components/AnimatedLogo";
import {
  Sunburst,
  PalmFan,
  Mandala,
  DiamondBurst,
  WavyStripesPattern,
  CheckerPattern,
  LeafClusterPattern,
  CranePattern,
  PaintedStripesPattern,
  WavyLinesDotsPattern,
  FishScalePattern,
  RibbonSwirlsPattern,
} from "./components/Motifs";
import {
  Reveal,
  Stagger,
  StaggerItem,
  Parallax,
  HoverLift,
  TextMask,
} from "./components/Motion";
import { ArrowDown, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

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
  const heroY = useTransform(heroProg, [0, 1], [-8, 50]);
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

  // Pause the hero video when scrolled out of view. Decoding 1080p at 30fps
  // while offscreen wastes a noticeable amount of CPU/GPU + battery on
  // mobile and is a major cause of scroll jank further down the page.
  useEffect(() => {
    const v = videoRef.current;
    const section = heroRef.current;
    if (!v || !section) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  return (
    <div className="bg-[var(--kiki-cream)] text-[var(--kiki-ink)] min-h-screen">
      <Navbar />

      {/* ============================================================
          HERO — editorial, on-brand (video bg + huge wordmark)
         ============================================================ */}
      <section
        id="home"
        ref={heroRef}
        className="relative overflow-hidden kiki-grain min-h-[100svh] md:min-h-[60svh]"
      >
        {/* Background video — autoplay/muted/looped (trimmed to 0:46).
            No poster or section background: the video paints itself once
            the first frame is decoded; nothing else is shown beforehand. */}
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
          className="kiki-container relative text-[var(--kiki-cream)] pt-28 md:pt-36 pb-12 md:pb-20 min-h-[100svh] md:min-h-[60svh] flex flex-col"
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

          <div className="flex flex-col items-center text-center my-auto md:-translate-y-12">
            <AnimatedLogo
              className="w-full max-w-[280px] sm:max-w-[380px] md:max-w-[480px] h-auto text-[var(--kiki-cream)]"
              scriptColor="var(--kiki-yellow)"
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="kiki-subheader text-[1.05rem] sm:text-[1.35rem] md:text-[2.025rem] mt-6 md:mt-10 max-w-3xl text-[var(--kiki-cream)] px-2"
            >
              A place where the day unfolds effortlessly and every moment flows
              into the next.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.85, y: 0 }}
              transition={{ duration: 1, delay: 1.8, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 md:mt-6 max-w-xl text-[0.85rem] md:text-[0.9rem] text-[var(--kiki-cream)] px-2"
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
              className="mt-8 md:mt-10 flex flex-col sm:flex-row gap-4 scale-90 origin-top w-full sm:w-auto items-center"
            >
              <Button variant="primary" href="#book">
                Book Now
              </Button>
              <Button variant="ghost" href="#members">
                Join Members Club
              </Button>
            </motion.div>
          </div>

          <motion.a
            href="#members"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ duration: 1, delay: 2.3 }}
            whileHover={{ opacity: 1, y: 2 }}
            className="mt-6 md:mt-2 md:-translate-y-8 inline-flex flex-col items-center gap-2 kiki-eyebrow self-center text-[var(--kiki-cream)]"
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
                  className="kiki-headline inline-flex items-center gap-10 text-3xl md:text-5xl"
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
        {/* Soft blush wash from the bottom — anchors the section to the brand palette */}
        <div className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-[var(--kiki-blush)]/60 to-transparent pointer-events-none" />
        <div className="absolute inset-0 opacity-25">
          <WavyStripesPattern color="var(--kiki-blush)" />
        </div>
        {/* Bottom-edge leaf cluster band, like the brand-pattern reference top-left tile */}
        <div className="absolute inset-x-0 bottom-0 h-32 pointer-events-none">
          <LeafClusterPattern color="var(--kiki-terracotta)" opacity={0.35} />
        </div>
        {/* Decorative graphic element (palm fan) anchored to the right edge */}
        <PalmFan
          size={220}
          color="var(--kiki-blush)"
          className="absolute -right-10 top-10 opacity-70 hidden md:block kiki-float pointer-events-none"
        />
        <div className="kiki-container relative grid md:grid-cols-[auto_1fr] items-center gap-12 text-center md:text-left">
          <div className="relative mx-auto md:mx-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="kiki-headline relative text-[7rem] sm:text-[10rem] md:text-[18rem] leading-[0.8] tracking-[-0.06em] text-[var(--kiki-terracotta)]"
            >
              10
            </motion.div>
          </div>
          <div>
            <Reveal delay={0.1}>
              <p className="kiki-eyebrow opacity-70">A Decade By The Sea</p>
            </Reveal>
            <Reveal delay={0.2} as="h2" className="mt-4">
              <TextMask text="Ten Summers," />
              <br />
              <span className="kiki-subheader normal-case text-[var(--kiki-terracotta)]">
                <TextMask text="One Feeling." delay={0.3} />
              </span>
            </Reveal>
            <Reveal delay={0.4}>
              <p className="mt-6 max-w-xl text-base md:text-lg opacity-75 mx-auto md:mx-0">
                Celebrating 10 summers, this season aims to reintroduce KIKI'S as
                a complete experience — beyond the party, and back to the full
                expression of a North Coast summer.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ============================================================
          MEMBERS CLUB — the PDF's featured CTA
          (Replaces the previous Featured Experiences events grid.)
         ============================================================ */}
      <section
        id="members"
        className="relative py-28 md:py-36 px-6 bg-[var(--kiki-terracotta)] text-[var(--kiki-cream)] overflow-hidden scroll-mt-24 md:scroll-mt-28"
      >
        {/* Crane brand pattern (pg 11 reference, top-right tile) */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.09]">
          <CranePattern color="var(--kiki-cream)" />
        </div>
        {/* Top + bottom hairlines for editorial framing */}
        <div className="absolute inset-x-0 top-0 h-px bg-[var(--kiki-cream)]/25" />
        <div className="absolute inset-x-0 bottom-0 h-px bg-[var(--kiki-cream)]/25" />

        {/* Graphic-element corner accents */}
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
        <PalmFan
          size={200}
          color="var(--kiki-cream)"
          className="absolute bottom-10 right-6 opacity-25 hidden md:block kiki-float pointer-events-none"
        />
        <DiamondBurst
          size={140}
          color="var(--kiki-yellow)"
          className="absolute top-1/2 left-10 -translate-y-1/2 opacity-60 hidden md:block kiki-spin-slow pointer-events-none"
        />

        <div className="kiki-container relative max-w-4xl text-center">
          <Reveal>
            <span className="kiki-eyebrow opacity-90 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-[var(--kiki-yellow)]" />
              Exclusive Access
              <span className="h-px w-8 bg-[var(--kiki-yellow)]" />
            </span>
          </Reveal>
          <Reveal delay={0.1} as="h2" className="mt-4">
            <TextMask text="Join The" />
          </Reveal>
          <Reveal delay={0.3}>
            <p
              className="kiki-subheader text-5xl md:text-7xl text-[var(--kiki-yellow)] mt-2"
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
          GALLERY — editorial masonry-ish grid
         ============================================================ */}
      <section id="gallery" className="relative py-24 md:py-32 px-6 bg-[var(--kiki-cream)] overflow-hidden scroll-mt-24 md:scroll-mt-28">
        {/* Sun on the right — the only decorative element kept */}
        <Sunburst
          size={180}
          color="var(--kiki-blush)"
          className="absolute top-16 right-8 opacity-70 kiki-spin-slow pointer-events-none"
        />
        <div className="kiki-container relative">
          <div className="flex flex-col md:flex-row items-center md:items-end justify-center md:justify-between mb-12 text-center md:text-left gap-4">
            <div>
              <Reveal>
                <p className="kiki-eyebrow opacity-70">Memories</p>
              </Reveal>
              <Reveal delay={0.1} as="h2" className="mt-3">
                <TextMask text="Gallery of" />
                <br />
                <span className="kiki-subheader normal-case text-[var(--kiki-terracotta)]">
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

          <GallerySlider
            images={[
              IMG.gallery1,
              IMG.gallery2,
              IMG.gallery3,
              IMG.gallery4,
              IMG.gallery5,
              IMG.gallery6,
              IMG.gallery7,
              IMG.gallery8,
            ]}
          />
        </div>
      </section>

      {/* ============================================================
          NIGHTS — the high-contrast dark moment
         ============================================================ */}
      <section className="relative py-24 md:py-32 px-6 bg-[var(--kiki-ink)] text-[var(--kiki-cream)] overflow-hidden">
        {/* Distinct Nights pattern — concentrated vertical painted stripes column on the left edge */}
        <div className="absolute left-0 top-0 bottom-0 w-1/3 opacity-20 pointer-events-none">
          <PaintedStripesPattern color="var(--kiki-terracotta)" />
        </div>
        {/* Subtle full-bleed wavy texture on top */}
        <div className="absolute inset-0 opacity-15 pointer-events-none">
          <WavyStripesPattern color="var(--kiki-terracotta)" />
        </div>
        {/* Glowing yellow rim along the section bottom for night-sky horizon feel */}
        <div className="absolute inset-x-0 bottom-0 h-[2px] bg-gradient-to-r from-transparent via-[var(--kiki-yellow)]/60 to-transparent pointer-events-none" />
        {/* Decorative graphic elements */}
        <DiamondBurst
          size={120}
          color="var(--kiki-yellow)"
          className="absolute top-12 right-12 opacity-80 hidden md:block kiki-spin-slow pointer-events-none"
        />
        <Mandala
          size={260}
          color="var(--kiki-terracotta)"
          className="absolute -bottom-24 -right-20 opacity-25 hidden md:block kiki-spin-slow pointer-events-none"
        />

        <div className="kiki-container relative grid md:grid-cols-2 gap-12 items-center">
          <div className="text-center md:text-left">
            <Reveal>
              <p className="kiki-eyebrow opacity-70 inline-flex items-center gap-3">
                <span className="h-px w-8 bg-[var(--kiki-yellow)]/70" />
                After Dark
              </p>
            </Reveal>
            <Reveal delay={0.1} as="h2" className="mt-3">
              <TextMask text="Nights Made" />
              <br />
              <span className="kiki-subheader normal-case text-[var(--kiki-yellow)]">
                <TextMask text="For Dancing." delay={0.2} />
              </span>
            </Reveal>
            <Reveal delay={0.3}>
              <p className="mt-6 text-lg opacity-80 max-w-md mx-auto md:mx-0">
                When the sun dips, KIKI'S shifts. Residents, guest DJs, and a
                programme curated for the long nights of the North Coast.
              </p>
            </Reveal>
            <Reveal delay={0.4}>
              <div className="mt-8 flex justify-center md:justify-start">
                <Button variant="yellow">Tonight's Line-up</Button>
              </div>
            </Reveal>
          </div>
          <Parallax amount={40} className="relative">
            {/* Yellow glow halo behind the photo */}
            <div className="absolute inset-0 -m-6 rounded-[2.5rem] bg-[var(--kiki-yellow)]/15 blur-2xl pointer-events-none" />
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
              className="relative rounded-[2rem] overflow-hidden aspect-[4/5] ring-1 ring-[var(--kiki-cream)]/20"
            >
              <img
                src={IMG.dance}
                alt="KIKI'S nights"
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
                style={{ filter: "saturate(0.8) contrast(1.05)" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--kiki-ink)]/40 via-transparent to-transparent" />
            </motion.div>
            <Sunburst
              size={140}
              color="var(--kiki-yellow)"
              className="absolute -top-8 -left-8 kiki-spin-slow"
            />
            {/* Tag chip on the photo */}
            <div className="absolute bottom-4 left-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[var(--kiki-cream)]/95 text-[var(--kiki-ink)]">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--kiki-terracotta)]" />
              <span className="kiki-eyebrow text-[0.65rem]">Live Tonight</span>
            </div>
          </Parallax>
        </div>
      </section>

      {/* ============================================================
          TESTIMONIALS
         ============================================================ */}
      <section className="relative py-16 md:py-20 px-6 bg-[var(--kiki-blush)] overflow-hidden">
        {/* Distinct testimonials texture — soft ribbon swirls anchored to the corners */}
        <div className="absolute inset-0 pointer-events-none opacity-60">
          <RibbonSwirlsPattern color="var(--kiki-soft-pink)" bg="transparent" />
        </div>
        {/* A finer fish-scale overlay along the bottom for tactile depth */}
        <div className="absolute inset-x-0 bottom-0 h-24 pointer-events-none">
          <FishScalePattern color="var(--kiki-terracotta)" opacity={0.35} />
        </div>
        {/* Decorative corner motifs — graphic elements from the brand guide */}
        <Mandala
          size={220}
          color="var(--kiki-cream)"
          className="absolute -top-16 -left-16 opacity-60 kiki-spin-slow pointer-events-none"
        />
        <PalmFan
          size={180}
          color="var(--kiki-cream)"
          className="absolute -bottom-10 -right-10 opacity-50 hidden md:block kiki-float pointer-events-none"
        />

        <div className="kiki-container relative">
          <div className="text-center mb-14">
            <Reveal>
              <p className="kiki-eyebrow opacity-70 inline-flex items-center gap-3">
                <span className="h-px w-8 bg-[var(--kiki-terracotta)]/50" />
                Word On The Beach
                <span className="h-px w-8 bg-[var(--kiki-terracotta)]/50" />
              </p>
            </Reveal>
            <Reveal delay={0.1} as="h2" className="mt-3 text-[clamp(1.5rem,4vw,3.6rem)]">
              <span className="kiki-subheader normal-case text-[var(--kiki-terracotta)]">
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

      <Footer />
    </div>
  );
}

function GallerySlider({ images }: { images: string[] }) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToIndex = (i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const slide = track.children[i] as HTMLElement | undefined;
    if (!slide) return;
    track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: "smooth" });
  };

  const handleScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const center = track.scrollLeft + track.clientWidth / 2;
    let closest = 0;
    let closestDist = Infinity;
    Array.from(track.children).forEach((child, i) => {
      const el = child as HTMLElement;
      const childCenter = el.offsetLeft - track.offsetLeft + el.clientWidth / 2;
      const dist = Math.abs(center - childCenter);
      if (dist < closestDist) {
        closestDist = dist;
        closest = i;
      }
    });
    setActiveIndex(closest);
  };

  const next = () => scrollToIndex(Math.min(activeIndex + 1, images.length - 1));
  const prev = () => scrollToIndex(Math.max(activeIndex - 1, 0));

  return (
    <div className="relative">
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex gap-3 md:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 -mx-6 px-6 md:mx-0 md:px-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {images.map((src, i) => (
          <motion.div
            key={i}
            className="relative shrink-0 snap-center rounded-2xl overflow-hidden group cursor-pointer w-[80%] sm:w-[60%] md:w-[55%] lg:w-[48%] aspect-[4/3]"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1], delay: i * 0.05 }}
          >
            <motion.img
              src={src}
              alt={`Gallery ${i + 1}`}
              loading="lazy"
              decoding="async"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover"
              style={{ filter: "saturate(0.9) contrast(1.02)" }}
            />
            <div className="absolute inset-0 bg-[var(--kiki-terracotta)]/0 group-hover:bg-[var(--kiki-terracotta)]/30 transition-colors" />
          </motion.div>
        ))}
      </div>

      <div className="mt-6 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToIndex(i)}
              aria-label={`Go to slide ${i + 1}`}
              className={`h-1.5 rounded-full transition-all ${
                i === activeIndex
                  ? "w-8 bg-[var(--kiki-terracotta)]"
                  : "w-3 bg-[var(--kiki-ink)]/20 hover:bg-[var(--kiki-ink)]/40"
              }`}
            />
          ))}
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={prev}
            disabled={activeIndex === 0}
            aria-label="Previous slide"
            className="w-11 h-11 rounded-full border border-[var(--kiki-ink)]/20 flex items-center justify-center text-[var(--kiki-ink)] hover:bg-[var(--kiki-ink)] hover:text-[var(--kiki-cream)] transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[var(--kiki-ink)]"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            onClick={next}
            disabled={activeIndex === images.length - 1}
            aria-label="Next slide"
            className="w-11 h-11 rounded-full border border-[var(--kiki-ink)]/20 flex items-center justify-center text-[var(--kiki-ink)] hover:bg-[var(--kiki-ink)] hover:text-[var(--kiki-cream)] transition-colors disabled:opacity-30 disabled:cursor-not-allowed disabled:hover:bg-transparent disabled:hover:text-[var(--kiki-ink)]"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
}
