import { Navbar } from "@/components/Navbar";
import { HeroCharacterCanvas } from "@/components/HeroCharacterCanvas";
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
    <div className="relative flex min-h-screen flex-col text-zinc-100">
      <HeroCharacterCanvas />
      <Navbar />
      <main className="relative z-10 flex-1">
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
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
