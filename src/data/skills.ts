export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core languages I use across coursework, scripts, and applications.",
    items: ["Python", "Java", "JavaScript", "TypeScript"],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    description: "Building responsive interfaces and interactive web experiences.",
    items: ["HTML", "CSS", "React", "Next.js", "Tailwind CSS"],
  },
  {
    id: "backend",
    title: "Backend Development",
    description: "Designing server routes, validation, and API-driven services.",
    items: ["Node.js", "Express.js", "REST APIs"],
  },
  {
    id: "databases-auth",
    title: "Databases & Authentication",
    description: "Data persistence and modern delegated authorization flows.",
    items: ["MongoDB", "MongoDB Atlas", "OAuth 2.1", "PKCE"],
  },
  {
    id: "ai-emerging",
    title: "AI & Emerging Technologies",
    description: "Exploring conversational voice systems, agents, and real-time protocols.",
    items: [
      "Generative AI",
      "Prompt Engineering",
      "AI Agents",
      "Google Gemini",
      "Gemini Live",
      "Text-to-Speech",
      "Retrieval-Augmented Generation (RAG)",
      "Model Context Protocol (MCP)",
      "WebSockets",
    ],
  },
  {
    id: "tools-platforms",
    title: "Tools & Platforms",
    description: "Development environments, AI studios, and media automation tooling.",
    items: [
      "Git & GitHub",
      "VS Code",
      "Kaggle",
      "Google AI Studio",
      "Google Flow",
      "Claude",
      "Hermes",
      "Muse",
      "FFmpeg",
      "CapCut",
    ],
  },
];
