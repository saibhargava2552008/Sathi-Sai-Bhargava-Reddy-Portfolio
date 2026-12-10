"use client";

import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Boxes, Cpu, Mic, Terminal } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/SectionHeading";
import { MagicCard } from "@/components/ui/magic-card";
import { UniversityLink } from "@/components/UniversityLink";

const WAVEFORM_BARS = [0.35, 0.72, 0.5, 0.95, 0.64, 0.88, 0.42, 0.78, 0.48];

export function AboutSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="relative overflow-hidden border-b border-white/8 bg-[#09090b] py-20"
    >
      {/* Restrained ambient backdrop lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-16 h-80 w-80 rounded-full bg-[#FF3B45]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 bottom-12 h-72 w-72 rounded-full bg-sky-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="AI Full-Stack Developer"
          description="Building full-stack web applications, AI agent workflows, voice interfaces, and interactive browser experiments."
        />

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-12">
          {/* 1. Main Introduction Card (7 cols) */}
          <MagicCard
            accentColor="#FF3B45"
            delay={0.02}
            className="md:col-span-2 lg:col-span-7 p-6 sm:p-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-[#FF3B45]/35 bg-[#FF3B45]/10 px-3 py-1 font-mono text-[11px] text-red-200">
                <span className="h-1.5 w-1.5 rounded-full bg-[#FF3B45]" />
                <span>AI FULL-STACK DEVELOPER</span>
              </div>

              <h3 className="mt-5 text-2xl font-semibold leading-snug tracking-tight text-white sm:text-3xl">
                Turning ideas into working software with{" "}
                <span className="bg-gradient-to-r from-white via-red-200 to-[#FF3B45] bg-clip-text text-transparent">
                  AI-powered development workflows.
                </span>
              </h3>

              <p className="mt-4 max-w-2xl text-sm leading-relaxed text-zinc-300 sm:text-base">
                I&apos;m {PROFILE.displayName}, a B.Tech Computer Science and
                Engineering student at <UniversityLink /> and an AI Full-Stack
                Developer. Also sharing builds online as TechVibeBhargava, I
                develop full-stack applications using AI-assisted engineering
                workflows, combining modern web frameworks, REST APIs, and
                emerging AI tooling to ship practical prototypes.
              </p>
            </div>

            {/* Verified Academic & Focus Strip */}
            <div className="mt-7 grid gap-3 border-t border-white/10 pt-5 sm:grid-cols-3">
              <div className="rounded-xl border border-white/8 bg-black/35 px-3.5 py-2.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  University
                </p>
                <p className="mt-1 text-xs font-medium text-white">
                  <UniversityLink />
                </p>
                <p className="font-mono text-[10px] text-zinc-400">
                  B.Tech CSE · {PROFILE.education.expectedGraduation}
                </p>
              </div>

              <div className="rounded-xl border border-white/8 bg-black/35 px-3.5 py-2.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Location
                </p>
                <p className="mt-1 text-xs font-medium text-white">
                  {PROFILE.locationShort}
                </p>
                <p className="font-mono text-[10px] text-zinc-400">
                  CGPA {PROFILE.education.cgpa}
                </p>
              </div>

              <div className="rounded-xl border border-white/8 bg-black/35 px-3.5 py-2.5">
                <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                  Core Focus
                </p>
                <p className="mt-1 text-xs font-medium text-white">
                  AI + Full-Stack
                </p>
                <p className="font-mono text-[10px] text-sky-300">
                  Voice · Agents · Web
                </p>
              </div>
            </div>
          </MagicCard>

          {/* 2. AI-Powered Development Card (5 cols) — Architecture Stack Composition */}
          <MagicCard
            accentColor="#38BDF8"
            delay={0.08}
            className="md:col-span-2 lg:col-span-5 p-6 sm:p-7"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[11px] text-sky-300">
                <span className="inline-flex items-center gap-1.5">
                  <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>AI-POWERED DEVELOPMENT</span>
                </span>
                <span className="text-zinc-500">FULL-STACK</span>
              </div>

              <h3 className="mt-4 text-xl font-semibold text-white">
                End-to-End Application Craft
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Pairing React, Next.js, TypeScript, and vanilla web frontends
                with Node.js, Express, MongoDB Atlas, and OAuth 2.1 + PKCE
                security flows.
              </p>
            </div>

            {/* Distinct Layered Stack Visual */}
            <div className="mt-6 space-y-2.5 rounded-xl border border-white/10 bg-black/45 p-3.5 font-mono text-[11px]">
              <div className="flex items-center justify-between rounded-lg border border-sky-400/25 bg-sky-400/10 px-3 py-2 text-sky-200">
                <span>Frontend UI</span>
                <span className="text-zinc-300">HTML/JS · React · Next.js</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-zinc-200">
                <span>API &amp; Auth</span>
                <span className="text-zinc-400">Node · Express · PKCE</span>
              </div>
              <div className="flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.02] px-3 py-2 text-zinc-300">
                <span>Full-Stack</span>
                <span className="text-sky-300">
                  OrderWise AI · CareerHub · AU Desk
                </span>
              </div>
            </div>
          </MagicCard>

          {/* 3. AI Agents & Automation Card (4 cols) — Pipeline Flow Composition */}
          <MagicCard
            accentColor="#FF3B45"
            delay={0.14}
            className="lg:col-span-4 p-6"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[10px] text-[#FF3B45]">
                <span className="inline-flex items-center gap-1.5">
                  <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>AGENTS &amp; AUTOMATION</span>
                </span>
              </div>

              <h3 className="mt-3.5 text-lg font-semibold text-white">
                AI Agents &amp; Automation
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Designing tool-calling schemas, Model Context Protocol (MCP)
                integrations, and automated media &amp; content pipelines.
              </p>
            </div>

            {/* Distinct Horizontal Node Flow */}
            <div className="mt-6 flex items-center justify-between gap-1.5 rounded-xl border border-white/10 bg-black/45 px-3 py-3 font-mono text-[10px]">
              <span className="rounded border border-white/12 bg-white/[0.04] px-2 py-1 text-zinc-300">
                Context
              </span>
              <ArrowRight
                className="h-3 w-3 shrink-0 text-[#FF3B45]"
                aria-hidden="true"
              />
              <span className="rounded border border-[#FF3B45]/40 bg-[#FF3B45]/15 px-2 py-1 text-red-200">
                MCP Tools
              </span>
              <ArrowRight
                className="h-3 w-3 shrink-0 text-[#FF3B45]"
                aria-hidden="true"
              />
              <span className="rounded border border-white/12 bg-white/[0.04] px-2 py-1 text-zinc-300">
                Action
              </span>
            </div>
          </MagicCard>

          {/* 4. Voice AI & Conversational Systems Card (4 cols) — Waveform Composition */}
          <MagicCard
            accentColor="#38BDF8"
            delay={0.2}
            className="lg:col-span-4 p-6"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[10px] text-sky-300">
                <span className="inline-flex items-center gap-1.5">
                  <Mic className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>VOICE SYSTEMS</span>
                </span>
                <span className="text-zinc-500">te-IN · en-IN</span>
              </div>

              <h3 className="mt-3.5 text-lg font-semibold text-white">
                Voice AI &amp; Conversational Systems
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Exploring real-time speech interaction, Gemini Live, voice
                activity detection, and multilingual accessibility in VOXORA,
                MargaFlow, and VaaniX.
              </p>
            </div>

            {/* Distinct Live Audio Waveform Visual */}
            <div className="mt-6 flex h-12 items-center justify-between rounded-xl border border-white/10 bg-black/45 px-4">
              <div className="flex items-center gap-1.5">
                {WAVEFORM_BARS.map((heightRatio, idx) => (
                  <motion.span
                    key={idx}
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : {
                            scaleY: [1, 0.55 + (idx % 3) * 0.25, 1],
                          }
                    }
                    transition={{
                      duration: 1.4 + idx * 0.12,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                    className="w-1 origin-center rounded-full bg-gradient-to-t from-[#FF3B45] to-sky-400"
                    style={{ height: `${Math.round(heightRatio * 28)}px` }}
                  />
                ))}
              </div>
              <span className="font-mono text-[10px] text-sky-300">
                VAD · LIVE
              </span>
            </div>
          </MagicCard>

          {/* 5. Interactive 3D & Web Experiments Card (4 cols) — Spatial Viewport Composition */}
          <MagicCard
            accentColor="#FF3B45"
            delay={0.26}
            className="md:col-span-2 lg:col-span-4 p-6"
          >
            <div>
              <div className="flex items-center justify-between font-mono text-[10px] text-red-300">
                <span className="inline-flex items-center gap-1.5">
                  <Boxes className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>CREATIVE WEB</span>
                </span>
                <span className="text-zinc-500">3D &amp; MOTION</span>
              </div>

              <h3 className="mt-3.5 text-lg font-semibold text-white">
                Interactive 3D &amp; Web Experiments
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                Crafting Three.js browser worlds, canvas micro-interactions, and
                scroll-driven interfaces across Conquer The City, Pulse Rush,
                and Frontend Odyssey.
              </p>
            </div>

            {/* Distinct Spatial Grid Preview Pill Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-1.5 rounded-xl border border-white/10 bg-black/45 p-3 font-mono text-[10px] text-zinc-300">
              <span className="rounded border border-[#FF3B45]/35 bg-[#FF3B45]/10 px-2 py-0.5 text-red-200">
                Three.js
              </span>
              <span className="rounded border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 text-sky-200">
                HTML Canvas
              </span>
              <span className="rounded border border-white/12 bg-white/[0.04] px-2 py-0.5">
                Motion
              </span>
            </div>
          </MagicCard>
        </div>
      </div>
    </section>
  );
}
