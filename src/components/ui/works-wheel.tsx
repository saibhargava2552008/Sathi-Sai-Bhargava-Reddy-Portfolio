"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Disc, Layers } from "lucide-react";
import { cn } from "@/lib/utils";
import { watchVisibility } from "@/lib/visibility";

export interface WorksWheelItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  image?: string;
  accentColor: string;
  tags: string[];
}

interface WorksWheelProps {
  items: WorksWheelItem[];
  activeIndex: number;
  onSelectIndex: (index: number) => void;
  centerTitle?: string;
}

interface PillDim {
  w: number;
  h: number;
}

interface RingNodePos {
  x: number;
  y: number;
}

function computeRingPositions(
  items: WorksWheelItem[],
  stageW: number,
  stageH: number,
  measuredDims: PillDim[],
  activeIndex: number
): RingNodePos[] {
  const count = items.length;
  if (count === 0) return [];
  if (count === 1) return [{ x: 0, y: -115 }];

  const isMobile = stageW < 520;
  const gapX = isMobile ? 8 : 14;
  const gapY = isMobile ? 8 : 12;

  // Use actual measured pill dimensions; account for active scale (1.06) + crimson glow clearance
  const dims: PillDim[] = items.map((item, idx) => {
    const m = measuredDims[idx];
    const baseW =
      m && m.w > 20
        ? m.w
        : Math.max(76, item.title.length * (isMobile ? 6.4 : 7.2) + (isMobile ? 28 : 36));
    const baseH = m && m.h > 16 ? m.h : isMobile ? 28 : 32;
    const isAct = idx === activeIndex;
    return {
      w: isAct ? baseW * 1.06 + 10 : baseW,
      h: isAct ? baseH * 1.06 + 8 : baseH,
    };
  });

  const padX = isMobile ? 10 : 16;
  const padYTop = isMobile ? 54 : 58;
  const padYBottom = isMobile ? 42 : 46;
  const usableH = Math.max(360, stageH - padYTop - padYBottom);

  const maxRx = Math.max(85, stageW * 0.5 - padX - 72);
  const maxRy = Math.max(130, usableH * 0.5 - 20);

  const rx = isMobile ? Math.min(126, maxRx) : Math.min(238, maxRx);
  const ry = isMobile ? Math.min(206, maxRy) : Math.min(198, maxRy);

  // Step 1: Compute minimum angular separation required by each neighboring pair on the ellipse
  const minPairAngles: number[] = [];
  for (let i = 0; i < count; i++) {
    const next = (i + 1) % count;
    const midTheta = ((i + 0.5) / count) * Math.PI * 2 - Math.PI / 2;
    // Tangent speed per radian along x and y on the ellipse
    const vx = Math.abs(-rx * Math.sin(midTheta));
    const vy = Math.abs(ry * Math.cos(midTheta));
    const reqX = (dims[i].w + dims[next].w) * 0.5 + gapX;
    const reqY = (dims[i].h + dims[next].h) * 0.5 + gapY;

    // Minimum dTheta so either |dx| >= reqX or |dy| >= reqY along the tangent
    const dtForX = vx > 12 ? reqX / vx : Infinity;
    const dtForY = vy > 12 ? reqY / vy : Infinity;
    const minDt = Math.min(dtForX, dtForY, (Math.PI * 2) / count * 1.85);
    minPairAngles.push(Math.max(0.18, minDt));
  }

  const sumMin = minPairAngles.reduce((a, b) => a + b, 0);
  const scaleAngles = sumMin > 0 ? (Math.PI * 2) / sumMin : 1;
  const finalStepAngles =
    sumMin > Math.PI * 2
      ? minPairAngles.map((a) => a * scaleAngles)
      : minPairAngles.map((a) => a + (Math.PI * 2 - sumMin) / count);

  const angles: number[] = [];
  let theta = -Math.PI / 2;
  for (let i = 0; i < count; i++) {
    angles.push(theta);
    theta += finalStepAngles[i];
  }

  const pts: RingNodePos[] = angles.map((a) => ({
    x: Math.cos(a) * rx,
    y: Math.sin(a) * ry,
  }));

  const hubHalfW = isMobile ? 64 : 92;
  const hubHalfH = isMobile ? 48 : 58;

  // Step 2: Iterative pairwise + hub + container-bound collision resolution
  for (let iter = 0; iter < 120; iter++) {
    let anyMoved = false;

    for (let i = 0; i < count; i++) {
      for (let j = i + 1; j < count; j++) {
        const dx = pts[j].x - pts[i].x;
        const dy = pts[j].y - pts[i].y;
        const reqX = (dims[i].w + dims[j].w) * 0.5 + gapX;
        const reqY = (dims[i].h + dims[j].h) * 0.5 + gapY;

        if (Math.abs(dx) < reqX && Math.abs(dy) < reqY) {
          anyMoved = true;
          const overlapX = reqX - Math.abs(dx);
          const overlapY = reqY - Math.abs(dy);

          // Push along axis of least penetration, breaking ties radially/horizontally
          if (overlapX <= overlapY * 1.25) {
            const dirX = dx === 0 ? (pts[j].x >= pts[i].x ? 1 : -1) : Math.sign(dx);
            const push = overlapX * 0.52;
            pts[i].x -= dirX * push;
            pts[j].x += dirX * push;
          } else {
            const dirY = dy === 0 ? (pts[j].y >= pts[i].y ? 1 : -1) : Math.sign(dy);
            const push = overlapY * 0.52;
            pts[i].y -= dirY * push;
            pts[j].y += dirY * push;
          }
        }
      }
    }

    // Keep outside central hub and strictly inside container bounds
    for (let i = 0; i < count; i++) {
      const p = pts[i];
      const halfW = dims[i].w * 0.5;
      const halfH = dims[i].h * 0.5;

      const reqHubX = hubHalfW + halfW + 8;
      const reqHubY = hubHalfH + halfH + 8;
      if (Math.abs(p.x) < reqHubX && Math.abs(p.y) < reqHubY) {
        anyMoved = true;
        const ox = reqHubX - Math.abs(p.x);
        const oy = reqHubY - Math.abs(p.y);
        if (oy < ox) {
          p.y += (p.y >= 0 ? 1 : -1) * oy;
        } else {
          p.x += (p.x >= 0 ? 1 : -1) * ox;
        }
      }

      const boundX = Math.max(40, stageW * 0.5 - halfW - padX);
      const minY = -(stageH * 0.5 - halfH - padYTop);
      const maxY = stageH * 0.5 - halfH - padYBottom;
      p.x = Math.max(-boundX, Math.min(boundX, p.x));
      p.y = Math.max(minY, Math.min(maxY, p.y));
    }

    if (!anyMoved) break;
  }

  return pts;
}

export function WorksWheel({
  items,
  activeIndex,
  onSelectIndex,
  centerTitle = "WORKS INDEX",
}: WorksWheelProps) {
  const prefersReducedMotion = useReducedMotion();
  const [mode, setMode] = useState<"ring" | "drum">("ring");
  const [drumPos, setDrumPos] = useState(activeIndex);
  const [stageSize, setStageSize] = useState({ width: 620, height: 590 });
  const [pillDims, setPillDims] = useState<PillDim[]>([]);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const pillRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const posRef = useRef(activeIndex);
  const targetRef = useRef(activeIndex);
  const velRef = useRef(0);
  const draggingRef = useRef(false);
  const dragMovedRef = useRef(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const dragLastRef = useRef({ x: 0, y: 0 });
  const wheelAccumRef = useRef(0);
  const lastWheelStepRef = useRef(0);
  const rafRef = useRef<number | null>(null);
  const wakeRef = useRef<() => void>(() => {});
  const wheelStateRef = useRef({
    activeIndex,
    mode,
    count: items.length,
    onSelectIndex,
  });

  useEffect(() => {
    wheelStateRef.current = {
      activeIndex,
      mode,
      count: items.length,
      onSelectIndex,
    };
  }, [activeIndex, mode, items.length, onSelectIndex]);

  // Observe stage dimensions for responsive collision-aware ring layout
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setStageSize((prev) =>
          Math.abs(prev.width - rect.width) > 2 ||
          Math.abs(prev.height - rect.height) > 2
            ? { width: rect.width, height: rect.height }
            : prev
        );
      }
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Measure actual rendered pill widths & heights after fonts load and on resize/items change
  useEffect(() => {
    if (mode !== "ring") return;
    let cancelled = false;
    const measure = () => {
      if (cancelled) return;
      const next: PillDim[] = items.map((_, i) => {
        const el = pillRefs.current[i];
        if (!el) return { w: 0, h: 0 };
        return { w: el.offsetWidth, h: el.offsetHeight };
      });
      setPillDims((prev) => {
        if (
          prev.length === next.length &&
          prev.every(
            (v, i) =>
              Math.abs(v.w - next[i].w) < 1.5 && Math.abs(v.h - next[i].h) < 1.5
          )
        ) {
          return prev;
        }
        return next;
      });
    };

    const rafId = window.requestAnimationFrame(measure);
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) window.requestAnimationFrame(measure);
      });
    }
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, [items, mode, stageSize.width]);

  // Sync external activeIndex (Prev/Next, Keyboard, Category Filter) into drum physics
  useEffect(() => {
    targetRef.current = activeIndex;
    wakeRef.current();
    if (prefersReducedMotion) {
      posRef.current = activeIndex;
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setDrumPos(activeIndex);
    }
  }, [activeIndex, prefersReducedMotion]);

  // Spring/inertia loop for the 3D drum. Runs only while something is moving
  // and the wheel is on screen in a visible tab.
  useEffect(() => {
    const el = stageRef.current;
    if (prefersReducedMotion || !el) return;
    let visible = false;
    const stop = () => {
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
    const tick = () => {
      rafRef.current = null;
      if (!draggingRef.current) {
        const diff = targetRef.current - posRef.current;
        velRef.current = velRef.current * 0.76 + diff * 0.18;
        posRef.current += velRef.current;
        if (Math.abs(diff) < 0.001 && Math.abs(velRef.current) < 0.001) {
          posRef.current = targetRef.current;
          velRef.current = 0;
          setDrumPos(posRef.current);
          return;
        }
      }
      setDrumPos(posRef.current);
      rafRef.current = window.requestAnimationFrame(tick);
    };
    const wake = () => {
      if (visible && rafRef.current === null) {
        rafRef.current = window.requestAnimationFrame(tick);
      }
    };
    wakeRef.current = wake;
    const stopWatching = watchVisibility(el, (next) => {
      visible = next;
      if (next) wake();
      else {
        draggingRef.current = false;
        stop();
      }
    });
    return () => {
      stopWatching();
      stop();
      wakeRef.current = () => {};
    };
  }, [prefersReducedMotion]);

  // Attach non-passive wheel listener so preventDefault stops page scroll during 3D drum turning
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const handleNativeWheel = (e: WheelEvent) => {
      const {
        activeIndex: curIndex,
        mode: curMode,
        count: totalCount,
        onSelectIndex: selectFn,
      } = wheelStateRef.current;

      const isHorizontal = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      const rawDelta = isHorizontal ? e.deltaX : e.deltaY;
      // Normalize Firefox DOM_DELTA_LINE (1) and DOM_DELTA_PAGE (2) to pixel units
      const deltaScale =
        e.deltaMode === 1
          ? 16
          : e.deltaMode === 2
            ? window.innerHeight
            : 1;
      const delta = rawDelta * deltaScale;
      if (Math.abs(delta) < 2) return;

      if (!isHorizontal && curMode === "drum") {
        if (delta > 0 && curIndex >= totalCount - 1) return;
        if (delta < 0 && curIndex <= 0) return;
      }

      e.preventDefault();
      if (curMode === "ring") {
        setMode("drum");
      }

      const now = performance.now();
      if (now - lastWheelStepRef.current < 180) {
        return;
      }

      wheelAccumRef.current += delta;
      if (Math.abs(wheelAccumRef.current) >= 64) {
        const step = wheelAccumRef.current > 0 ? 1 : -1;
        wheelAccumRef.current = 0;
        lastWheelStepRef.current = now;
        const next = Math.max(0, Math.min(curIndex + step, totalCount - 1));
        selectFn(next);
      }
    };

    el.addEventListener("wheel", handleNativeWheel, { passive: false });
    return () => el.removeEventListener("wheel", handleNativeWheel);
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest("[data-wheel-toggle]")) return;
    draggingRef.current = true;
    dragMovedRef.current = false;
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    dragLastRef.current = { x: e.clientX, y: e.clientY };
    velRef.current = 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - dragLastRef.current.x;
    const dy = e.clientY - dragLastRef.current.y;
    dragLastRef.current = { x: e.clientX, y: e.clientY };

    const totalDist = Math.hypot(
      e.clientX - dragStartRef.current.x,
      e.clientY - dragStartRef.current.y
    );
    if (totalDist > 6 && !dragMovedRef.current) {
      dragMovedRef.current = true;
      stageRef.current?.setPointerCapture(e.pointerId);
      if (mode === "ring") setMode("drum");
    }

    const primaryDelta = Math.abs(dy) > Math.abs(dx) ? dy : dx;
    const deltaIndex = -primaryDelta / 110;
    const nextPos = Math.max(
      -0.35,
      Math.min(posRef.current + deltaIndex, items.length - 0.65)
    );
    velRef.current = deltaIndex * 0.5;
    posRef.current = nextPos;
    wakeRef.current();
    const snapped = Math.max(
      0,
      Math.min(Math.round(nextPos), items.length - 1)
    );
    if (snapped !== activeIndex) {
      onSelectIndex(snapped);
    }
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    wakeRef.current();
    if (stageRef.current?.hasPointerCapture(e.pointerId)) {
      stageRef.current.releasePointerCapture(e.pointerId);
    }
    if (!dragMovedRef.current) return;
    const projected = posRef.current + velRef.current * 2.2;
    const snapped = Math.max(
      0,
      Math.min(Math.round(projected), items.length - 1)
    );
    onSelectIndex(snapped);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowDown" || e.key === "ArrowRight") {
      e.preventDefault();
      if (mode === "ring") setMode("drum");
      onSelectIndex(Math.min(activeIndex + 1, items.length - 1));
    } else if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
      e.preventDefault();
      if (mode === "ring") setMode("drum");
      onSelectIndex(Math.max(activeIndex - 1, 0));
    }
  };

  const count = Math.max(items.length, 1);
  const ringPositions = useMemo(
    () =>
      computeRingPositions(
        items,
        stageSize.width,
        stageSize.height,
        pillDims,
        activeIndex
      ),
    [items, stageSize.width, stageSize.height, pillDims, activeIndex]
  );

  const isMobileStage = stageSize.width < 520;
  const guideW = isMobileStage
    ? Math.min(245, stageSize.width * 0.68)
    : Math.min(445, stageSize.width * 0.72);
  const guideH = isMobileStage
    ? Math.min(395, (stageSize.height - 96) * 0.84)
    : Math.min(380, (stageSize.height - 96) * 0.82);

  return (
    <div
      ref={stageRef}
      tabIndex={0}
      role="region"
      aria-label="Works Wheel interactive project index. Drag, scroll, or use arrow keys to turn the 3D drum."
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onKeyDown={handleKeyDown}
      className="relative flex min-h-[540px] cursor-grab select-none flex-col items-center justify-center overflow-hidden rounded-2xl border border-white/12 bg-white/[0.025] p-4 backdrop-blur-xl outline-none shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_16px_44px_rgba(0,0,0,0.5)] focus-visible:ring-2 focus-visible:ring-[#FF3B45] active:cursor-grabbing sm:min-h-[560px] lg:min-h-[590px]"
      style={{ touchAction: "pan-y" }}
    >
      {/* Subtle crimson & cyan atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,59,69,0.12),rgba(56,189,248,0.04)_45%,transparent_72%)]"
      />

      {/* Top Controls Bar */}
      <div className="absolute inset-x-4 top-4 z-20 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-zinc-400">
          {mode === "ring" ? "RING OVERVIEW" : "3D DRUM CAROUSEL"} ·{" "}
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(count).padStart(2, "0")}
        </span>

        <div className="flex items-center gap-1.5" data-wheel-toggle="true">
          <button
            type="button"
            onClick={() => setMode("ring")}
            aria-pressed={mode === "ring"}
            className={cn(
              "inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[10px] transition",
              mode === "ring"
                ? "border-[#FF3B45]/60 bg-[#FF3B45]/15 text-white"
                : "border-white/10 bg-black/40 text-zinc-400 hover:text-white"
            )}
          >
            <Disc className="h-3 w-3" aria-hidden="true" />
            <span>Ring</span>
          </button>
          <button
            type="button"
            onClick={() => setMode("drum")}
            aria-pressed={mode === "drum"}
            className={cn(
              "inline-flex items-center gap-1 rounded-md border px-2.5 py-1 font-mono text-[10px] transition",
              mode === "drum"
                ? "border-[#FF3B45]/60 bg-[#FF3B45]/15 text-white"
                : "border-white/10 bg-black/40 text-zinc-400 hover:text-white"
            )}
          >
            <Layers className="h-3 w-3" aria-hidden="true" />
            <span>3D Drum</span>
          </button>
        </div>
      </div>

      {/* MODE 1: Circular Ring Layout Surrounding Central Title */}
      {mode === "ring" ? (
        <div className="relative flex h-[455px] w-full items-center justify-center sm:h-[490px]">
          {/* Concentric Ring Guides */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full border border-white/[0.08]"
            style={{ width: guideW, height: guideH }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute rounded-full border border-[#FF3B45]/20"
            style={{
              width: guideW * 0.66,
              height: guideH * 0.66,
            }}
          />

          {/* Central Hub Title */}
          <div className="pointer-events-none relative z-10 flex max-w-[130px] flex-col items-center text-center sm:max-w-[175px]">
            <span className="font-mono text-[10px] tracking-widest text-[#FF3B45]">
              {centerTitle}
            </span>
            <p className="mt-1 text-xs font-semibold text-white sm:text-base">
              {items[activeIndex]?.title}
            </p>
            <span className="mt-1.5 font-mono text-[9px] text-zinc-400 sm:text-[10px]">
              Click node or scroll to spin
            </span>
          </div>

          {/* Collision-Free Ring Nodes */}
          {items.map((item, idx) => {
            const pos = ringPositions[idx] ?? { x: 0, y: 0 };
            const isActive = idx === activeIndex;

            return (
              <motion.button
                key={item.id}
                ref={(el) => {
                  pillRefs.current[idx] = el;
                }}
                type="button"
                aria-label={`Select ${item.title}`}
                onClick={() => {
                  if (dragMovedRef.current) return;
                  onSelectIndex(idx);
                  setMode("drum");
                }}
                initial={prefersReducedMotion ? false : { scale: 0.7, opacity: 0 }}
                animate={{
                  x: pos.x,
                  y: pos.y,
                  scale: isActive ? 1.06 : 1,
                  opacity: 1,
                }}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.08 }}
                transition={{ type: "spring", stiffness: 260, damping: 24 }}
                className={cn(
                  "absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-medium transition-colors sm:px-3 sm:py-1.5 sm:text-[11px]",
                  isActive
                    ? "z-20 border-[#FF3B45]/80 bg-[#280e13] text-white shadow-[0_0_18px_rgba(255,59,69,0.48)]"
                    : "z-10 border-white/15 bg-[#0c0c10]/90 text-zinc-200 hover:border-white/35 hover:text-white"
                )}
              >
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: item.accentColor }}
                />
                <span>{item.title}</span>
              </motion.button>
            );
          })}
        </div>
      ) : (
        /* MODE 2: 3D Cylindrical Drum Carousel Turning Sequentially */
        <div
          className="relative flex h-[360px] w-full items-center justify-center sm:h-[420px]"
          style={{ transformStyle: "preserve-3d", perspective: "1400px" }}
        >
          {items.map((item, idx) => {
            const offset = idx - drumPos;
            const absOffset = Math.abs(offset);
            if (absOffset > 3.2) return null;

            const stepAngle = 35; // degrees per cylindrical face
            const angleDeg = offset * stepAngle;
            const angleRad = (angleDeg * Math.PI) / 180;
            const drumRadius = 245;
            const ty = Math.sin(angleRad) * drumRadius;
            const tz = (Math.cos(angleRad) - 1) * drumRadius;
            const scale = Math.max(0.72, 1 - absOffset * 0.09);
            const opacity = Math.max(0.18, 1 - absOffset * 0.28);
            const isActive = idx === activeIndex;

            return (
              <button
                key={item.id}
                type="button"
                aria-label={`Select ${item.title}`}
                onClick={() => {
                  if (!dragMovedRef.current) onSelectIndex(idx);
                }}
                className={cn(
                  "absolute left-1/2 top-1/2 flex w-[250px] -translate-x-1/2 -translate-y-1/2 flex-col justify-between overflow-hidden rounded-xl border p-4 text-left transition-colors sm:w-[325px] sm:p-5",
                  isActive
                    ? "border-[#FF3B45]/80 bg-[#121218] shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_16px_44px_-8px_rgba(255,59,69,0.55)]"
                    : "border-white/12 bg-[#0d0d13] hover:border-white/25"
                )}
                style={{
                  zIndex: Math.round(50 - absOffset * 10),
                  opacity,
                  backfaceVisibility: "hidden",
                  WebkitBackfaceVisibility: "hidden",
                  transform: `translate3d(0px, ${ty.toFixed(1)}px, ${tz.toFixed(
                    1
                  )}px) rotateX(${(-angleDeg).toFixed(1)}deg) scale(${scale.toFixed(
                    3
                  )})`,
                }}
              >
                <div className="flex items-center justify-between gap-2 font-mono text-[10px] text-zinc-400">
                  <span>
                    {String(idx + 1).padStart(2, "0")} · {item.category}
                  </span>
                  <span
                    className="h-2 w-2 shrink-0 rounded-full"
                    style={{ backgroundColor: item.accentColor }}
                  />
                </div>

                <p className="mt-2 text-base font-semibold text-white sm:text-lg">
                  {item.title}
                </p>
                <p className="mt-1 line-clamp-1 text-xs text-zinc-400">
                  {item.subtitle}
                </p>

                <div className="mt-3 flex flex-wrap gap-1 border-t border-white/10 pt-2.5">
                  {item.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-white/10 bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Bottom Interactive Hint */}
      <div className="pointer-events-none absolute inset-x-4 bottom-3.5 flex items-center justify-between font-mono text-[10px] text-zinc-500">
        <span>
          {mode === "ring"
            ? "Select any node to open 3D drum"
            : "Scroll, drag, or use arrow keys"}
        </span>
        <span className="text-[#FF3B45]/80">WORKS WHEEL</span>
      </div>
    </div>
  );
}
