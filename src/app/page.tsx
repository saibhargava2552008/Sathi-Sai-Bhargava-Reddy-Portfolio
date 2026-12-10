import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { FeaturedProjectsSection } from "@/components/FeaturedProjectsSection";
import { AllProjectsSection } from "@/components/AllProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { EducationSection } from "@/components/EducationSection";
import { Footer } from "@/components/Footer";

const PERSON_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Sai Bhargava Reddy",
  alternateName: [
    "Sai Bhargava Reddy Sathi",
    "Sai Bhargav Reddy",
    "TechVibeBhargava",
    "TechVibe Bhargava",
  ],
  jobTitle: "AI Full-Stack Developer",
  url: "https://saibhargavareddysathi.vercel.app/",
  affiliation: {
    "@type": "CollegeOrUniversity",
    name: "Aditya University",
    sameAs: "https://maps.app.goo.gl/hQJXvREC43gSg7UK9",
  },
  sameAs: [
    "https://github.com/saibhargava2552008",
    "https://www.linkedin.com/in/sai-bhargava-reddy-95135b372/",
    "https://www.instagram.com/techvibebhargava/",
    "https://www.youtube.com/@techvibebhargava",
  ],
};

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#09090b] text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
      />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <FeaturedProjectsSection />
        <AllProjectsSection />
        <SkillsSection />
        <AchievementsSection />
        <EducationSection />
      </main>
      <Footer />
    </div>
  );
}
