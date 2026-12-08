"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
} from "@/data/projects";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

type FilterOption = "All" | ProjectCategory;

export function AllProjectsSection() {
  const [selectedCategory, setSelectedCategory] =
    useState<FilterOption>("All");

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  const filterOptions: FilterOption[] = ["All", ...PROJECT_CATEGORIES];

  return (
    <section id="projects" className="border-b border-white/8 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="03"
          eyebrow="Complete Project Showcase"
          title="All Projects & Technical Initiatives"
          description="Browse all 14 projects across voice AI, automation workflows, full-stack applications, browser games, and creative web experiments."
        />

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
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-lg border px-3.5 py-2 text-xs font-medium transition",
                  active
                    ? "border-sky-400/40 bg-sky-400/15 text-sky-200"
                    : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/20 hover:text-zinc-200"
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <article
              key={project.slug}
              className="flex flex-col justify-between rounded-xl border border-white/8 bg-[#111114]/90 p-5 transition hover:border-white/20"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-zinc-400">
                    {project.status}
                  </span>
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: project.accentColor }}
                  />
                </div>

                <h3 className="text-base font-semibold text-white">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="hover:text-sky-300 transition-colors"
                  >
                    {project.title}
                  </Link>
                </h3>
                <p className="mt-1 text-xs text-zinc-400">{project.tagline}</p>

                <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/8 pt-3">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-zinc-200 hover:text-sky-300"
                >
                  <span>Details</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </Link>

                <div className="flex items-center gap-2">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub repository`}
                      className="inline-flex items-center gap-1 text-xs text-zinc-400 hover:text-white"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>GitHub</span>
                    </a>
                  ) : null}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="inline-flex items-center gap-1 text-xs text-sky-300 hover:text-sky-200"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Demo</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
