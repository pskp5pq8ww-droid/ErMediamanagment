"use client";

import { useRef, useState } from "react";
import { EraLogo } from "@/components/EraLogo";
import { BgsMark } from "@/components/BgsMark";
import {
  gsap,
  ScrollTrigger,
  isMobile,
  prefersReducedMotion,
  useIsomorphicLayoutEffect,
} from "@/lib/gsap";

const OLD_WORDS = [
  "Slow processes.",
  "Scattered information.",
  "Repeated tasks.",
  "Hidden costs.",
];

export function OldEraNewEra() {
  const root = useRef<HTMLElement>(null);
  const pin = useRef<HTMLDivElement>(null);
  const [reduced, setReduced] = useState(false);

  useIsomorphicLayoutEffect(() => {
    const el = root.current;
    const pinEl = pin.current;
    if (!el || !pinEl) return;

    if (prefersReducedMotion()) {
      setReduced(true);
      return;
    }

    const mobile = isMobile();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom bottom",
          scrub: 1,
          pin: pinEl,
          anticipatePin: 1,
        },
      });

      const logoBlur = mobile ? "blur(0px)" : "blur(16px)";

      tl
        // 1 — the old era was manual
        .fromTo("[data-phase='1']", { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 1 })
        .to("[data-phase='1']", { opacity: 0, y: -30, duration: 1 }, "+=1.2")
        // 2 — the cost words
        .fromTo(
          "[data-word]",
          { opacity: 0, y: 28 },
          { opacity: 1, y: 0, stagger: 0.4, duration: 1 },
        )
        .to("[data-phase='2']", { opacity: 0, y: -30, duration: 1 }, "+=1.4")
        // 3 — logo + glow reveal
        .fromTo(
          "[data-logo]",
          { opacity: 0, scale: 0.7, filter: logoBlur },
          { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1.6 },
        )
        .fromTo(
          "[data-glow]",
          { opacity: 0, scale: 0.5 },
          { opacity: 1, scale: 1.15, duration: 1.6 },
          "<",
        )
        // 4 — a new era begins
        .fromTo(
          "[data-phase='4']",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1 },
          "+=0.4",
        )
        .to("[data-logo]", { scale: 0.78, y: -70, duration: 1.2 }, "+=1.2")
        .to("[data-phase='4']", { opacity: 0, y: -30, duration: 1 }, "<")
        // 5 — powered by BGS
        .fromTo(
          "[data-phase='5']",
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1.2 },
          "<0.2",
        );

      // make sure measurements are correct once fonts/layout settle
      ScrollTrigger.refresh();
    }, el);

    return () => ctx.revert();
  }, []);

  // ---- Reduced-motion / static fallback ----------------------------------
  if (reduced) {
    return (
      <section id="newera" className="relative py-32 text-center md:py-40">
        <div className="shell flex flex-col items-center gap-12">
          <p className="text-2xl font-medium text-ink-500 md:text-3xl">
            The old era was manual.
          </p>
          <ul className="flex flex-wrap justify-center gap-3 text-ink-500">
            {OLD_WORDS.map((w) => (
              <li key={w} className="rounded-full border border-line px-4 py-1.5 text-sm">
                {w}
              </li>
            ))}
          </ul>
          <EraLogo className="h-20 w-auto text-blue-400 md:h-28" />
          <p className="max-w-2xl text-2xl font-medium leading-snug text-ink-100 md:text-4xl">
            A new era begins when your business becomes a{" "}
            <span className="accent">system</span>.
          </p>
          <BgsBadge />
        </div>
      </section>
    );
  }

  // ---- Animated pinned scrollytelling ------------------------------------
  return (
    <section ref={root} id="newera" className="relative h-[420vh]">
      <div
        ref={pin}
        className="relative flex h-[100svh] items-center justify-center overflow-hidden px-6 text-center"
      >
        {/* moving gradient glow behind the logo */}
        <div
          data-glow
          className="pointer-events-none absolute left-1/2 top-1/2 h-[90vmin] w-[90vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-[80px] will-change-transform animate-gradient-drift"
          style={{
            background:
              "radial-gradient(circle, var(--glow-blue) 0%, var(--glow-cyan) 35%, transparent 65%)",
          }}
        />

        {/* phase 1 */}
        <p
          data-phase="1"
          className="absolute max-w-3xl text-3xl font-medium text-ink-300 opacity-0 sm:text-4xl md:text-6xl"
        >
          The old era was{" "}
          <span className="text-ink-500">manual</span>.
        </p>

        {/* phase 2 */}
        <ul
          data-phase="2"
          className="absolute flex flex-col gap-3 text-2xl font-medium text-ink-500 sm:text-3xl md:text-5xl"
        >
          {OLD_WORDS.map((w) => (
            <li key={w} data-word className="opacity-0">
              {w}
            </li>
          ))}
        </ul>

        {/* logo (phase 3) */}
        <div
          data-logo
          className="absolute z-10 opacity-0 [filter:drop-shadow(0_0_60px_rgba(0,123,255,0.5))]"
        >
          <EraLogo className="h-24 w-auto text-blue-400 sm:h-28 md:h-36 lg:h-44" />
        </div>

        {/* phase 4 */}
        <p
          data-phase="4"
          className="absolute bottom-[18%] max-w-3xl text-2xl font-medium leading-snug text-ink-100 opacity-0 sm:text-3xl md:text-5xl"
        >
          A new era begins when your business becomes a{" "}
          <span className="accent">system</span>.
        </p>

        {/* phase 5 — BGS reveal */}
        <div
          data-phase="5"
          className="absolute bottom-[16%] opacity-0"
        >
          <BgsBadge />
        </div>
      </div>
    </section>
  );
}

function BgsBadge() {
  return (
    <div className="flex flex-col items-center gap-4">
      <BgsMark className="h-12 w-12 text-blue-400 md:h-14 md:w-14" />
      <div>
        <p className="text-xs uppercase tracking-[0.3em] text-ink-500">
          Powered by
        </p>
        <p className="mt-2 text-3xl font-semibold tracking-tight text-ink-100 md:text-4xl">
          BGS<span className="align-super text-base text-blue-400">™</span>
        </p>
        <p className="mt-1 text-sm text-ink-300 md:text-base">
          Business Growth Systems
        </p>
      </div>
    </div>
  );
}

export default OldEraNewEra;
