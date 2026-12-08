"use client";

import { useRef } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { ArrowDownRight, Cpu, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { Badge } from "@/components/ui/badge";
import { SocialLinks } from "@/components/SocialIcons";

const MARQUEE_ITEMS = [
  "BUILD",
  "AUTOMATE",
  "INNOVATE",
  "VOICE AI",
  "FULL-STACK",
  "GEMINI LIVE",
  "MCP & OAUTH 2.1",
  "THREE.JS",
];

export function HeroSection() {
  const containerRef = useRef<HTMLElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 180, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 180, damping: 28 });
  const spotlight = useMotionTemplate`radial-gradient(560px circle at ${smoothX}px ${smoothY}px, rgba(220, 38, 38, 0.12), transparent 70%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[calc(100vh-4rem)] flex-col justify-between overflow-hidden border-b border-white/8"
    >
      {/* Pointer-following subtle crimson ambient glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlight }}
      />

      <div className="relative mx-auto flex w-full max-w-6xl flex-1 items-center px-4 py-16 sm:px-6 md:py-24">
        {/* Left-aligned introduction leaving the right side open for the rotating character */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="max-w-xl lg:max-w-2xl"
        >
          <div className="mb-6 flex flex-wrap items-center gap-2.5">
            <Badge
              variant="default"
              className="border-red-500/30 bg-red-500/10 text-red-200"
            >
              <Sparkles className="h-3 w-3 text-red-400" aria-hidden="true" />
              <span>
                {PROFILE.education.university} · Class of{" "}
                {PROFILE.education.expectedGraduation}
              </span>
            </Badge>
            <Badge variant="default" className="font-mono text-[11px]">
              {PROFILE.locationShort}
            </Badge>
          </div>

          <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
            {PROFILE.heroHeadline}
          </h1>

          <p className="mt-4 font-mono text-sm tracking-wide text-red-400 sm:text-base">
            {PROFILE.roleLine}
          </p>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-200 sm:text-lg">
            {PROFILE.heroSubheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#featured"
              className="inline-flex h-11 items-center gap-2 rounded-lg bg-zinc-100 px-5 text-sm font-medium text-zinc-950 transition hover:bg-white"
            >
              <span>Explore Featured Work</span>
              <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#lab"
              className="inline-flex h-11 items-center gap-2 rounded-lg border border-red-500/25 bg-red-500/10 px-5 text-sm font-medium text-zinc-100 backdrop-blur-sm transition hover:bg-red-500/20"
            >
              <Cpu className="h-4 w-4 text-red-400" aria-hidden="true" />
              <span>Interactive Lab</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <span className="font-mono text-xs uppercase tracking-wider text-zinc-400">
              Profiles
            </span>
            <SocialLinks showLabels />
          </div>
        </motion.div>
      </div>

      {/* Moving Text Marquee */}
      <div className="relative border-t border-white/8 bg-[#0c0c0f]/80 py-3 backdrop-blur-sm">
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="animate-marquee flex shrink-0 items-center gap-8 pr-8 font-mono text-xs tracking-widest text-zinc-400">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="flex items-center gap-8">
                <span>{item}</span>
                <span className="text-red-500/70">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
