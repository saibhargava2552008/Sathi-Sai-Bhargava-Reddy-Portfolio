"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Command, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_ITEMS = [
  { label: "About", href: "/#about" },
  { label: "Featured", href: "/#featured" },
  { label: "Projects", href: "/#projects" },
  { label: "Skills", href: "/#skills" },
  { label: "Achievements", href: "/#achievements" },
  { label: "Lab", href: "/#lab" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [istTime, setIstTime] = useState<string>("");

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
        setCommandOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCommandOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/8 bg-[#09090b]/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-sky-400/30 bg-sky-400/10 font-mono text-xs text-sky-300">
              SB
            </span>
            <span className="hidden sm:inline">Sai Bhargava Reddy</span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-1.5 text-xs font-medium text-zinc-400 transition-colors hover:bg-white/5 hover:text-zinc-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            {istTime ? (
              <span
                className="hidden items-center gap-1.5 rounded-md border border-white/8 bg-white/[0.02] px-2.5 py-1 font-mono text-[11px] text-zinc-400 lg:inline-flex"
                title="Local time in Surampalem, Andhra Pradesh, India"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                IN {istTime} IST
              </span>
            ) : null}

            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Open quick navigation palette"
              className="hidden items-center gap-1.5 rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-[11px] text-zinc-300 transition-colors hover:border-white/20 hover:text-white sm:inline-flex"
            >
              <Command className="h-3 w-3" aria-hidden="true" />
              <span>K</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label="Toggle navigation menu"
              className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-white/[0.03] text-zinc-200 md:hidden"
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
          className={cn(
            "overflow-hidden border-t border-white/8 bg-[#09090b] transition-all md:hidden",
            mobileOpen ? "max-h-96 py-3" : "max-h-0 border-t-0 py-0"
          )}
        >
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col gap-1 px-4"
          >
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-zinc-300 hover:bg-white/5 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {commandOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/70 px-4 pt-24 backdrop-blur-sm"
          onClick={() => setCommandOpen(false)}
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-xl border border-white/15 bg-[#111114] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
              <span className="font-mono text-xs text-zinc-400">
                QUICK JUMP // PORTFOLIO INDEX
              </span>
              <button
                type="button"
                onClick={() => setCommandOpen(false)}
                className="rounded px-1.5 py-0.5 font-mono text-[11px] text-zinc-400 hover:bg-white/10 hover:text-white"
              >
                ESC
              </button>
            </div>
            <div className="divide-y divide-white/5 p-2">
              {NAV_ITEMS.map((item, idx) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setCommandOpen(false)}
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
