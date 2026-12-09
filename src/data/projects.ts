export type ProjectCategory =
  | "Voice & Conversational AI"
  | "AI & Automation"
  | "Full-Stack Applications"
  | "Games & Interactive Experiences"
  | "Creative Web Experiments";

export interface Project {
  slug: string;
  title: string;
  tagline: string;
  category: ProjectCategory;
  status: string;
  featured: boolean;
  labItem?: boolean;
  summary: string;
  description: string;
  architectureNotes: string[];
  implementationVsScope: {
    implemented: string[];
    plannedOrExperimental?: string[];
  };
  techStack: string[];
  githubUrl?: string;
  secondaryGithubUrl?: string;
  secondaryGithubLabel?: string;
  liveUrl?: string;
  contextBadge?: string;
  accentColor: string;
}

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "Voice & Conversational AI",
  "AI & Automation",
  "Full-Stack Applications",
  "Games & Interactive Experiences",
  "Creative Web Experiments",
];

export const PROJECTS: Project[] = [
  {
    slug: "voxora",
    title: "VOXORA",
    tagline: "Give Intelligence a Voice.",
    category: "Voice & Conversational AI",
    status: "Hackathon Concept · Round 1 Submitted",
    featured: true,
    contextBadge: "Build with Google Gemini Hackathon",
    summary:
      "A voice-first AI assistant concept exploring natural, real-time speech-to-speech conversations with Gemini Live, WebSockets, and tool calling.",
    description:
      "VOXORA is a hackathon project and architectural concept submitted to the Build with Google Gemini hackathon (Round 1 submission received for evaluation). It explores how low-latency audio streaming, turn-taking, and structured tool execution can make conversational AI feel immediate and natural.",
    architectureNotes: [
      "Designed around Google Gemini Live for native speech-to-speech interaction over WebSocket audio streams.",
      "Explores Voice Activity Detection (VAD), barge-in interruptions, and natural turn-taking.",
      "Incorporates structured JSON-schema tool calling and Retrieval-Augmented Generation (RAG) for grounded responses.",
      "Intended to support multilingual conversational flows.",
    ],
    implementationVsScope: {
      implemented: [
        "Core voice-first assistant architecture and system design submitted for Build with Google Gemini Round 1 evaluation.",
      ],
      plannedOrExperimental: [
        "Presented as a hackathon concept and architectural scope—not a completed production product.",
        "Full end-to-end multilingual turn-taking, production RAG indexing, and live tool orchestration remain part of the planned development roadmap.",
      ],
    },
    techStack: [
      "Google Gemini Live",
      "WebSockets",
      "Voice Activity Detection",
      "Tool Calling",
      "JSON Schemas",
      "RAG",
    ],
    accentColor: "#38bdf8",
  },
  {
    slug: "margaflow",
    title: "MargaFlow",
    tagline: "Voice-First Railway Journey Assistant",
    category: "Voice & Conversational AI",
    status: "Hackathon Prototype · Live Demo",
    featured: true,
    contextBadge: "Wispr Flow × Scaler India Runs on Voice 2026",
    summary:
      "A bilingual Telugu (te-IN) and Indian English (en-IN) voice-first railway companion that turns spoken intent into structured itineraries and last-mile directions.",
    description:
      "Built for the Wispr Flow × Scaler India Runs on Voice Hackathon 2026, MargaFlow helps everyday Indian Railways passengers plan journeys by speaking naturally in Telugu or English—without requiring external LLM API keys.",
    architectureNotes: [
      "Uses browser-native Web Speech Recognition and Speech Synthesis for Telugu (te-IN) and Indian English (en-IN).",
      "Deterministic rule-based journey engine in Python & FastAPI with station/city alias resolution (e.g., Vizag ↔ Visakhapatnam).",
      "Conversational state machine (listen → branch → confirm → train → guide → done) with ambiguity disambiguation and universal voice controls.",
      "Containerized with Docker and verified with a 45-test pytest suite.",
    ],
    implementationVsScope: {
      implemented: [
        "FastAPI backend with deterministic Telugu & English origin/destination extraction.",
        "Frontend voice-first interface deployed on Vercel with interactive microphone state feedback.",
        "Ambiguity clarification flows and illustrative demo train options with last-mile transit guidance.",
      ],
      plannedOrExperimental: [
        "Train schedules and fare options are clearly labeled illustrative demo data rather than live IRCTC bookings.",
      ],
    },
    techStack: [
      "Python",
      "FastAPI",
      "Pydantic",
      "Web Speech API",
      "Docker",
      "pytest",
    ],
    githubUrl: "https://github.com/saibhargava2552008/MargaFlow",
    liveUrl: "https://margaflow.vercel.app",
    accentColor: "#34d399",
  },
  {
    slug: "vaanix",
    title: "VaaniX & VaaniX-Demo",
    tagline: "Your Language. Your Voice. Your Access.",
    category: "Voice & Conversational AI",
    status: "Planning Docs + Android Prototype",
    featured: true,
    contextBadge: "AI for Bharat Concept",
    summary:
      "A multilingual voice accessibility initiative pairing a documented web/FastAPI plan (VaaniX) with an implemented Android Jetpack Compose prototype (VaaniX-Demo).",
    description:
      "VaaniX focuses on making voice interfaces accessible across Indian languages. The project spans two repositories with distinct scopes: VaaniX holds the planning and architecture documentation, while VaaniX-Demo implements a working zero-cost Android Jetpack Compose foundation.",
    architectureNotes: [
      "VaaniX (Planning): Documents a React/Vite/TypeScript + FastAPI architecture targeting Sarvam saaras:v4 (STT) and bulbul:v4-flash (TTS) under a strict ₹0 out-of-pocket rule.",
      "VaaniX-Demo (Implemented): Android Jetpack Compose (Kotlin) app supporting 12 major Indian languages + English (India) with an elderly-first high-contrast UI.",
      "Implements SpeechAudioCoordinator to prevent mic/TTS conflicts, Room local history, DataStore preferences, and Android Intent phone actions with inline confirmation cards.",
    ],
    implementationVsScope: {
      implemented: [
        "VaaniX-Demo: Jetpack Compose UI, 12-language Unicode/Romanized script detection, Android SpeechRecognizer & TTS coordination, Room DB, and unit/Robolectric JVM tests.",
        "Privacy-first Share-to-VaaniX message analyzer and confirmation-gated phone intents.",
      ],
      plannedOrExperimental: [
        "VaaniX main repository is planning and documentation only—no web/FastAPI application code or live Sarvam API calls have been executed yet.",
        "VaaniX-Demo currently runs on a zero-cost MockMultilingualAssistantProvider rather than a live cloud LLM.",
      ],
    },
    techStack: [
      "Kotlin",
      "Jetpack Compose",
      "Android SpeechRecognizer",
      "Room DB",
      "FastAPI (Planned)",
      "React / TypeScript (Planned)",
    ],
    githubUrl: "https://github.com/saibhargava2552008/VaaniX",
    secondaryGithubUrl: "https://github.com/saibhargava2552008/VaaniX-Demo",
    secondaryGithubLabel: "Demo Repo (Android)",
    accentColor: "#f59e0b",
  },
  {
    slug: "orderwise-ai",
    title: "OrderWise AI",
    tagline: "Group Meal Planning with OAuth 2.1, PKCE & MCP",
    category: "AI & Automation",
    status: "Working Prototype · Demo Data",
    featured: true,
    contextBadge: "Swiggy Builders Club",
    summary:
      "A group food-ordering planner featuring shared budgets, dietary constraints, Smart Basket combinations, and a real OAuth 2.1 + PKCE MCP verification flow.",
    description:
      "OrderWise AI helps students and groups coordinate meals around one shared budget and individual spending limits. Beyond the group basket planner, the project implements a full OAuth 2.1 + PKCE authorization flow integrated with the Model Context Protocol (MCP).",
    architectureNotes: [
      "TypeScript + Express backend with Helmet security headers, Zod schema validation, and MongoDB Atlas persistence.",
      "Implements OAuth 2.1 + PKCE (S256 code challenge) with session-bound state verification and server-side token storage.",
      "Verifies Swiggy MCP connectivity via a read-only get_addresses call before reporting a verified connection.",
    ],
    implementationVsScope: {
      implemented: [
        "Group ordering sessions, shared baskets, Smart Basket combination logic, and OAuth 2.1 + PKCE routes.",
        "Type-checked TypeScript build and Node built-in test suite.",
      ],
      plannedOrExperimental: [
        "Restaurants, dishes, and prices are demo data—the app does not place live food-delivery orders.",
      ],
    },
    techStack: [
      "TypeScript",
      "Node.js",
      "Express.js",
      "MongoDB Atlas",
      "OAuth 2.1 & PKCE",
      "MCP SDK",
      "Zod",
    ],
    githubUrl: "https://github.com/saibhargava2552008/OrderWiseAI",
    accentColor: "#fb7185",
  },
  {
    slug: "voiceguard",
    title: "VoiceGuard",
    tagline: "Voice Cloning & Suspicious Conversation Prototype",
    category: "AI & Automation",
    status: "Experimental Prototype",
    featured: true,
    contextBadge: "Audio & Risk Analysis",
    summary:
      "An experimental Python and Streamlit prototype that combines WavLM deepfake audio scoring, Whisper transcription, and heuristic scam-pattern checks.",
    description:
      "VoiceGuard explores how audio deepfake classification and transcript analysis can be combined into a single risk score for suspicious calls. Built as a learning and research prototype with a Streamlit interface.",
    architectureNotes: [
      "Loads a third-party Hugging Face audio classification model (DavidCombei/wavLM-base-Deepfake_V2) with PyTorch and Librosa.",
      "Transcribes audio with OpenAI Whisper and scans for heuristic risk signals such as money requests, urgency, OTP/password mentions, and impersonation.",
      "Combines AI voice probability and heuristic flags into a 0–100 LOW/MEDIUM/HIGH risk indicator.",
    ],
    implementationVsScope: {
      implemented: [
        "CLI and Streamlit prototype UI, audio preprocessing, Whisper transcription, and rule-based risk engine.",
      ],
      plannedOrExperimental: [
        "Experimental prototype only—not validated for production-grade deepfake detection accuracy or real-time call protection.",
        "Security note: loads a remote Hugging Face model using trust_remote_code=True, which is suitable only for controlled experimentation and not hardened production environments.",
      ],
    },
    techStack: [
      "Python",
      "PyTorch",
      "Transformers (WavLM)",
      "OpenAI Whisper",
      "Librosa",
      "Streamlit",
    ],
    githubUrl: "https://github.com/saibhargava2552008/VoiceGuard",
    accentColor: "#a78bfa",
  },
  {
    slug: "conquer-the-city",
    title: "Conquer The City",
    tagline: "3D Coastal Town Open-World Prototype",
    category: "Games & Interactive Experiences",
    status: "Playable Prototype · Live Demo",
    featured: true,
    labItem: true,
    contextBadge: "Three.js + TypeScript",
    summary:
      "A browser-based 3D coastal town exploration prototype featuring 7 districts, 428 AABB colliders, third-person orbit camera, and live telemetry HUD.",
    description:
      "Conquer The City ('Seaview Town') is a 3D browser world built with React, TypeScript, Vite, Three.js, and Firebase. It implements custom player kinematics, collision resolution, and district-based world rendering directly in WebGL.",
    architectureNotes: [
      "Custom ThirdPersonCamera with spherical orbit, scroll zoom, and wall line-of-sight occlusion raycasting.",
      "PlayerController with camera-relative WASD movement, sprint stamina, jump buffering, coyote time, and 8 skeletal animation clips.",
      "428 registered AABB static colliders across 7 coastal districts plus 6 recon mission checkpoints and a live FPS/draw-call HUD.",
    ],
    implementationVsScope: {
      implemented: [
        "Walkable 3D coastal town, character kinematics, collision system, checkpoints, and telemetry HUD deployed on Vercel.",
      ],
      plannedOrExperimental: [
        "Vehicles and city-wide pedestrians are currently decorative/market-only props; drivable vehicle physics and interactive NPCs are part of an ongoing overhaul.",
      ],
    },
    techStack: ["React", "TypeScript", "Vite", "Three.js", "Firebase"],
    githubUrl: "https://github.com/saibhargava2552008/ConquerTheCity",
    liveUrl: "https://conquer-the-city.vercel.app",
    accentColor: "#22d3ee",
  },
  {
    slug: "bhargavas-automation",
    title: "Bhargava's Automation",
    tagline: "AI-Driven Content Creation & Publishing Initiative",
    category: "AI & Automation",
    status: "Active Initiative · Staged",
    featured: false,
    summary:
      "An end-to-end automation initiative exploring daily short-form content production—from AI scripting and Gemini TTS to FFmpeg processing and scheduled publishing.",
    description:
      "Bhargava's Automation is my ongoing system-design initiative aimed at automating daily short-form video creation and publishing rather than running a manual editing workflow.",
    architectureNotes: [
      "Script generation explored with ChatGPT and structured prompting.",
      "Voiceover generation via Google AI Studio (Gemini Text-to-Speech) and video clip experimentation via Google Flow.",
      "Editing, captions, and media assembly combining Claude, FFmpeg, and agentic workflow tools (Hermes & Muse).",
    ],
    implementationVsScope: {
      implemented: [
        "Working media-processing components, Gemini TTS experimentation, and companion alignment/rendering tooling in Claude Content Workflow.",
      ],
      plannedOrExperimental: [
        "Full hands-off daily orchestration via Hermes/Muse, Google Flow generation, and automated Instagram publishing are experimental and in active iteration.",
      ],
    },
    techStack: [
      "Google AI Studio",
      "Gemini TTS",
      "Google Flow",
      "Claude",
      "FFmpeg",
      "Hermes",
      "Muse",
    ],
    accentColor: "#f97316",
  },
  {
    slug: "claude-content-workflow",
    title: "Claude Content Workflow",
    tagline: "Short-Form Video Alignment, QC & Rendering Toolkit",
    category: "AI & Automation",
    status: "Technical Toolkit",
    featured: false,
    summary:
      "A technical toolkit for short-form vertical video production combining CTC forced audio alignment, EBU R128 loudness QC, stock media search, and Remotion rendering.",
    description:
      "Built as a technical backbone for vertical video production, this toolkit handles script tokenization, speech-to-text forced alignment, automated quality control, and data-driven motion graphics.",
    architectureNotes: [
      "CTC forced alignment using wav2vec 2.0 / MMS acoustic models and a Viterbi decoder.",
      "Automated QC checking 1080×1920 resolution, 30fps, yuv420p, -14 LUFS loudness normalization, and black/frozen frames.",
      "Includes Openverse CC stock media discovery, 44 bundled CC0 audio tracks, and Remotion/React rendering templates.",
    ],
    implementationVsScope: {
      implemented: [
        "Script tokenizer, forced alignment engine, FFmpeg QC/normalization scripts, bundled SFX library, and Remotion rendering setup.",
      ],
    },
    techStack: [
      "Python",
      "wav2vec 2.0 / CTC",
      "FFmpeg",
      "Remotion",
      "React",
      "Openverse API",
    ],
    githubUrl: "https://github.com/saibhargava2552008/claude-content-workflow",
    accentColor: "#eab308",
  },
  {
    slug: "careerhub",
    title: "CareerHub",
    tagline: "Job Portal & Application Management Platform",
    category: "Full-Stack Applications",
    status: "Student Full-Stack Project",
    featured: false,
    summary:
      "A full-stack job portal where job seekers search and apply with resume links while recruiters publish listings and manage applicant statuses.",
    description:
      "CareerHub separates job-seeker and recruiter workflows behind JWT authentication. Built with a vanilla HTML/CSS/JavaScript frontend and a Node.js, Express, and MongoDB (Mongoose) backend.",
    architectureNotes: [
      "REST API with Express.js, Mongoose schemas, bcrypt password hashing, and JWT route protection.",
      "Recruiters can edit/delete only their own listings and update statuses (Applied, Shortlisted, Rejected, Selected).",
      "Blocks duplicate applications from the same candidate on a job.",
    ],
    implementationVsScope: {
      implemented: [
        "Complete authentication, job search/filtering, application submission, and recruiter management flows.",
      ],
    },
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "JWT & bcrypt",
    ],
    githubUrl: "https://github.com/saibhargava2552008/careerhub-job-portal",
    accentColor: "#60a5fa",
  },
  {
    slug: "au-permission-desk",
    title: "AU Permission Desk",
    tagline: "University Digital Permission & Pass Verification",
    category: "Full-Stack Applications",
    status: "Campus Utility Prototype",
    featured: false,
    summary:
      "A role-based campus permission app where students request leave/event passes, HODs approve or reject with reasons, and lecturers verify digital pass codes.",
    description:
      "Designed around Aditya University workflows, AU Permission Desk streamlines student permission requests across Student, Lecturer, HOD, and Deputy HOD roles.",
    architectureNotes: [
      "Node.js and Express server with lightweight JSON file persistence (data.json).",
      "Generates verifiable digital pass codes upon approval for quick lecturer checks.",
    ],
    implementationVsScope: {
      implemented: [
        "Role-based demo logins, student registration by roll number, approval/rejection workflow, and pass verification.",
      ],
      plannedOrExperimental: [
        "Uses local JSON storage for lightweight prototyping; migrating to MongoDB/Postgres is noted for wider campus deployment.",
      ],
    },
    techStack: ["Node.js", "Express.js", "HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/saibhargava2552008/AU-Permission-Desk",
    accentColor: "#c084fc",
  },
  {
    slug: "pulse-rush",
    title: "Pulse Rush",
    tagline: "3D Neon Obstacle-Racing Browser Game",
    category: "Games & Interactive Experiences",
    status: "Playable Prototype · Live Demo",
    featured: false,
    labItem: true,
    summary:
      "A futuristic 3D browser runner where players steer, jump, slide, and spend Pulse energy to dash straight through laser hazards.",
    description:
      "Pulse Rush is an early playable 3D obstacle-racing prototype built with React, TypeScript, Vite, and Three.js, featuring both keyboard controls and landscape mobile touch controls.",
    architectureNotes: [
      "Third-person Three.js runner with blocks, lasers, gates, sweepers, and track gaps.",
      "Pulse energy mechanic triggers a temporary speed boost to phase through laser barriers.",
      "Saves local best scores in the browser.",
    ],
    implementationVsScope: {
      implemented: [
        "Playable 3D track, difficulty settings, keyboard & mobile touch controls, and Vercel deployment.",
      ],
    },
    techStack: ["React", "TypeScript", "Vite", "Three.js"],
    githubUrl: "https://github.com/saibhargava2552008/pulse-rush",
    liveUrl: "https://pulse-rush-ten.vercel.app",
    accentColor: "#f43f5e",
  },
  {
    slug: "frontend-odyssey",
    title: "Frontend Odyssey",
    tagline: "Interactive Developer Story & Scroll Experience",
    category: "Creative Web Experiments",
    status: "Creative Web Experiment",
    featured: false,
    labItem: true,
    summary:
      "A 5-section scroll-driven narrative web experience tracing the developer journey from 'Hello World' to midnight debugging using GSAP ScrollTrigger.",
    description:
      "Frontend Odyssey turns a developer story into an interactive dark-themed scroll journey with GSAP parallax reveals, a 'Bug Fixer' interaction, and a focus-mode toggle.",
    architectureNotes: [
      "Built with semantic HTML, custom CSS, Vanilla JavaScript, and GSAP ScrollTrigger.",
    ],
    implementationVsScope: {
      implemented: [
        "All 5 narrative sections, interactive hover cards, focus-mode toggle, and responsive layout.",
      ],
    },
    techStack: ["HTML", "CSS", "JavaScript", "GSAP ScrollTrigger"],
    githubUrl: "https://github.com/saibhargava2552008/Bhargava-frontend-odyssey",
    accentColor: "#2dd4bf",
  },
  {
    slug: "hbd",
    title: "HBD",
    tagline: "Interactive Birthday Celebration Web Page",
    category: "Creative Web Experiments",
    status: "Creative Web Experiment",
    featured: false,
    labItem: true,
    summary:
      "A custom-crafted interactive birthday greeting web page built with HTML5, CSS3 animations, and Vanilla JavaScript.",
    description:
      "A lightweight creative web experiment built to celebrate a friend's birthday with custom CSS transitions and interactive JavaScript effects.",
    architectureNotes: ["Pure HTML5, CSS3, and Vanilla JavaScript."],
    implementationVsScope: {
      implemented: ["Complete interactive birthday page and animations."],
    },
    techStack: ["HTML5", "CSS3", "JavaScript"],
    githubUrl: "https://github.com/saibhargava2552008/HBD",
    accentColor: "#fbbf24",
  },
  {
    slug: "will-you-be-my-friend",
    title: "Will You Be My Friend",
    tagline: "Playful Multi-Step Interactive Web Card",
    category: "Creative Web Experiments",
    status: "Creative Web Experiment",
    featured: false,
    labItem: true,
    summary:
      "A playful Friendship Day interactive card featuring glassmorphism, floating hearts, a runaway 'No' button, and canvas-confetti celebrations.",
    description:
      "An interactive multi-step web card experiment using CSS glassmorphism and JavaScript DOM positioning to make the 'No' button dodge hovers and taps.",
    architectureNotes: [
      "HTML, CSS keyframe animations, Vanilla JavaScript, and canvas-confetti.",
    ],
    implementationVsScope: {
      implemented: [
        "Multi-step card flow, runaway button physics, and confetti celebration.",
      ],
    },
    techStack: ["HTML", "CSS", "JavaScript", "canvas-confetti"],
    githubUrl: "https://github.com/saibhargava2552008/Will-you-be-my-Frd",
    accentColor: "#ec4899",
  },
];

export const FEATURED_PROJECTS = PROJECTS.filter((p) => p.featured);
export const LAB_PROJECTS = PROJECTS.filter((p) => p.labItem);
