import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { FeaturedProjectsSection } from "@/components/FeaturedProjectsSection";
import { AllProjectsSection } from "@/components/AllProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { EducationSection } from "@/components/EducationSection";
import { InteractiveLabSection } from "@/components/InteractiveLabSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#09090b] text-zinc-100">
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <FeaturedProjectsSection />
        <AllProjectsSection />
        <SkillsSection />
        <AchievementsSection />
        <EducationSection />
        <InteractiveLabSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
