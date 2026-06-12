"use client";

import { useRef } from "react";
import { EraLogo } from "@/components/EraLogo";
import { GlowBackground } from "@/components/GlowBackground";
import {
  gsap,
  prefersReducedMotion,
  useIsomorphicLayoutEffect,
} from "@/lib/gsap";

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
        data-logo
        className="relative z-10 [filter:drop-shadow(0_0_60px_rgba(0,123,255,0.45))]"
      >
        <EraLogo className="h-20 w-auto text-blue-400 sm:h-24 md:h-32 lg:h-40" />
      </div>

      <p
        data-line
        data-animate
        className="eyebrow relative z-10 mt-10"
      >
        ERA Digital Management
      </p>

      <h1
        data-line
        data-animate
        className="relative z-10 mt-5 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-tightest text-ink-100 sm:text-5xl md:text-6xl lg:text-7xl"
      >
        A new ERA for{" "}
        <span className="accent">business operations</span>.
      </h1>

      <p
        data-line
        data-animate
        className="relative z-10 mt-7 max-w-2xl text-lg leading-relaxed text-ink-300 md:text-xl"
      >
        ERA Digital Management builds BGS™ — Business Growth Systems that help
        businesses save time, reduce costs and grow with clarity.
      </p>

      <a
        data-scroll
        data-animate
        href="#problem"
        className="group absolute bottom-10 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-3 text-ink-500 transition-colors hover:text-ink-300"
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
