"use client";

import { Reveal } from "@/components/Reveal";

const PAIN_LINES = [
  {
    title: "Too much admin.",
    copy: "Repeated manual work absorbs hours that should be spent serving customers and improving the business.",
    tone: "bg-[#FF453A]",
  },
  {
    title: "Too many tools.",
    copy: "Messages, spreadsheets, calendars and software all hold a different piece of the operation.",
    tone: "bg-[#FF9F0A]",
  },
  {
    title: "Too little visibility.",
    copy: "Owners and managers cannot see what is happening quickly enough to make confident decisions.",
    tone: "bg-[#BF5AF2]",
  },
  {
    title: "Too much time lost.",
    copy: "Every workaround creates another delay, another duplicated task and another hidden cost.",
    tone: "bg-[#FF375F]",
  },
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
          className="mt-16 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PAIN_LINES.map((line) => (
            <li
              key={line.title}
              className="group rounded-2xl border border-line bg-white/[0.025] px-5 py-6 transition-colors hover:border-blue-400/30"
            >
              <span
                aria-hidden
                className={`block h-2.5 w-2.5 rounded-full ${line.tone}`}
              />
              <h3 className="mt-6 text-xl font-semibold text-ink-100">
                {line.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-500">
                {line.copy}
              </p>
            </li>
          ))}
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
