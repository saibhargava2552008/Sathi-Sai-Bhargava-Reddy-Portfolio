# Sai Bhargava Reddy — Personal Developer Portfolio

Personal developer portfolio for **Sai Bhargava Reddy Sathi** — Computer Science and Engineering student at Aditya University (Surampalem, Andhra Pradesh, India), building AI-assisted systems, voice-first interfaces, automation workflows, and full-stack web applications.

## Tech Stack

- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **Language:** TypeScript
- **Styling:** Tailwind CSS 4
- **Animations:** Motion
- **Icons:** Lucide React & custom SVG brand icons
- **Deployment Target:** Vercel

## Key Features & Sections

- **Navigation:** Sticky header with live IST time indicator, mobile drawer, and `Cmd/Ctrl + K` quick-jump palette.
- **Hero Section:** Personal introduction, pointer-following ambient glow, moving text marquee, social links, and an interactive portrait frame with AI scan reveal toggle.
- **About & Pillars:** Overview of `BUILD`, `AUTOMATE`, and `INNOVATE` focus areas.
- **Featured Case Studies & Complete Project Showcase:** 14 projects organized across Voice & Conversational AI, AI & Automation, Full-Stack Applications, Games & Interactive Experiences, and Creative Web Experiments—each with a dedicated `/projects/[slug]` case study page.
- **Technical Skills, Achievements & Education:** Organized skill categories, hackathon/SIH milestones, and academic details.
- **Interactive Lab:** Showcases 3D browser games, creative web experiments, and an interactive voice state machine preview.
- **Contact & Footer:** Direct links to GitHub, LinkedIn, and Instagram.

## Project Structure

```text
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   ├── page.tsx
│   └── projects/[slug]/page.tsx
├── components/
│   ├── ui/
│   ├── AboutSection.tsx
│   ├── AchievementsSection.tsx
│   ├── AllProjectsSection.tsx
│   ├── BrandIcons.tsx
│   ├── ContactSection.tsx
│   ├── EducationSection.tsx
│   ├── FeaturedProjectsSection.tsx
│   ├── Footer.tsx
│   ├── HeroSection.tsx
│   ├── InteractiveLabSection.tsx
│   ├── Navbar.tsx
│   ├── SectionHeading.tsx
│   ├── SkillsSection.tsx
│   └── SocialIcons.tsx
├── data/
│   ├── achievements.ts
│   ├── profile.ts
│   ├── projects.ts
│   └── skills.ts
└── lib/
    └── utils.ts
```

## Run Locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm run start
```
