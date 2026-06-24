"use client";

import { Reveal } from "@/components/Reveal";

const DISCONNECTED_TOOLS = [
  { label: "Staff shifts", detail: "Roster app", tone: "bg-[#FF9F0A]" },
  { label: "WhatsApp messages", detail: "Daily requests", tone: "bg-[#30D158]" },
  { label: "Inventory", detail: "Spreadsheet", tone: "bg-[#34C759]" },
  { label: "Accounting", detail: "Separate software", tone: "bg-[#BF5AF2]" },
];

const CONNECTED_OUTPUTS = [
  { label: "Bookings", detail: "Centralised", tone: "bg-cyan-400" },
  { label: "Customer data", detail: "Organised", tone: "bg-cyan-400" },
  { label: "Reports", detail: "Instant", tone: "bg-cyan-400" },
  { label: "Automations", detail: "Connected", tone: "bg-cyan-400" },
];

const COSTS = [
  "Lost time",
  "Repeated admin",
  "Manual errors",
  "Slow decisions",
  "Higher labour cost",
  "Missed sales",
];

export function BusinessChaosSection() {
  return (
    <section id="chaos" className="relative overflow-hidden py-28 md:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-30 blur-[90px]"
        style={{
          background:
            "radial-gradient(circle, rgba(0,123,255,0.32), transparent 64%)",
        }}
      />

      <div className="shell relative">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
          <div>
            <Reveal>
              <p className="eyebrow">Operational chaos</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 max-w-3xl text-3xl font-semibold leading-[1.08] tracking-tightest text-ink-100 sm:text-4xl md:text-5xl">
                One business. Too many{" "}
                <span className="accent">disconnected tools</span>.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-7 max-w-lg text-lg leading-relaxed text-ink-300">
                A restaurant can look organised from the outside while the
                inside runs across messages, spreadsheets, folders and separate
                apps.
              </p>
            </Reveal>
            <Reveal
              as="ul"
              stagger={0.06}
              className="mt-8 flex max-w-xl flex-wrap gap-2"
            >
              {COSTS.map((cost) => (
                <li
                  key={cost}
                  className="rounded-lg border border-line bg-white/[0.025] px-3 py-2 text-sm text-ink-500"
                >
                  {cost}
                </li>
              ))}
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="relative min-h-[620px] overflow-hidden rounded-2xl border border-line bg-white/[0.018] p-5 shadow-card sm:min-h-[560px] md:p-7">
              <div
                aria-hidden
                className="absolute inset-0 opacity-[0.14]"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                  backgroundSize: "44px 44px",
                }}
              />

              <div className="relative flex h-full min-h-[580px] flex-col justify-between sm:min-h-[520px]">
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-ink-500">
                    Restaurant operation
                  </span>
                  <span className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-cyan-400">
                    live business
                  </span>
                </div>

                <div className="relative mt-7 grid flex-1 items-center gap-4 sm:grid-cols-[1fr_auto_1fr]">
                  <div className="grid gap-3">
                    {DISCONNECTED_TOOLS.map((tool, index) => (
                      <ToolCard key={tool.label} {...tool} index={index} />
                    ))}
                  </div>

                  <div className="relative mx-auto grid h-36 w-36 place-items-center rounded-full border border-blue-400/35 bg-blue-400/[0.08] text-center shadow-glow md:h-44 md:w-44">
                    <div
                      aria-hidden
                      className="absolute inset-[-22px] rounded-full border border-cyan-400/15"
                    />
                    <div
                      aria-hidden
                      className="absolute inset-[-44px] rounded-full border border-white/5"
                    />
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-cyan-400">
                        BGS
                      </p>
                      <p className="mt-2 text-lg font-semibold leading-tight text-ink-100">
                        connected
                        <br />
                        system
                      </p>
                    </div>
                  </div>

                  <div className="grid gap-3">
                    {CONNECTED_OUTPUTS.map((tool, index) => (
                      <ToolCard key={tool.label} {...tool} index={index + 4} active />
                    ))}
                  </div>
                </div>

                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {[
                    ["Data", "organised"],
                    ["Workflows", "automated"],
                    ["Decisions", "visible"],
                  ].map(([label, value]) => (
                    <div
                      key={label}
                      className="rounded-lg border border-line bg-bg-900/60 px-4 py-3"
                    >
                      <p className="text-xs text-ink-500">{label}</p>
                      <p className="mt-1 text-sm font-semibold text-ink-100">
                        {value}
                      </p>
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

function ToolCard({
  label,
  detail,
  index,
  tone,
  active = false,
}: {
  label: string;
  detail: string;
  index: number;
  tone: string;
  active?: boolean;
}) {
  const drift = index % 2 === 0 ? "-translate-x-0" : "sm:translate-x-5";

  return (
    <div
      className={`relative rounded-lg border px-4 py-3 shadow-card backdrop-blur ${drift} ${
        active
          ? "border-cyan-400/20 bg-cyan-400/[0.06]"
          : "border-white/10 bg-bg-900/75"
      }`}
    >
      <span
        aria-hidden
        className={`absolute left-3 top-1/2 h-1.5 w-1.5 -translate-y-1/2 rounded-full shadow-glow ${tone}`}
      />
      <div className="pl-4">
        <p className="text-sm font-medium text-ink-100">{label}</p>
        <p className="mt-1 text-xs text-ink-500">{detail}</p>
      </div>
    </div>
  );
}

export default BusinessChaosSection;
