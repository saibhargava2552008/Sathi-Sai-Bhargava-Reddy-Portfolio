"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

function subscribePointerCapability(callback: () => void) {
  const fineQuery = window.matchMedia("(pointer: fine) and (hover: hover)");
  const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  fineQuery.addEventListener("change", callback);
  motionQuery.addEventListener("change", callback);
  return () => {
    fineQuery.removeEventListener("change", callback);
    motionQuery.removeEventListener("change", callback);
  };
}

function getPointerCapabilitySnapshot() {
  return (
    window.matchMedia("(pointer: fine) and (hover: hover)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

function getPointerCapabilityServerSnapshot() {
  return false;
}

export function HeroCursor({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const enabled = useSyncExternalStore(
    subscribePointerCapability,
    getPointerCapabilitySnapshot,
    getPointerCapabilityServerSnapshot
  );

  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);

  const pointerX = useMotionValue(-100);
  const pointerY = useMotionValue(-100);

  // Tight inner dot + smooth delayed outer ring
  const dotX = useSpring(pointerX, { stiffness: 1200, damping: 45, mass: 0.15 });
  const dotY = useSpring(pointerY, { stiffness: 1200, damping: 45, mass: 0.15 });
  const ringX = useSpring(pointerX, { stiffness: 220, damping: 24, mass: 0.5 });
  const ringY = useSpring(pointerY, { stiffness: 220, damping: 24, mass: 0.5 });

  useEffect(() => {
    if (!enabled) return;
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      pointerX.set(e.clientX);
      pointerY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = target?.closest<HTMLElement>("[data-cursor-label]");
      setCursorLabel(interactive?.dataset.cursorLabel ?? null);
    };

    const handleMouseLeave = () => {
      setVisible(false);
      setCursorLabel(null);
    };

    container.addEventListener("mousemove", handleMouseMove, { passive: true });
    container.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      container.removeEventListener("mousemove", handleMouseMove);
      container.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled, containerRef, pointerX, pointerY]);

  if (!enabled) return null;

  const isExpanded = Boolean(cursorLabel);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
    >
      {/* Smooth delayed outer crimson ring */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          width: isExpanded ? 64 : 34,
          height: isExpanded ? 64 : 34,
          marginLeft: isExpanded ? -32 : -17,
          marginTop: isExpanded ? -32 : -17,
          backgroundColor: isExpanded
            ? "rgba(15, 15, 20, 0.85)"
            : "rgba(220, 38, 38, 0.02)",
          borderColor: isExpanded
            ? "rgba(239, 68, 68, 0.85)"
            : "rgba(239, 68, 68, 0.55)",
        }}
        transition={{
          opacity: { duration: 0.18 },
          width: { type: "spring", stiffness: 320, damping: 26 },
          height: { type: "spring", stiffness: 320, damping: 26 },
          marginLeft: { type: "spring", stiffness: 320, damping: 26 },
          marginTop: { type: "spring", stiffness: 320, damping: 26 },
        }}
        className="fixed left-0 top-0 flex items-center justify-center rounded-full border backdrop-blur-[1px]"
      >
        {cursorLabel ? (
          <span className="font-mono text-[9px] font-semibold tracking-widest text-red-100">
            {cursorLabel}
          </span>
        ) : null}
      </motion.div>

      {/* Glowing crimson center dot */}
      <motion.div
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible && !isExpanded ? 1 : 0,
          scale: visible && !isExpanded ? 1 : 0.4,
        }}
        transition={{ duration: 0.15 }}
        className="fixed left-0 top-0 -ml-1 -mt-1 h-2 w-2 rounded-full bg-red-500 shadow-[0_0_12px_rgba(239,68,68,0.95)]"
      />
    </div>
  );
}
