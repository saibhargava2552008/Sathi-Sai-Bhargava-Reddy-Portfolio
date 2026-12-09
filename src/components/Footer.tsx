"use client";

import { useRef, useState } from "react";
import { Playfair_Display } from "next/font/google";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { PROFILE } from "@/data/profile";
import { SocialLinks } from "@/components/SocialIcons";

const footerSerif = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["italic", "normal"],
});

const TAGLINE = "Let's connect, let's build";

function InteractiveFooterName() {
  const prefersReducedMotion = useReducedMotion();
  const nameRef = useRef<HTMLParagraphElement | null>(null);
  const [active, setActive] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const spotX = useMotionValue(50);

  const springX = useSpring(rawX, { stiffness: 240, damping: 20 });
  const springY = useSpring(rawY, { stiffness: 240, damping: 20 });
  const smoothSpotX = useSpring(spotX, { stiffness: 280, damping: 28 });

  const textShimmer = useMotionTemplate`radial-gradient(90px circle at ${smoothSpotX}% 50%, #ffffff 0%, #FF3B45 38%, #e4e4e7 85%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLParagraphElement>) => {
    if (prefersReducedMotion) return;
    const rect = nameRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    const nx = (relX / rect.width - 0.5) * 2;
    const ny = (relY / rect.height - 0.5) * 2;
    rawX.set(nx * 5);
    rawY.set(ny * 2.5);
    spotX.set((relX / rect.width) * 100);
  };

  const handleMouseLeave = () => {
    setActive(false);
    rawX.set(0);
    rawY.set(0);
    spotX.set(50);
  };

  return (
    <motion.p
      ref={nameRef}
      onMouseEnter={() => setActive(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        prefersReducedMotion
          ? undefined
          : {
              x: springX,
              y: springY,
              backgroundImage: active ? textShimmer : "none",
              WebkitBackgroundClip: active ? "text" : "border-box",
              color: active ? "transparent" : "#e4e4e7",
            }
      }
      className="inline-block cursor-default select-none text-sm font-medium tracking-wide text-zinc-200 transition-[letter-spacing] duration-300 hover:tracking-wider"
    >
      {PROFILE.fullName}
    </motion.p>
  );
}

function InteractiveFooterTagline() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLParagraphElement | null>(null);
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 320, damping: 28 });
  const smoothY = useSpring(mouseY, { stiffness: 320, damping: 28 });

  const cursorGlow = useMotionTemplate`radial-gradient(110px circle at ${smoothX}px ${smoothY}px, rgba(255, 59, 69, 0.32), rgba(56, 189, 248, 0.16) 45%, transparent 80%)`;

  const handleMouseMove = (e: React.MouseEvent<HTMLParagraphElement>) => {
    if (prefersReducedMotion) return;
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <p
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setHoveredIdx(null)}
      className={`${footerSerif.className} relative mt-1.5 inline-block cursor-default select-none text-lg italic tracking-wide text-zinc-300 sm:text-xl`}
    >
      {/* Subtle cursor-following glow behind the tagline */}
      {!prefersReducedMotion && hoveredIdx !== null ? (
        <motion.span
          aria-hidden="true"
          style={{ background: cursorGlow }}
          className="pointer-events-none absolute -inset-x-3 -inset-y-1 rounded-lg opacity-90 blur-sm"
        />
      ) : null}

      <span className="relative z-10 inline-flex flex-wrap">
        {TAGLINE.split("").map((char, idx) => {
          const dist =
            hoveredIdx === null ? 99 : Math.abs(idx - hoveredIdx);
          const isHot = dist === 0;
          const isNear = dist === 1 || dist === 2;

          return (
            <motion.span
              key={idx}
              onMouseEnter={() => setHoveredIdx(idx)}
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      y: isHot ? -3 : isNear ? -1.5 : 0,
                      color: isHot
                        ? "#FF3B45"
                        : isNear
                          ? "#38BDF8"
                          : "#d4d4d8",
                    }
              }
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              className="inline-block whitespace-pre"
            >
              {char}
            </motion.span>
          );
        })}
      </span>
    </p>
  );
}

export function Footer() {
  return (
    <footer
      id="contact"
      className="border-t border-white/8 bg-[#09090b] py-12"
    >
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6">
        <div className="flex shrink-0 flex-col items-start">
          <InteractiveFooterName />
          <InteractiveFooterTagline />
        </div>

        <SocialLinks expandOnHover className="sm:justify-end" />
      </div>
    </footer>
  );
}
