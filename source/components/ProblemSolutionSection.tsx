"use client";

import { Reveal } from "@/components/Reveal";

const INPUTS = [
  "Bookings",
  "Forms",
  "Photos",
  "Spreadsheets",
  "Messages",
  "Customer data",
];

const OUTPUTS = [
  "Portals",
  "Databases",
  "Dashboards",
  "Reports",
  "Automations",
  "Growth assets",
];

export function ProblemSolutionSection() {
  return (
    <section id="solutions" className="relative py-28 md:py-36">
      <div className="shell">
        <Reveal>
          <h2 className="max-w-4xl text-3xl font-semibold leading-[1.1] tracking-tightest text-ink-100 sm:text-4xl md:text-5xl">
            Your business already has the information.
            <br className="hidden sm:block" />{" "}
            <span className="accent">BGS turns it into growth.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-16 grid gap-5 lg:grid-cols-[1fr_auto_1fr] lg:items-center">
            <FlowColumn label="raw business inputs" items={INPUTS} />

            <div className="relative mx-auto grid h-32 w-32 place-items-center rounded-full border border-blue-400/30 bg-blue-400/[0.08] text-center shadow-glow md:h-40 md:w-40">
              <div
                aria-hidden
                className="absolute inset-[-22px] rounded-full border border-cyan-400/10"
              />
              <p className="text-3xl font-semibold tracking-tight text-ink-100 md:text-4xl">
                BGS<span className="align-super text-sm text-blue-400">™</span>
              </p>
            </div>

            <FlowColumn label="connected growth system" items={OUTPUTS} active />
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mt-10 max-w-3xl text-xl leading-relaxed text-ink-300 md:text-2xl">
            ERA manages the digital environment businesses need to operate,
            communicate, sell and grow.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function FlowColumn({
  label,
  items,
  active = false,
}: {
  label: string;
  items: string[];
  active?: boolean;
}) {
  return (
    <div
      className={`rounded-2xl border p-5 md:p-6 ${
        active
          ? "border-blue-400/25 bg-blue-400/[0.05]"
          : "border-line bg-white/[0.018]"
      }`}
    >
      <p
        className={`font-mono text-xs uppercase tracking-[0.22em] ${
          active ? "text-cyan-400" : "text-ink-500"
        }`}
      >
        {label}
      </p>
      <div className="mt-5 grid gap-2 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item}
            className="rounded-lg border border-line bg-bg-900/70 px-4 py-3 text-sm font-medium text-ink-300"
          >
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProblemSolutionSection;
