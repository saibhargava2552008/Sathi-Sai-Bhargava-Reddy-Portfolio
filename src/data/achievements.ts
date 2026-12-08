export interface Achievement {
  id: string;
  title: string;
  context: string;
  detail: string;
  year: string;
  tag: string;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "sih-internal",
    title: "Smart India Hackathon (SIH) — Internal Selection",
    context: "Team Leader",
    detail:
      "Cleared the internal selection round of Smart India Hackathon (SIH) while leading a student team.",
    year: "University Round",
    tag: "Leadership",
  },
  {
    id: "voxora-gemini",
    title: "Build with Google Gemini Hackathon",
    context: "VOXORA — Round 1 Submission",
    detail:
      "Submitted VOXORA, a voice-first AI assistant concept, to the Build with Google Gemini hackathon; Round 1 submission was received for evaluation.",
    year: "Hackathon",
    tag: "Voice AI",
  },
  {
    id: "margaflow-wispr",
    title: "Wispr Flow × Scaler India Runs on Voice Hackathon 2026",
    context: "MargaFlow Participant",
    detail:
      "Participated in the Wispr Flow × Scaler India Runs on Voice Hackathon 2026 by building MargaFlow, a bilingual Telugu and English railway journey assistant.",
    year: "2026",
    tag: "Voice AI",
  },
  {
    id: "hackathon-participation",
    title: "Hands-On Hackathon Experience",
    context: "2–3 Hackathons",
    detail:
      "Participated in approximately 2–3 hackathons, focusing on rapid prototyping, voice interfaces, and team-based problem solving.",
    year: "Ongoing",
    tag: "Prototyping",
  },
];
