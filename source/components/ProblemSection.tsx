"use client";

import { Reveal } from "@/components/Reveal";

const PAIN_LINES = [
  "Too much admin.",
  "Too many tools.",
  "Too little visibility.",
  "Too much time lost.",
];

const HIDDEN_COSTS = [
  "Repeated tasks",
  "Manual errors",
  "Delayed reports",
  "Scattered client data",
  "Slow decisions",
  "Missed opportunities",
];

export function ProblemSection() {
  return (
    <section
      id="problem"
      className="relative py-28 md:py-40"
    >
      <div className="shell">
        <Reveal>
          <p className="eyebrow">The problem</p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-5xl text-4xl font-semibold leading-[1.05] tracking-tightest text-ink-100 sm:text-5xl md:text-6xl lg:text-7xl">
            Your business is working{" "}
            <span className="accent">harder than it should</span>.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-3xl text-xl leading-relaxed text-ink-300 md:text-2xl">
            Manual processes, disconnected tools and scattered information
            create hidden costs every day.
          </p>
        </Reveal>

        <Reveal
          as="ul"
          stagger={0.12}
          className="mt-16 grid gap-4 md:grid-cols-2"
        >
          {PAIN_LINES.map((line) => (
            <li
              key={line}
              className="rounded-lg border border-line bg-white/[0.025] px-5 py-6 text-2xl font-medium tracking-tight text-ink-100 md:text-3xl"
            >
              {line}
            </li>
          ))}
        </Reveal>

        <Reveal delay={0.05} className="mt-12">
          <p className="max-w-3xl text-2xl font-medium leading-snug text-ink-100 md:text-3xl">
            The cost is not always visible on the screen.
            <span className="block text-ink-300">
              It shows up in the way the business feels every week.
            </span>
          </p>
        </Reveal>

        <Reveal
          as="ul"
          stagger={0.05}
          className="mt-8 flex flex-wrap gap-2"
        >
          {HIDDEN_COSTS.map((cost) => (
            <li
              key={cost}
              className="rounded-lg border border-line px-3 py-2 text-sm text-ink-500"
            >
              {cost}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default ProblemSection;
