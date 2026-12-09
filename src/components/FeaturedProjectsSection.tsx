"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { FEATURED_PROJECTS, type Project } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { MagicCard } from "@/components/ui/magic-card";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

const MARGAFLOW_STEPS = [
  "listen",
  "branch",
  "confirm",
  "train",
  "guide",
  "done",
];

const VOXORA_STEPS = ["VAD + Audio WS", "Turn-Taking", "JSON Tools + RAG"];
const VOXORA_WAVE_HEIGHTS = [0.35, 0.72, 0.5, 0.95, 0.62, 1, 0.48, 0.85, 0.58, 0.9, 0.42, 0.68];

function MagneticAction({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLAnchorElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, { stiffness: 360, damping: 24 });
  const y = useSpring(rawY, { stiffness: 360, damping: 24 });

  const handleMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion) return;
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    rawX.set(Math.max(Math.min((e.clientX - (rect.left + rect.width / 2)) * 0.2, 4), -4));
    rawY.set(Math.max(Math.min((e.clientY - (rect.top + rect.height / 2)) * 0.25, 4), -4));
  };

  const handleLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  return (
    <motion.a
      ref={ref}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={prefersReducedMotion ? undefined : { x, y }}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.04 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
      className={className}
    >
      {children}
    </motion.a>
  );
}

function MargaFlowWorkflow() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(containerRef, { margin: "-40px" });
  const prefersReducedMotion = useReducedMotion();
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % MARGAFLOW_STEPS.length);
    }, 950);
    return () => clearInterval(timer);
  }, [inView, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="mt-5 rounded-xl border border-emerald-400/20 bg-black/45 p-3.5 transition-all duration-300 group-hover:border-emerald-400/45 group-hover:shadow-[0_0_24px_-6px_rgba(52,211,153,0.3)]"
    >
      <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] text-emerald-300/90">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
          VOICE STATE ENGINE · te-IN / en-IN
        </span>
        <span className="text-cyan-300/85">ZERO API KEYS</span>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[10px]">
        {MARGAFLOW_STEPS.map((step, idx, arr) => {
          const isActive = idx === activeStep;
          const isSignalEdge = idx === activeStep && idx < arr.length - 1;
          return (
            <span key={step} className="inline-flex items-center gap-1.5">
              <span
                className={cn(
                  "rounded border px-2 py-0.5 transition-all duration-300",
                  isActive
                    ? "border-emerald-300/70 bg-emerald-400/25 text-white shadow-[0_0_12px_rgba(52,211,153,0.45)]"
                    : "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-200/75"
                )}
              >
                {step}
              </span>
              {idx < arr.length - 1 ? (
                <span className="relative inline-flex items-center text-zinc-600">
                  <span
                    className={cn(
                      "transition-colors duration-300",
                      isSignalEdge ? "text-cyan-300" : "text-zinc-600"
                    )}
                  >
                    →
                  </span>
                </span>
              ) : null}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function VoxoraWorkflow() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(containerRef, { margin: "-40px" });
  const prefersReducedMotion = useReducedMotion();
  const [activeStage, setActiveStage] = useState(0);

  useEffect(() => {
    if (!inView || prefersReducedMotion) return;
    const timer = setInterval(() => {
      setActiveStage((prev) => (prev + 1) % VOXORA_STEPS.length);
    }, 1150);
    return () => clearInterval(timer);
  }, [inView, prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      className="mt-5 rounded-xl border border-sky-400/20 bg-black/45 p-3.5 transition-all duration-300 group-hover:border-sky-400/45 group-hover:shadow-[0_0_24px_-6px_rgba(56,189,248,0.28)]"
    >
      <div className="mb-2.5 flex items-center justify-between font-mono text-[10px] text-sky-300/90">
        <span>GEMINI LIVE AUDIO PIPELINE</span>
        {/* Subtle audio waveform */}
        <div
          aria-hidden="true"
          className="flex h-4 items-center gap-[2px]"
        >
          {VOXORA_WAVE_HEIGHTS.map((peak, i) => (
            <motion.span
              key={i}
              animate={
                inView && !prefersReducedMotion
                  ? {
                      scaleY: [0.28, peak, 0.35],
                      opacity: [0.45, 0.95, 0.5],
                    }
                  : { scaleY: peak * 0.65, opacity: 0.6 }
              }
              transition={
                inView && !prefersReducedMotion
                  ? {
                      duration: 1.1 + (i % 4) * 0.18,
                      repeat: Infinity,
                      repeatType: "mirror",
                      delay: i * 0.08,
                      ease: "easeInOut",
                    }
                  : undefined
              }
              className="h-3.5 w-[2px] origin-center rounded-full bg-gradient-to-t from-sky-500 to-cyan-200"
            />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-1.5 font-mono text-[10px] text-zinc-300">
        {VOXORA_STEPS.map((label, idx) => {
          const active = idx === activeStage;
          return (
            <span key={label} className="inline-flex items-center gap-1.5">
              <span
                className={cn(
                  "rounded border px-2 py-1 transition-all duration-300",
                  active
                    ? "border-sky-300/70 bg-sky-400/25 text-white shadow-[0_0_12px_rgba(56,189,248,0.4)]"
                    : "border-white/10 bg-white/[0.04] text-zinc-300"
                )}
              >
                {label}
              </span>
              {idx < VOXORA_STEPS.length - 1 ? (
                <span className="text-zinc-600">→</span>
              ) : null}
            </span>
          );
        })}
      </div>
    </div>
  );
}

function ProjectWorkflowVisual({ slug }: { slug: string }) {
  switch (slug) {
    case "margaflow":
      return <MargaFlowWorkflow />;
    case "voxora":
      return <VoxoraWorkflow />;
    case "vaanix":
      return (
        <div className="mt-5 rounded-xl border border-amber-400/20 bg-black/45 p-3 transition-colors duration-300 group-hover:border-amber-400/40">
          <div className="flex items-center justify-between font-mono text-[10px] text-amber-300/90">
            <span>12 INDIAN LANGUAGES</span>
            <span>COMPOSE + ROOM</span>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1.5 font-mono text-[10px]">
            <div className="rounded border border-white/10 bg-white/[0.03] px-2 py-1 text-zinc-300">
              VaaniX: Planning Docs
            </div>
            <div className="rounded border border-amber-400/25 bg-amber-400/10 px-2 py-1 text-amber-200">
              Demo: Android Prototype
            </div>
          </div>
        </div>
      );

    case "orderwise-ai":
      return (
        <div className="mt-5 rounded-xl border border-rose-400/20 bg-black/45 p-3 transition-colors duration-300 group-hover:border-rose-400/45">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-rose-300/90">
            <span>OAUTH 2.1 + PKCE FLOW</span>
            <span>MCP VERIFIED</span>
          </div>
          <div className="flex items-center justify-between gap-1 font-mono text-[10px] text-zinc-300">
            <span className="rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5">
              S256 PKCE
            </span>
            <span className="text-zinc-600">→</span>
            <span className="rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5">
              Token Store
            </span>
            <span className="text-zinc-600">→</span>
            <span className="rounded border border-rose-400/25 bg-rose-400/10 px-1.5 py-0.5 text-rose-200">
              get_addresses
            </span>
          </div>
        </div>
      );

    case "voiceguard":
      return (
        <div className="mt-5 rounded-xl border border-violet-400/20 bg-black/45 p-3 transition-colors duration-300 group-hover:border-violet-400/45">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-violet-300/90">
            <span>EXPERIMENTAL RISK ENGINE</span>
            <span>PROTOTYPE</span>
          </div>
          <div className="flex items-center justify-between gap-1 font-mono text-[10px] text-zinc-300">
            <span className="rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5">
              WavLM
            </span>
            <span className="text-zinc-600">+</span>
            <span className="rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5">
              Whisper
            </span>
            <span className="text-zinc-600">→</span>
            <span className="rounded border border-violet-400/25 bg-violet-400/10 px-1.5 py-0.5 text-violet-200">
              Heuristic Score
            </span>
          </div>
        </div>
      );

    case "conquer-the-city":
      return (
        <div className="mt-5 rounded-xl border border-cyan-400/20 bg-black/45 p-3.5 transition-colors duration-300 group-hover:border-cyan-400/45">
          <div className="grid grid-cols-2 gap-2 font-mono text-[10px] sm:grid-cols-4">
            <div className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
              <span className="block text-zinc-500">WORLD</span>
              <span className="text-cyan-200">7 Districts</span>
            </div>
            <div className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
              <span className="block text-zinc-500">PHYSICS</span>
              <span className="text-cyan-200">428 AABB Colliders</span>
            </div>
            <div className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
              <span className="block text-zinc-500">CAMERA</span>
              <span className="text-zinc-200">3rd-Person Orbit</span>
            </div>
            <div className="rounded border border-white/10 bg-white/[0.03] px-2.5 py-1.5">
              <span className="block text-zinc-500">OBJECTIVES</span>
              <span className="text-zinc-200">6 Checkpoints</span>
            </div>
          </div>
        </div>
      );

    default:
      return null;
  }
}

function getBentoSpanClass(slug: string): string {
  switch (slug) {
    case "margaflow":
      return "md:col-span-2 lg:col-span-7";
    case "voxora":
      return "md:col-span-2 lg:col-span-5";
    case "vaanix":
    case "orderwise-ai":
    case "voiceguard":
      return "md:col-span-1 lg:col-span-4";
    case "conquer-the-city":
      return "md:col-span-2 lg:col-span-12";
    default:
      return "md:col-span-1 lg:col-span-6";
  }
}

export function FeaturedProjectsSection() {
  const orderedProjects: Project[] = [
    ...FEATURED_PROJECTS.filter((p) => p.slug === "margaflow"),
    ...FEATURED_PROJECTS.filter((p) => p.slug !== "margaflow"),
  ];

  return (
    <section id="featured" className="border-b border-white/8 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="02"
          eyebrow="Featured Case Studies"
          title="Selected AI, Voice & Interactive Systems"
          description="Projects with deeper architectural exploration, hackathon submissions, or live deployments. Open any case file to inspect what is implemented versus planned scope."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {orderedProjects.map((project, idx) => {
            const isHeroBento = project.slug === "margaflow";
            const extraNote = project.architectureNotes[0];

            return (
              <MagicCard
                key={project.slug}
                accentColor={project.accentColor}
                delay={idx * 0.05}
                className={cn(
                  getBentoSpanClass(project.slug),
                  isHeroBento &&
                    "border-emerald-400/25 bg-gradient-to-br from-emerald-500/[0.06] via-white/[0.03] to-transparent"
                )}
              >
                {/* Stretched card link for full-card clickability */}
                <Link
                  href={`/projects/${project.slug}`}
                  aria-label={`Open ${project.title} case study`}
                  className="absolute inset-0 z-10 rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                />

                <div>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-zinc-400">
                      CASE 0{idx + 1} · {project.category}
                    </span>
                    <div className="flex items-center gap-2">
                      {isHeroBento ? (
                        <Badge
                          variant="emerald"
                          className="font-mono text-[10px] uppercase tracking-wider"
                        >
                          Featured Live Demo
                        </Badge>
                      ) : null}
                      <Badge variant="accent" className="text-[11px]">
                        {project.status}
                      </Badge>
                    </div>
                  </div>

                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3
                        className={cn(
                          "font-semibold tracking-tight text-white transition-colors group-hover:text-red-300",
                          isHeroBento ? "text-2xl sm:text-3xl" : "text-xl"
                        )}
                      >
                        {project.title}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-zinc-300">
                        {project.tagline}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full transition-transform duration-300 group-hover:scale-125"
                      style={{ backgroundColor: project.accentColor }}
                    />
                  </div>

                  {project.contextBadge ? (
                    <p className="mt-3 font-mono text-[11px] text-emerald-300/90">
                      {project.contextBadge}
                    </p>
                  ) : null}

                  <p className="mt-3.5 text-sm leading-relaxed text-zinc-400">
                    {project.summary}
                  </p>

                  {/* Hover-revealed architectural insight */}
                  {extraNote ? (
                    <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-300 group-hover:mt-2.5 group-hover:grid-rows-[1fr] group-hover:opacity-100">
                      <p className="overflow-hidden border-l-2 border-white/15 pl-3 text-xs leading-relaxed text-zinc-300">
                        {extraNote}
                      </p>
                    </div>
                  ) : null}

                  {/* Interactive technical workflow illustration */}
                  <ProjectWorkflowVisual slug={project.slug} />

                  {/* Strictly 3 relevant technology tags per card */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-zinc-200 transition-colors group-hover:border-white/20"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                  <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.05] px-3 py-1.5 text-xs font-semibold text-white transition-all duration-300 group-hover:border-red-400/50 group-hover:bg-red-500/15 group-hover:text-red-100 group-hover:shadow-[0_0_18px_rgba(255,59,69,0.25)]">
                    <span>Read Case Study</span>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </span>

                  {/* Separate magnetic functional links positioned above stretched card link */}
                  <div className="relative z-20 flex flex-wrap items-center gap-2">
                    {project.githubUrl ? (
                      <MagneticAction
                        href={project.githubUrl}
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-black/50 px-2.5 py-1.5 text-xs text-zinc-300 backdrop-blur-sm transition-colors hover:border-white/35 hover:text-white"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>Repo</span>
                      </MagneticAction>
                    ) : null}
                    {project.secondaryGithubUrl ? (
                      <MagneticAction
                        href={project.secondaryGithubUrl}
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/12 bg-black/50 px-2.5 py-1.5 text-xs text-zinc-300 backdrop-blur-sm transition-colors hover:border-white/35 hover:text-white"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                        <span>{project.secondaryGithubLabel ?? "Demo Repo"}</span>
                      </MagneticAction>
                    ) : null}
                    {project.liveUrl ? (
                      <MagneticAction
                        href={project.liveUrl}
                        className="inline-flex items-center gap-1.5 rounded-md border border-emerald-400/35 bg-emerald-400/10 px-2.5 py-1.5 text-xs font-medium text-emerald-200 backdrop-blur-sm transition-colors hover:border-emerald-300/60 hover:bg-emerald-400/20"
                      >
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Live Demo</span>
                      </MagneticAction>
                    ) : null}
                  </div>
                </div>
              </MagicCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
