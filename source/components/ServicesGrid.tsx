"use client";

import { Reveal } from "@/components/Reveal";

const MODULES = [
  {
    title: "BGS Operations",
    copy: "The daily layer: requests, bookings, internal workflows and portals.",
    items: [
      "Business portals",
      "Booking systems",
      "Request tracking",
      "Staff/client portals",
    ],
  },
  {
    title: "BGS Data",
    copy: "The visibility layer: clean information for faster decisions.",
    items: [
      "Client databases",
      "Smart filtering",
      "Dashboards",
      "Reports",
    ],
  },
  {
    title: "BGS Automation",
    copy: "The efficiency layer: repetitive tasks handled by connected systems.",
    items: [
      "Forms",
      "Document generation",
      "Emails & reminders",
      "AI-assisted workflows",
    ],
  },
  {
    title: "BGS Growth Media",
    copy: "The trust layer: visual assets that support marketing, sales and customer confidence.",
    items: [
      "Product photography",
      "Business photography",
      "Event coverage",
      "Video & brand content",
    ],
  },
];

export function ServicesGrid() {
  return (
    <section id="modules" className="relative py-28 md:py-40">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">BGS Modules</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-4xl text-3xl font-semibold leading-[1.1] tracking-tightest text-ink-100 sm:text-4xl md:text-5xl">
            Not separate services. One connected{" "}
            <span className="accent">growth system</span>.
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-300">
            ERA combines software, automation, data and content when the
            business needs them. Each module exists to strengthen the system.
          </p>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="mt-14 rounded-2xl border border-blue-400/20 bg-blue-400/[0.045] px-5 py-5 text-center shadow-glow md:px-8">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-cyan-400">
              ERA Digital Management
            </p>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-ink-100 md:text-4xl">
              BGS™ as the operating layer
            </p>
          </div>
        </Reveal>

        <Reveal
          as="ul"
          stagger={0.08}
          className="mt-5 grid gap-5 lg:grid-cols-4"
        >
          {MODULES.map((module) => (
            <li
              key={module.title}
              className="group relative overflow-hidden rounded-2xl border border-line bg-white/[0.025] p-6 transition-colors duration-300 hover:border-blue-400/40"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute -right-10 -top-10 h-28 w-28 rounded-full opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-100"
                style={{
                  background:
                    "radial-gradient(circle, rgba(0,123,255,0.35), transparent 70%)",
                }}
              />
              <div className="relative">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-blue-400">
                  module
                </span>
                <h3 className="mt-4 text-xl font-semibold text-ink-100">
                  {module.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-500">
                  {module.copy}
                </p>
                <div className="mt-6 space-y-2">
                  {module.items.map((item) => (
                    <div
                      key={item}
                      className="rounded-lg border border-line bg-bg-900/60 px-3 py-2 text-sm text-ink-300"
                    >
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default ServicesGrid;
