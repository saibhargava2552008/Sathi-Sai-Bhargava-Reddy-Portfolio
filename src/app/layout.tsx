import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://saibhargavareddysathi.vercel.app"),
  title: "Sai Bhargava Reddy | AI Full-Stack Developer & Portfolio",
  description:
    "Personal developer portfolio of Sai Bhargava Reddy Sathi (Sai Bhargav Reddy / TechVibeBhargava) — AI Full-Stack Developer in India and B.Tech CSE student at Aditya University (Class of 2029), building voice AI, automation, and full-stack software projects.",
  authors: [
    {
      name: "Sai Bhargava Reddy Sathi",
      url: "https://saibhargavareddysathi.vercel.app/",
    },
  ],
  creator: "Sai Bhargava Reddy Sathi",
  keywords: [
    "Sai Bhargava Reddy Sathi",
    "Sai Bhargava Reddy",
    "Sai Bhargava Reddy Portfolio",
    "Sai Bhargav Reddy",
    "TechVibeBhargava",
    "TechVibe Bhargava",
    "AI Full-Stack Developer India",
    "Sai Bhargava Reddy AI Full-Stack Developer",
    "Sai Bhargava Reddy Aditya University",
    "Developer Portfolio",
    "Voice AI",
    "AI Full-Stack Developer",
    "Aditya University",
    "Next.js",
    "MCP",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "Sai Bhargava Reddy | AI Full-Stack Developer & Portfolio",
    description:
      "Personal developer portfolio of Sai Bhargava Reddy Sathi (TechVibeBhargava) — AI Full-Stack Developer in India & B.Tech CSE student at Aditya University.",
    url: "https://saibhargavareddysathi.vercel.app/",
    siteName: "Sai Bhargava Reddy Portfolio",
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Sai Bhargava Reddy | AI Full-Stack Developer & Portfolio",
    description:
      "Portfolio of Sai Bhargava Reddy Sathi (TechVibeBhargava) — AI Full-Stack Developer in India & B.Tech CSE student at Aditya University.",
  },
  verification: {
    google: "YibqdvE_H4IlyxVQzL6qgt2mqAbNVOFR6nbQ7oihi8o",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#09090b] text-zinc-100 selection:bg-sky-400/25 selection:text-sky-200">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
