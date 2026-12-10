"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { watchVisibility } from "@/lib/visibility";

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseVx: number;
  baseVy: number;
  radius: number;
  alpha: number;
  color: string;
  followsCursor: boolean;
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

export function HeroParticles({
  containerRef,
}: {
  containerRef: React.RefObject<HTMLElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    getMotionSnapshot,
    getMotionServerSnapshot
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isFinePointer = window.matchMedia(
      "(pointer: fine) and (hover: hover)"
    ).matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId: number | null = null;
    let particles: Particle[] = [];
    const pointer = { x: -9999, y: -9999, active: false };

    const createParticles = (w: number, h: number): Particle[] => {
      const area = w * h;
      const targetCount = isFinePointer
        ? Math.min(Math.max(Math.round(area / 16000), 50), 85)
        : Math.min(Math.max(Math.round(area / 14000), 26), 38);

      const list: Particle[] = [];
      for (let i = 0; i < targetCount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 0.16 + Math.random() * 0.34;
        const baseVx = Math.cos(angle) * speed;
        const baseVy = Math.sin(angle) * speed;

        // Color distribution: crimson, dim red, and a few faint white particles
        const roll = Math.random();
        let color = "220, 38, 38"; // crimson-red
        let alpha = 0.28 + Math.random() * 0.36;
        if (roll > 0.86) {
          color = "255, 255, 255"; // faint white
          alpha = 0.14 + Math.random() * 0.18;
        } else if (roll > 0.5) {
          color = "153, 27, 27"; // dim red
          alpha = 0.22 + Math.random() * 0.3;
        }

        list.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: baseVx,
          vy: baseVy,
          baseVx,
          baseVy,
          radius: 1.0 + Math.random() * 1.7,
          alpha,
          color,
          followsCursor: Math.random() < 0.25,
        });
      }
      return list;
    };

    const resize = () => {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      particles = createParticles(width, height);
      if (reducedMotion) drawStatic();
    };

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();
      }
    };

    const step = () => {
      ctx.clearRect(0, 0, width, height);
      const interactionRadius = 155;
      const connectionDist = 115;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (isFinePointer && pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);

          if (dist > 0.01 && dist < interactionRadius) {
            const strength = (1 - dist / interactionRadius) * 0.24;
            const nx = dx / dist;
            const ny = dy / dist;

            if (p.followsCursor) {
              // Gentle orbital/follow pull
              p.vx -= nx * strength * 0.75;
              p.vy -= ny * strength * 0.75;
            } else {
              // Smooth repulsion away from cursor
              p.vx += nx * strength * 1.35;
              p.vy += ny * strength * 1.35;
            }
          }
        }

        // Smoothly damp back to natural floating velocity
        p.vx += (p.baseVx - p.vx) * 0.035;
        p.vy += (p.baseVy - p.vy) * 0.035;

        p.x += p.vx;
        p.y += p.vy;

        // Soft edge wrap
        if (p.x < -12) p.x = width + 12;
        else if (p.x > width + 12) p.x = -12;
        if (p.y < -12) p.y = height + 12;
        else if (p.y > height + 12) p.y = -12;

        // Draw subtle crimson connections between nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const cdx = p.x - q.x;
          const cdy = p.y - q.y;
          const cdist = Math.hypot(cdx, cdy);
          if (cdist < connectionDist) {
            const lineAlpha = (1 - cdist / connectionDist) * 0.14;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(220, 38, 38, ${lineAlpha.toFixed(3)})`;
            ctx.lineWidth = 0.65;
            ctx.stroke();
          }
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(step);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const handleMouseLeave = () => {
      pointer.active = false;
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    const container = containerRef.current;
    if (isFinePointer && container) {
      container.addEventListener("mousemove", handleMouseMove, { passive: true });
      container.addEventListener("mouseleave", handleMouseLeave, {
        passive: true,
      });
    }

    const stopWatching = watchVisibility(canvas, (visible) => {
      if (reducedMotion) return;
      if (visible && rafId === null) {
        rafId = window.requestAnimationFrame(step);
      } else if (!visible && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    });

    return () => {
      stopWatching();
      window.removeEventListener("resize", resize);
      if (isFinePointer && container) {
        container.removeEventListener("mousemove", handleMouseMove);
        container.removeEventListener("mouseleave", handleMouseLeave);
      }
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    };
  }, [containerRef, reducedMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-0 h-[calc(100%-220vh)] w-full lg:h-full"
    />
  );
}
