"use client";

import { useState } from "react";
import Link from "next/link";
import { ExternalLink, Gamepad2, Play, RotateCcw } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { LAB_PROJECTS } from "@/data/projects";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/SectionHeading";

const SIMULATED_STEPS = [
  {
    state: "listen",
    input: '"Vizag nundi Vijayawada ki train kavali" (Telugu/English)',
    output: "Parsed Origin: Visakhapatnam (VSKP) → Destination: Vijayawada (BZA)",
  },
  {
    state: "branch",
    input: "Detected ambiguity check: Multiple stations / hospital branch?",
    output: "No ambiguity detected. Proceeding to confirmation.",
  },
  {
    state: "confirm",
    input: 'User confirms: "Avunu / Yes"',
    output: "Itinerary locked: VSKP → BZA · Illustrative Demo Options Ready",
  },
  {
    state: "guide",
    input: "Last-mile transit requested",
    output: "Providing pedestrian & bus guidance from Vijayawada Junction.",
  },
];

export function InteractiveLabSection() {
  const [stepIdx, setStepIdx] = useState(0);
  const current = SIMULATED_STEPS[stepIdx];

  return (
    <section id="lab" className="border-b border-white/8 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="07"
          eyebrow="Interactive Lab / Experiments"
          title="Games, WebGL Worlds & Creative Prototypes"
          description="A sandbox for Three.js browser games, scroll-driven storytelling, creative web cards, and interactive system demos."
        />

        {/* Mini Interactive State Machine Sandbox */}
        <div className="mb-10 rounded-2xl border border-sky-400/20 bg-[#0d1117] p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-sky-300">
                LAB SANDBOX // VOICE STATE MACHINE PREVIEW
              </p>
              <p className="mt-1 text-sm text-zinc-300">
                Step through MargaFlow&apos;s deterministic{" "}
                <code className="font-mono text-xs text-emerald-300">
                  listen → branch → confirm → guide
                </code>{" "}
                flow.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setStepIdx((prev) => (prev + 1) % SIMULATED_STEPS.length)
                }
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400/15 border border-sky-400/30 px-3 py-1.5 text-xs font-medium text-sky-200 transition hover:bg-sky-400/25"
              >
                <Play className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Next State</span>
              </button>
              <button
                type="button"
                onClick={() => setStepIdx(0)}
                aria-label="Reset state machine simulation"
                className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1.5 text-xs text-zinc-300 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/8 bg-black/40 p-4">
              <span className="font-mono text-[10px] uppercase text-zinc-500">
                Current State
              </span>
              <p className="mt-1 font-mono text-sm font-semibold text-emerald-300">
                [{stepIdx + 1}/{SIMULATED_STEPS.length}] {current.state}
              </p>
            </div>
            <div className="rounded-xl border border-white/8 bg-black/40 p-4">
              <span className="font-mono text-[10px] uppercase text-zinc-500">
                Simulated Input
              </span>
              <p className="mt-1 text-xs leading-relaxed text-zinc-200">
                {current.input}
              </p>
            </div>
            <div className="rounded-xl border border-white/8 bg-black/40 p-4">
              <span className="font-mono text-[10px] uppercase text-zinc-500">
                Engine Output
              </span>
              <p className="mt-1 text-xs leading-relaxed text-sky-200">
                {current.output}
              </p>
            </div>
          </div>
        </div>

        {/* Lab Projects Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {LAB_PROJECTS.map((item) => (
            <article
              key={item.slug}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111114] p-5 transition hover:border-white/25"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <Badge variant="default" className="font-mono text-[10px]">
                    <Gamepad2 className="h-3 w-3" aria-hidden="true" />
                    <span>{item.category}</span>
                  </Badge>
                </div>

                <h3 className="text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-zinc-400">{item.tagline}</p>
                <p className="mt-3 text-xs leading-relaxed text-zinc-400">
                  {item.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.techStack.map((tech) => (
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
                  href={`/projects/${item.slug}`}
                  className="text-xs font-medium text-zinc-200 hover:text-sky-300"
                >
                  Inspect Notes →
                </Link>

                <div className="flex items-center gap-2">
                  {item.githubUrl ? (
                    <a
                      href={item.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 text-xs text-zinc-300 hover:text-white"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Code</span>
                    </a>
                  ) : null}
                  {item.liveUrl ? (
                    <a
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-md border border-sky-400/30 bg-sky-400/10 px-2.5 py-1 text-xs font-medium text-sky-300 hover:bg-sky-400/20"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Play</span>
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
