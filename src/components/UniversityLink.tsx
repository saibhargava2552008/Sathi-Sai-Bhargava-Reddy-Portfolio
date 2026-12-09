import { PROFILE } from "@/data/profile";
import { cn } from "@/lib/utils";

export function UniversityLink({ className }: { className?: string }) {
  return (
    <a
      href={PROFILE.education.universityUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${PROFILE.education.university} on Google Maps (opens in a new tab)`}
      className={cn(
        "underline decoration-white/25 underline-offset-4 transition-colors duration-200 hover:text-sky-300 hover:decoration-sky-300/75 focus-visible:rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400",
        className
      )}
    >
      {PROFILE.education.university}
    </a>
  );
}
