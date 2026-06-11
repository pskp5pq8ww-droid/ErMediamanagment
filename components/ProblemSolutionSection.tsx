"use client";

import { Reveal } from "@/components/Reveal";

const PROBLEMS = [
  "Too much time spent on repetitive admin",
  "Customer information scattered across tools",
  "Manual reports and delayed visibility",
  "Data trapped in photos, spreadsheets and inboxes",
  "Teams depending on people instead of systems",
  "Missed sales opportunities because client data is not organised",
];

const SOLUTIONS = [
  "Centralised business portals",
  "Clean client databases",
  "Automated document and report generation",
  "Real-time dashboards",
  "Smart filtering of customers and leads",
  "Workflow automation",
  "Better visibility for better decisions",
  "Growth systems built around the business",
];

export function ProblemSolutionSection() {
  return (
    <section id="solutions" className="relative py-32 md:py-40">
      <div className="shell">
        <Reveal>
          <h2 className="max-w-4xl text-3xl font-semibold leading-[1.1] tracking-tightest text-ink-100 sm:text-4xl md:text-5xl">
            Your business already has the information.
            <br className="hidden sm:block" />{" "}
            <span className="accent">BGS turns it into growth.</span>
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-2 lg:gap-8">
          {/* Problems */}
          <Reveal className="rounded-3xl border border-dashed border-white/10 bg-white/[0.015] p-8 md:p-10">
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-ink-500">
              Problems
            </p>
            <ul className="mt-7 space-y-4">
              {PROBLEMS.map((p) => (
                <li key={p} className="flex items-start gap-3 text-base text-ink-300 md:text-lg">
                  <span
                    aria-hidden
                    className="mt-1.5 grid h-4 w-4 shrink-0 place-items-center rounded-full border border-white/15 text-[10px] text-ink-500"
                  >
                    ×
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </Reveal>

          {/* BGS Solutions */}
          <Reveal
            delay={0.1}
            className="glass relative overflow-hidden rounded-3xl p-8 md:p-10"
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl"
              style={{
                background:
                  "radial-gradient(circle, rgba(0,123,255,0.3), transparent 65%)",
              }}
            />
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-blue-400">
              BGS Solutions
            </p>
            <ul className="mt-7 space-y-4">
              {SOLUTIONS.map((s) => (
                <li key={s} className="flex items-start gap-3 text-base text-ink-100 md:text-lg">
                  <span
                    aria-hidden
                    className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-blue-gradient text-[10px] font-bold text-bg-950"
                  >
                    ✓
                  </span>
                  {s}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default ProblemSolutionSection;
