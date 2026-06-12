"use client";

import { Reveal } from "@/components/Reveal";

const INDUSTRIES = [
  "Restaurants",
  "Gyms",
  "Clinics",
  "Barbershops & salons",
  "Logistics depots",
  "Automotive services",
  "Event businesses",
  "Cleaning companies",
  "Trades & contractors",
  "Retail stores",
  "Real estate teams",
  "Training businesses",
];

export function IndustriesSection() {
  return (
    <section id="industries" className="relative py-28 md:py-36">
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
              Different industries. Same problem: time, data and operations are
              disconnected. BGS adapts to the way the business actually works.
            </p>
          </Reveal>
        </div>

        <Reveal
          as="ul"
          stagger={0.04}
          className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {INDUSTRIES.map((industry) => (
            <li
              key={industry}
              className="rounded-lg border border-line bg-white/[0.025] px-4 py-4 text-sm font-medium text-ink-300 transition-colors hover:border-blue-400/40 hover:text-ink-100"
            >
              {industry}
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

export default IndustriesSection;
