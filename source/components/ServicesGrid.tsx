"use client";

import type { ReactNode } from "react";
import { Reveal } from "@/components/Reveal";

type Service = { title: string; copy: string; icon: ReactNode };

const I = (paths: ReactNode) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
    className="h-6 w-6"
  >
    {paths}
  </svg>
);

const SERVICES: Service[] = [
  {
    title: "Business Portals",
    copy: "Secure portals for clients, staff or internal operations.",
    icon: I(
      <>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M3 9h18M8 14h5" />
      </>,
    ),
  },
  {
    title: "Client Databases",
    copy: "Organised customer data that helps you understand who your clients are and what they need.",
    icon: I(
      <>
        <ellipse cx="12" cy="6" rx="7" ry="3" />
        <path d="M5 6v6c0 1.7 3.1 3 7 3s7-1.3 7-3V6M5 12v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6" />
      </>,
    ),
  },
  {
    title: "Reporting Systems",
    copy: "Real-time dashboards that turn daily operations into useful business information.",
    icon: I(
      <>
        <path d="M3 3v18h18" />
        <path d="M7 14l3-4 3 3 4-6" />
      </>,
    ),
  },
  {
    title: "Workflow Automation",
    copy: "Reduce repetitive manual tasks and connect your processes.",
    icon: I(
      <>
        <circle cx="6" cy="6" r="2" />
        <circle cx="18" cy="18" r="2" />
        <path d="M8 6h6a4 4 0 0 1 4 4v6M6 8v6a4 4 0 0 0 4 4h6" />
      </>,
    ),
  },
  {
    title: "Document Generation",
    copy: "Invoices, reports, forms, confirmations and business documents generated automatically.",
    icon: I(
      <>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5M9 13h6M9 17h6" />
      </>,
    ),
  },
  {
    title: "AI-Assisted Systems",
    copy: "Use AI to support customer service, internal workflows and decision-making.",
    icon: I(
      <>
        <rect x="5" y="7" width="14" height="12" rx="2" />
        <path d="M12 7V4M9 12h.01M15 12h.01M9 15h6" />
        <path d="M2 12h3M19 12h3" />
      </>,
    ),
  },
  {
    title: "Booking Systems",
    copy: "Create smooth scheduling and service workflows.",
    icon: I(
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M3 9h18M8 3v4M16 3v4M9 14l2 2 4-4" />
      </>,
    ),
  },
  {
    title: "Growth Data Systems",
    copy: "Use client data to improve sales, marketing and customer experience.",
    icon: I(
      <>
        <path d="M3 17l5-5 4 4 8-8" />
        <path d="M16 8h4v4" />
      </>,
    ),
  },
];

export function ServicesGrid() {
  return (
    <section id="services" className="relative py-32 md:py-40">
      <div className="shell">
        <Reveal>
          <p className="eyebrow">What ERA builds</p>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-6 max-w-3xl text-3xl font-semibold leading-[1.1] tracking-tightest text-ink-100 sm:text-4xl md:text-5xl">
            Digital infrastructure built around your{" "}
            <span className="accent">business</span>.
          </h2>
        </Reveal>

        <Reveal
          as="ul"
          stagger={0.08}
          className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SERVICES.map((s) => (
            <li
              key={s.title}
              className="group relative overflow-hidden rounded-2xl border border-line bg-glass p-6 transition-colors duration-300 hover:border-blue-400/40"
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
                <div className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white/[0.03] text-blue-400">
                  {s.icon}
                </div>
                <h3 className="mt-5 text-lg font-semibold text-ink-100">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">
                  {s.copy}
                </p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default ServicesGrid;
