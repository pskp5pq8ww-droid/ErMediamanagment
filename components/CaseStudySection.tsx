"use client";

import { useRef } from "react";
import { Reveal } from "@/components/Reveal";
import {
  gsap,
  prefersReducedMotion,
  useIsomorphicLayoutEffect,
} from "@/lib/gsap";

const RESULTS = [
  "Less manual work",
  "Fewer errors",
  "Faster reporting",
  "Better operational visibility",
];

export function CaseStudySection() {
  const root = useRef<HTMLElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = root.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      gsap.set(el.querySelectorAll("[data-col]"), { opacity: 1, x: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.from("[data-col='before']", {
        opacity: 0,
        x: -40,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-grid]", start: "top 75%", once: true },
      });
      gsap.from("[data-col='after']", {
        opacity: 0,
        x: 40,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: "[data-grid]", start: "top 75%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={root} id="case-study" className="relative py-32 md:py-40">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">Real example</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-4xl text-3xl font-semibold leading-[1.08] tracking-tightest text-ink-100 sm:text-4xl md:text-5xl">
            From photos and manual entry to{" "}
            <span className="accent">instant operational visibility</span>.
          </h2>
        </Reveal>

        <div
          data-grid
          className="mt-16 grid gap-6 md:grid-cols-2 md:gap-8"
        >
          {/* BEFORE — the manual, scattered reality */}
          <div
            data-col="before"
            className="relative rounded-3xl border border-dashed border-white/10 bg-white/[0.015] p-8"
          >
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-ink-500">
              Before
            </span>
            <p className="mt-5 text-lg leading-relaxed text-ink-300">
              A depot of drivers had to send a photo at the end of the day with
              their hours. Someone had to manually read those photos, extract
              the information and digitise the data.
            </p>

            <div className="mt-8 flex flex-wrap gap-3" aria-hidden>
              {["IMG_4821.jpg", "hours_mon.jpg", "shift.png", "note.jpg"].map(
                (f, i) => (
                  <span
                    key={f}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-xs text-ink-500"
                    style={{ transform: `rotate(${(i % 2 ? 1 : -1) * (1 + i)}deg)` }}
                  >
                    {f}
                  </span>
                ),
              )}
            </div>
            <p className="mt-6 font-mono text-xs text-ink-500/70" aria-hidden>
              spreadsheet → copy → paste → repeat
            </p>
          </div>

          {/* AFTER — the ERA digital system */}
          <div
            data-col="after"
            className="glass relative overflow-hidden rounded-3xl p-8"
          >
            <div
              className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(0,123,255,0.35), transparent 65%)",
              }}
            />
            <span className="text-xs font-medium uppercase tracking-[0.25em] text-blue-400">
              After
            </span>
            <p className="mt-5 text-lg leading-relaxed text-ink-100">
              ERA built a web-based reporting system where drivers enter their
              daily data directly. The information is filtered, organised and
              delivered instantly.
            </p>

            <div className="mt-8 space-y-2" aria-hidden>
              <div className="flex items-center justify-between rounded-lg border border-line bg-white/[0.02] px-4 py-2.5 text-xs">
                <span className="text-ink-500">Driver</span>
                <span className="text-ink-500">Hours</span>
                <span className="text-ink-500">Status</span>
              </div>
              {[
                ["J. Morgan", "8.5h"],
                ["A. Singh", "7.0h"],
                ["L. Tran", "9.0h"],
              ].map(([name, hrs]) => (
                <div
                  key={name}
                  className="flex items-center justify-between rounded-lg border border-line bg-white/[0.02] px-4 py-2.5 text-sm text-ink-300"
                >
                  <span>{name}</span>
                  <span className="font-mono">{hrs}</span>
                  <span className="text-cyan-400">● Logged</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* RESULT */}
        <Reveal as="ul" stagger={0.1} className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {RESULTS.map((r) => (
            <li
              key={r}
              className="rounded-xl border border-line bg-glass px-5 py-4 text-sm font-medium text-ink-100"
            >
              {r}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default CaseStudySection;
