"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";

const INDUSTRIES = {
  restaurants: {
    label: "Restaurants",
    features: [
      "Staff shifts",
      "Inventory tracking",
      "Reservations",
      "Supplier orders",
      "Daily reports",
      "Kitchen display",
    ],
  },
  gyms: {
    label: "Gyms & Fitness",
    features: [
      "Memberships",
      "Class bookings",
      "Trainer schedules",
      "Payments",
      "Attendance",
      "Performance",
    ],
  },
  logistics: {
    label: "Logistics",
    features: [
      "Drivers",
      "Route tracking",
      "Deliveries",
      "Failed deliveries",
      "Daily reports",
      "Supervisor view",
    ],
  },
  photography: {
    label: "Photography",
    features: [
      "Clients",
      "Gallery delivery",
      "Bookings",
      "Contracts",
      "Invoicing",
      "Delivery status",
    ],
  },
  healthcare: {
    label: "Healthcare",
    features: [
      "Patients",
      "Appointments",
      "Prescriptions",
      "Billing",
      "Lab results",
      "Staff scheduling",
    ],
  },
  construction: {
    label: "Construction",
    features: [
      "Projects",
      "Safety reports",
      "Materials",
      "Subcontractors",
      "Inspections",
      "Budget",
    ],
  },
  barbers: {
    label: "Barbers & Salons",
    features: [
      "Appointments",
      "Walk-ins",
      "Staff roster",
      "Products",
      "Client history",
      "Revenue",
    ],
  },
  services: {
    label: "Professional Services",
    features: [
      "Job scheduling",
      "Client CRM",
      "Invoicing",
      "Time tracking",
      "Equipment",
      "Reports",
    ],
  },
};

type IndustryKey = keyof typeof INDUSTRIES;

export function IndustriesSection() {
  const [active, setActive] = useState<IndustryKey>("restaurants");
  const selected = INDUSTRIES[active];

  return (
    <section id="industries" className="relative py-28 md:py-40">
      <div className="shell">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <Reveal>
              <p className="eyebrow">Industries</p>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-6 max-w-3xl text-3xl font-semibold leading-[1.08] tracking-tightest text-ink-100 sm:text-4xl md:text-5xl">
                Built for businesses with{" "}
                <span className="accent">real daily operations</span>.
              </h2>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <p className="max-w-xl text-lg leading-relaxed text-ink-300">
              Different industries. Same pattern: daily work, customer data,
              team activity and reporting need to move through one connected
              system.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal
            as="div"
            stagger={0.04}
            className="grid gap-3 sm:grid-cols-2"
          >
            {(Object.entries(INDUSTRIES) as [IndustryKey, typeof selected][]).map(
              ([key, industry]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActive(key)}
                  className={`rounded-xl border px-4 py-4 text-left text-sm font-medium transition-colors ${
                    active === key
                      ? "border-blue-400/40 bg-blue-400/[0.09] text-ink-100"
                      : "border-line bg-white/[0.025] text-ink-300 hover:border-blue-400/30"
                  }`}
                >
                  {industry.label}
                </button>
              ),
            )}
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-2xl border border-blue-400/20 bg-blue-400/[0.045] p-6 shadow-card md:p-8">
              <div
                aria-hidden
                className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full blur-3xl"
                style={{
                  background:
                    "radial-gradient(circle, rgba(0,216,255,0.22), transparent 65%)",
                }}
              />
              <div className="relative">
                <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400">
                  {selected.label} BGS™
                </p>
                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {selected.features.map((feature, index) => (
                    <div
                      key={feature}
                      className="rounded-lg border border-line bg-bg-900/65 px-4 py-3 text-sm font-medium text-ink-300"
                      style={{ transitionDelay: `${index * 40}ms` }}
                    >
                      {feature}
                    </div>
                  ))}
                </div>
                <p className="mt-6 border-t border-line pt-5 text-sm text-ink-500">
                  Every system is adapted to the business — never generic.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default IndustriesSection;
