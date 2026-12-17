export interface SocialLink {
  label: string;
  handle: string;
  href: string;
  platform: "github" | "linkedin" | "instagram" | "youtube";
  group?: "personal" | "automation";
}

export interface Pillar {
  id: string;
  title: string;
  summary: string;
}

export const PROFILE = {
  fullName: "Sai Bhargava Reddy Sathi",
  displayName: "Sai Bhargava Reddy",
  shortName: "Bhargava",
  roleLine: "Computer Science Student | AI Full-Stack Developer",
  heroHeadline: "Hi, I'm Sai Bhargava Reddy.",
  heroSubheadline:
    "Building intelligent experiences through code, AI, and automation.",
  bio: "I am a Computer Science and Engineering student at Aditya University exploring how software engineering, voice-first AI, and intelligent automation can solve practical problems. I enjoy turning ideas into working prototypes—ranging from full-stack web apps and MCP integrations to multilingual voice assistants and 3D browser experiments.",
  education: {
    degree: "B.Tech — Computer Science and Engineering",
    university: "Aditya University",
    universityUrl: "https://maps.app.goo.gl/hQJXvREC43gSg7UK9",
    location: "Surampalem, Andhra Pradesh, India",
    expectedGraduation: "2029",
    cgpa: "7.90",
    semesterGpas: [
      { semester: "Semester 1", gpa: "8.40" },
      { semester: "Semester 2", gpa: "7.67" },
      { semester: "Semester 3", gpa: "7.63" },
    ],
  },
  locationShort: "Surampalem, AP, India",
  pillars: [
    {
      id: "build",
      title: "BUILD",
      summary:
        "I enjoy developing applications and turning ideas into working software.",
    },
    {
      id: "automate",
      title: "AUTOMATE",
      summary:
        "I explore AI agents and automation to make workflows smarter.",
    },
    {
      id: "innovate",
      title: "INNOVATE",
      summary:
        "I experiment with emerging technologies, voice interfaces, and interactive experiences.",
    },
  ] as Pillar[],
  socials: [
    {
      label: "GitHub",
      handle: "@saibhargava2552008",
      href: "https://github.com/saibhargava2552008",
      platform: "github",
      group: "personal",
    },
    {
      label: "LinkedIn",
      handle: "Sai Bhargava Reddy",
      href: "https://www.linkedin.com/in/sathi-sai-bhargava-reddy-95135b372/",
      platform: "linkedin",
      group: "personal",
    },
    {
      label: "Instagram",
      handle: "@techvibebhargava",
      href: "https://www.instagram.com/techvibebhargava/",
      platform: "instagram",
      group: "personal",
    },
    {
      label: "YouTube",
      handle: "@techvibebhargava",
      href: "https://www.youtube.com/@techvibebhargava",
      platform: "youtube",
      group: "personal",
    },
    {
      label: "Automation Instagram",
      handle: "@bhargavas_automation",
      href: "https://www.instagram.com/bhargavas_automation/",
      platform: "instagram",
      group: "automation",
    },
    {
      label: "Automation YouTube",
      handle: "@bhargavasautomation",
      href: "https://www.youtube.com/@bhargavasautomation",
      platform: "youtube",
      group: "automation",
    },
  ] as SocialLink[],
} as const;
