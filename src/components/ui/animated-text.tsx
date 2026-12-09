"use client";

import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

export interface AnimatedTextProps {
  text: string;
  className?: string;
  minWeight?: number;
  maxWeight?: number;
  duration?: number;
  delayMultiplier?: number;
}

export function AnimatedText({
  text,
  className,
  minWeight = 400,
  maxWeight = 850,
  duration = 1.5,
  delayMultiplier = 0.08,
}: AnimatedTextProps) {
  const words = text.split(" ");
  let globalCharIndex = 0;

  return (
    <span
      className={cn("inline", className)}
      style={
        {
          "--anim-min-w": minWeight,
          "--anim-max-w": maxWeight,
        } as CSSProperties
      }
    >
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, wordIdx) => {
          const chars = Array.from(word);
          return (
            <span key={`${word}-${wordIdx}`} className="inline-block whitespace-nowrap">
              {chars.map((char, charIdx) => {
                const index = globalCharIndex++;
                return (
                  <span
                    key={`${wordIdx}-${charIdx}`}
                    className="animated-text-char inline-block"
                    style={{
                      animationDuration: `${duration}s`,
                      animationDelay: `${(index * delayMultiplier).toFixed(2)}s`,
                    }}
                  >
                    {char}
                  </span>
                );
              })}
              {wordIdx < words.length - 1 ? (
                <span className="inline-block">&nbsp;</span>
              ) : null}
            </span>
          );
        })}
      </span>
    </span>
  );
}
