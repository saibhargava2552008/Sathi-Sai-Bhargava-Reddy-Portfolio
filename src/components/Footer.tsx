import { PROFILE } from "@/data/profile";
import { SocialLinks } from "@/components/SocialIcons";

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-[#09090b] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="text-sm font-medium text-zinc-200">
            {PROFILE.fullName}
          </p>
          <p className="mt-1 font-mono text-xs text-zinc-500">
            {PROFILE.education.university} · {PROFILE.locationShort}
          </p>
        </div>

        <SocialLinks />
      </div>
    </footer>
  );
}
