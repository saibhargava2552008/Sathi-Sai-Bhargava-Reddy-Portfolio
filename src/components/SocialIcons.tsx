import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
} from "@/components/BrandIcons";
import { PROFILE, type SocialLink } from "@/data/profile";
import { cn } from "@/lib/utils";

function PlatformIcon({ platform }: { platform: SocialLink["platform"] }) {
  switch (platform) {
    case "github":
      return <GitHubIcon className="h-4 w-4" />;
    case "linkedin":
      return <LinkedInIcon className="h-4 w-4" />;
    case "instagram":
      return <InstagramIcon className="h-4 w-4" />;
  }
}

export function SocialLinks({
  className,
  showLabels = false,
}: {
  className?: string;
  showLabels?: boolean;
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {PROFILE.socials.map((social) => (
        <a
          key={social.platform}
          href={social.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${social.label} (${social.handle})`}
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-sky-400/40 hover:bg-white/[0.07] hover:text-white"
        >
          <PlatformIcon platform={social.platform} />
          {showLabels ? <span>{social.label}</span> : null}
        </a>
      ))}
    </div>
  );
}
