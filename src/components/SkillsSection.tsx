import { SKILL_CATEGORIES } from "@/data/skills";
import { SectionHeading } from "@/components/SectionHeading";

export function SkillsSection() {
  return (
    <section id="skills" className="border-b border-white/8 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="04"
          eyebrow="Technical Skills"
          title="Technologies I Work With & Explore"
          description="Organized across languages, web engineering, backend APIs, authentication, AI systems, and creative automation tooling."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category) => (
            <div
              key={category.id}
              className="rounded-2xl border border-white/10 bg-[#111114] p-6"
            >
              <h3 className="text-base font-semibold text-white">
                {category.title}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                {category.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {category.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-zinc-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
