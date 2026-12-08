"use client";

import { useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";
import { ArrowDownRight, Cpu, ScanLine, Sparkles } from "lucide-react";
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
  const spotlight = useMotionTemplate`radial-gradient(520px circle at ${smoothX}px ${smoothY}px, rgba(56, 189, 248, 0.11), transparent 70%)`;

  const [aiScanMode, setAiScanMode] = useState(true);
  const [portraitMissing, setPortraitMissing] = useState(false);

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
      className="relative overflow-hidden border-b border-white/8 bg-editorial-grid"
    >
      {/* Pointer-following subtle AI telemetry glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlight }}
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Editorial Introduction */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="mb-6 flex flex-wrap items-center gap-2.5">
              <Badge variant="accent">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                <span>{PROFILE.education.university} · Class of {PROFILE.education.expectedGraduation}</span>
              </Badge>
              <Badge variant="default" className="font-mono text-[11px]">
                {PROFILE.locationShort}
              </Badge>
            </div>

            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl lg:text-6xl">
              {PROFILE.heroHeadline}
            </h1>

            <p className="mt-4 font-mono text-sm tracking-wide text-sky-300 sm:text-base">
              {PROFILE.roleLine}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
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
                className="inline-flex h-11 items-center gap-2 rounded-lg border border-white/12 bg-white/[0.04] px-5 text-sm font-medium text-zinc-100 transition hover:bg-white/[0.08]"
              >
                <Cpu className="h-4 w-4 text-sky-300" aria-hidden="true" />
                <span>Interactive Lab</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <span className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                Profiles
              </span>
              <SocialLinks showLabels />
            </div>
          </motion.div>

          {/* Portrait + AI Telemetry Reveal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm overflow-hidden rounded-2xl border border-white/12 bg-[#111114] p-3 shadow-2xl">
              <div className="mb-2.5 flex items-center justify-between px-1">
                <div className="flex items-center gap-2 font-mono text-[11px] text-zinc-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>IDENTITY // {aiScanMode ? "AI_SCAN" : "CLEAN"}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setAiScanMode((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 font-mono text-[10px] text-sky-300 transition hover:bg-white/[0.08]"
                >
                  <ScanLine className="h-3 w-3" aria-hidden="true" />
                  <span>{aiScanMode ? "Disable Scan" : "AI Reveal"}</span>
                </button>
              </div>

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl border border-white/10 bg-zinc-900">
                {!portraitMissing ? (
                  /* eslint-disable-next-line @next/next/no-img-element */
                  <img
                    src="/images/portrait.jpg"
                    alt="Portrait of Sai Bhargava Reddy"
                    onError={() => setPortraitMissing(true)}
                    className="h-full w-full object-cover object-center"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-b from-zinc-900 via-[#0f172a] to-zinc-950 p-6 text-center">
                    <div className="flex h-24 w-24 items-center justify-center rounded-full border border-sky-400/30 bg-sky-400/10 font-mono text-2xl font-semibold text-sky-300">
                      SBR
                    </div>
                    <p className="mt-5 text-sm font-medium text-zinc-200">
                      {PROFILE.displayName}
                    </p>
                    <p className="mt-1 font-mono text-[11px] text-zinc-400">
                      B.Tech CSE · Aditya University
                    </p>
                    <p className="mt-4 rounded-md border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[11px] leading-relaxed text-zinc-400">
                      Add your portrait photo at{" "}
                      <span className="text-sky-300">
                        public/images/portrait.jpg
                      </span>{" "}
                      to display your real photograph here.
                    </p>
                  </div>
                )}

                {/* Subtle edge-only holographic frame & scanline (never obscures face) */}
                {aiScanMode ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                  >
                    <motion.div
                      animate={{ y: ["0%", "100%", "0%"] }}
                      transition={{
                        duration: 5.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="h-px w-full bg-gradient-to-r from-transparent via-sky-400/70 to-transparent shadow-[0_0_12px_rgba(56,189,248,0.65)]"
                    />
                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between rounded-lg border border-white/10 bg-black/65 px-3 py-2 backdrop-blur-sm">
                      <span className="font-mono text-[10px] text-zinc-300">
                        FOCUS: AI · VOICE · FULL-STACK
                      </span>
                      <span className="font-mono text-[10px] text-emerald-300">
                        CGPA {PROFILE.education.cgpa}
                      </span>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Moving Text Marquee */}
      <div className="border-t border-white/8 bg-[#0c0c0f] py-3">
        <div className="flex overflow-hidden whitespace-nowrap">
          <div className="animate-marquee flex shrink-0 items-center gap-8 pr-8 font-mono text-xs tracking-widest text-zinc-400">
            {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
              <span key={`${item}-${idx}`} className="flex items-center gap-8">
                <span>{item}</span>
                <span className="text-sky-400/60">✦</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
