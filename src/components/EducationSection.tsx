import { GraduationCap, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/SectionHeading";

export function EducationSection() {
  const { education } = PROFILE;

  return (
    <section id="education" className="border-b border-white/8 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="06"
          eyebrow="Education"
          title="Academic Foundation"
        />

        <div className="rounded-2xl border border-white/10 bg-[#111114] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-start">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-sky-400/25 bg-sky-400/10 text-sky-300">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">
                  {education.degree}
                </h3>
                <p className="mt-1 text-base text-zinc-300">
                  {education.university}
                </p>
                <p className="mt-2 flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{education.location}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 font-mono">
              <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <p className="text-[11px] uppercase text-zinc-400">
                  Expected Grad
                </p>
                <p className="mt-1 text-lg font-semibold text-white">
                  {education.expectedGraduation}
                </p>
              </div>
              <div className="rounded-xl border border-sky-400/25 bg-sky-400/10 px-4 py-3">
                <p className="text-[11px] uppercase text-sky-300">
                  Cumulative GPA
                </p>
                <p className="mt-1 text-lg font-semibold text-white">
                  {education.cgpa}
                </p>
              </div>
              {education.semesterGpas.map((sem) => (
                <div
                  key={sem.semester}
                  className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3"
                >
                  <p className="text-[11px] uppercase text-zinc-400">
                    {sem.semester}
                  </p>
                  <p className="mt-1 text-lg font-semibold text-zinc-200">
                    {sem.gpa}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
