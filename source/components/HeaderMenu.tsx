"use client";

import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { EraLogo } from "@/components/EraLogo";

type NavItem = { label: string; href: string };

const NAV: NavItem[] = [
  { label: "Problems", href: "/#problem" },
  { label: "BGS™", href: "/#product" },
  { label: "Product", href: "/#demo" },
  { label: "Industries", href: "/#industries" },
  { label: "Proof", href: "/#case-study" },
  { label: "Process", href: "/#process" },
];

export function HeaderMenu() {
  const [open, setOpen] = useState(false);
  const [progress, setProgress] = useState(0);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0);
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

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
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/[0.06] bg-bg-950/70 backdrop-blur-xl">
        <div
          aria-hidden
          className="absolute left-0 top-0 h-0.5 bg-blue-gradient"
          style={{ width: `${progress}%` }}
        />
        <div className="shell flex h-20 items-center justify-between gap-6">
          <Link href="/#top" className="shrink-0" aria-label="ERA home">
            <EraLogo className="h-7 w-auto text-blue-400 [filter:drop-shadow(0_0_24px_rgba(0,123,255,0.35))]" />
          </Link>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Main">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-[13px] font-medium text-ink-300 transition-colors hover:text-ink-100"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link
            href="/#contact"
            className="hidden rounded-full bg-blue-gradient px-5 py-2.5 text-sm font-semibold text-bg-950 shadow-[0_0_40px_rgba(0,120,255,0.3)] transition-transform hover:scale-[1.03] lg:inline-flex"
          >
            Get started
          </Link>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="group relative grid h-11 w-11 place-items-center rounded-full border border-line bg-glass backdrop-blur-md transition-colors hover:border-blue-400/50 lg:hidden"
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
