"use client";

import { useId } from "react";
import { motion } from "motion/react";

export interface LiquidColors {
  color1: string;
  color2: string;
  color3: string;
  color4: string;
  color5: string;
  color6: string;
  color7: string;
  color8: string;
  color9: string;
  color10: string;
  color11: string;
  color12: string;
  color13: string;
  color14: string;
  color15: string;
  color16: string;
  color17: string;
}

export const CRIMSON_LIQUID_COLORS: LiquidColors = {
  color1: "#09090B",
  color2: "#FF3B45",
  color3: "#B91C1C",
  color4: "#18181B",
  color5: "#7F1D1D",
  color6: "#EF4444",
  color7: "#450A0A",
  color8: "#DC2626",
  color9: "#991B1B",
  color10: "#FF6B73",
  color11: "#09090B",
  color12: "#F87171",
  color13: "#7F1D1D",
  color14: "#FF3B45",
  color15: "#1C0709",
  color16: "#DC2626",
  color17: "#3F0D12",
};

interface LiquidProps {
  isHovered: boolean;
  colors?: LiquidColors;
}

export function Liquid({
  isHovered,
  colors = CRIMSON_LIQUID_COLORS,
}: LiquidProps) {
  const uid = useId();
  const gradA = `crimson-liq-a-${uid}`;
  const gradB = `crimson-liq-b-${uid}`;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]"
    >
      {/* Base dark-crimson liquid wash */}
      <motion.div
        initial={false}
        animate={{
          opacity: isHovered ? 1 : 0,
          scale: isHovered ? 1.05 : 0.92,
        }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle at 25% 30%, ${colors.color2}55, transparent 58%), radial-gradient(circle at 80% 75%, ${colors.color3}77, ${colors.color1} 72%)`,
        }}
      />

      {/* Flowing liquid layer 1 */}
      <motion.svg
        viewBox="0 0 240 80"
        preserveAspectRatio="none"
        className="absolute -inset-2 h-[calc(100%+16px)] w-[calc(100%+16px)]"
        initial={false}
        animate={{
          opacity: isHovered ? 0.92 : 0,
          x: isHovered ? [0, 14, -10, 0] : 0,
          y: isHovered ? [0, -6, 5, 0] : 0,
          scale: isHovered ? [1.02, 1.12, 1.05, 1.02] : 0.95,
        }}
        transition={{
          opacity: { duration: 0.28, ease: "easeOut" },
          x: { duration: 3.2, repeat: Infinity, ease: "easeInOut" },
          y: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
          scale: { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
        }}
      >
        <defs>
          <radialGradient id={gradA} cx="35%" cy="40%" r="65%">
            <stop offset="0%" stopColor={colors.color10} stopOpacity="0.9" />
            <stop offset="45%" stopColor={colors.color2} stopOpacity="0.72" />
            <stop offset="85%" stopColor={colors.color5} stopOpacity="0.45" />
            <stop offset="100%" stopColor={colors.color1} stopOpacity="0" />
          </radialGradient>
          <radialGradient id={gradB} cx="72%" cy="62%" r="60%">
            <stop offset="0%" stopColor={colors.color6} stopOpacity="0.85" />
            <stop offset="55%" stopColor={colors.color9} stopOpacity="0.6" />
            <stop offset="100%" stopColor={colors.color4} stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx="74" cy="36" rx="88" ry="44" fill={`url(#${gradA})`} />
        <ellipse cx="170" cy="50" rx="84" ry="42" fill={`url(#${gradB})`} />
      </motion.svg>

      {/* Subtle specular liquid highlight sweep */}
      <motion.div
        initial={false}
        animate={{
          opacity: isHovered ? [0, 0.5, 0.22] : 0,
          x: isHovered ? ["-110%", "125%"] : "-110%",
        }}
        transition={{
          opacity: { duration: 0.35 },
          x: { duration: 1.5, repeat: Infinity, repeatDelay: 0.4, ease: "easeInOut" },
        }}
        className="absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent"
      />
    </div>
  );
}
