"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUpRight, Award, Flag, Mic, Sparkles } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/achievements";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

interface MilestoneMeta {
  status: string;
  focusAreas: string[];
  projectHref?: string;
  projectLabel?: string;
}

const MILESTONE_META: Record<string, MilestoneMeta> = {
  "sih-internal": {
    status: "Internal Round Cleared",
    focusAreas: ["Team Leadership", "Problem Framing", "University Round"],
  },
  "voxora-gemini": {
    status: "Round 1 Received for Evaluation",
    focusAreas: ["Gemini Live", "Speech-to-Speech", "Concept Architecture"],
    projectHref: "/projects/voxora",
    projectLabel: "View VOXORA Case Study",
  },
  "margaflow-wispr": {
    status: "Prototype Built & Deployed",
    focusAreas: ["Bilingual te-IN / en-IN", "Voice Flow", "FastAPI"],
    projectHref: "/projects/margaflow",
    projectLabel: "View MargaFlow Case Study",
  },
  "hackathon-participation": {
    status: "Active Builder (~2–3 Hackathons)",
    focusAreas: ["Rapid Prototyping", "Voice Interfaces", "Team Collaboration"],
  },
};

function MilestoneIcon({
  id,
  className,
}: {
  id: string;
  className?: string;
}) {
  switch (id) {
    case "sih-internal":
      return <Flag className={className} aria-hidden="true" />;
    case "voxora-gemini":
    case "margaflow-wispr":
      return <Mic className={className} aria-hidden="true" />;
    default:
      return <Sparkles className={className} aria-hidden="true" />;
  }
}

export function AchievementsSection() {
  const prefersReducedMotion = useReducedMotion();
  const timelineRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<string>(ACHIEVEMENTS[0].id);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 0.85", "end 0.55"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
  });

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLDivElement>,
    idx: number
  ) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = Math.min(idx + 1, ACHIEVEMENTS.length - 1);
      setActiveId(ACHIEVEMENTS[next].id);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = Math.max(idx - 1, 0);
      setActiveId(ACHIEVEMENTS[prev].id);
    }
  };

  return (
    <section
      id="achievements"
      className="relative overflow-hidden border-b border-white/8 bg-[#09090b] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="05"
          eyebrow="Experience & Achievements"
          title="Hackathons, Team Leadership & Submissions"
          description="Milestones from university-level competitions and national voice/AI hackathons."
        />

        {/* Interactive Milestone Timeline */}
        <div
          ref={timelineRef}
          className="relative mt-4 pl-8 sm:pl-12 md:pl-0"
        >
          {/* Continuous Timeline Rail (Left on mobile, offset track on desktop) */}
          <div
            aria-hidden="true"
            className="absolute bottom-4 left-3 top-4 w-px bg-white/10 sm:left-5 md:left-[188px]"
          />
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: prefersReducedMotion ? 1 : smoothProgress,
            }}
            className="absolute bottom-4 left-3 top-4 w-px origin-top bg-gradient-to-b from-[#FF3B45] via-sky-400 to-sky-400/30 sm:left-5 md:left-[188px]"
          />

          <div className="space-y-8 md:space-y-10">
            {ACHIEVEMENTS.map((item, idx) => {
              const isLead = idx === 0;
              const isActive = activeId === item.id;
              const meta = MILESTONE_META[item.id];

              return (
                <motion.div
                  key={item.id}
                  tabIndex={0}
                  role="button"
                  aria-expanded={isActive}
                  onMouseEnter={() => setActiveId(item.id)}
                  onFocus={() => setActiveId(item.id)}
                  onClick={() => setActiveId(item.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 16 }
                  }
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{
                    duration: 0.42,
                    delay: idx * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "group relative cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-sky-400 md:grid md:grid-cols-[188px_1fr] md:gap-8",
                    isLead ? "pb-2" : ""
                  )}
                >
                  {/* Milestone Node on Spine */}
                  <span
                    aria-hidden="true"
                    className={cn(
                      "absolute -left-5 top-1.5 flex -translate-x-1/2 items-center justify-center rounded-full border transition-all duration-300 sm:-left-7 md:left-[188px]",
                      isLead ? "h-7 w-7" : "h-5 w-5",
                      isActive
                        ? "border-[#FF3B45] bg-[#1a0b0e] text-[#FF3B45] shadow-[0_0_18px_rgba(255,59,69,0.55)]"
                        : "border-sky-400/50 bg-[#09090b] text-sky-300 group-hover:border-sky-300"
                    )}
                    style={{
                      left: undefined,
                    }}
                  >
                    {isLead ? (
                      <Award className="h-3.5 w-3.5" />
                    ) : (
                      <span
                        className={cn(
                          "h-1.5 w-1.5 rounded-full transition-colors",
                          isActive ? "bg-[#FF3B45]" : "bg-sky-400"
                        )}
                      />
                    )}
                  </span>

                  {/* Left Column Metadata (Desktop) / Top Inline Metadata (Mobile) */}
                  <div className="mb-2 flex flex-wrap items-center gap-2.5 md:mb-0 md:flex-col md:items-end md:pr-8 md:pt-0.5 md:text-right">
                    <span
                      className={cn(
                        "font-mono text-[11px] uppercase tracking-widest transition-colors",
                        isActive ? "text-[#FF3B45]" : "text-zinc-400"
                      )}
                    >
                      {item.year}
                    </span>
                    <span className="border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-sky-300">
                      {item.tag}
                    </span>
                  </div>

                  {/* Right Column Milestone Entry */}
                  <div
                    className={cn(
                      "border-l-2 pl-5 transition-colors duration-300 sm:pl-6",
                      isLead
                        ? "border-[#FF3B45]/70 bg-gradient-to-r from-[#FF3B45]/[0.06] via-transparent to-transparent py-4 pr-4"
                        : isActive
                          ? "border-sky-400/70 bg-white/[0.02] py-3 pr-4"
                          : "border-white/10 py-2 pr-4 hover:border-white/25"
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2 font-mono text-[11px] text-sky-300">
                        <MilestoneIcon id={item.id} className="h-3.5 w-3.5" />
                        <span>{item.context}</span>
                      </div>

                      {isLead ? (
                        <span className="font-mono text-[10px] uppercase tracking-wider text-[#FF3B45]">
                          Lead Milestone
                        </span>
                      ) : null}
                    </div>

                    <h3
                      className={cn(
                        "mt-2 font-semibold tracking-tight text-white",
                        isLead ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"
                      )}
                    >
                      {item.title}
                    </h3>

                    <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-300">
                      {item.detail}
                    </p>

                    {/* Interactive Additional Details Revealed on Active/Hover/Focus */}
                    <AnimatePresence initial={false}>
                      {isActive && meta ? (
                        <motion.div
                          initial={
                            prefersReducedMotion
                              ? false
                              : { opacity: 0, height: 0 }
                          }
                          animate={{ opacity: 1, height: "auto" }}
                          exit={
                            prefersReducedMotion
                              ? undefined
                              : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.24 }}
                          className="overflow-hidden"
                        >
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-3">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-[10px] text-zinc-500">
                                STATUS:
                              </span>
                              <span className="font-mono text-[11px] text-zinc-200">
                                {meta.status}
                              </span>
                              <span className="hidden text-zinc-700 sm:inline">
                                ·
                              </span>
                              {meta.focusAreas.map((area) => (
                                <span
                                  key={area}
                                  className="border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-400"
                                >
                                  {area}
                                </span>
                              ))}
                            </div>

                            {meta.projectHref ? (
                              <Link
                                href={meta.projectHref}
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 font-mono text-[11px] text-sky-300 transition-colors hover:text-white"
                              >
                                <span>{meta.projectLabel}</span>
                                <ArrowUpRight
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                              </Link>
                            ) : null}
                          </div>
                        </motion.div>
                      ) : null}
                    </AnimatePresence>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
