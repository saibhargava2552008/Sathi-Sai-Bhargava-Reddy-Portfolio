"use client";

import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import {
  GitHubIcon,
  InstagramIcon,
  LinkedInIcon,
  YouTubeIcon,
} from "@/components/BrandIcons";
import { Liquid } from "@/components/ui/liquid-button";
import { PROFILE, type SocialLink } from "@/data/profile";
import { cn } from "@/lib/utils";

const GLASS_BUTTON_BASE =
  "relative inline-flex items-center gap-2 overflow-hidden rounded-lg border border-white/20 bg-white/[0.04] px-3 py-2 text-xs font-medium text-zinc-200 backdrop-blur-md shadow-[inset_0_1px_0_rgba(255,255,255,0.22),inset_0_-1px_0_rgba(255,59,69,0.16),0_4px_16px_rgba(0,0,0,0.45)] transition-colors";

function GlassHighlights() {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-br from-white/[0.14] via-transparent to-[#FF3B45]/[0.09]"
    />
  );
}

function PlatformIcon({
  platform,
  isAutomation,
}: {
  platform: SocialLink["platform"];
  isAutomation?: boolean;
}) {
  const iconClass = cn("h-4 w-4", isAutomation ? "text-[#FF3B45]" : "");
  switch (platform) {
    case "github":
      return <GitHubIcon className={iconClass} />;
    case "linkedin":
      return <LinkedInIcon className={iconClass} />;
    case "instagram":
      return <InstagramIcon className={iconClass} />;
    case "youtube":
      return <YouTubeIcon className={iconClass} />;
  }
}

function LiquidSocialButton({
  social,
  showLabels,
  expandOnHover,
}: {
  social: SocialLink;
  showLabels: boolean;
  expandOnHover: boolean;
}) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const isAutomation = social.group === "automation";
  const isExpanded = expandOnHover && (isHovered || isFocused);

  return (
    <motion.a
      href={social.href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor-label="OPEN"
      aria-label={`${social.label} (${social.handle})`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      className={cn(
        GLASS_BUTTON_BASE,
        isAutomation ? "border-[#FF3B45]/30" : "",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B45] hover:border-[#FF3B45]/60 hover:text-white hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.28),0_0_20px_rgba(255,59,69,0.28)]"
      )}
    >
      <GlassHighlights />
      <Liquid isHovered={isHovered} />
      <span className="relative z-10 inline-flex items-center">
        <PlatformIcon platform={social.platform} isAutomation={isAutomation} />
        {showLabels ? (
          <span className="ml-2">{social.label}</span>
        ) : expandOnHover ? (
          <motion.span
            initial={false}
            animate={{
              width: isExpanded ? "auto" : 0,
              opacity: isExpanded ? 1 : 0,
              marginLeft: isExpanded ? 8 : 0,
            }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.24, ease: [0.22, 1, 0.36, 1] }
            }
            className="inline-flex items-center gap-1.5 overflow-hidden whitespace-nowrap"
          >
            <span className="font-medium text-white">{social.label}</span>
            <span className="font-mono text-[10px] text-zinc-400">
              {social.handle}
            </span>
            <ArrowUpRight className="h-3 w-3 shrink-0 text-[#FF3B45]" aria-hidden="true" />
          </motion.span>
        ) : null}
      </span>
    </motion.a>
  );
}

export function SocialLinks({
  className,
  showLabels = false,
  expandOnHover = false,
}: {
  className?: string;
  showLabels?: boolean;
  expandOnHover?: boolean;
  liquidGithub?: boolean;
}) {
  return (
    <div className={cn("flex flex-wrap items-center gap-2.5", className)}>
      {PROFILE.socials.map((social) => (
        <LiquidSocialButton
          key={`${social.platform}-${social.handle}`}
          social={social}
          showLabels={showLabels}
          expandOnHover={expandOnHover}
        />
      ))}
    </div>
  );
}
