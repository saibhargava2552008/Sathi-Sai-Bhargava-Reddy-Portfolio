"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const TOTAL_FRAMES = 189;

function getFrameUrl(index: number): string {
  const frameNumber = String(index + 1).padStart(4, "0");
  return `/rotation/frames/frame_${frameNumber}.webp`;
}

function subscribeReducedMotion(callback: () => void) {
  const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  mediaQuery.addEventListener("change", callback);
  return () => mediaQuery.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

export function HeroCharacterCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: TOTAL_FRAMES }, () => null)
  );
  const loadedFlagsRef = useRef<boolean[]>(
    Array.from({ length: TOTAL_FRAMES }, () => false)
  );
  const currentFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const rafIdRef = useRef<number | null>(null);

  const reducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );

  useEffect(() => {
    let cancelled = false;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const findNearestLoadedIndex = (target: number): number => {
      if (loadedFlagsRef.current[target]) return target;
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const down = target - offset;
        if (down >= 0 && loadedFlagsRef.current[down]) return down;
        const up = target + offset;
        if (up < TOTAL_FRAMES && loadedFlagsRef.current[up]) return up;
      }
      return -1;
    };

    const drawFrame = (targetIndex: number) => {
      const idx = findNearestLoadedIndex(targetIndex);
      if (idx === -1) return;
      const img = imagesRef.current[idx];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const displayWidth = canvas.clientWidth;
      const displayHeight = canvas.clientHeight;
      if (displayWidth === 0 || displayHeight === 0) return;

      const targetWidth = Math.round(displayWidth * dpr);
      const targetHeight = Math.round(displayHeight * dpr);
      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      // Cover-fit 16:9 frame while keeping the character anchored cleanly on the right
      const imgAspect = img.naturalWidth / img.naturalHeight;
      const canvasAspect = targetWidth / targetHeight;
      let drawW = targetWidth;
      let drawH = targetHeight;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasAspect > imgAspect) {
        drawW = targetWidth;
        drawH = targetWidth / imgAspect;
        offsetY = (targetHeight - drawH) * 0.35;
      } else {
        drawH = targetHeight;
        drawW = targetHeight * imgAspect;
        // Anchor toward right side so the character stays prominent on narrow/mobile viewports
        offsetX = (targetWidth - drawW) * 0.78;
      }

      ctx.fillStyle = "#09090b";
      ctx.fillRect(0, 0, targetWidth, targetHeight);
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
      lastDrawnFrameRef.current = idx;
    };

    const loadSingleFrame = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        if (
          cancelled ||
          loadedFlagsRef.current[index] ||
          imagesRef.current[index]
        ) {
          resolve();
          return;
        }
        const img = new Image();
        img.decoding = "async";
        img.onload = () => {
          if (cancelled) return;
          loadedFlagsRef.current[index] = true;
          if (index === 0) {
            drawFrame(currentFrameRef.current);
          } else if (
            Math.abs(index - currentFrameRef.current) <= 2 &&
            lastDrawnFrameRef.current !== currentFrameRef.current
          ) {
            drawFrame(currentFrameRef.current);
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = getFrameUrl(index);
        imagesRef.current[index] = img;
      });
    };

    const preloadProgressively = async () => {
      await loadSingleFrame(0);
      if (cancelled) return;

      const queue: number[] = [];
      const seen = new Set<number>([0]);
      for (let i = 8; i < TOTAL_FRAMES; i += 8) {
        queue.push(i);
        seen.add(i);
      }
      for (let i = 1; i < TOTAL_FRAMES; i++) {
        if (!seen.has(i)) queue.push(i);
      }

      const batchSize = 6;
      for (let i = 0; i < queue.length; i += batchSize) {
        if (cancelled) return;
        const batch = queue.slice(i, i + batchSize);
        await Promise.all(batch.map((idx) => loadSingleFrame(idx)));
      }
    };

    preloadProgressively();

    const updateFromDocumentScroll = () => {
      rafIdRef.current = null;
      if (reducedMotion) {
        currentFrameRef.current = 0;
        drawFrame(0);
        return;
      }

      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 1);
      const progress = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
      const targetIndex = Math.round(progress * (TOTAL_FRAMES - 1));
      currentFrameRef.current = targetIndex;

      if (lastDrawnFrameRef.current !== targetIndex) {
        drawFrame(targetIndex);
      }
    };

    const scheduleUpdate = () => {
      if (rafIdRef.current !== null) return;
      rafIdRef.current = window.requestAnimationFrame(updateFromDocumentScroll);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    scheduleUpdate();

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
      }
    };
  }, [reducedMotion]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#09090b]"
    >
      <canvas
        ref={canvasRef}
        className="block h-full w-full opacity-85 sm:opacity-95"
      />
      {/* Left-to-right dark gradient scrim so portfolio text on the left stays crisp */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/75 to-transparent lg:via-[#09090b]/55" />
      {/* Top & bottom subtle vignettes for seamless section transitions */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#09090b]/70 via-transparent to-[#09090b]/85" />
    </div>
  );
}
