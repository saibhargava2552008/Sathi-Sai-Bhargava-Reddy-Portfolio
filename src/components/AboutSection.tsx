import { Code2, Cpu, Sparkles } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/SectionHeading";

const PILLAR_ICONS = {
  build: Code2,
  automate: Cpu,
  innovate: Sparkles,
} as const;

export function AboutSection() {
  return (
    <section id="about" className="border-b border-white/8 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="01"
          eyebrow="About Me"
          title="Curious Builder Exploring AI, Voice & Full-Stack Software"
          description={PROFILE.bio}
        />

        <div className="grid gap-5 md:grid-cols-3">
          {PROFILE.pillars.map((pillar) => {
            const Icon =
              PILLAR_ICONS[pillar.id as keyof typeof PILLAR_ICONS] ?? Code2;
            return (
              <div
                key={pillar.id}
                className="rounded-2xl border border-white/10 bg-[#111114] p-6 transition hover:border-sky-400/30"
              >
                <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-sky-400/25 bg-sky-400/10 text-sky-300">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="font-mono text-sm font-semibold tracking-wider text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {pillar.summary}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
