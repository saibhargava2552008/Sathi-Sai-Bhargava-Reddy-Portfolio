import { ArrowUpRight } from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "@/components/BrandIcons";
import { PROFILE } from "@/data/profile";
import { SectionHeading } from "@/components/SectionHeading";

const PLATFORM_ICONS = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  instagram: InstagramIcon,
  youtube: YouTubeIcon,
} as const;

export function ContactSection() {
  return (
    <section id="contact" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          index="08"
          eyebrow="Contact"
          title="Let's Connect & Build Together"
          description="Open to collaborating on AI prototypes, voice interfaces, hackathons, and full-stack software projects."
        />

        <div className="grid gap-4 md:grid-cols-3">
          {PROFILE.socials.map((social) => {
            const Icon = PLATFORM_ICONS[social.platform];
            return (
              <a
                key={`${social.platform}-${social.handle}`}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-2xl border border-white/10 bg-[#111114] p-6 transition hover:border-sky-400/40 hover:bg-white/[0.04]"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-zinc-200 transition group-hover:border-sky-400/30 group-hover:text-sky-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {social.label}
                    </p>
                    <p className="mt-0.5 font-mono text-xs text-zinc-400">
                      {social.handle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 text-zinc-500 transition group-hover:text-sky-300"
                  aria-hidden="true"
                />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
