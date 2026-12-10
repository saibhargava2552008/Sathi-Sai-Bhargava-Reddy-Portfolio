"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import { watchVisibility } from "@/lib/visibility";

export interface TextParticleProps {
  text: string;
  fontSize?: number;
  fontFamily?: string;
  particleSize?: number;
  particleColor?: string;
  secondaryColor?: string;
  particleDensity?: number;
  backgroundColor?: string;
  className?: string;
}

interface TextDot {
  x: number;
  y: number;
  baseX: number;
  baseY: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  phase: number;
}

function subscribeMotion(callback: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getMotionServerSnapshot() {
  return false;
}

// Matches Tailwind's `sm` breakpoint, where the canvas replaces the solid text.
function subscribeWide(callback: () => void) {
  const mq = window.matchMedia("(min-width: 40rem)");
  mq.addEventListener("change", callback);
  return () => mq.removeEventListener("change", callback);
}

function getWideSnapshot() {
  return window.matchMedia("(min-width: 40rem)").matches;
}

export function TextParticle({
  text,
  fontSize,
  fontFamily,
  particleSize = 2,
  particleColor = "#FF3B45",
  secondaryColor = "#FFFFFF",
  particleDensity = 4,
  backgroundColor = "transparent",
  className,
}: TextParticleProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    getMotionSnapshot,
    getMotionServerSnapshot
  );

  const isWide = useSyncExternalStore(
    subscribeWide,
    getWideSnapshot,
    getMotionServerSnapshot
  );

  useEffect(() => {
    if (!isWide) return;
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId: number | null = null;
    let particles: TextDot[] = [];
    let cssWidth = 0;
    let cssHeight = 0;
    const mouse = { x: -9999, y: -9999, active: false };

    const getResponsiveFontSize = (w: number): number => {
      if (fontSize) return fontSize;
      if (w < 380) return 34;
      if (w < 540) return 40;
      if (w < 768) return 50;
      return 62;
    };

    const wrapLines = (
      measureCtx: CanvasRenderingContext2D,
      rawText: string,
      maxWidth: number
    ): string[] => {
      const words = rawText.split(" ");
      const lines: string[] = [];
      let current = "";

      for (const word of words) {
        const candidate = current ? `${current} ${word}` : word;
        if (measureCtx.measureText(candidate).width <= maxWidth || !current) {
          current = candidate;
        } else {
          lines.push(current);
          current = word;
        }
      }
      if (current) lines.push(current);
      return lines;
    };

    const buildParticles = () => {
      const rect = container.getBoundingClientRect();
      cssWidth = Math.max(Math.floor(rect.width), 240);
      const resolvedFontSize = getResponsiveFontSize(cssWidth);
      const resolvedFontFamily =
        fontFamily ||
        getComputedStyle(container).fontFamily ||
        "system-ui, -apple-system, sans-serif";

      const offscreen = document.createElement("canvas");
      const offCtx = offscreen.getContext("2d");
      if (!offCtx) return;

      const fontString = `700 ${resolvedFontSize}px ${resolvedFontFamily}`;
      offCtx.font = fontString;

      const lines = wrapLines(offCtx, text, cssWidth - 8);
      const lineHeight = Math.round(resolvedFontSize * 1.14);
      const topPad = 6;
      cssHeight = Math.max(lines.length * lineHeight + topPad * 2, resolvedFontSize + 16);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(cssWidth * dpr);
      canvas.height = Math.round(cssHeight * dpr);
      canvas.style.width = `${cssWidth}px`;
      canvas.style.height = `${cssHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      offscreen.width = cssWidth;
      offscreen.height = cssHeight;
      offCtx.clearRect(0, 0, cssWidth, cssHeight);
      offCtx.font = fontString;
      offCtx.fillStyle = "#ffffff";
      offCtx.textBaseline = "top";
      offCtx.textAlign = "left";

      lines.forEach((line, idx) => {
        offCtx.fillText(line, 0, topPad + idx * lineHeight);
      });

      const imageData = offCtx.getImageData(0, 0, cssWidth, cssHeight).data;
      const step = Math.max(2, Math.round(particleDensity));
      const nextParticles: TextDot[] = [];

      for (let y = 0; y < cssHeight; y += step) {
        for (let x = 0; x < cssWidth; x += step) {
          const alpha = imageData[(y * cssWidth + x) * 4 + 3];
          if (alpha > 110) {
            const useSecondary = secondaryColor && Math.random() < 0.28;
            nextParticles.push({
              x,
              y,
              baseX: x,
              baseY: y,
              vx: 0,
              vy: 0,
              size: particleSize * (0.85 + Math.random() * 0.3),
              color: useSecondary ? secondaryColor : particleColor,
              phase: Math.random() * Math.PI * 2,
            });
          }
        }
      }

      particles = nextParticles;
    };

    const drawStatic = () => {
      if (backgroundColor !== "transparent") {
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, cssWidth, cssHeight);
      } else {
        ctx.clearRect(0, 0, cssWidth, cssHeight);
      }
      for (const p of particles) {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.baseX, p.baseY, p.size * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const animate = (time: number) => {
      if (backgroundColor !== "transparent") {
        ctx.fillStyle = backgroundColor;
        ctx.fillRect(0, 0, cssWidth, cssHeight);
      } else {
        ctx.clearRect(0, 0, cssWidth, cssHeight);
      }

      const mouseRadius = 72;
      const t = time * 0.0022;

      for (const p of particles) {
        // Subtle organic drift around home coordinates so letters stay sharp
        const floatX = Math.sin(t + p.phase) * 0.55;
        const floatY = Math.cos(t * 0.9 + p.phase) * 0.55;

        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0.01 && dist < mouseRadius) {
            const force = (1 - dist / mouseRadius) * 6.5;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        // Spring back to origin
        p.vx += (p.baseX + floatX - p.x) * 0.085;
        p.vy += (p.baseY + floatY - p.y) * 0.085;
        p.vx *= 0.82;
        p.vy *= 0.82;

        p.x += p.vx;
        p.y += p.vy;

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 0.65, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(animate);
    };

    const handlePointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom
      ) {
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const rect = canvas.getBoundingClientRect();
      const touch = e.touches[0];
      if (
        touch.clientX >= rect.left &&
        touch.clientX <= rect.right &&
        touch.clientY >= rect.top &&
        touch.clientY <= rect.bottom
      ) {
        mouse.x = touch.clientX - rect.left;
        mouse.y = touch.clientY - rect.top;
        mouse.active = true;
      } else {
        mouse.active = false;
      }
    };

    const handlePointerLeave = () => {
      mouse.active = false;
    };

    let cancelled = false;
    let ready = false;
    let visible = false;
    const syncLoop = () => {
      const shouldRun = ready && visible && !reducedMotion;
      if (shouldRun && rafId === null) {
        rafId = window.requestAnimationFrame(animate);
      } else if (!shouldRun && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
    const stopWatching = watchVisibility(container, (next) => {
      visible = next;
      syncLoop();
    });

    const init = async () => {
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }
      if (cancelled) return;
      buildParticles();
      ready = true;
      drawStatic();
      syncLoop();
    };

    init();

    const resizeObserver = new ResizeObserver(() => {
      buildParticles();
      if (reducedMotion) {
        drawStatic();
      }
    });
    resizeObserver.observe(container);

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handlePointerLeave, { passive: true });
    document.addEventListener("mouseleave", handlePointerLeave, { passive: true });

    return () => {
      cancelled = true;
      stopWatching();
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handlePointerLeave);
      document.removeEventListener("mouseleave", handlePointerLeave);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
  }, [
    text,
    fontSize,
    fontFamily,
    particleSize,
    particleColor,
    secondaryColor,
    particleDensity,
    backgroundColor,
    reducedMotion,
    isWide,
  ]);

  return (
    <div ref={containerRef} className={cn("relative w-full", className)}>
      <span className="sr-only">{text}</span>
      {/* Readable solid typography on small mobile screens */}
      <span
        aria-hidden="true"
        className="block text-[34px] font-bold leading-[1.12] tracking-tight text-white sm:hidden"
      >
        {text}
      </span>
      {/* Interactive particle typography preserved on tablet/desktop */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="hidden sm:block"
      />
    </div>
  );
}
