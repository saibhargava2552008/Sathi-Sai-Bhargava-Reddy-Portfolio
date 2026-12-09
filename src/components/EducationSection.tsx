"use client";

import { useEffect, useRef, useState } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import { Calendar, GraduationCap, MapPin } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/SectionHeading";
import { UniversityLink } from "@/components/UniversityLink";
import { cn } from "@/lib/utils";

function AnimatedGpaCounter({
  value,
  className,
}: {
  value: number;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [display, setDisplay] = useState(
    prefersReducedMotion ? value.toFixed(2) : "0.00"
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDisplay(value.toFixed(2));
      return;
    }
    if (!inView) return;
    const controls = animate(0, value, {
      duration: 1.05,
      ease: [0.22, 1, 0.36, 1],
      onUpdate(latest) {
        setDisplay(latest.toFixed(2));
      },
    });
    return () => controls.stop();
  }, [inView, prefersReducedMotion, value]);

  return (
    <span ref={ref} className={cn("tabular-nums", className)}>
      {display}
    </span>
  );
}

export function EducationSection() {
  const { education } = PROFILE;
  const prefersReducedMotion = useReducedMotion();
  const chartRef = useRef<HTMLDivElement | null>(null);
  const chartInView = useInView(chartRef, { once: true, margin: "-60px" });

  const cgpaNum = Number.parseFloat(education.cgpa);
  const semesters = education.semesterGpas.map((s, idx) => ({
    ...s,
    short: `S${idx + 1}`,
    numeric: Number.parseFloat(s.gpa),
  }));

  const [activeSemIdx, setActiveSemIdx] = useState(semesters.length - 1);
  const activeSem = semesters[activeSemIdx] ?? semesters[0];
  const deltaFromCgpa = activeSem.numeric - cgpaNum;
  const deltaSign = deltaFromCgpa >= 0 ? "+" : "";

  // SVG trajectory coordinates in a 320 x 120 viewBox (y domain: 6.5 .. 9.2)
  const yMin = 6.8;
  const yMax = 9.0;
  const xCoords = [44, 160, 276];
  const getY = (val: number) => {
    const t = (val - yMin) / (yMax - yMin);
    return 102 - Math.max(0, Math.min(1, t)) * 78;
  };
  const points = semesters.map((s, i) => ({
    x: xCoords[i] ?? 160,
    y: getY(s.numeric),
    ...s,
  }));
  const linePath = points
    .map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y.toFixed(1)}`)
    .join(" ");
  const areaPath = `${linePath} L ${points[points.length - 1].x} 110 L ${points[0].x} 110 Z`;
  const cgpaBaselineY = getY(cgpaNum);

  // Radial progress arc for Current CGPA (7.90 / 10.0)
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const targetDashOffset = circumference * (1 - cgpaNum / 10);

  return (
    <section
      id="education"
      className="relative overflow-hidden border-b border-white/8 bg-[#09090b] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="06"
          eyebrow="Academic Journey"
          title="Education & Semester Progression"
          description={
            <>
              B.Tech Computer Science and Engineering progression at{" "}
              <UniversityLink />.
            </>
          }
        />

        {/* Editorial Split Layout (No card grid or MagicCard) */}
        <div className="grid gap-10 border-t border-white/10 pt-10 lg:grid-cols-12 lg:gap-12">
          {/* LEFT — Primary Institution & Highlighted CGPA 7.90 */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45 }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-widest text-sky-300">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>Undergraduate Degree</span>
              </div>

              <h3 className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {education.degree}
              </h3>

              <p className="mt-2 text-base font-medium text-zinc-300">
                <UniversityLink />
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-zinc-400">
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                  {education.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                  Expected {education.expectedGraduation}
                </span>
              </div>
            </div>

            {/* Primary Visual Highlight: Current CGPA 7.90 */}
            <div className="mt-8 flex items-center gap-6 border-l-2 border-[#FF3B45] pl-5">
              <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
                <svg
                  viewBox="0 0 104 104"
                  className="h-full w-full -rotate-90"
                  aria-hidden="true"
                >
                  <circle
                    cx="52"
                    cy="52"
                    r={radius}
                    fill="none"
                    stroke="rgba(255,255,255,0.08)"
                    strokeWidth="6"
                  />
                  <defs>
                    <linearGradient
                      id="cgpaArcGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="0%"
                    >
                      <stop offset="0%" stopColor="#FF3B45" />
                      <stop offset="100%" stopColor="#38BDF8" />
                    </linearGradient>
                  </defs>
                  <motion.circle
                    cx="52"
                    cy="52"
                    r={radius}
                    fill="none"
                    stroke="url(#cgpaArcGrad)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={
                      prefersReducedMotion
                        ? { strokeDashoffset: targetDashOffset }
                        : { strokeDashoffset: circumference }
                    }
                    whileInView={{ strokeDashoffset: targetDashOffset }}
                    viewport={{ once: true, margin: "-40px" }}
                    transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-400">
                    CGPA
                  </span>
                  <AnimatedGpaCounter
                    value={cgpaNum}
                    className="text-xl font-bold text-white"
                  />
                </div>
              </div>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#FF3B45]">
                  Current Cumulative GPA
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <AnimatedGpaCounter
                    value={cgpaNum}
                    className="text-4xl font-bold tracking-tight text-white"
                  />
                  <span className="font-mono text-sm text-zinc-500">
                    / 10.0
                  </span>
                </div>
                <p className="mt-1.5 font-mono text-xs text-zinc-400">
                  Across 3 completed semesters
                </p>
              </div>
            </div>
          </motion.div>

          {/* RIGHT — Connected Semester Trajectory & Interactive Timeline */}
          <motion.div
            ref={chartRef}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.45, delay: 0.08 }}
            className="flex flex-col justify-between border border-white/10 bg-[#0c0d11] p-5 sm:p-7 lg:col-span-7"
          >
            {/* Chart Header & Hover Readout */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 pb-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                  Semester SGPA Trajectory
                </p>
                <p className="mt-0.5 text-sm font-medium text-white">
                  {activeSem.semester}:{" "}
                  <span className="font-mono text-sky-300">
                    {activeSem.gpa}
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-3 font-mono text-[11px]">
                <span className="text-zinc-500">
                  vs CGPA ({education.cgpa}):{" "}
                  <span
                    className={
                      deltaFromCgpa >= 0 ? "text-emerald-400" : "text-zinc-300"
                    }
                  >
                    {deltaSign}
                    {deltaFromCgpa.toFixed(2)}
                  </span>
                </span>
              </div>
            </div>

            {/* Connected SVG Trajectory Chart */}
            <div className="relative my-5">
              <svg
                viewBox="0 0 320 124"
                className="h-36 w-full overflow-visible sm:h-40"
                role="img"
                aria-label="Semester 1 to Semester 3 SGPA progression chart"
              >
                <defs>
                  <linearGradient
                    id="semAreaGrad"
                    x1="0%"
                    y1="0%"
                    x2="0%"
                    y2="100%"
                  >
                    <stop offset="0%" stopColor="rgba(56,189,248,0.22)" />
                    <stop offset="100%" stopColor="rgba(56,189,248,0.0)" />
                  </linearGradient>
                </defs>

                {/* CGPA 7.90 Dashed Reference Line */}
                <line
                  x1="16"
                  y1={cgpaBaselineY}
                  x2="304"
                  y2={cgpaBaselineY}
                  stroke="rgba(255,59,69,0.45)"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <text
                  x="16"
                  y={cgpaBaselineY + 12}
                  textAnchor="start"
                  fill="rgba(255,59,69,0.85)"
                  fontSize="8"
                  fontFamily="monospace"
                >
                  CGPA {education.cgpa}
                </text>

                {/* Area Fill */}
                <motion.path
                  d={areaPath}
                  fill="url(#semAreaGrad)"
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={chartInView ? { opacity: 1 } : undefined}
                  transition={{ duration: 0.7 }}
                />

                {/* Animated Progression Path */}
                <motion.path
                  d={linePath}
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={
                    prefersReducedMotion ? false : { pathLength: 0, opacity: 0.4 }
                  }
                  animate={
                    chartInView ? { pathLength: 1, opacity: 1 } : undefined
                  }
                  transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                />

                {/* Interactive Semester Data Points */}
                {points.map((pt, idx) => {
                  const isActive = idx === activeSemIdx;
                  return (
                    <g
                      key={pt.semester}
                      onMouseEnter={() => setActiveSemIdx(idx)}
                      onClick={() => setActiveSemIdx(idx)}
                      className="cursor-pointer"
                    >
                      {/* Invisible larger hit target */}
                      <circle cx={pt.x} cy={pt.y} r="18" fill="transparent" />

                      {isActive ? (
                        <circle
                          cx={pt.x}
                          cy={pt.y}
                          r="10"
                          fill="rgba(255,59,69,0.18)"
                        />
                      ) : null}

                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isActive ? "5" : "4"}
                        fill={isActive ? "#FF3B45" : "#0c0d11"}
                        stroke={isActive ? "#ffffff" : "#38BDF8"}
                        strokeWidth="2"
                      />

                      <text
                        x={pt.x}
                        y={pt.y - 11}
                        textAnchor="middle"
                        fill={isActive ? "#ffffff" : "#a1a1aa"}
                        fontSize="9.5"
                        fontWeight={isActive ? "700" : "500"}
                        fontFamily="monospace"
                      >
                        {pt.gpa}
                      </text>

                      <text
                        x={pt.x}
                        y="120"
                        textAnchor="middle"
                        fill={isActive ? "#38BDF8" : "#71717a"}
                        fontSize="9"
                        fontFamily="monospace"
                      >
                        {pt.semester}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Interactive Semester Timeline Rows */}
            <div className="space-y-3 border-t border-white/8 pt-4">
              {semesters.map((sem, idx) => {
                const isActive = idx === activeSemIdx;
                const widthPct = `${(sem.numeric / 10) * 100}%`;

                return (
                  <button
                    key={sem.semester}
                    type="button"
                    onMouseEnter={() => setActiveSemIdx(idx)}
                    onFocus={() => setActiveSemIdx(idx)}
                    onClick={() => setActiveSemIdx(idx)}
                    className={cn(
                      "w-full border px-3.5 py-2.5 text-left transition-colors",
                      isActive
                        ? "border-sky-400/50 bg-sky-500/[0.07]"
                        : "border-white/8 bg-white/[0.015] hover:border-white/20"
                    )}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span
                          className={cn(
                            "font-mono text-[10px]",
                            isActive ? "text-[#FF3B45]" : "text-zinc-500"
                          )}
                        >
                          {sem.short}
                        </span>
                        <span className="text-xs font-medium text-white sm:text-sm">
                          {sem.semester}
                        </span>
                      </div>

                      <div className="flex items-baseline gap-1 font-mono">
                        <AnimatedGpaCounter
                          value={sem.numeric}
                          className={cn(
                            "text-sm font-semibold sm:text-base",
                            isActive ? "text-sky-300" : "text-zinc-200"
                          )}
                        />
                        <span className="text-[10px] text-zinc-500">SGPA</span>
                      </div>
                    </div>

                    {/* Horizontal Performance Bar */}
                    <div className="mt-2 h-1.5 w-full overflow-hidden bg-white/8">
                      <motion.div
                        initial={
                          prefersReducedMotion ? { width: widthPct } : { width: 0 }
                        }
                        whileInView={{ width: widthPct }}
                        viewport={{ once: true, margin: "-30px" }}
                        transition={{
                          duration: 0.85,
                          delay: idx * 0.1,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={cn(
                          "h-full",
                          isActive
                            ? "bg-gradient-to-r from-[#FF3B45] to-sky-400"
                            : "bg-sky-400/60"
                        )}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
