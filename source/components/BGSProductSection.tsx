"use client";

import { BgsMark } from "@/components/BgsMark";
import { Reveal } from "@/components/Reveal";

const OBJECTIVES = [
  "Save time.",
  "Reduce costs.",
  "Improve visibility.",
  "Enable growth.",
];

const SYSTEM_LAYERS = [
  "Data",
  "Workflows",
  "Portals",
  "Automation",
  "Growth media",
];

const ECOSYSTEM_MODULES = [
  "Customers",
  "Team",
  "Bookings",
  "Inventory",
  "Reports",
  "Tasks",
  "Documents",
  "Automations",
  "Payments",
  "Notifications",
];

export function BGSProductSection() {
  return (
    <section
      id="product"
      className="relative overflow-hidden py-32 md:py-44"
    >
      <div className="shell relative">
        <Reveal>
          <p className="eyebrow">Product</p>
        </Reveal>

        <div className="mt-10 flex flex-col items-start gap-8 md:flex-row md:items-center md:gap-12">
          <Reveal>
            <BgsMark className="h-16 w-16 text-blue-400 md:h-24 md:w-24" />
          </Reveal>
          <Reveal delay={0.05}>
            <div>
              <h2 className="text-6xl font-bold leading-none tracking-tightest text-ink-100 sm:text-7xl md:text-8xl">
                BGS
                <span className="align-super text-2xl text-blue-400 md:text-4xl">
                  ™
                </span>
              </h2>
              <p className="mt-3 text-xl text-ink-300 md:text-2xl">
                Business Growth Systems
              </p>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <p className="mt-14 max-w-3xl text-xl leading-relaxed text-ink-300 md:text-2xl">
            BGS™ is the framework ERA uses to transform manual operations,
            scattered data and disconnected tools into{" "}
            <span className="accent">intelligent digital infrastructure</span>.
            It connects workflows, customer information, reporting, automation
            and digital assets into one clear business system.
          </p>
        </Reveal>

        <Reveal
          as="ul"
          stagger={0.06}
          className="mt-10 flex flex-wrap gap-2"
        >
          {SYSTEM_LAYERS.map((layer) => (
            <li
              key={layer}
              className="rounded-lg border border-blue-400/20 bg-blue-400/[0.06] px-4 py-2 text-sm font-medium text-cyan-400"
            >
              {layer}
            </li>
          ))}
        </Reveal>

        <Reveal delay={0.05}>
          <p className="mt-12 text-sm uppercase tracking-[0.3em] text-ink-500">
            The objective is simple
          </p>
        </Reveal>

        <Reveal as="ul" stagger={0.1} className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {OBJECTIVES.map((o) => (
            <li
              key={o}
              className="rounded-2xl border border-line bg-glass px-6 py-7 text-2xl font-semibold tracking-tight text-ink-100"
            >
              {o}
            </li>
          ))}
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mx-auto mt-16 max-w-2xl rounded-2xl border border-blue-400/20 bg-blue-400/[0.045] px-5 py-6 text-center shadow-glow md:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-400">
              BGS Ecosystem
            </p>
            <p className="mt-2 text-2xl font-semibold text-ink-100 md:text-4xl">
              One operating layer for the moving parts of the business.
            </p>
          </div>
        </Reveal>

        <Reveal
          as="ul"
          stagger={0.04}
          className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5"
        >
          {ECOSYSTEM_MODULES.map((module) => (
            <li
              key={module}
              className="rounded-xl border border-line bg-white/[0.025] px-4 py-5 text-center text-sm font-medium text-ink-300 transition-colors hover:border-blue-400/40 hover:bg-blue-400/[0.06] hover:text-ink-100"
            >
              {module}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default BGSProductSection;
