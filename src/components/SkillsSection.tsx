"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  Bot,
  Braces,
  Cloud,
  Code2,
  Cpu,
  Database,
  FileCode2,
  Film,
  GitBranch,
  Globe,
  KeyRound,
  Layers,
  Mic,
  Network,
  Radio,
  Server,
  ShieldCheck,
  Sparkles,
  Terminal,
  Wand2,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/skills";
import { PROJECTS, type Project } from "@/data/projects";
import { SectionHeading } from "@/components/SectionHeading";
import { cn } from "@/lib/utils";

function subscribeFinePointer(cb: () => void) {
  const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getFinePointerSnapshot() {
  return window.matchMedia("(pointer: fine) and (hover: hover)").matches;
}

function getFinePointerServer() {
  return false;
}

interface TechMeta {
  code: string;
  summary: string;
  relatedSlugs?: string[];
}

const TECH_META: Record<string, TechMeta> = {
  Python: {
    code: "PY",
    summary:
      "Used for backend APIs, deterministic voice engines, audio analysis prototypes, and media alignment scripts.",
    relatedSlugs: ["margaflow", "voiceguard", "claude-content-workflow"],
  },
  Java: {
    code: "JV",
    summary:
      "Core object-oriented programming language used across Computer Science & Engineering coursework and problem solving.",
    relatedSlugs: [],
  },
  JavaScript: {
    code: "JS",
    summary:
      "Used for interactive web applications, DOM/canvas experiments, and browser-based games.",
    relatedSlugs: [
      "careerhub",
      "au-permission-desk",
      "frontend-odyssey",
      "hbd",
      "will-you-be-my-friend",
    ],
  },
  TypeScript: {
    code: "TS",
    summary:
      "Primary typed language for React/Vite prototypes, Node.js servers, and MCP tool schemas.",
    relatedSlugs: ["orderwise-ai", "conquer-the-city", "pulse-rush"],
  },
  HTML: {
    code: "H5",
    summary: "Semantic document structure and accessible markup for web interfaces.",
    relatedSlugs: [
      "careerhub",
      "au-permission-desk",
      "frontend-odyssey",
      "hbd",
      "will-you-be-my-friend",
    ],
  },
  CSS: {
    code: "C3",
    summary: "Custom layouts, responsive styling, keyframe transitions, and visual polish.",
    relatedSlugs: [
      "careerhub",
      "au-permission-desk",
      "frontend-odyssey",
      "hbd",
      "will-you-be-my-friend",
    ],
  },
  React: {
    code: "RX",
    summary:
      "Component-driven UI library used in 3D browser games, Remotion video templates, and this portfolio.",
    relatedSlugs: ["conquer-the-city", "pulse-rush", "claude-content-workflow"],
  },
  "Next.js": {
    code: "NX",
    summary:
      "App Router framework powering structured web apps, static generation, and this portfolio.",
    relatedSlugs: [],
  },
  "Tailwind CSS": {
    code: "TW",
    summary:
      "Utility-first styling system powering responsive layouts and dark UI themes, including this portfolio.",
    relatedSlugs: [],
  },
  "Node.js": {
    code: "ND",
    summary:
      "JavaScript/TypeScript server runtime for backend services, REST APIs, and MCP server prototypes.",
    relatedSlugs: ["orderwise-ai", "careerhub", "au-permission-desk"],
  },
  "Express.js": {
    code: "EX",
    summary:
      "Lightweight HTTP routing and middleware framework for REST APIs and OAuth verification flows.",
    relatedSlugs: ["orderwise-ai", "careerhub", "au-permission-desk"],
  },
  "REST APIs": {
    code: "API",
    summary:
      "Structured JSON endpoints connecting web frontends, databases, and voice/automation backends.",
    relatedSlugs: ["margaflow", "orderwise-ai", "careerhub", "au-permission-desk"],
  },
  MongoDB: {
    code: "MG",
    summary:
      "Document database explored for storing application state, listings, and user records.",
    relatedSlugs: ["careerhub", "orderwise-ai"],
  },
  "MongoDB Atlas": {
    code: "ATL",
    summary:
      "Managed cloud MongoDB cluster integrated in full-stack prototype backends.",
    relatedSlugs: ["orderwise-ai"],
  },
  "OAuth 2.1": {
    code: "OA2",
    summary:
      "Modern delegated authorization flow implemented to secure MCP server interactions.",
    relatedSlugs: ["orderwise-ai"],
  },
  PKCE: {
    code: "PKC",
    summary:
      "Proof Key for Code Exchange (S256) used alongside OAuth 2.1 for public-client authorization.",
    relatedSlugs: ["orderwise-ai"],
  },
  "Generative AI": {
    code: "GEN",
    summary:
      "Applying foundation models to conversational voice systems, structured workflows, and developer productivity.",
    relatedSlugs: ["voxora", "bhargavas-automation"],
  },
  "Prompt Engineering": {
    code: "PRM",
    summary:
      "Crafting structured system instructions, constraints, and schemas for reliable AI outputs.",
    relatedSlugs: ["voxora", "bhargavas-automation"],
  },
  "AI Agents": {
    code: "AGT",
    summary:
      "Exploring tool-using agent loops, turn-taking state machines, and automated task execution.",
    relatedSlugs: ["voxora", "orderwise-ai"],
  },
  "Google Gemini": {
    code: "GEM",
    summary:
      "Google's multimodal model family explored across hackathon concepts and AI workflows.",
    relatedSlugs: ["voxora", "bhargavas-automation"],
  },
  "Gemini Live": {
    code: "GLV",
    summary:
      "Real-time bidirectional speech-to-speech architecture explored in VOXORA.",
    relatedSlugs: ["voxora"],
  },
  "Text-to-Speech": {
    code: "TTS",
    summary:
      "Voice synthesis explored for natural spoken responses and automated audio narration.",
    relatedSlugs: ["margaflow", "vaanix", "bhargavas-automation"],
  },
  "Retrieval-Augmented Generation (RAG)": {
    code: "RAG",
    summary:
      "Grounding model responses in external context and retrieved knowledge bases.",
    relatedSlugs: ["voxora"],
  },
  "Model Context Protocol (MCP)": {
    code: "MCP",
    summary:
      "Standardized tool & context protocol implemented with OAuth 2.1 + PKCE verification.",
    relatedSlugs: ["orderwise-ai"],
  },
  WebSockets: {
    code: "WS",
    summary:
      "Full-duplex streaming transport explored for low-latency audio and real-time voice interaction.",
    relatedSlugs: ["voxora"],
  },
  "Git & GitHub": {
    code: "GIT",
    summary:
      "Version control, branching, and open-source project hosting across all repositories.",
    relatedSlugs: ["margaflow", "vaanix", "orderwise-ai", "voiceguard"],
  },
  "VS Code": {
    code: "VSC",
    summary: "Primary code editor for TypeScript, Python, React, and Next.js development.",
  },
  Kaggle: {
    code: "KGL",
    summary: "Platform explored for datasets, notebooks, and machine learning experimentation.",
  },
  "Google AI Studio": {
    code: "AIS",
    summary:
      "Workspace used for prototyping Gemini prompts, TTS workflows, and multimodal experiments.",
    relatedSlugs: ["bhargavas-automation", "voxora"],
  },
  "Google Flow": {
    code: "FLW",
    summary:
      "AI creative video/media generation platform explored in automated content pipelines.",
    relatedSlugs: ["bhargavas-automation"],
  },
  Claude: {
    code: "CLD",
    summary:
      "AI coding and reasoning assistant used in AI-powered development and content automation workflows.",
    relatedSlugs: ["claude-content-workflow"],
  },
  Hermes: {
    code: "HRM",
    summary: "AI agent tooling explored for workflow automation experiments.",
    relatedSlugs: ["bhargavas-automation"],
  },
  Muse: {
    code: "MUS",
    summary: "Creative/AI tooling explored as part of emerging workflow experiments.",
    relatedSlugs: ["bhargavas-automation"],
  },
  FFmpeg: {
    code: "FFM",
    summary:
      "Command-line media processing for video concatenation, frame extraction, EBU R128 loudness QC, and encoding.",
    relatedSlugs: ["claude-content-workflow", "bhargavas-automation"],
  },
  CapCut: {
    code: "CAP",
    summary: "Short-form video editing and visual assembly tooling.",
    relatedSlugs: ["bhargavas-automation"],
  },
};

function TechIcon({
  name,
  className,
}: {
  name: string;
  className?: string;
}) {
  switch (name) {
    case "Python":
    case "Java":
    case "JavaScript":
    case "TypeScript":
      return <Code2 className={className} aria-hidden="true" />;
    case "HTML":
    case "CSS":
      return <FileCode2 className={className} aria-hidden="true" />;
    case "React":
    case "Next.js":
    case "Tailwind CSS":
      return <Layers className={className} aria-hidden="true" />;
    case "Node.js":
    case "Express.js":
      return <Server className={className} aria-hidden="true" />;
    case "REST APIs":
      return <Globe className={className} aria-hidden="true" />;
    case "MongoDB":
    case "MongoDB Atlas":
      return <Database className={className} aria-hidden="true" />;
    case "OAuth 2.1":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "PKCE":
      return <KeyRound className={className} aria-hidden="true" />;
    case "Generative AI":
    case "Google Gemini":
      return <Sparkles className={className} aria-hidden="true" />;
    case "Prompt Engineering":
      return <Terminal className={className} aria-hidden="true" />;
    case "AI Agents":
    case "Claude":
    case "Hermes":
      return <Bot className={className} aria-hidden="true" />;
    case "Gemini Live":
    case "Text-to-Speech":
      return <Mic className={className} aria-hidden="true" />;
    case "Retrieval-Augmented Generation (RAG)":
      return <Braces className={className} aria-hidden="true" />;
    case "Model Context Protocol (MCP)":
      return <Network className={className} aria-hidden="true" />;
    case "WebSockets":
      return <Radio className={className} aria-hidden="true" />;
    case "Git & GitHub":
      return <GitBranch className={className} aria-hidden="true" />;
    case "FFmpeg":
    case "CapCut":
      return <Film className={className} aria-hidden="true" />;
    case "Google AI Studio":
    case "Google Flow":
    case "Muse":
      return <Wand2 className={className} aria-hidden="true" />;
    case "Kaggle":
      return <Cloud className={className} aria-hidden="true" />;
    default:
      return <Wrench className={className} aria-hidden="true" />;
  }
}

function getRelatedProjects(skillName: string): Project[] {
  const meta = TECH_META[skillName];
  if (meta && "relatedSlugs" in meta) {
    return (meta.relatedSlugs ?? [])
      .map((slug) => PROJECTS.find((p) => p.slug === slug))
      .filter((p): p is Project => Boolean(p));
  }

  const escaped = skillName
    .toLowerCase()
    .replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const tokenRegex = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i");

  return PROJECTS.filter((p) =>
    p.techStack.some((tech) => tokenRegex.test(tech))
  ).slice(0, 3);
}

export function SkillsSection() {
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServer
  );

  const [activeCategoryId, setActiveCategoryId] = useState(
    SKILL_CATEGORIES[0].id
  );
  const activeCategory =
    SKILL_CATEGORIES.find((c) => c.id === activeCategoryId) ??
    SKILL_CATEGORIES[0];

  const [selectedSkill, setSelectedSkill] = useState<string>(
    SKILL_CATEGORIES[0].items[0]
  );
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const gridRef = useRef<HTMLDivElement | null>(null);
  const nodeRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [cursorNorm, setCursorNorm] = useState<{
    x: number;
    y: number;
    active: boolean;
  }>({ x: 0.5, y: 0.5, active: false });

  const currentSkill = activeCategory.items.includes(hoveredSkill ?? "")
    ? (hoveredSkill as string)
    : activeCategory.items.includes(selectedSkill)
      ? selectedSkill
      : activeCategory.items[0];

  const activeIdx = Math.max(0, activeCategory.items.indexOf(currentSkill));
  const relatedProjects = getRelatedProjects(currentSkill);
  const currentMeta = TECH_META[currentSkill] ?? {
    code: currentSkill.slice(0, 3).toUpperCase(),
    summary: `Used in ${activeCategory.title.toLowerCase()} workflows and prototypes.`,
  };

  const handleCategorySelect = (catId: string) => {
    const cat = SKILL_CATEGORIES.find((c) => c.id === catId);
    if (!cat) return;
    setActiveCategoryId(cat.id);
    setSelectedSkill(cat.items[0]);
    setHoveredSkill(null);
  };

  const handleGridMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer || prefersReducedMotion) return;
    const rect = gridRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    setCursorNorm({
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      active: true,
    });
  };

  const handleGridMouseLeave = () => {
    setCursorNorm({ x: 0.5, y: 0.5, active: false });
    setHoveredSkill(null);
  };

  const activeCatNumber =
    SKILL_CATEGORIES.findIndex((c) => c.id === activeCategory.id) + 1;

  // Deterministic blueprint coordinates for SVG connecting lines inside the center grid
  const cols = activeCategory.items.length <= 4 ? 2 : 3;

  return (
    <section
      id="skills"
      className="relative overflow-hidden border-b border-white/8 bg-[#07090d] py-20"
    >
      {/* Blueprint Fine Technical Grid & Subtle Coordinate Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(56,189,248,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(56,189,248,0.045) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_55%_45%,rgba(56,189,248,0.08),rgba(255,59,69,0.03)_50%,transparent_75%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="04"
          eyebrow="Technical Skills Atlas"
          title="Technologies I Work With & Explore"
          description="Organized across languages, web engineering, backend APIs, authentication, AI systems, and creative automation tooling."
        />

        {/* Blueprint Command Header Strip */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border border-sky-500/20 bg-[#0a0e14]/90 px-4 py-2 font-mono text-[10px] tracking-wider text-zinc-400">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-sky-300">
              <Cpu className="h-3.5 w-3.5" aria-hidden="true" />
              <span>ATLAS // SEC-04</span>
            </span>
            <span className="hidden text-zinc-600 sm:inline">|</span>
            <span className="hidden sm:inline">
              SECTOR {String(activeCatNumber).padStart(2, "0")} ·{" "}
              {activeCategory.title.toUpperCase()}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span>{activeCategory.items.length} NODES</span>
            <span className="text-[#FF3B45]">
              NODE {String(activeIdx + 1).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Three-Part Atlas Composition */}
        <div className="grid overflow-hidden border border-sky-500/20 bg-[#090d12]/90 lg:grid-cols-12">
          {/* LEFT — Category Navigation Rail */}
          <div className="min-w-0 border-b border-sky-500/15 bg-[#080b10] p-3 lg:col-span-3 lg:border-b-0 lg:border-r lg:p-4">
            <div className="mb-3 hidden items-center justify-between font-mono text-[10px] uppercase tracking-widest text-zinc-500 lg:flex">
              <span>Categories</span>
              <span>06</span>
            </div>

            <div
              role="tablist"
              aria-label="Skill Categories"
              className="flex gap-2 overflow-x-auto pb-1 lg:flex-col lg:gap-1.5 lg:overflow-visible lg:pb-0"
            >
              {SKILL_CATEGORIES.map((category, idx) => {
                const isCatActive = category.id === activeCategory.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isCatActive}
                    onClick={() => handleCategorySelect(category.id)}
                    className={cn(
                      "relative flex shrink-0 items-center justify-between gap-2 border px-3 py-2 text-left transition-colors lg:w-full lg:px-3.5 lg:py-2.5",
                      isCatActive
                        ? "border-sky-400/50 bg-sky-500/10 text-white"
                        : "border-white/8 bg-transparent text-zinc-400 hover:border-sky-500/30 hover:text-zinc-200"
                    )}
                  >
                    {isCatActive && !prefersReducedMotion ? (
                      <motion.span
                        layoutId="skills-rail-indicator"
                        transition={{
                          type: "spring",
                          stiffness: 360,
                          damping: 30,
                        }}
                        className="absolute inset-y-0 left-0 w-0.5 bg-sky-400"
                      />
                    ) : isCatActive ? (
                      <span className="absolute inset-y-0 left-0 w-0.5 bg-sky-400" />
                    ) : null}

                    <div className="min-w-0">
                      <span className="block font-mono text-[9px] text-sky-400/80">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="block whitespace-nowrap text-xs font-medium lg:whitespace-normal">
                        {category.title}
                      </span>
                    </div>

                    <span
                      className={cn(
                        "font-mono text-[10px]",
                        isCatActive ? "text-sky-300" : "text-zinc-600"
                      )}
                    >
                      {String(category.items.length).padStart(2, "0")}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CENTER — Technology Constellation / Blueprint Grid */}
          <div
            ref={gridRef}
            onMouseMove={handleGridMouseMove}
            onMouseLeave={handleGridMouseLeave}
            className="relative flex min-h-[340px] min-w-0 flex-col justify-between border-b border-sky-500/15 p-5 sm:p-6 lg:col-span-5 lg:min-h-[430px] lg:border-b-0 lg:border-r"
          >
            {/* Corner Coordinate Ticks */}
            <div className="flex items-center justify-between font-mono text-[10px] text-zinc-500">
              <span>CONSTELLATION MAP</span>
              <span className="text-sky-300/80">
                {isFinePointer ? "HOVER OR CLICK NODE" : "TAP NODE TO INSPECT"}
              </span>
            </div>

            {/* Constellation Area with Animated Connecting Lines */}
            <div className="relative my-5">
              {/* Subtle SVG connecting lines between adjacent constellation nodes */}
              <svg
                aria-hidden="true"
                viewBox="0 0 100 100"
                preserveAspectRatio="none"
                className="pointer-events-none absolute inset-0 h-full w-full"
              >
                {activeCategory.items.map((_, idx) => {
                  const rows = Math.ceil(activeCategory.items.length / cols);
                  const r1 = Math.floor(idx / cols);
                  const c1 = idx % cols;
                  const x1 = ((c1 + 0.5) / cols) * 100;
                  const y1 = ((r1 + 0.5) / Math.max(rows, 1)) * 100;

                  const lines: React.ReactNode[] = [];
                  // Connect horizontally to next node in row
                  if (c1 + 1 < cols && idx + 1 < activeCategory.items.length) {
                    const x2 = ((c1 + 1.5) / cols) * 100;
                    const isHot = idx === activeIdx || idx + 1 === activeIdx;
                    lines.push(
                      <line
                        key={`h-${idx}`}
                        x1={x1}
                        y1={y1}
                        x2={x2}
                        y2={y1}
                        stroke={isHot ? "#38BDF8" : "rgba(56,189,248,0.16)"}
                        strokeWidth={isHot ? "0.7" : "0.35"}
                        strokeDasharray={isHot ? "none" : "1.5 1.5"}
                      />
                    );
                  }
                  // Connect vertically to node below
                  if (idx + cols < activeCategory.items.length) {
                    const r2 = r1 + 1;
                    const y2 = ((r2 + 0.5) / Math.max(rows, 1)) * 100;
                    const isHot =
                      idx === activeIdx || idx + cols === activeIdx;
                    lines.push(
                      <line
                        key={`v-${idx}`}
                        x1={x1}
                        y1={y1}
                        x2={x1}
                        y2={y2}
                        stroke={isHot ? "#FF3B45" : "rgba(56,189,248,0.14)"}
                        strokeWidth={isHot ? "0.7" : "0.35"}
                        strokeDasharray={isHot ? "none" : "1.5 1.5"}
                      />
                    );
                  }
                  return lines;
                })}
              </svg>

              {/* Technology Nodes Grid */}
              <div
                className={cn(
                  "relative z-10 grid gap-3.5",
                  activeCategory.items.length <= 4
                    ? "grid-cols-2"
                    : "grid-cols-2 sm:grid-cols-3"
                )}
              >
                {activeCategory.items.map((tech, idx) => {
                  const meta = TECH_META[tech];
                  const isActive = tech === currentSkill;

                  // Calculate restrained cursor proximity magnetic offset
                  const row = Math.floor(idx / cols);
                  const col = idx % cols;
                  const rows = Math.ceil(activeCategory.items.length / cols);
                  const nodeNormX = (col + 0.5) / cols;
                  const nodeNormY = (row + 0.5) / Math.max(rows, 1);
                  const dx = cursorNorm.x - nodeNormX;
                  const dy = cursorNorm.y - nodeNormY;
                  const dist = Math.hypot(dx, dy);
                  const pull =
                    cursorNorm.active &&
                    isFinePointer &&
                    !prefersReducedMotion &&
                    dist < 0.45
                      ? (1 - dist / 0.45) * 8
                      : 0;

                  return (
                    <motion.button
                      key={tech}
                      ref={(el) => {
                        nodeRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => setSelectedSkill(tech)}
                      onMouseEnter={() => setHoveredSkill(tech)}
                      onFocus={() => setSelectedSkill(tech)}
                      animate={{
                        x: pull ? dx * pull : 0,
                        y: pull ? dy * pull : 0,
                      }}
                      transition={{
                        type: "spring",
                        stiffness: 240,
                        damping: 20,
                      }}
                      className={cn(
                        "group relative flex flex-col items-start justify-between border p-3 text-left transition-colors duration-200",
                        isActive
                          ? "border-sky-400 bg-sky-500/12 shadow-[0_0_24px_-6px_rgba(56,189,248,0.45)]"
                          : "border-sky-500/18 bg-[#0b1017]/95 hover:border-sky-400/50 hover:bg-[#0f1620]"
                      )}
                    >
                      {/* Corner reticle dot when active */}
                      <span
                        aria-hidden="true"
                        className={cn(
                          "absolute right-2 top-2 h-1.5 w-1.5 rounded-full transition-colors",
                          isActive
                            ? "bg-[#FF3B45]"
                            : "bg-sky-500/30 group-hover:bg-sky-400"
                        )}
                      />

                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "flex h-7 w-7 items-center justify-center border font-mono text-[10px]",
                            isActive
                              ? "border-sky-400/60 bg-sky-400/15 text-sky-200"
                              : "border-white/12 bg-black/40 text-zinc-400 group-hover:text-sky-300"
                          )}
                        >
                          <TechIcon name={tech} className="h-3.5 w-3.5" />
                        </span>
                        <span className="font-mono text-[9px] tracking-wider text-zinc-500">
                          {meta?.code ?? tech.slice(0, 3).toUpperCase()}
                        </span>
                      </div>

                      <span
                        className={cn(
                          "mt-2.5 text-xs font-medium leading-snug",
                          isActive
                            ? "text-white"
                            : "text-zinc-300 group-hover:text-white"
                        )}
                      >
                        {tech}
                      </span>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            <div className="font-mono text-[10px] text-zinc-500">
              {activeCategory.description}
            </div>
          </div>

          {/* RIGHT — Technology Information Inspector */}
          <div className="flex min-w-0 flex-col justify-between bg-[#080b10] p-5 sm:p-6 lg:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSkill}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={prefersReducedMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-center justify-between font-mono text-[10px]">
                  <span className="text-sky-300">
                    NODE // {currentMeta.code}
                  </span>
                  <span className="border border-[#FF3B45]/40 bg-[#FF3B45]/10 px-2 py-0.5 text-red-200">
                    {activeCategory.title}
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-sky-400/40 bg-sky-500/10 text-sky-300">
                    <TechIcon name={currentSkill} className="h-5 w-5" />
                  </div>
                  <h3 className="text-xl font-semibold text-white">
                    {currentSkill}
                  </h3>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                  {currentMeta.summary}
                </p>

                {/* Related Portfolio Projects */}
                <div className="mt-6 border-t border-sky-500/15 pt-4">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">
                    Related Portfolio Projects
                  </p>

                  {relatedProjects.length > 0 ? (
                    <div className="mt-3 space-y-2">
                      {relatedProjects.map((project) => (
                        <Link
                          key={project.slug}
                          href={`/projects/${project.slug}`}
                          className="group flex items-center justify-between border border-white/10 bg-[#0c1118] px-3 py-2 text-xs transition-colors hover:border-sky-400/45 hover:bg-sky-500/8"
                        >
                          <div className="min-w-0">
                            <p className="font-medium text-white group-hover:text-sky-200">
                              {project.title}
                            </p>
                            <p className="truncate font-mono text-[10px] text-zinc-500">
                              {project.category}
                            </p>
                          </div>
                          <ArrowUpRight
                            className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-300"
                            aria-hidden="true"
                          />
                        </Link>
                      ))}
                    </div>
                  ) : (
                    <p className="mt-2.5 border border-white/8 bg-[#0c1118] px-3 py-2.5 font-mono text-[11px] text-zinc-400">
                      Applied across coursework, learning exercises, and
                      development workflows.
                    </p>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="mt-6 flex items-center justify-between border-t border-sky-500/15 pt-3 font-mono text-[10px] text-zinc-500">
              <span>INSPECTOR READY</span>
              <span className="text-sky-300/80">
                {String(activeIdx + 1).padStart(2, "0")} /{" "}
                {String(activeCategory.items.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
