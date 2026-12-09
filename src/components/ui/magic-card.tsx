"use client";

import { useRef, useSyncExternalStore } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { cn } from "@/lib/utils";

function subscribeFinePointer(cb: () => void) {
  const mq = window.matchMedia("(pointer: fine) and (hover: hover)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getFinePointerSnapshot() {
  return window.matchMedia("(pointer: fine) and (hover: hover)").matches;
}

function getFinePointerServer() {
  return false;
}

export function MagicCard({
  children,
  className,
  accentColor = "#FF3B45",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  accentColor?: string;
  delay?: number;
}) {
  const cardRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const isFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    getFinePointerSnapshot,
    getFinePointerServer
  );

  const mouseX = useMotionValue(-320);
  const mouseY = useMotionValue(-320);
  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 30 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 30 });

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const rotateX = useSpring(rawRotateX, { stiffness: 220, damping: 24 });
  const rotateY = useSpring(rawRotateY, { stiffness: 220, damping: 24 });

  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${smoothX}px ${smoothY}px, ${accentColor}28, rgba(255, 255, 255, 0.06) 42%, transparent 74%)`;
  const borderGlow = useMotionTemplate`radial-gradient(280px circle at ${smoothX}px ${smoothY}px, ${accentColor}88, rgba(255,255,255,0.22) 45%, transparent 72%)`;

  const canTilt = isFinePointer && !prefersReducedMotion;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!canTilt) return;
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = e.clientX - rect.left;
    const relY = e.clientY - rect.top;
    mouseX.set(relX);
    mouseY.set(relY);

    // Subtle 3D perspective tilt (±3.2 deg max)
    const nx = (relX / Math.max(rect.width, 1) - 0.5) * 2;
    const ny = (relY / Math.max(rect.height, 1) - 0.5) * 2;
    rawRotateY.set(nx * 3.2);
    rawRotateX.set(-ny * 3.2);
  };

  const handleMouseLeave = () => {
    mouseX.set(-320);
    mouseY.set(-320);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.44, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={canTilt ? { y: -4 } : undefined}
      whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
      style={{
        transformPerspective: 1100,
        rotateX: canTilt ? rotateX : 0,
        rotateY: canTilt ? rotateY : 0,
      }}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-white/12 bg-white/[0.035] p-6 backdrop-blur-xl shadow-[inset_0_1px_0_rgba(255,255,255,0.18),inset_0_-1px_0_rgba(255,255,255,0.04),0_16px_40px_rgba(0,0,0,0.5)] transition-colors duration-300 hover:border-white/25",
        className
      )}
    >
      {/* Restrained ambient accent glow behind card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full opacity-20 blur-3xl transition-opacity duration-500 group-hover:opacity-40"
        style={{ backgroundColor: accentColor }}
      />

      {/* Subtle dot-matrix texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)",
          backgroundSize: "20px 20px",
        }}
      />

      {/* Diagonal glass reflection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.06] via-transparent to-transparent"
      />

      {/* Cursor-following radial spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />

      {/* Animated cursor-following border light */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: borderGlow,
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          padding: "1px",
        }}
      />

      <div className="relative z-10 flex h-full flex-col justify-between">
        {children}
      </div>
    </motion.article>
  );
}
