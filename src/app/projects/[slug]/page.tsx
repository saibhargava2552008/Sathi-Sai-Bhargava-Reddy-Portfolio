import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, ExternalLink } from "lucide-react";
import { GitHubIcon } from "@/components/BrandIcons";
import { PROJECTS } from "@/data/projects";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Badge } from "@/components/ui/badge";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: `${project.title} — Sai Bhargava Reddy Portfolio`,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} — Sai Bhargava Reddy Portfolio`,
      description: project.summary,
      url: `https://saibhargavareddysathi.vercel.app/projects/${project.slug}`,
      type: "article",
    },
    twitter: {
      card: "summary",
      title: `${project.title} — Sai Bhargava Reddy Portfolio`,
      description: project.summary,
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);
  if (!project) notFound();

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://saibhargavareddysathi.vercel.app/",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Projects",
        item: "https://saibhargavareddysathi.vercel.app/#projects",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: project.title,
        item: `https://saibhargavareddysathi.vercel.app/projects/${project.slug}`,
      },
    ],
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#09090b] text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <Navbar />
      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-14 sm:px-6">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 font-mono text-xs text-zinc-400 transition hover:text-white"
        >
          <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Back to Projects</span>
        </Link>

        <header className="mt-8 border-b border-white/10 pb-8">
          <div className="mb-4 flex flex-wrap items-center gap-2.5">
            <Badge variant="accent">{project.category}</Badge>
            <Badge variant="outline" className="font-mono">
              {project.status}
            </Badge>
            {project.contextBadge ? (
              <Badge variant="emerald">{project.contextBadge}</Badge>
            ) : null}
          </div>

          <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg text-zinc-300">{project.tagline}</p>
          <p className="mt-5 text-sm leading-relaxed text-zinc-400 sm:text-base">
            {project.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition hover:bg-white/[0.08]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>View Source on GitHub</span>
              </a>
            ) : null}
            {project.secondaryGithubUrl ? (
              <a
                href={project.secondaryGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-white transition hover:bg-white/[0.08]"
              >
                <GitHubIcon className="h-4 w-4" />
                <span>{project.secondaryGithubLabel ?? "Demo Repository"}</span>
              </a>
            ) : null}
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-sky-400/15 border border-sky-400/30 px-4 py-2 text-xs font-medium text-sky-200 transition hover:bg-sky-400/25"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open Live Demo</span>
              </a>
            ) : null}
          </div>
        </header>

        <section className="mt-10 space-y-10">
          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-sky-300">
              Architecture & Key Components
            </h2>
            <ul className="mt-4 space-y-3">
              {project.architectureNotes.map((note, idx) => (
                <li
                  key={idx}
                  className="rounded-xl border border-white/8 bg-[#111114] p-4 text-sm leading-relaxed text-zinc-300"
                >
                  {note}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-emerald-400/20 bg-emerald-400/[0.03] p-5">
              <div className="flex items-center gap-2 text-sm font-semibold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                <span>Implemented / Verified</span>
              </div>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-zinc-300">
                {project.implementationVsScope.implemented.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>

            {project.implementationVsScope.plannedOrExperimental ? (
              <div className="rounded-xl border border-amber-400/20 bg-amber-400/[0.03] p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-amber-300">
                  <Clock className="h-4 w-4" aria-hidden="true" />
                  <span>Scope, Limitations & Planned Work</span>
                </div>
                <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-zinc-300">
                  {project.implementationVsScope.plannedOrExperimental.map(
                    (item, idx) => (
                      <li key={idx}>• {item}</li>
                    )
                  )}
                </ul>
              </div>
            ) : null}
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-sky-300">
              Technologies & Tools
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-white/[0.04] px-3 py-1.5 font-mono text-xs text-zinc-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
