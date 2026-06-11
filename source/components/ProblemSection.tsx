"use client";

import { Reveal } from "@/components/Reveal";

const QUIET_COSTS = [
  "Photos sent at the end of the day.",
  "Information copied manually into spreadsheets.",
  "Customer data scattered across inboxes.",
  "Reports created too late to be useful.",
  "Teams working without a single source of truth.",
];

export function ProblemSection() {
  return (
    <section
      id="problem"
      className="relative py-32 md:py-44"
    >
      <div className="shell">
        <Reveal>
          <p className="eyebrow">The problem</p>
        </Reveal>

        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tightest text-ink-100 sm:text-5xl md:text-6xl lg:text-7xl">
            The hidden cost of <span className="accent">manual work</span>.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-3xl text-xl leading-relaxed text-ink-300 md:text-2xl">
            Every business has processes that quietly consume{" "}
            <span className="text-blue-400">time</span>, create{" "}
            <span className="text-blue-400">errors</span> and slow down{" "}
            <span className="text-blue-400">growth</span>.
          </p>
        </Reveal>

        <Reveal
          as="ul"
          stagger={0.12}
          className="mt-14 max-w-3xl divide-y divide-line border-y border-line"
        >
          {QUIET_COSTS.map((line) => (
            <li
              key={line}
              className="py-5 text-lg text-ink-500 transition-colors hover:text-ink-300 md:text-2xl"
            >
              {line}
            </li>
          ))}
        </Reveal>

        <Reveal delay={0.05} className="mt-16 max-w-3xl">
          <p className="text-2xl font-medium leading-snug text-ink-100 md:text-3xl">
            In Australia, <span className="accent">time is expensive</span>.
          </p>
          <p className="mt-3 text-2xl font-medium leading-snug text-ink-300 md:text-3xl">
            Every repetitive task has a real operational{" "}
            <span className="text-blue-400">cost</span>.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

export default ProblemSection;
