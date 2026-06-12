"use client";

import { Reveal } from "@/components/Reveal";

const SIGNALS = [
  ["Hours lost / week", "8"],
  ["Example labour cost", "$45/h"],
  ["Annual time value", "$18,720"],
];

const OUTCOMES = [
  "Manual errors reduced",
  "Faster reporting",
  "Better visibility",
  "Less repeated admin",
];

export function SavingsSection() {
  return (
    <section id="roi" className="relative overflow-hidden py-28 md:py-40">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div>
            <Reveal>
              <p className="eyebrow">Time value</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 max-w-3xl text-3xl font-semibold leading-[1.08] tracking-tightest text-ink-100 sm:text-4xl md:text-5xl">
                How much time is your business{" "}
                <span className="accent">losing every week?</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-lg text-lg leading-relaxed text-ink-300">
                When repetitive admin becomes a system problem, the cost is no
                longer invisible. This is an example scenario, not a guaranteed
                savings claim.
              </p>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-2xl border border-line bg-white/[0.025] p-6 shadow-card md:p-8">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(0,216,255,0.22), transparent 65%)",
                }}
              />

              <div className="relative">
                <div className="flex items-center justify-between gap-4 border-b border-line pb-5">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.24em] text-ink-500">
                      Example calculator
                    </p>
                    <p className="mt-2 text-xl font-semibold text-ink-100">
                      Admin time converted into business visibility.
                    </p>
                  </div>
                  <span className="hidden rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-3 py-2 text-xs font-medium text-cyan-400 sm:inline-flex">
                    estimate
                  </span>
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-3">
                  {SIGNALS.map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-lg border border-line bg-bg-900/70 p-4"
                    >
                      <p className="text-xs text-ink-500">{label}</p>
                      <p className="mt-2 text-2xl font-semibold tracking-tight text-ink-100">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-7 rounded-lg border border-blue-400/20 bg-blue-400/[0.06] p-5">
                  <p className="text-sm font-medium text-blue-400">
                    BGS focus
                  </p>
                  <div className="mt-4 grid gap-2 sm:grid-cols-2">
                    {OUTCOMES.map((outcome) => (
                      <div
                        key={outcome}
                        className="flex items-center gap-3 text-sm text-ink-300"
                      >
                        <span
                          aria-hidden
                          className="h-1.5 w-1.5 rounded-full bg-cyan-400"
                        />
                        {outcome}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default SavingsSection;
