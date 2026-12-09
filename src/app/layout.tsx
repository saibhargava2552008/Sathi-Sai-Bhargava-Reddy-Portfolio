import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  title: "Sai Bhargava Reddy | Computer Science Student & AI Full-Stack Developer",
  description:
    "Personal developer portfolio of Sai Bhargava Reddy Sathi — B.Tech CSE student at Aditya University building voice-first AI systems, full-stack web apps, and automation workflows.",
  keywords: [
    "Sai Bhargava Reddy",
    "Sai Bhargava Reddy Sathi",
    "Developer Portfolio",
    "Voice AI",
    "AI Full-Stack Developer",
    "Aditya University",
    "Next.js",
    "MCP",
  ],
  openGraph: {
    title: "Sai Bhargava Reddy — Developer Portfolio",
    description:
      "Building intelligent experiences through code, AI, and automation.",
    type: "website",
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
      </body>
    </html>
  );
}
