"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const TOTAL_FRAMES = 189;
const SUIT_REVEAL_URL = "/rotation/suit-reveal.webp";
const STAMP_LIFETIME_MS = 1100;

interface BrushStamp {
  x: number;
  y: number;
  radius: number;
  angle: number;
  seed: number;
  createdAt: number;
}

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

// Persist loaded frames across React Strict Mode mount/unmount cycles
const cachedImages: (HTMLImageElement | null)[] = Array.from(
  { length: TOTAL_FRAMES },
  () => null
);
const loadedFlags: boolean[] = Array.from({ length: TOTAL_FRAMES }, () => false);
const inFlightFlags: boolean[] = Array.from({ length: TOTAL_FRAMES }, () => false);
let cachedSuitImage: HTMLImageElement | null = null;
let suitImageLoaded = false;

function pseudoRandom(seed: number): number {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
}

function drawOrganicBrushStamp(
  ctx: CanvasRenderingContext2D,
  stamp: BrushStamp,
  scale: number,
  alpha: number
) {
  if (scale <= 0.02 || alpha <= 0.02) return;

  const r = stamp.radius * scale;
  ctx.save();
  ctx.translate(stamp.x, stamp.y);
  ctx.rotate(stamp.angle);
  ctx.globalAlpha = alpha;
  ctx.fillStyle = "#ffffff";

  // Main irregular torn-edge paint dab (14-vertex perturbed polygon)
  const vertices = 14;
  ctx.beginPath();
  for (let i = 0; i < vertices; i++) {
    const theta = (i / vertices) * Math.PI * 2;
    const jitter = 0.64 + pseudoRandom(stamp.seed + i * 1.37) * 0.62;
    const stretchX = 1.18;
    const stretchY = 0.86;
    const px = Math.cos(theta) * r * jitter * stretchX;
    const py = Math.sin(theta) * r * jitter * stretchY;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
  ctx.fill();

  // Overlapping bristle splatters for natural torn edges
  for (let b = 0; b < 3; b++) {
    const bAngle = pseudoRandom(stamp.seed + b * 7.1) * Math.PI * 2;
    const bDist = r * (0.42 + pseudoRandom(stamp.seed + b * 3.9) * 0.45);
    const bRad = r * (0.28 + pseudoRandom(stamp.seed + b * 5.3) * 0.24);
    const bx = Math.cos(bAngle) * bDist;
    const by = Math.sin(bAngle) * bDist;

    ctx.beginPath();
    const subVerts = 8;
    for (let j = 0; j < subVerts; j++) {
      const th = (j / subVerts) * Math.PI * 2;
      const jit = 0.6 + pseudoRandom(stamp.seed + b * 19 + j) * 0.65;
      const sx = bx + Math.cos(th) * bRad * jit;
      const sy = by + Math.sin(th) * bRad * jit;
      if (j === 0) ctx.moveTo(sx, sy);
      else ctx.lineTo(sx, sy);
    }
    ctx.closePath();
    ctx.fill();
  }

  ctx.restore();
}

export function HeroCharacterCanvas({
  scrollContainerRef,
  runwayRef,
}: {
  scrollContainerRef: React.RefObject<HTMLElement | null>;
  runwayRef: React.RefObject<HTMLElement | null>;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const maskCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const compositeCanvasRef = useRef<HTMLCanvasElement | null>(null);

  const currentFrameRef = useRef<number>(0);
  const lastDrawnFrameRef = useRef<number>(-1);
  const scrollRafRef = useRef<number | null>(null);
  const brushRafRef = useRef<number | null>(null);

  const stampsRef = useRef<BrushStamp[]>([]);
  const lastPointerRef = useRef<{ x: number; y: number } | null>(null);
  const seedCounterRef = useRef<number>(1);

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

    const decodeImageSafely = async (img: HTMLImageElement): Promise<boolean> => {
      if (typeof img.decode === "function") {
        try {
          await img.decode();
        } catch {
          // Verify natural dimensions below before accepting frame
        }
      }
      return img.complete && img.naturalWidth > 0;
    };

    const getOrCreateRevealCanvases = () => {
      if (!maskCanvasRef.current) {
        maskCanvasRef.current = document.createElement("canvas");
      }
      if (!compositeCanvasRef.current) {
        compositeCanvasRef.current = document.createElement("canvas");
      }
      return {
        maskCanvas: maskCanvasRef.current,
        compositeCanvas: compositeCanvasRef.current,
        maskCtx: maskCanvasRef.current.getContext("2d"),
        compositeCtx: compositeCanvasRef.current.getContext("2d"),
      };
    };

    const findNearestLoadedIndex = (target: number): number => {
      if (loadedFlags[target]) return target;
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const down = target - offset;
        if (down >= 0 && loadedFlags[down]) return down;
        const up = target + offset;
        if (up < TOTAL_FRAMES && loadedFlags[up]) return up;
      }
      return -1;
    };

    const getTargetFrameIndex = () => {
      if (reducedMotion) return 0;
      const container = scrollContainerRef.current;
      if (!container) return 0;
      const runway = runwayRef.current;
      const runwayRect = runway?.getBoundingClientRect();
      const stage = runway?.firstElementChild as HTMLElement | null | undefined;
      const runwayDisplay = runway ? getComputedStyle(runway).display : "contents";
      let rect: DOMRect;
      let pinTop = 0;
      let viewport = window.innerHeight;
      if (
        runwayRect &&
        stage &&
        runwayDisplay !== "contents" &&
        runwayRect.height > 0
      ) {
        rect = runwayRect;
        pinTop = parseFloat(getComputedStyle(stage).top) || 0;
        viewport = stage.offsetHeight;
      } else {
        rect = container.getBoundingClientRect();
      }
      const scrollable = Math.max(rect.height - viewport, 1);
      const progress = Math.min(Math.max((pinTop - rect.top) / scrollable, 0), 1);
      return Math.round(progress * (TOTAL_FRAMES - 1));
    };

    const computeCoverRect = (
      imgW: number,
      imgH: number,
      targetW: number,
      targetH: number
    ) => {
      const imgAspect = imgW / imgH;
      const canvasAspect = targetW / targetH;
      let drawW = targetW;
      let drawH = targetH;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasAspect > imgAspect) {
        drawW = targetW;
        drawH = targetW / imgAspect;
        offsetY = (targetH - drawH) * 0.18;
      } else {
        drawH = targetH;
        drawW = targetH * imgAspect;
        offsetX = (targetW - drawW) * 0.74;
      }
      return { offsetX, offsetY, drawW, drawH };
    };

    const drawFrame = (targetIndex: number) => {
      const idx = findNearestLoadedIndex(targetIndex);
      if (idx === -1) return;
      const img = cachedImages[idx];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const displayWidth = canvas.clientWidth;
      const displayHeight = canvas.clientHeight;
      if (displayWidth === 0 || displayHeight === 0) return;

      const targetWidth = Math.round(displayWidth * dpr);
      const targetHeight = Math.round(displayHeight * dpr);
      if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
        canvas.width = targetWidth;
        canvas.height = targetHeight;
      }

      const { offsetX, offsetY, drawW, drawH } = computeCoverRect(
        img.naturalWidth,
        img.naturalHeight,
        targetWidth,
        targetHeight
      );

      ctx.fillStyle = "#09090b";
      ctx.fillRect(0, 0, targetWidth, targetHeight);
      ctx.drawImage(img, offsetX, offsetY, drawW, drawH);

      // Composite futuristic suit reveal only in initial hero state before scrolling
      const now = performance.now();
      stampsRef.current = stampsRef.current.filter(
        (s) => now - s.createdAt < STAMP_LIFETIME_MS
      );

      if (
        !reducedMotion &&
        targetIndex <= 1 &&
        stampsRef.current.length > 0 &&
        suitImageLoaded &&
        cachedSuitImage &&
        cachedSuitImage.complete &&
        cachedSuitImage.naturalWidth > 0
      ) {
        const { maskCanvas, compositeCanvas, maskCtx, compositeCtx } =
          getOrCreateRevealCanvases();
        if (maskCtx && compositeCtx) {
          if (
            maskCanvas.width !== targetWidth ||
            maskCanvas.height !== targetHeight
          ) {
            maskCanvas.width = targetWidth;
            maskCanvas.height = targetHeight;
          }
          if (
            compositeCanvas.width !== targetWidth ||
            compositeCanvas.height !== targetHeight
          ) {
            compositeCanvas.width = targetWidth;
            compositeCanvas.height = targetHeight;
          }

          maskCtx.clearRect(0, 0, targetWidth, targetHeight);
          for (const stamp of stampsRef.current) {
            const age = now - stamp.createdAt;
            const t = Math.min(Math.max(age / STAMP_LIFETIME_MS, 0), 1);
            const scale = Math.max(0, 1 - t * t);
            const alpha = Math.max(0, 1 - Math.pow(t, 1.6));
            drawOrganicBrushStamp(maskCtx, stamp, scale, alpha);
          }

          const suitRect = computeCoverRect(
            cachedSuitImage.naturalWidth,
            cachedSuitImage.naturalHeight,
            targetWidth,
            targetHeight
          );
          compositeCtx.globalCompositeOperation = "source-over";
          compositeCtx.clearRect(0, 0, targetWidth, targetHeight);
          compositeCtx.drawImage(
            cachedSuitImage,
            suitRect.offsetX,
            suitRect.offsetY,
            suitRect.drawW,
            suitRect.drawH
          );
          compositeCtx.globalCompositeOperation = "destination-in";
          compositeCtx.drawImage(maskCanvas, 0, 0);
          compositeCtx.globalCompositeOperation = "source-over";

          ctx.drawImage(compositeCanvas, 0, 0);
        }
      }

      lastDrawnFrameRef.current = idx;
    };

    const startBrushLoop = () => {
      if (brushRafRef.current !== null) return;
      const tick = () => {
        brushRafRef.current = null;
        if (cancelled) return;
        drawFrame(currentFrameRef.current);
        if (stampsRef.current.length > 0 && currentFrameRef.current <= 1) {
          brushRafRef.current = window.requestAnimationFrame(tick);
        }
      };
      brushRafRef.current = window.requestAnimationFrame(tick);
    };

    const addBrushPoint = (clientX: number, clientY: number) => {
      if (reducedMotion || currentFrameRef.current > 1 || !suitImageLoaded) {
        lastPointerRef.current = null;
        return;
      }

      const rect = canvas.getBoundingClientRect();
      if (
        clientX < rect.left ||
        clientX > rect.right ||
        clientY < rect.top ||
        clientY > rect.bottom
      ) {
        lastPointerRef.current = null;
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const x = (clientX - rect.left) * dpr;
      const y = (clientY - rect.top) * dpr;
      const now = performance.now();
      const baseRadius = Math.min(rect.width, rect.height) * 0.105 * dpr;

      const prev = lastPointerRef.current;
      if (prev) {
        const dx = x - prev.x;
        const dy = y - prev.y;
        const dist = Math.hypot(dx, dy);
        const step = Math.max(12 * dpr, 10);
        const steps = Math.min(Math.ceil(dist / step), 16);
        for (let s = 1; s <= steps; s++) {
          const frac = s / steps;
          const seed = seedCounterRef.current++;
          stampsRef.current.push({
            x: prev.x + dx * frac,
            y: prev.y + dy * frac,
            radius: baseRadius * (0.85 + pseudoRandom(seed) * 0.35),
            angle: pseudoRandom(seed + 4.2) * Math.PI * 2,
            seed,
            createdAt: now,
          });
        }
      } else {
        const seed = seedCounterRef.current++;
        stampsRef.current.push({
          x,
          y,
          radius: baseRadius,
          angle: pseudoRandom(seed + 4.2) * Math.PI * 2,
          seed,
          createdAt: now,
        });
      }

      if (stampsRef.current.length > 140) {
        stampsRef.current.splice(0, stampsRef.current.length - 140);
      }

      lastPointerRef.current = { x, y };
      startBrushLoop();
    };

    const handlePointerMove = (e: PointerEvent) => {
      addBrushPoint(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        addBrushPoint(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleTouchEnd = () => {
      lastPointerRef.current = null;
    };

    // Load suit reveal image immediately with safe decode verification
    if (!cachedSuitImage) {
      const suitImg = new Image();
      suitImg.decoding = "async";
      suitImg.onload = async () => {
        const ok = await decodeImageSafely(suitImg);
        if (ok) {
          suitImageLoaded = true;
        }
      };
      suitImg.src = SUIT_REVEAL_URL;
      cachedSuitImage = suitImg;
    } else if (!suitImageLoaded) {
      const existingSuit = cachedSuitImage;
      if (existingSuit.complete && existingSuit.naturalWidth > 0) {
        decodeImageSafely(existingSuit).then((ok) => {
          if (ok) suitImageLoaded = true;
        });
      } else {
        existingSuit.addEventListener(
          "load",
          async () => {
            const ok = await decodeImageSafely(existingSuit);
            if (ok) suitImageLoaded = true;
          },
          { once: true }
        );
      }
    }

    const loadSingleFrame = (index: number): Promise<void> => {
      return new Promise((resolve) => {
        if (loadedFlags[index]) {
          resolve();
          return;
        }
        if (inFlightFlags[index] && cachedImages[index]) {
          const existing = cachedImages[index]!;
          if (existing.complete && existing.naturalWidth > 0) {
            decodeImageSafely(existing).then((ok) => {
              if (ok) loadedFlags[index] = true;
              inFlightFlags[index] = false;
              resolve();
            });
            return;
          }
          existing.addEventListener(
            "load",
            async () => {
              const ok = await decodeImageSafely(existing);
              if (ok) loadedFlags[index] = true;
              inFlightFlags[index] = false;
              resolve();
            },
            { once: true }
          );
          existing.addEventListener("error", () => resolve(), { once: true });
          return;
        }

        inFlightFlags[index] = true;
        const img = new Image();
        img.decoding = "async";
        img.onload = async () => {
          const ok = await decodeImageSafely(img);
          inFlightFlags[index] = false;
          if (!ok) {
            resolve();
            return;
          }
          loadedFlags[index] = true;
          if (
            !cancelled &&
            (index === currentFrameRef.current ||
              lastDrawnFrameRef.current !== currentFrameRef.current)
          ) {
            drawFrame(currentFrameRef.current);
          }
          resolve();
        };
        img.onerror = () => {
          inFlightFlags[index] = false;
          resolve();
        };
        img.src = getFrameUrl(index);
        cachedImages[index] = img;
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

    const updateFromHeroScroll = () => {
      scrollRafRef.current = null;
      const targetIndex = getTargetFrameIndex();
      currentFrameRef.current = targetIndex;

      if (targetIndex > 1 && stampsRef.current.length > 0) {
        stampsRef.current = [];
        lastPointerRef.current = null;
      }

      if (
        lastDrawnFrameRef.current !== targetIndex ||
        stampsRef.current.length > 0
      ) {
        drawFrame(targetIndex);
      }
    };

    const scheduleUpdate = () => {
      if (scrollRafRef.current !== null) return;
      scrollRafRef.current = window.requestAnimationFrame(updateFromHeroScroll);
    };

    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    const handleResize = () => {
      lastDrawnFrameRef.current = -1; // redraw at the new canvas size
      scheduleUpdate();
    };
    window.addEventListener("resize", handleResize, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });
    scheduleUpdate();

    return () => {
      cancelled = true;
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      if (scrollRafRef.current !== null) {
        window.cancelAnimationFrame(scrollRafRef.current);
        scrollRafRef.current = null;
      }
      if (brushRafRef.current !== null) {
        window.cancelAnimationFrame(brushRafRef.current);
        brushRafRef.current = null;
      }
    };
  }, [reducedMotion, runwayRef, scrollContainerRef]);

  return (
    <div className="relative h-full w-full overflow-hidden">
      <canvas
        ref={canvasRef}
        aria-label="Interactive 360-degree rotating character of Sai Bhargava Reddy Sathi with hover suit reveal"
        className="block h-full w-full"
      />
      {/* Seamless edge feathering into #09090b — no rectangular frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/25 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#09090b]/80 via-transparent to-[#09090b]"
      />
    </div>
  );
}
