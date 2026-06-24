"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";

type ScreenKey =
  | "dashboard"
  | "team"
  | "bookings"
  | "inventory"
  | "reports"
  | "automations";

const SCREENS: { key: ScreenKey; label: string }[] = [
  { key: "dashboard", label: "Dashboard" },
  { key: "team", label: "Team" },
  { key: "bookings", label: "Bookings" },
  { key: "inventory", label: "Inventory" },
  { key: "reports", label: "Reports" },
  { key: "automations", label: "Automations" },
];

export function ProductDemoSection() {
  const [active, setActive] = useState<ScreenKey>("dashboard");

  return (
    <section id="demo" className="relative py-28 md:py-40">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:items-end">
          <div>
            <Reveal>
              <p className="eyebrow">See it in action</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 max-w-3xl text-3xl font-semibold leading-[1.08] tracking-tightest text-ink-100 sm:text-4xl md:text-5xl">
                Software designed around your{" "}
                <span className="accent">process</span>.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.1}>
            <p className="max-w-2xl text-lg leading-relaxed text-ink-300">
              Every BGS is shaped around the daily workflow: the information
              people enter, the decisions managers need, and the automations
              that remove repeated work.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="mt-14 overflow-hidden rounded-2xl border border-line bg-white/[0.025] shadow-card">
            <div className="flex items-center gap-3 border-b border-line bg-bg-900/80 px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
              <span className="h-3 w-3 rounded-full bg-[#FEBD2E]" />
              <span className="h-3 w-3 rounded-full bg-[#27C93F]" />
              <div className="ml-3 min-w-0 flex-1 rounded-lg border border-line bg-bg-950/70 px-4 py-2 text-center font-mono text-[11px] uppercase tracking-[0.18em] text-ink-500">
                bgs.eradigital.com.au
              </div>
            </div>

            <div className="grid min-h-[620px] lg:grid-cols-[180px_1fr]">
              <nav className="hidden border-r border-line bg-bg-900/45 p-3 lg:block">
                <div className="space-y-2">
                  {SCREENS.map((screen) => (
                    <button
                      key={screen.key}
                      type="button"
                      onClick={() => setActive(screen.key)}
                      className={`w-full rounded-lg px-4 py-3 text-left text-sm font-medium transition-colors ${
                        active === screen.key
                          ? "bg-blue-400/[0.12] text-cyan-400"
                          : "text-ink-500 hover:bg-white/[0.035] hover:text-ink-100"
                      }`}
                    >
                      {screen.label}
                    </button>
                  ))}
                </div>
              </nav>

              <div className="border-b border-line bg-bg-900/45 p-3 lg:hidden">
                <div className="flex gap-2 overflow-x-auto pb-1">
                  {SCREENS.map((screen) => (
                    <button
                      key={screen.key}
                      type="button"
                      onClick={() => setActive(screen.key)}
                      className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                        active === screen.key
                          ? "bg-blue-gradient text-bg-950"
                          : "border border-line text-ink-300"
                      }`}
                    >
                      {screen.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 sm:p-6 lg:p-8">
                <DemoScreen active={active} />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function DemoScreen({ active }: { active: ScreenKey }) {
  if (active === "team") return <TeamScreen />;
  if (active === "bookings") return <BookingsScreen />;
  if (active === "inventory") return <InventoryScreen />;
  if (active === "reports") return <ReportsScreen />;
  if (active === "automations") return <AutomationsScreen />;
  return <DashboardScreen />;
}

function ScreenHeader({
  title,
  detail,
  badge,
}: {
  title: string;
  detail: string;
  badge?: string;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
      <div>
        <h3 className="text-2xl font-semibold text-ink-100">{title}</h3>
        <p className="mt-1 text-sm text-ink-500">{detail}</p>
      </div>
      {badge ? (
        <span className="w-fit rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-400">
          {badge}
        </span>
      ) : null}
    </div>
  );
}

function DashboardScreen() {
  const kpis = [
    ["Revenue", "$127.4K", "+12.3%"],
    ["Tasks", "847", "+8.1%"],
    ["Clients", "124", "3 new"],
    ["Team", "92%", "utilisation"],
  ];
  const activity = [
    ["Booking confirmed", "2 min ago", "bg-cyan-400"],
    ["Invoice generated", "8 min ago", "bg-blue-400"],
    ["Inventory alert resolved", "18 min ago", "bg-[#30D158]"],
    ["Shift request approved", "24 min ago", "bg-[#FF9F0A]"],
    ["Report shared", "42 min ago", "bg-[#BF5AF2]"],
  ];
  const bars = [58, 74, 46, 82, 68, 92, 78];

  return (
    <div className="space-y-6">
      <ScreenHeader
        title="Dashboard"
        detail="Welcome back · Today"
        badge="All systems active"
      />
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map(([label, value, meta]) => (
          <div key={label} className="rounded-xl border border-line bg-bg-900/65 p-4">
            <p className="text-xs text-ink-500">{label}</p>
            <p className="mt-2 text-2xl font-semibold text-ink-100">{value}</p>
            <p className="mt-1 text-xs text-cyan-400">{meta}</p>
          </div>
        ))}
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <div className="rounded-xl border border-line bg-white/[0.02] p-4">
          <p className="text-sm font-medium text-ink-100">Recent activity</p>
          <div className="mt-4 space-y-3">
            {activity.map(([label, time, tone]) => (
              <div key={label} className="flex items-center justify-between gap-3 rounded-lg border border-line bg-bg-900/55 px-3 py-2.5 text-sm">
                <span className="flex items-center gap-3 text-ink-300">
                  <span className={`h-2 w-2 rounded-full ${tone}`} />
                  {label}
                </span>
                <span className="text-xs text-ink-500">{time}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-line bg-white/[0.02] p-4">
          <p className="text-sm font-medium text-ink-100">Performance</p>
          <div className="mt-6 flex h-48 items-end gap-3">
            {bars.map((height, index) => (
              <div key={height + index} className="flex flex-1 flex-col items-center gap-2">
                <div className="w-full rounded-t-lg bg-gradient-to-t from-blue-400/70 to-cyan-400/25" style={{ height: `${height}%` }} />
                <span className="text-[11px] text-ink-500">D{index + 1}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function TeamScreen() {
  const rows = [
    ["J. Morgan", "Manager", "38h", "Active"],
    ["A. Singh", "Supervisor", "35h", "Active"],
    ["L. Tran", "Front desk", "29h", "Break"],
    ["M. Chen", "Operations", "41h", "Active"],
  ];

  return (
    <div className="space-y-6">
      <ScreenHeader title="Team Management" detail="12 active members" />
      <div className="rounded-xl border border-line bg-white/[0.02] p-4">
        <div className="mb-4 flex justify-end">
          <button className="rounded-full bg-blue-gradient px-4 py-2 text-sm font-semibold text-bg-950">
            + Add member
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] text-left text-sm">
            <thead className="text-xs uppercase tracking-[0.16em] text-ink-500">
              <tr>
                <th className="py-3">Name</th>
                <th>Role</th>
                <th>Hours</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-ink-300">
              {rows.map(([name, role, hours, status]) => (
                <tr key={name}>
                  <td className="py-4 font-medium text-ink-100">{name}</td>
                  <td>{role}</td>
                  <td>{hours}</td>
                  <td className="text-cyan-400">{status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="rounded-xl border border-[#FF9F0A]/25 bg-[#FF9F0A]/10 p-4">
        <p className="text-sm font-semibold text-[#FF9F0A]">Pending request</p>
        <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-ink-100">S. Williams · Shift swap</p>
          <div className="flex gap-2">
            <button className="rounded-lg bg-[#30D158]/20 px-3 py-2 text-sm text-[#30D158]">
              Approve
            </button>
            <button className="rounded-lg bg-white/[0.04] px-3 py-2 text-sm text-ink-300">
              Decline
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function BookingsScreen() {
  const bookings = [
    ["09:00", "Sarah Mitchell", "Confirmed"],
    ["10:30", "Daniel Brown", "Arrived"],
    ["13:00", "Mia Clarke", "Reminder sent"],
    ["15:15", "Noah Wilson", "Pending"],
  ];

  return (
    <div className="space-y-6">
      <ScreenHeader title="Bookings" detail="Today · 18 scheduled" />
      <div className="grid gap-4 xl:grid-cols-[1fr_0.85fr]">
        <div className="rounded-xl border border-line bg-white/[0.02] p-4">
          <p className="text-sm font-medium text-ink-100">Upcoming bookings</p>
          <div className="mt-4 space-y-3">
            {bookings.map(([time, client, status]) => (
              <div key={client} className="flex items-center justify-between rounded-lg border border-line bg-bg-900/60 px-4 py-3 text-sm">
                <div>
                  <p className="font-mono text-xs text-cyan-400">{time}</p>
                  <p className="mt-1 font-medium text-ink-100">{client}</p>
                </div>
                <span className="text-xs text-ink-500">{status}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="rounded-xl border border-blue-400/20 bg-blue-400/[0.05] p-5">
          <div className="flex items-center gap-4">
            <div className="grid h-14 w-14 place-items-center rounded-full bg-blue-gradient text-lg font-bold text-bg-950">
              SM
            </div>
            <div>
              <p className="text-lg font-semibold text-ink-100">Sarah Mitchell</p>
              <p className="text-sm text-ink-500">Client profile</p>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3">
            <Metric label="Visits" value="14" />
            <Metric label="Lifetime value" value="$2,840" />
          </div>
          <p className="mt-5 rounded-lg border border-line bg-bg-900/65 p-3 text-sm leading-relaxed text-ink-300">
            Prefers morning appointments. Auto-reminder sent 24h before visit.
          </p>
        </div>
      </div>
    </div>
  );
}

function InventoryScreen() {
  const rows = [
    ["Paper cups", "12", 18, "Low"],
    ["Coffee beans", "44", 76, "Good"],
    ["Takeaway lids", "28", 46, "Watch"],
    ["Cleaning stock", "61", 88, "Good"],
  ];

  return (
    <div className="space-y-6">
      <ScreenHeader title="Inventory" detail="Live stock levels" />
      <div className="rounded-xl border border-[#FF453A]/25 bg-[#FF453A]/10 p-4 text-sm text-ink-100">
        <span className="mr-3 inline-block h-2 w-2 animate-pulse rounded-full bg-[#FF453A]" />
        Low stock alert: Paper cups (12 remaining)
      </div>
      <div className="rounded-xl border border-line bg-white/[0.02] p-4">
        <div className="space-y-3">
          {rows.map(([product, qty, level, status]) => (
            <div key={product as string} className="grid gap-3 rounded-lg border border-line bg-bg-900/60 px-4 py-3 text-sm sm:grid-cols-[1fr_60px_1.3fr_70px] sm:items-center">
              <span className="font-medium text-ink-100">{product}</span>
              <span className="font-mono text-ink-300">{qty}</span>
              <span className="h-2 overflow-hidden rounded-full bg-white/10">
                <span className="block h-full rounded-full bg-blue-gradient" style={{ width: `${level}%` }} />
              </span>
              <span className="text-ink-500">{status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReportsScreen() {
  const bars = [
    [45, 68],
    [52, 72],
    [48, 64],
    [56, 81],
    [62, 88],
  ];

  return (
    <div className="space-y-6">
      <ScreenHeader title="Reports" detail="Operational insights" />
      <div className="flex flex-wrap gap-2">
        {["This week", "This month", "Custom"].map((tab, index) => (
          <span
            key={tab}
            className={`rounded-full px-4 py-2 text-sm ${
              index === 0
                ? "bg-blue-gradient text-bg-950"
                : "border border-line text-ink-300"
            }`}
          >
            {tab}
          </span>
        ))}
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        <Metric label="Revenue" value="$18.4K" />
        <Metric label="Tasks completed" value="142" />
        <Metric label="Avg response" value="4.2h" />
      </div>
      <div className="rounded-xl border border-line bg-white/[0.02] p-5">
        <p className="text-sm font-medium text-ink-100">Weekly comparison</p>
        <div className="mt-6 flex h-56 items-end gap-5">
          {bars.map(([last, current], index) => (
            <div key={index} className="flex flex-1 flex-col items-center gap-2">
              <div className="flex h-48 w-full items-end justify-center gap-2">
                <span className="w-4 rounded-t bg-white/15" style={{ height: `${last}%` }} />
                <span className="w-4 rounded-t bg-blue-gradient" style={{ height: `${current}%` }} />
              </div>
              <span className="text-[11px] text-ink-500">Day {index + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AutomationsScreen() {
  const nodes = [
    "When booking is completed",
    "Update customer record",
    "Send confirmation to client",
    "Notify assigned team member",
    "Create report entry",
  ];

  return (
    <div className="space-y-6">
      <ScreenHeader title="Automations" detail="No-code workflow builder" />
      <div className="rounded-xl border border-line bg-white/[0.02] p-5">
        <div className="mx-auto max-w-md">
          {nodes.map((node, index) => (
            <div key={node} className="relative">
              <div
                className={`rounded-xl border px-5 py-4 text-sm font-medium ${
                  index === 0
                    ? "border-blue-400/35 bg-blue-400/[0.12] text-cyan-400 shadow-glow"
                    : "border-line bg-bg-900/70 text-ink-300"
                }`}
                style={{ animationDelay: `${index * 120}ms` }}
              >
                {node}
              </div>
              {index < nodes.length - 1 ? (
                <div className="mx-auto h-8 w-px bg-gradient-to-b from-blue-400 to-cyan-400" />
              ) : null}
            </div>
          ))}
        </div>
        <p className="mt-6 rounded-lg border border-cyan-400/20 bg-cyan-400/10 px-4 py-3 text-center text-sm text-cyan-400">
          5 steps · Runs automatically · No code required
        </p>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-line bg-bg-900/65 p-4">
      <p className="text-xs text-ink-500">{label}</p>
      <p className="mt-2 text-xl font-semibold text-ink-100">{value}</p>
    </div>
  );
}

export default ProductDemoSection;
