"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { FEATURED_PROJECTS } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/SectionHeading";

export function FeaturedProjectsSection() {
  return (
    <section id="featured" className="border-b border-white/8 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="02"
          eyebrow="Featured Case Studies"
          title="Selected AI, Voice & Interactive Systems"
          description="Projects with deeper architectural exploration, hackathon submissions, or live deployments. Open any case study to inspect what is implemented versus planned scope."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {FEATURED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-[#111114] p-6 transition-colors hover:border-white/20"
            >
              <div>
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-zinc-400">
                    {project.category}
                  </span>
                  <Badge variant="accent" className="text-[11px]">
                    {project.status}
                  </Badge>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-semibold tracking-tight text-white group-hover:text-sky-300 transition-colors">
                      <Link href={`/projects/${project.slug}`}>
                        {project.title}
                      </Link>
                    </h3>
                    <p className="mt-1 text-sm font-medium text-zinc-300">
                      {project.tagline}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: project.accentColor }}
                  />
                </div>

                {project.contextBadge ? (
                  <p className="mt-3 font-mono text-[11px] text-emerald-300/90">
                    {project.contextBadge}
                  </p>
                ) : null}

                <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                  {project.summary}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.techStack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/8 pt-4">
                <Link
                  href={`/projects/${project.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-white transition hover:text-sky-300"
                >
                  <span>Read Case Study</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>

                <div className="flex items-center gap-2">
                  {project.githubUrl ? (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-zinc-300 transition hover:border-white/20 hover:text-white"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Repo</span>
                    </a>
                  ) : null}
                  {project.secondaryGithubUrl ? (
                    <a
                      href={project.secondaryGithubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 text-xs text-zinc-300 transition hover:border-white/20 hover:text-white"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>{project.secondaryGithubLabel ?? "Demo Repo"}</span>
                    </a>
                  ) : null}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-sky-400/30 bg-sky-400/10 px-2.5 py-1.5 text-xs font-medium text-sky-300 transition hover:bg-sky-400/20"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Live Demo</span>
                    </a>
                  ) : null}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
