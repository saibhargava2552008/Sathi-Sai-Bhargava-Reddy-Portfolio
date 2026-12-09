"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";

export function BrandLogo() {
  const prefersReducedMotion = useReducedMotion();
  const logoRef = useRef<HTMLAnchorElement | null>(null);
  const [hovered, setHovered] = useState(false);

  const rawRotX = useMotionValue(0);
  const rawRotY = useMotionValue(0);
  const rotX = useSpring(rawRotX, { stiffness: 280, damping: 20 });
  const rotY = useSpring(rawRotY, { stiffness: 280, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (prefersReducedMotion) return;
    const rect = logoRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    rawRotY.set(nx * 10);
    rawRotX.set(-ny * 10);
  };

  const handleMouseLeave = () => {
    setHovered(false);
    rawRotX.set(0);
    rawRotY.set(0);
  };

  return (
    <Link
      ref={logoRef}
      href="/"
      aria-label="Sai Bhargava Reddy — Home"
      onMouseEnter={() => setHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative flex items-center gap-3 py-1 focus-visible:rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B45]"
    >
      {/* Interactive Geometric SB Monogram Emblem */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                transformPerspective: 500,
                rotateX: rotX,
                rotateY: rotY,
              }
        }
        whileTap={prefersReducedMotion ? undefined : { scale: 0.93 }}
        className="relative flex h-9 w-9 shrink-0 items-center justify-center"
      >
        {/* Ambient crimson halo on hover */}
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 rounded-full bg-[#FF3B45]/30 blur-md transition-opacity duration-300 ${
            hovered ? "opacity-100" : "opacity-0"
          }`}
        />

        <svg
          viewBox="0 0 40 40"
          className="relative h-9 w-9 overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sbrBorderGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF3B45" />
              <stop offset="55%" stopColor="rgba(255,255,255,0.45)" />
              <stop offset="100%" stopColor="#38BDF8" />
            </linearGradient>
            <linearGradient id="sbrStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#fca5a5" />
            </linearGradient>
          </defs>

          {/* Outer Octagonal Frame (rotates subtly on hover) */}
          <motion.polygon
            points="12,3 28,3 37,12 37,28 28,37 12,37 3,28 3,12"
            fill="rgba(12,12,18,0.85)"
            stroke="url(#sbrBorderGrad)"
            strokeWidth="1.25"
            animate={
              prefersReducedMotion
                ? undefined
                : { rotate: hovered ? 45 : 0, scale: hovered ? 1.04 : 1 }
            }
            transition={{ type: "spring", stiffness: 260, damping: 20 }}
            style={{ transformOrigin: "20px 20px" }}
          />

          {/* Inner Stylized Monogram: Interlocked S & B Architecture */}
          {/* S-curve */}
          <motion.path
            d="M 18 13.5 C 12.5 13.5 11.5 18 15 19.5 C 18.5 21 17.5 26.5 12 26.5"
            fill="none"
            stroke="url(#sbrStrokeGrad)"
            strokeWidth="2.1"
            strokeLinecap="round"
            animate={
              prefersReducedMotion
                ? undefined
                : { pathLength: hovered ? [0.6, 1] : 1 }
            }
            transition={{ duration: 0.45, ease: "easeOut" }}
          />
          {/* B-spine + double arc */}
          <motion.path
            d="M 21 13.5 L 21 26.5 M 21 13.5 L 25 13.5 C 27.5 13.5 27.5 19.8 24.5 19.8 L 21 19.8 M 21 19.8 L 25.5 19.8 C 28.5 19.8 28.5 26.5 25 26.5 L 21 26.5"
            fill="none"
            stroke={hovered ? "#FF3B45" : "#e4e4e7"}
            strokeWidth="2.0"
            strokeLinecap="round"
            strokeLinejoin="round"
            transition={{ duration: 0.25 }}
          />

          {/* Precision Accent Node */}
          <motion.circle
            cx="29.5"
            cy="11"
            r="1.6"
            fill={hovered ? "#38BDF8" : "#FF3B45"}
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: hovered ? 1.4 : 1 }
            }
            transition={{ type: "spring", stiffness: 360, damping: 18 }}
          />
        </svg>
      </motion.div>

      {/* Editorial Wordmark */}
      <div className="flex flex-col leading-none">
        <span className="text-sm font-semibold tracking-tight text-white sm:hidden">
          Bhargava
        </span>
        <span className="hidden text-sm font-semibold tracking-tight text-white sm:inline">
          Sai Bhargava{" "}
          <span className="font-normal text-zinc-400 transition-colors duration-200 group-hover:text-[#FF3B45]">
            Reddy
          </span>
        </span>
        <span className="hidden font-mono text-[9px] tracking-[0.2em] text-zinc-500 transition-colors duration-200 group-hover:text-sky-300 sm:block">
          AI FULL-STACK
        </span>
      </div>
    </Link>
  );
}
