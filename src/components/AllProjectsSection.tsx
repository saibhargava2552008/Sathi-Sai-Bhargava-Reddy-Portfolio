"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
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
import {
  WorksWheel,
  type WorksWheelItem,
} from "@/components/ui/works-wheel";
import { cn } from "@/lib/utils";

type FilterOption = "All" | ProjectCategory;

export function AllProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterOption>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const safeActiveIndex = Math.min(
    activeIndex,
    Math.max(filtered.length - 1, 0)
  );
  const activeProject = filtered[safeActiveIndex] ?? PROJECTS[0];

  const wheelItems: WorksWheelItem[] = filtered.map((project) => ({
    id: project.slug,
    title: project.title,
    subtitle: project.tagline,
    category: project.category,
    image: `/projects/covers/${project.slug}.svg`,
    accentColor: project.accentColor,
    tags: project.techStack,
  }));

  const filterOptions: FilterOption[] = ["All", ...PROJECT_CATEGORIES];

  const handleCategoryChange = (cat: FilterOption) => {
    setSelectedCategory(cat);
    setActiveIndex(0);
  };

  const handleSelectIndex = (nextIndex: number) => {
    const clamped = Math.max(0, Math.min(nextIndex, filtered.length - 1));
    setActiveIndex(clamped);
  };

  const counterText = `${String(safeActiveIndex + 1).padStart(2, "0")} / ${String(
    filtered.length
  ).padStart(2, "0")}`;

  return (
    <section
      id="projects"
      className="relative overflow-hidden border-b border-white/8 bg-[#09090b] bg-editorial-grid py-20"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="03"
          eyebrow="Complete Project Showcase"
          title="All Projects & Technical Initiatives"
          description="Explore all 14 projects in an interactive Works Wheel—click any node on the ring or scroll and drag to turn the 3D drum."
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
                    ? "border-[#FF3B45]/55 bg-[#FF3B45]/15 text-red-200"
                    : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Works Wheel + Integrated Project Details Panel */}
        <div className="grid items-stretch gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <WorksWheel
              items={wheelItems}
              activeIndex={safeActiveIndex}
              onSelectIndex={handleSelectIndex}
              centerTitle={
                selectedCategory === "All"
                  ? "ALL 14 WORKS"
                  : selectedCategory.toUpperCase()
              }
            />
          </div>

          <div className="flex flex-col justify-between rounded-2xl border border-white/12 bg-white/[0.03] p-6 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_16px_44px_rgba(0,0,0,0.45)] lg:col-span-5 lg:p-7">
            <div>
              <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
                <span className="font-mono text-xs font-semibold tracking-wider text-[#FF3B45]">
                  {counterText}
                </span>
                <span className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
                  {activeProject.category}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeProject.slug}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: "easeOut" }}
                >
                  <p className="mt-4 font-mono text-[11px] text-emerald-300/90">
                    {activeProject.status}
                  </p>

                  <h3 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {activeProject.title}
                  </h3>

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
                        className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-200"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-8 space-y-5 border-t border-white/10 pt-5">
              {/* Functional Project Action Links */}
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
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-black/40 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/30 hover:text-white"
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
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-black/40 px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/30 hover:text-white"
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
                    className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-400/35 bg-emerald-400/10 px-3.5 py-2 text-xs font-medium text-emerald-200 transition hover:bg-emerald-400/20"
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
                  onClick={() => handleSelectIndex(safeActiveIndex - 1)}
                  disabled={safeActiveIndex === 0}
                  aria-label="Previous project"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/30 hover:text-white disabled:pointer-events-none disabled:opacity-40"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Previous</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleSelectIndex(safeActiveIndex + 1)}
                  disabled={safeActiveIndex === filtered.length - 1}
                  aria-label="Next project"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.04] px-3.5 py-2 text-xs font-medium text-zinc-200 transition hover:border-white/30 hover:text-white disabled:pointer-events-none disabled:opacity-40"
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
