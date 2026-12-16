"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { ArrowDownRight, Cpu } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SocialLinks } from "@/components/SocialIcons";
import { HeroCharacterCanvas } from "@/components/HeroCharacterCanvas";
import { HeroCursor } from "@/components/HeroCursor";
import { HeroParticles } from "@/components/HeroParticles";
import { MagneticButton } from "@/components/MagneticButton";
import { TextParticle } from "@/components/ui/text-particle";
import { UniversityLink } from "@/components/UniversityLink";

const MARQUEE_ITEMS = [
  "ARTIFICIAL INTELLIGENCE",
  "MACHINE LEARNING",
  "DEEP LEARNING",
  "LLMs",
  "GENERATIVE AI",
  "AI AGENTS",
  "RAG",
  "VOICE AI",
  "GEMINI LIVE",
  "MCP",
  "OAUTH 2.1",
  "WORKFLOW AUTOMATION",
];

export function HeroSection() {
  const heroRunwayRef = useRef<HTMLElement | null>(null);
  const stickyHeroRef = useRef<HTMLDivElement | null>(null);
  const portraitRunwayRef = useRef<HTMLDivElement | null>(null);

  // Cursor spotlight coordinates relative to sticky hero viewport
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28 });
  const spotlight = useMotionTemplate`radial-gradient(640px circle at ${smoothX}px ${smoothY}px, rgba(220, 38, 38, 0.16), transparent 70%)`;

  // Subtle mouse-responsive depth parallax for character & ambient glow (±10px X, ±6px Y)
  const rawParallaxX = useMotionValue(0);
  const rawParallaxY = useMotionValue(0);
  const parallaxX = useSpring(rawParallaxX, { stiffness: 110, damping: 24 });
  const parallaxY = useSpring(rawParallaxY, { stiffness: 110, damping: 24 });
  const glowParallaxX = useSpring(rawParallaxX, { stiffness: 70, damping: 26 });
  const glowParallaxY = useSpring(rawParallaxY, { stiffness: 70, damping: 26 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = stickyHeroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    mouseX.set(relX);
    mouseY.set(relY);

    const normX = (relX / Math.max(rect.width, 1) - 0.5) * 2;
    const normY = (relY / Math.max(rect.height, 1) - 0.5) * 2;
    rawParallaxX.set(-normX * 10);
    rawParallaxY.set(-normY * 6);
  };

  const handleMouseLeave = () => {
    rawParallaxX.set(0);
    rawParallaxY.set(0);
  };

  return (
    <section
      ref={heroRunwayRef}
      className="relative min-h-[100dvh] w-full overflow-x-clip bg-[#09090b] lg:min-h-[260vh]"
    >
      {/* Full-screen 100vw x 100dvh sticky scene on desktop; natural flow on mobile/landscape */}
      <div
        ref={stickyHeroRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-x-clip bg-[#09090b] lg:sticky lg:top-0 lg:h-[100dvh] lg:[@media(pointer:fine)_and_(hover:hover)]:motion-safe:cursor-none lg:[&_a]:[@media(pointer:fine)_and_(hover:hover)]:motion-safe:cursor-none"
      >
        <HeroCursor containerRef={stickyHeroRef} />
        <HeroParticles containerRef={stickyHeroRef} />

        {/* Subtle breathing crimson ambient glow behind character with gentle depth parallax */}
        <motion.div
          aria-hidden="true"
          style={{ x: glowParallaxX, y: glowParallaxY }}
          animate={{ opacity: [0.35, 0.6, 0.35], scale: [1, 1.06, 1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
          className="pointer-events-none absolute -right-24 top-[25dvh] h-[62vh] w-[52vw] rounded-full bg-red-600/20 blur-[130px] lg:top-1/4"
        />

        {/* Pointer-following subtle crimson spotlight */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: spotlight }}
        />

        {/* Main Hero Content Area (full-bleed, no box/card) */}
        <div className="flex flex-1 flex-col justify-between pt-20 lg:justify-center lg:pt-16">
          <div className="relative z-10 w-full px-5 sm:px-10 lg:max-w-[54vw] lg:pl-[max(3rem,6vw)] lg:pr-8">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-wider text-zinc-400"
            >
              <span>
                <UniversityLink /> · {PROFILE.education.degree} (
                {PROFILE.education.expectedGraduation})
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: "easeOut" }}
              aria-label={PROFILE.fullName}
              className="mt-4 w-full"
            >
              <TextParticle
                text={PROFILE.fullName}
                particleDensity={4}
                particleSize={2}
                particleColor="#FF3B45"
                secondaryColor="#FFFFFF"
                backgroundColor="transparent"
              />
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: "easeOut" }}
              className="mt-4 font-mono text-xs uppercase tracking-widest text-red-400 sm:text-sm"
            >
              {PROFILE.roleLine} · AI &amp; Automation Enthusiast
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: "easeOut" }}
              className="mt-5 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base lg:text-lg"
            >
              {PROFILE.heroSubheadline}
            </motion.p>

            {/* Magnetic Animated Interactive CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.32, ease: "easeOut" }}
              className="mt-7 flex flex-wrap items-center gap-3.5"
            >
              <MagneticButton
                href="#featured"
                cursorLabel="VIEW"
                className="group inline-flex h-11 items-center gap-2 rounded-lg bg-zinc-100 px-5 text-xs font-semibold text-zinc-950 shadow-sm transition-shadow hover:bg-white hover:shadow-[0_0_24px_rgba(239,68,68,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 sm:h-12 sm:px-6 sm:text-sm"
              >
                <span>Explore Featured Work</span>
                <ArrowDownRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </MagneticButton>

              <MagneticButton
                href="#projects"
                cursorLabel="OPEN"
                className="group inline-flex h-11 items-center gap-2 rounded-lg border border-red-500/35 bg-red-500/10 px-5 text-xs font-semibold text-zinc-100 backdrop-blur-sm transition-colors hover:border-red-400/60 hover:bg-red-500/20 hover:shadow-[0_0_24px_rgba(220,38,38,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 sm:h-12 sm:px-6 sm:text-sm"
              >
                <Cpu
                  className="h-4 w-4 text-red-400 transition-transform duration-200 group-hover:rotate-12"
                  aria-hidden="true"
                />
                <span>All 14 Projects</span>
              </MagneticButton>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.4, ease: "easeOut" }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                Connect
              </span>
              <SocialLinks showLabels liquidGithub />
            </motion.div>
          </div>

          {/* Below lg: a tall runway pins the portrait while its frames play.
              At lg both wrappers collapse (contents), keeping the desktop layout. */}
          <div ref={portraitRunwayRef} className="relative mt-3 h-[220vh] lg:contents">
            <div className="sticky top-16 h-[calc(100dvh-4rem)] lg:contents">
              {/* Single responsive foreground character stage with subtle depth parallax */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                style={{ x: parallaxX, y: parallaxY }}
                className="pointer-events-none relative z-[1] h-full w-full lg:absolute lg:inset-y-0 lg:right-0 lg:w-[58vw]"
              >
                <HeroCharacterCanvas
                  scrollContainerRef={heroRunwayRef}
                  runwayRef={portraitRunwayRef}
                />
              </motion.div>
            </div>
          </div>
        </div>

        {/* Full-bleed bottom marquee strip */}
        <div className="relative z-10 border-t border-white/8 bg-[#09090b]/80 py-2.5 backdrop-blur-sm">
          <div className="flex overflow-hidden whitespace-nowrap">
            <div className="animate-marquee flex shrink-0 items-center gap-8 pr-8 font-mono text-xs tracking-widest text-zinc-400">
              {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
                <span key={`${item}-${idx}`} className="flex items-center gap-8">
                  <span className="text-red-500/70">✦</span>
                  <span>{item}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
