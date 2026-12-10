"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "motion/react";
import { Command, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { BrandLogo } from "@/components/BrandLogo";

const NAV_ITEMS = [
  { label: "About", href: "/#about", id: "about" },
  { label: "Featured", href: "/#featured", id: "featured" },
  { label: "Projects", href: "/#projects", id: "projects" },
  { label: "Skills", href: "/#skills", id: "skills" },
  { label: "Achievements", href: "/#achievements", id: "achievements" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [istTime, setIstTime] = useState<string>("");
  const [activeSection, setActiveSection] = useState<string>("");
  const [dropletVisible, setDropletVisible] = useState(false);
  const [morphState, setMorphState] = useState({ key: 0, stretch: 1.15 });

  const prefersReducedMotion = useReducedMotion();
  const headerRef = useRef<HTMLElement | null>(null);
  const navRef = useRef<HTMLElement | null>(null);
  const commandDialogRef = useRef<HTMLDivElement | null>(null);
  const mobileToggleRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const prevXRef = useRef<number | null>(null);
  const clickLockedRef = useRef<boolean>(false);
  const clickLockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Liquid glass navbar spotlight
  const mouseX = useMotionValue(-200);
  const mouseY = useMotionValue(32);
  const smoothX = useSpring(mouseX, { stiffness: 260, damping: 30 });
  const smoothY = useSpring(mouseY, { stiffness: 260, damping: 30 });
  const liquidHighlight = useMotionTemplate`radial-gradient(240px circle at ${smoothX}px ${smoothY}px, rgba(255, 255, 255, 0.12), rgba(255, 59, 69, 0.06) 45%, transparent 75%)`;

  // Continuous spring-driven liquid droplet position & width
  const rawDropX = useMotionValue(0);
  const rawDropW = useMotionValue(0);
  const dropX = useSpring(rawDropX, { stiffness: 250, damping: 24, mass: 0.7 });
  const dropW = useSpring(rawDropW, { stiffness: 250, damping: 24, mass: 0.7 });

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-IN", {
        timeZone: "Asia/Kolkata",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      }).format(new Date());
      setIstTime(formatted);
    };
    updateClock();
    const timer = setInterval(updateClock, 30_000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => {
          if (!prev) {
            previousFocusRef.current = document.activeElement as HTMLElement | null;
            return true;
          }
          window.requestAnimationFrame(() => previousFocusRef.current?.focus());
          return false;
        });
      } else if (e.key === "Escape") {
        if (commandOpen) {
          setCommandOpen(false);
          window.requestAnimationFrame(() => previousFocusRef.current?.focus());
        }
        if (mobileOpen) {
          setMobileOpen(false);
          window.requestAnimationFrame(() => mobileToggleRef.current?.focus());
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [commandOpen, mobileOpen]);

  useEffect(() => {
    if (!commandOpen) return;
    const rafId = window.requestAnimationFrame(() => {
      commandDialogRef.current?.focus();
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [commandOpen]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (clickLockedRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    for (const sec of sections) observer.observe(sec);

    const onScrollTop = () => {
      if (clickLockedRef.current) return;
      if (window.scrollY < 180) setActiveSection("");
    };
    window.addEventListener("scroll", onScrollTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScrollTop);
    };
  }, []);

  // Measure and animate droplet whenever activeSection changes or window resizes
  useEffect(() => {
    const updateDropletTarget = () => {
      if (!activeSection) {
        setDropletVisible(false);
        prevXRef.current = null;
        return;
      }

      const el = linkRefs.current[activeSection];
      if (!el) return;

      const nextX = el.offsetLeft;
      const nextW = el.offsetWidth;

      if (prevXRef.current === null) {
        rawDropX.jump(nextX);
        rawDropW.jump(nextW);
        dropX.jump(nextX);
        dropW.jump(nextW);
        setDropletVisible(true);
      } else if (Math.abs(nextX - prevXRef.current) > 1) {
        const dist = Math.abs(nextX - prevXRef.current);
        const stretch = Math.min(1.12 + dist / 480, 1.38);
        rawDropX.set(nextX);
        rawDropW.set(nextW);
        setDropletVisible(true);
        setMorphState((prev) => ({ key: prev.key + 1, stretch }));
      }

      prevXRef.current = nextX;
    };

    updateDropletTarget();
    window.addEventListener("resize", updateDropletTarget, { passive: true });
    return () => window.removeEventListener("resize", updateDropletTarget);
  }, [activeSection, rawDropX, rawDropW, dropX, dropW]);

  const handleNavClick = (id: string) => {
    // Lock IntersectionObserver briefly so smooth scroll doesn't flicker intermediate sections
    clickLockedRef.current = true;
    if (clickLockTimerRef.current) clearTimeout(clickLockTimerRef.current);
    clickLockTimerRef.current = setTimeout(() => {
      clickLockedRef.current = false;
    }, 1250);
    setActiveSection(id);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = headerRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleMouseLeave = () => {
    mouseX.set(-200);
  };

  return (
    <>
      <header
        ref={headerRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="sticky top-0 z-40 border-b border-white/15 bg-[#09090b]/55 backdrop-blur-xl backdrop-saturate-150 shadow-[inset_0_1px_0_rgba(255,255,255,0.16),inset_0_-1px_0_rgba(255,59,69,0.14),0_8px_32px_rgba(0,0,0,0.45)]"
      >
        {/* Subtle static frosted glass sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.08] via-white/[0.01] to-[#FF3B45]/[0.04]"
        />

        {/* Pointer-responsive liquid glass specular highlight */}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: liquidHighlight }}
        />

        {/* Illuminated bottom glass edge */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />

        <div className="relative mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <BrandLogo />

          <nav
            ref={navRef}
            aria-label="Primary Navigation"
            className="relative hidden items-center gap-1 md:flex"
          >
            {/* Liquid water droplet indicator traveling continuously between nav items */}
            {dropletVisible ? (
              <motion.div
                aria-hidden="true"
                style={{ x: dropX, width: dropW }}
                animate={{ opacity: 1 }}
                initial={{ opacity: 0 }}
                transition={{ opacity: { duration: 0.2 } }}
                className="pointer-events-none absolute inset-y-0 left-0 z-0 flex items-center justify-center"
              >
                {/* Stretch -> Squash -> Merge droplet body */}
                <motion.div
                  key={morphState.key}
                  initial={
                    prefersReducedMotion
                      ? false
                      : { scaleX: 1, scaleY: 1 }
                  }
                  animate={
                    prefersReducedMotion
                      ? { scaleX: 1, scaleY: 1 }
                      : {
                        scaleX: [1, morphState.stretch, 0.92, 1.04, 1],
                        scaleY: [1, 0.82, 1.08, 0.97, 1],
                      }
                  }
                  transition={{
                    duration: 0.56,
                    times: [0, 0.28, 0.62, 0.84, 1],
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative h-full w-full rounded-full border border-white/25 bg-gradient-to-b from-white/[0.18] via-white/[0.08] to-[#FF3B45]/[0.14] backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.45),inset_0_-1px_1px_rgba(255,59,69,0.22),0_4px_14px_rgba(0,0,0,0.35)]"
                >
                  {/* Top specular droplet highlight */}
                  <span className="pointer-events-none absolute inset-x-2.5 top-[1px] h-px rounded-full bg-gradient-to-r from-transparent via-white/50 to-transparent" />
                </motion.div>

                {/* Subtle liquid merge ripple */}
                {!prefersReducedMotion && morphState.key > 0 ? (
                  <motion.span
                    key={`ripple-${morphState.key}`}
                    initial={{ scale: 0.86, opacity: 0 }}
                    animate={{ scale: 1.24, opacity: [0, 0.45, 0] }}
                    transition={{
                      duration: 0.52,
                      delay: 0.18,
                      ease: "easeOut",
                    }}
                    className="pointer-events-none absolute inset-0 rounded-full border border-white/30"
                  />
                ) : null}
              </motion.div>
            ) : null}

            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  onClick={() => handleNavClick(item.id)}
                  className={cn(
                    "relative z-10 rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-200",
                    isActive
                      ? "text-white"
                      : "text-zinc-300 hover:bg-white/[0.05] hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            {istTime ? (
              <span
                className="hidden items-center gap-1.5 rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-300 backdrop-blur-sm lg:inline-flex"
                title="Local time in Surampalem, Andhra Pradesh, India"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                IN {istTime} IST
              </span>
            ) : null}

            <button
              type="button"
              onClick={() => {
                previousFocusRef.current =
                  document.activeElement as HTMLElement | null;
                setCommandOpen(true);
              }}
              aria-label="Open quick navigation palette"
              className="hidden items-center gap-1.5 rounded-md border border-white/15 bg-white/[0.05] px-2.5 py-1.5 font-mono text-[11px] text-zinc-200 backdrop-blur-sm transition-colors hover:border-white/25 hover:bg-white/[0.09] hover:text-white sm:inline-flex"
            >
              <Command className="h-3 w-3" aria-hidden="true" />
              <span>K</span>
            </button>

            <button
              ref={mobileToggleRef}
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/15 bg-white/[0.05] text-zinc-100 backdrop-blur-sm md:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <div
          aria-hidden={!mobileOpen}
          className={cn(
            "relative overflow-hidden border-t border-white/12 bg-[#09090b]/80 backdrop-blur-xl transition-all md:hidden",
            mobileOpen ? "max-h-96 py-3" : "hidden max-h-0 border-t-0 py-0"
          )}
        >
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col gap-1 px-4"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  tabIndex={mobileOpen ? 0 : -1}
                  onClick={() => {
                    handleNavClick(item.id);
                    setMobileOpen(false);
                  }}
                  className={cn(
                    "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "bg-white/[0.08] text-white"
                      : "text-zinc-300 hover:bg-white/5 hover:text-white"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </header>

      {commandOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
          onClick={() => {
            setCommandOpen(false);
            window.requestAnimationFrame(() => previousFocusRef.current?.focus());
          }}
        >
          <div
            ref={commandDialogRef}
            tabIndex={-1}
            className="w-full max-w-md overflow-hidden rounded-xl border border-white/15 bg-[#111114]/90 shadow-2xl backdrop-blur-xl outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B45]"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key !== "Tab") return;
              const focusables = commandDialogRef.current?.querySelectorAll<HTMLElement>(
                'button, a[href], [tabindex]:not([tabindex="-1"])'
              );
              if (!focusables || focusables.length === 0) return;
              const first = focusables[0];
              const last = focusables[focusables.length - 1];
              if (e.shiftKey && document.activeElement === first) {
                e.preventDefault();
                last.focus();
              } else if (!e.shiftKey && document.activeElement === last) {
                e.preventDefault();
                first.focus();
              }
            }}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="font-mono text-xs text-zinc-400">
                QUICK JUMP // PORTFOLIO INDEX
              </span>
              <button
                type="button"
                onClick={() => {
                  setCommandOpen(false);
                  window.requestAnimationFrame(() =>
                    previousFocusRef.current?.focus()
                  );
                }}
                className="rounded px-1.5 py-0.5 font-mono text-[11px] text-zinc-400 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF3B45]"
              >
                ESC
              </button>
            </div>
            <div className="divide-y divide-white/5 p-2">
              {NAV_ITEMS.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    handleNavClick(item.id);
                    setCommandOpen(false);
                  }}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm text-zinc-200 transition-colors hover:bg-white/5 hover:text-sky-300"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-zinc-500">
                    0{idx + 1}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
