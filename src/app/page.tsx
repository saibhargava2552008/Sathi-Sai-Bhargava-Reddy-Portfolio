import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { FeaturedProjectsSection } from "@/components/FeaturedProjectsSection";
import { AllProjectsSection } from "@/components/AllProjectsSection";
import { SkillsSection } from "@/components/SkillsSection";
import { AchievementsSection } from "@/components/AchievementsSection";
import { EducationSection } from "@/components/EducationSection";
import { Footer } from "@/components/Footer";

const SCHEMA_GRAPH = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://saibhargavareddysathi.vercel.app/#person",
      name: "Sai Bhargava Reddy Sathi",
      alternateName: [
        "Sai Bhargava Reddy",
        "Sai Bhargav Reddy",
        "TechVibeBhargava",
        "TechVibe Bhargava",
      ],
      jobTitle: "AI Full-Stack Developer",
      description:
        "AI Full-Stack Developer and AI & automation enthusiast pursuing B.Tech in Computer Science and Engineering at Aditya University (Class of 2029, CGPA 7.90).",
      url: "https://saibhargavareddysathi.vercel.app/",
      homeLocation: {
        "@type": "Place",
        name: "Surampalem, Andhra Pradesh, India",
      },
      affiliation: {
        "@type": "CollegeOrUniversity",
        name: "Aditya University",
        sameAs: "https://maps.app.goo.gl/hQJXvREC43gSg7UK9",
      },
      knowsAbout: [
        "AI Full-Stack Development",
        "Artificial Intelligence",
        "AI Agents",
        "Voice AI",
        "Model Context Protocol (MCP)",
        "Next.js",
        "React",
        "TypeScript",
        "Python",
        "Node.js",
      ],
      sameAs: [
        "https://github.com/saibhargava2552008",
        "https://www.linkedin.com/in/sathi-sai-bhargava-reddy-95135b372/",
        "https://www.instagram.com/techvibebhargava/",
        "https://www.youtube.com/@techvibebhargava",
        "https://www.instagram.com/bhargavas_automation/",
        "https://www.youtube.com/@bhargavasautomation",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://saibhargavareddysathi.vercel.app/#website",
      name: "Sai Bhargava Reddy Portfolio",
      alternateName: "Sai Bhargava Reddy Sathi Portfolio",
      url: "https://saibhargavareddysathi.vercel.app/",
      inLanguage: "en-IN",
      publisher: {
        "@id": "https://saibhargavareddysathi.vercel.app/#person",
      },
    },
  ],
};

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#09090b] text-zinc-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SCHEMA_GRAPH) }}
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
