"use client";

import { Reveal } from "@/components/Reveal";

const STEPS = [
  {
    number: "01",
    title: "Discover",
    copy: "ERA analyses how your business operates today — tools, people, processes.",
  },
  {
    number: "02",
    title: "Map",
    copy: "Identify bottlenecks, manual tasks and disconnected systems that cost time.",
  },
  {
    number: "03",
    title: "Design",
    copy: "Design the flow, the experience, and the architecture of your system.",
  },
  {
    number: "04",
    title: "Build",
    copy: "Develop, integrate, and deploy the platform to your business environment.",
  },
  {
    number: "05",
    title: "Improve",
    copy: "Analyse usage, gather feedback, and continue optimising the platform.",
  },
];

export function ProcessSection() {
  return (
    <section id="process" className="relative py-28 md:py-40">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">How we work</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-4xl text-3xl font-semibold leading-[1.08] tracking-tightest text-ink-100 sm:text-4xl md:text-5xl">
            From complexity to <span className="accent">clarity</span>.
          </h2>
        </Reveal>

        <Reveal
          as="ol"
          stagger={0.08}
          className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="relative min-h-[230px] rounded-2xl border border-line bg-white/[0.025] p-5"
            >
              <span className="text-4xl font-extrabold text-blue-400/25">
                {step.number}
              </span>
              <h3 className="mt-8 text-xl font-semibold text-ink-100">
                {step.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-ink-500">
                {step.copy}
              </p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default ProcessSection;
