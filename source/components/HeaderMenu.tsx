"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { EraLogo } from "@/components/EraLogo";

type NavItem = { label: string; href: string };

// First version: links simply scroll to sections on the landing page.
// Using "/#id" so they also work from the /portal and /admin routes.
const NAV: NavItem[] = [
  { label: "Problems", href: "/#problem" },
  { label: "BGS", href: "/#product" },
  { label: "Proof", href: "/#case-study" },
  { label: "Modules", href: "/#modules" },
  { label: "Portal", href: "/#portal" },
  { label: "Contact", href: "/#contact" },
];

export function HeaderMenu() {
  const [open, setOpen] = useState(false);

  const close = useCallback(() => setOpen(false), []);

  // Lock body scroll + close on Escape while the overlay is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      {/* Minimal header — only the hamburger, top-left. */}
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="flex items-center justify-between px-5 py-5 md:px-8 md:py-6">
          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="group relative grid h-11 w-11 place-items-center rounded-full border border-line bg-glass backdrop-blur-md transition-colors hover:border-blue-400/50"
          >
            <span className="sr-only">Menu</span>
            <span className="relative block h-[14px] w-5">
              <span
                className={`absolute left-0 block h-[2px] w-5 rounded-full bg-ink-100 transition-all duration-300 ${
                  open ? "top-1/2 -translate-y-1/2 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1/2 block h-[2px] w-5 -translate-y-1/2 rounded-full bg-ink-100 transition-all duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 block h-[2px] w-5 rounded-full bg-ink-100 transition-all duration-300 ${
                  open ? "top-1/2 -translate-y-1/2 -rotate-45" : "bottom-0"
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Full-screen overlay menu */}
      <div
        className={`fixed inset-0 z-[55] transition-opacity duration-500 ${
          open
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
        aria-hidden={!open}
      >
        {/* dim + glass backdrop */}
        <div
          className="absolute inset-0 bg-bg-950/80 backdrop-blur-xl"
          onClick={close}
        />

        <nav className="relative flex h-full flex-col justify-center px-8 md:px-16">
          <EraLogo className="mb-12 h-7 w-auto text-blue-400" />
          <ul className="space-y-2">
            {NAV.map((item, i) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={close}
                  className="group inline-flex items-baseline gap-4 py-2 text-4xl font-semibold tracking-tightest text-ink-100 transition-colors hover:text-blue-400 md:text-6xl"
                  style={{
                    transitionDelay: open ? `${120 + i * 60}ms` : "0ms",
                    transform: open ? "translateY(0)" : "translateY(20px)",
                    opacity: open ? 1 : 0,
                    transitionProperty: "transform, opacity, color",
                    transitionDuration: "600ms",
                  }}
                >
                  <span className="text-sm font-mono text-ink-500 transition-colors group-hover:text-cyan-400">
                    0{i + 1}
                  </span>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <p className="mt-12 max-w-xs text-sm text-ink-500">
            ERA Digital Management — digital management and Business Growth
            Systems for Australian businesses.
          </p>
        </nav>
      </div>
    </>
  );
}

export default HeaderMenu;
