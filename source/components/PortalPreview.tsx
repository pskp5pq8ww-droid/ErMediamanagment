"use client";

import Link from "next/link";
import { Reveal } from "@/components/Reveal";

export function PortalPreview() {
  return (
    <section id="portal" className="relative py-32 md:py-40">
      <div className="shell">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow">Client Portal</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 text-3xl font-semibold leading-[1.1] tracking-tightest text-ink-100 sm:text-4xl md:text-5xl">
                A portal built around your{" "}
                <span className="accent">business</span>.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-ink-300">
                ERA is not only a landing page. Clients can track active
                systems, request updates, report issues and monitor the progress
                of their Business Growth System.
              </p>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  href="/portal"
                  className="rounded-full bg-blue-gradient px-6 py-3 text-sm font-semibold text-bg-950 transition-transform hover:scale-[1.03]"
                >
                  Open portal demo
                </Link>
                <Link
                  href="/admin"
                  className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink-100 transition-colors hover:border-blue-400/50"
                >
                  View admin demo
                </Link>
              </div>
              <p className="mt-4 text-xs uppercase tracking-[0.25em] text-ink-500">
                Demo preview · not production-secured
              </p>
            </Reveal>
          </div>

          {/* Mock portal dashboard */}
          <Reveal delay={0.1}>
            <div className="glass relative overflow-hidden rounded-3xl p-6 md:p-8">
              <div
                aria-hidden
                className="pointer-events-none absolute -left-16 -top-16 h-48 w-48 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(0,216,255,0.25), transparent 65%)",
                }}
              />
              <div className="relative">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-ink-100">
                    Your ERA Portal
                  </span>
                  <span className="rounded-full bg-cyan-400/10 px-3 py-1 text-xs text-cyan-400">
                    Active
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3">
                  {[
                    ["Current plan", "Growth"],
                    ["Project status", "In Progress"],
                    ["Active requests", "2"],
                    ["Open bugs", "1"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-xl border border-line bg-white/[0.02] p-4"
                    >
                      <p className="text-xs text-ink-500">{label}</p>
                      <p className="mt-1 text-lg font-semibold text-ink-100">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 space-y-2">
                  {[
                    ["Reporting dashboard v2", "Completed"],
                    ["Driver portal rollout", "In Progress"],
                    ["Invoice automation", "New"],
                  ].map(([task, status]) => (
                    <div
                      key={task}
                      className="flex items-center justify-between rounded-lg border border-line bg-white/[0.02] px-4 py-3 text-sm"
                    >
                      <span className="text-ink-300">{task}</span>
                      <span className="text-xs text-ink-500">{status}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default PortalPreview;
