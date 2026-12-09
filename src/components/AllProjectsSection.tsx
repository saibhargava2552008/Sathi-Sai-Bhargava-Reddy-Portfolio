"use client";

import {
  useEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ExternalLink,
} from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "@/data/projects";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

type FilterOption = "All" | ProjectCategory;

function subscribeMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getMotionServerSnapshot() {
  return false;
}

function AnimatedProjectTitle({
  title,
  reducedMotion,
}: {
  title: string;
  reducedMotion: boolean;
}) {
  if (reducedMotion) {
    return <span>{title}</span>;
  }

  return (
    <span className="inline-block">
      <span className="sr-only">{title}</span>
      <span aria-hidden="true">
        {Array.from(title).map((char, idx) => (
          <motion.span
            key={`${title}-${idx}`}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.22,
              delay: Math.min(idx * 0.016, 0.28),
              ease: "easeOut",
            }}
            className="inline-block"
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </span>
    </span>
  );
}

export function AllProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterOption>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [orbitalPos, setOrbitalPos] = useState(0);
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    getMotionSnapshot,
    getMotionServerSnapshot
  );

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const safeActiveIndex = Math.min(activeIndex, Math.max(filtered.length - 1, 0));
  const activeProject = filtered[safeActiveIndex] ?? PROJECTS[0];

  // Physics refs for smooth inertia + snapping
  const posRef = useRef(0);
  const targetRef = useRef(0);
  const velRef = useRef(0);
  const draggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragLastXRef = useRef(0);
  const wheelAccumRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const filterOptions: FilterOption[] = ["All", ...PROJECT_CATEGORIES];

  const goToIndex = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(nextIndex, filtered.length - 1));
    targetRef.current = clamped;
    setActiveIndex(clamped);
    if (reducedMotion) {
      posRef.current = clamped;
      setOrbitalPos(clamped);
    }
  };

  const handleCategoryChange = (cat: FilterOption) => {
    setSelectedCategory(cat);
    posRef.current = 0;
    targetRef.current = 0;
    velRef.current = 0;
    setActiveIndex(0);
    setOrbitalPos(0);
  };

  // Continuous spring/inertia loop for orbital card positioning
  useEffect(() => {
    if (reducedMotion) return;

    let mounted = true;
    const tick = () => {
      if (!mounted) return;
      if (!draggingRef.current) {
        const diff = targetRef.current - posRef.current;
        velRef.current = velRef.current * 0.78 + diff * 0.16;
        posRef.current += velRef.current;

        if (
          Math.abs(diff) < 0.001 &&
          Math.abs(velRef.current) < 0.001 &&
          posRef.current !== targetRef.current
        ) {
          posRef.current = targetRef.current;
          velRef.current = 0;
        }
      }
      setOrbitalPos(posRef.current);
      rafRef.current = window.requestAnimationFrame(tick);
    };

    rafRef.current = window.requestAnimationFrame(tick);
    return () => {
      mounted = false;
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [reducedMotion]);

  // Wheel / trackpad navigation inside orbital stage without hijacking full-page scroll
  const handleStageWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
    const delta = isHorizontal ? e.deltaX : e.deltaY;
    if (Math.abs(delta) < 2) return;

    // Allow normal page scroll at boundaries when scrolling vertically
    if (!isHorizontal) {
      if (delta > 0 && safeActiveIndex >= filtered.length - 1) return;
      if (delta < 0 && safeActiveIndex <= 0) return;
    }

    e.preventDefault();
    wheelAccumRef.current += delta;
    if (Math.abs(wheelAccumRef.current) >= 48) {
      const step = wheelAccumRef.current > 0 ? 1 : -1;
      wheelAccumRef.current = 0;
      goToIndex(safeActiveIndex + step);
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-orbital-dot]")) return;
    draggingRef.current = true;
    dragMovedRef.current = false;
    dragStartXRef.current = e.clientX;
    dragLastXRef.current = e.clientX;
    velRef.current = 0;
    stageRef.current?.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect();
    if (rect && !reducedMotion) {
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      setParallax({ x: nx * 10, y: ny * 7 });
    }

    if (!draggingRef.current) return;
    const dx = e.clientX - dragLastXRef.current;
    dragLastXRef.current = e.clientX;
    if (Math.abs(e.clientX - dragStartXRef.current) > 6) {
      dragMovedRef.current = true;
    }

    const deltaIndex = -dx / 155;
    const nextPos = Math.max(
      -0.35,
      Math.min(posRef.current + deltaIndex, filtered.length - 0.65)
    );
    velRef.current = deltaIndex * 0.5;
    posRef.current = nextPos;
    targetRef.current = Math.max(
      0,
      Math.min(Math.round(nextPos), filtered.length - 1)
    );
    setActiveIndex(targetRef.current);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (stageRef.current?.hasPointerCapture(e.pointerId)) {
      stageRef.current.releasePointerCapture(e.pointerId);
    }
    const projected = posRef.current + velRef.current * 2.5;
    const snapped = Math.max(
      0,
      Math.min(Math.round(projected), filtered.length - 1)
    );
    goToIndex(snapped);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      goToIndex(safeActiveIndex + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      goToIndex(safeActiveIndex - 1);
    }
  };

  const counterText = `${String(safeActiveIndex + 1).padStart(2, "0")} / ${String(
    filtered.length
  ).padStart(2, "0")}`;

  return (
    <section
      id="projects"
      onKeyDown={handleKeyDown}
      className="relative overflow-hidden border-b border-white/8 bg-[#09090b] bg-editorial-grid py-20"
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-red-600/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="03"
          eyebrow="Complete Project Showcase"
          title="All Projects & Technical Initiatives"
          description="Explore all 14 projects along an interactive 3D orbital arc—scroll, drag, swipe, or use the arrow controls to inspect each build."
        />

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="mb-8 flex flex-wrap gap-2"
        >
          {filterOptions.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleCategoryChange(cat)}
                className={cn(
                  "rounded-lg border px-3.5 py-2 text-xs font-medium transition",
                  active
                    ? "border-red-500/45 bg-red-500/15 text-red-200"
                    : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* 3D Orbital Showcase + Active Project Detail Panel */}
        <div className="grid items-center gap-8 lg:grid-cols-12">
          {/* LEFT: 3D Orbital Arc Stage (Desktop & Tablet) / Touch Swipe Card on Mobile */}
          <div
            ref={stageRef}
            tabIndex={0}
            role="region"
            aria-label="3D Orbital Project Carousel. Use left and right arrow keys, drag, or scroll to switch projects."
            onWheel={handleStageWheel}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onPointerLeave={() => setParallax({ x: 0, y: 0 })}
            className="relative flex min-h-[340px] cursor-grab select-none items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0e]/90 p-4 outline-none focus-visible:ring-2 focus-visible:ring-red-500 active:cursor-grabbing sm:min-h-[430px] lg:col-span-7 lg:min-h-[500px]"
            style={{ perspective: "1300px", touchAction: "pan-y" }}
          >
            {/* Orbital reference rings */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex items-center justify-center"
            >
              <div className="h-[340px] w-[340px] rounded-full border border-white/[0.06] sm:h-[430px] sm:w-[430px]" />
              <div className="absolute h-[230px] w-[230px] rounded-full border border-red-500/15 sm:h-[300px] sm:w-[300px]" />
            </div>

            {/* Subtle top HUD */}
            <div className="pointer-events-none absolute inset-x-4 top-4 flex items-center justify-between font-mono text-[11px] text-zinc-500">
              <span>ORBITAL ARCHIVE // {counterText}</span>
              <span className="hidden sm:inline">DRAG · WHEEL · ARROWS</span>
            </div>

            {/* 3D Curved Wireframe Cards along Orbital Arc */}
            <div
              className="relative h-[260px] w-full sm:h-[320px]"
              style={{
                transformStyle: "preserve-3d",
                transform: reducedMotion
                  ? undefined
                  : `rotateY(${parallax.x * 0.4}deg) rotateX(${-parallax.y * 0.4}deg)`,
              }}
            >
              {filtered.map((project, idx) => {
                const offset = idx - orbitalPos;
                const absOffset = Math.abs(offset);
                if (absOffset > 3.6) return null;

                // Orbital arc math: curved path in X, Y, Z + rotation
                const angle = offset * 0.48;
                const radiusX = 210;
                const radiusZ = 180;
                const tx = Math.sin(angle) * radiusX;
                const tz = (Math.cos(angle) - 1) * radiusZ;
                const ty = Math.pow(absOffset, 1.4) * 10;
                const ry = -offset * 24;
                const scale = Math.max(0.58, 1 - absOffset * 0.14);
                const opacity = Math.max(0.12, 1 - absOffset * 0.3);
                const isActive = idx === safeActiveIndex;

                return (
                  <button
                    key={project.slug}
                    type="button"
                    aria-label={`Select ${project.title}`}
                    onClick={() => {
                      if (!dragMovedRef.current) goToIndex(idx);
                    }}
                    className={cn(
                      "absolute left-1/2 top-1/2 flex w-[230px] -translate-x-1/2 -translate-y-1/2 flex-col justify-between rounded-xl border p-5 text-left transition-colors sm:w-[270px]",
                      isActive
                        ? "border-red-500/60 bg-[#121217]/95 shadow-[0_0_40px_-10px_rgba(239,68,68,0.45)]"
                        : "border-white/15 bg-[#0e0e12]/80 hover:border-white/30"
                    )}
                    style={{
                      zIndex: Math.round(50 - absOffset * 10),
                      opacity,
                      transform: `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(
                        1
                      )}px, ${tz.toFixed(1)}px) rotateY(${ry.toFixed(
                        1
                      )}deg) scale(${scale.toFixed(3)})`,
                    }}
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between font-mono text-[10px] text-zinc-400">
                        <span>{String(idx + 1).padStart(2, "0")}</span>
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ backgroundColor: project.accentColor }}
                        />
                      </div>
                      <p className="text-sm font-semibold text-white sm:text-base">
                        {project.title}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-zinc-400">
                        {project.tagline}
                      </p>
                    </div>

                    <div className="mt-4 flex flex-wrap gap-1 border-t border-white/10 pt-3">
                      {project.techStack.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded border border-white/10 bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10px] text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Bottom Orbital Scrubber Dots */}
            <div className="absolute inset-x-4 bottom-4 flex items-center justify-center gap-1.5">
              {filtered.map((project, idx) => (
                <button
                  key={project.slug}
                  type="button"
                  data-orbital-dot="true"
                  aria-label={`Jump to ${project.title}`}
                  onClick={() => goToIndex(idx)}
                  className={cn(
                    "h-1.5 rounded-full transition-all",
                    idx === safeActiveIndex
                      ? "w-6 bg-red-500"
                      : "w-1.5 bg-white/20 hover:bg-white/40"
                  )}
                />
              ))}
            </div>
          </div>

          {/* RIGHT: Active Project Details & Navigation Controls */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111114]/95 p-6 lg:col-span-5 lg:min-h-[500px] lg:p-7">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-white/8 pb-4">
                <span className="font-mono text-xs font-semibold tracking-wider text-red-400">
                  {counterText}
                </span>
                <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                  {activeProject.category}
                </span>
              </div>

              <p className="mt-4 font-mono text-[11px] text-zinc-400">
                {activeProject.status}
              </p>

              <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                <AnimatedProjectTitle
                  key={activeProject.slug}
                  title={activeProject.title}
                  reducedMotion={reducedMotion}
                />
              </h3>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.slug}
                  initial={reducedMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, y: -6 }}
                  transition={{ duration: 0.2 }}
                >
                  <p className="mt-1.5 text-sm font-medium text-zinc-300">
                    {activeProject.tagline}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                    {activeProject.summary}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {activeProject.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 space-y-5 border-t border-white/8 pt-5">
              {/* Project Action Links */}
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href={`/projects/${activeProject.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-zinc-100 px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-white"
                >
                  <span>View Project</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                {activeProject.githubUrl ? (
                  <a
                    href={activeProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:text-white"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                ) : null}

                {activeProject.secondaryGithubUrl ? (
                  <a
                    href={activeProject.secondaryGithubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:text-white"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>
                      {activeProject.secondaryGithubLabel ?? "Demo Repo"}
                    </span>
                  </a>
                ) : null}

                {activeProject.liveUrl ? (
                  <a
                    href={activeProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-red-500/35 bg-red-500/10 px-3.5 py-2 text-xs font-medium text-red-200 transition hover:bg-red-500/20"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Live Demo</span>
                  </a>
                ) : null}
              </div>

              {/* Previous / Next Controls */}
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => goToIndex(safeActiveIndex - 1)}
                  disabled={safeActiveIndex === 0}
                  aria-label="Previous project"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:text-white disabled:pointer-events-none disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={() => goToIndex(safeActiveIndex + 1)}
                  disabled={safeActiveIndex === filtered.length - 1}
                  aria-label="Next project"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/25 hover:text-white disabled:pointer-events-none disabled:opacity-40"
                >
                  <span>Next</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
