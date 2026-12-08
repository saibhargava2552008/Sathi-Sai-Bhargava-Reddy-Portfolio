import { Award } from "lucide-react";
import { ACHIEVEMENTS } from "@/data/achievements";
import { Badge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/SectionHeading";

export function AchievementsSection() {
  return (
    <section id="achievements" className="border-b border-white/8 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="05"
          eyebrow="Experience & Achievements"
          title="Hackathons, Team Leadership & Submissions"
          description="Milestones from university-level competitions and national voice/AI hackathons."
        />

        <div className="grid gap-4 md:grid-cols-2">
          {ACHIEVEMENTS.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#111114] p-6"
            >
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <Badge variant="emerald">{item.tag}</Badge>
                  <span className="font-mono text-xs text-zinc-400">
                    {item.year}
                  </span>
                </div>
                <div className="flex items-start gap-3">
                  <Award
                    className="mt-0.5 h-5 w-5 shrink-0 text-sky-300"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 font-mono text-xs text-sky-300">
                      {item.context}
                    </p>
                  </div>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
