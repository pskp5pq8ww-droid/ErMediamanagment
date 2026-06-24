"use client";

import { useRef } from "react";
import { EraLogo } from "@/components/EraLogo";
import { GlowBackground } from "@/components/GlowBackground";
import {
  gsap,
  prefersReducedMotion,
  useIsomorphicLayoutEffect,
} from "@/lib/gsap";

const TOOL_CARDS = [
  {
    label: "Spreadsheets",
    tone: "bg-[#30D158]",
    className: "left-[8%] top-[28%] animate-float-slow",
  },
  {
    label: "WhatsApp groups",
    tone: "bg-[#34C759]",
    className: "right-[9%] top-[25%] animate-float",
  },
  {
    label: "Calendar app",
    tone: "bg-[#007AFF]",
    className: "left-[4%] bottom-[24%] animate-float",
  },
  {
    label: "Paper forms",
    tone: "bg-[#FF9F0A]",
    className: "right-[3%] bottom-[26%] animate-float-slow",
  },
  {
    label: "Separate apps",
    tone: "bg-[#BF5AF2]",
    className: "left-[4%] top-[52%] animate-float",
  },
  {
    label: "Manual reports",
    tone: "bg-[#FF453A]",
    className: "right-[5%] top-[56%] animate-float-slow",
  },
];

export function HeroIntro() {
  const root = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      gsap.set(el.querySelectorAll("[data-animate]"), { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from("[data-glow]", { scale: 0.55, opacity: 0, duration: 1.6 })
        .from(
          "[data-logo]",
          { opacity: 0, scale: 0.92, y: 14, duration: 1.2 },
          "-=1.2",
        )
        .from(
          "[data-line]",
          { opacity: 0, y: 22, duration: 0.9, stagger: 0.15 },
          "-=0.7",
        )
        .from("[data-scroll]", { opacity: 0, duration: 0.8 }, "-=0.3");
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root}
      id="top"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      <div data-glow className="absolute inset-0">
        <GlowBackground intense />
      </div>

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="pointer-events-none absolute inset-0 hidden xl:block">
        {TOOL_CARDS.map((card) => (
          <div
            key={card.label}
            className={`absolute rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-ink-300 shadow-card backdrop-blur-md ${card.className}`}
          >
            <span
              className={`mr-2 inline-block h-2 w-2 rounded-full ${card.tone}`}
              aria-hidden
            />
            {card.label}
          </div>
        ))}
      </div>

      <div
        data-logo
        className="relative z-10 [filter:drop-shadow(0_0_60px_rgba(0,123,255,0.45))]"
      >
        <EraLogo className="h-16 w-auto text-blue-400 sm:h-20 md:h-24 lg:h-28" />
      </div>

      <p
        data-line
        data-animate
        className="eyebrow relative z-10 mt-6"
      >
        ERA Digital Management
      </p>

      <h1
        data-line
        data-animate
        className="relative z-10 mt-5 max-w-5xl text-4xl font-bold leading-[1.04] tracking-tightest text-ink-100 sm:text-5xl md:text-6xl lg:text-7xl"
      >
        Your business should not depend on{" "}
        <span className="accent">disconnected systems</span>
      </h1>

      <p
        data-line
        data-animate
        className="relative z-10 mt-5 max-w-2xl text-lg leading-relaxed text-ink-300 md:text-xl"
      >
        ERA designs digital operating systems built around the way your
        business actually works.
      </p>

      <div
        data-line
        data-animate
        className="relative z-10 mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row"
      >
        <a
          href="#contact"
          className="inline-flex items-center gap-3 rounded-full bg-blue-gradient px-7 py-3.5 text-base font-semibold text-bg-950 shadow-[0_0_40px_rgba(0,120,255,0.3)] transition-transform hover:scale-[1.03]"
        >
          Build your system
          <span aria-hidden>→</span>
        </a>
        <a
          href="#product"
          className="inline-flex items-center rounded-full border border-white/12 bg-white/[0.025] px-7 py-3.5 text-base font-semibold text-ink-100 transition-colors hover:border-blue-400/50"
        >
          Explore BGS™
        </a>
      </div>

      <a
        data-scroll
        data-animate
        href="#problem"
        className="group absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-ink-500 transition-colors hover:text-ink-300"
      >
        <span className="text-xs uppercase tracking-[0.3em]">
          Scroll to discover BGS™
        </span>
        <span className="animate-bob text-blue-400" aria-hidden>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </span>
      </a>
    </section>
  );
}

export default HeroIntro;
