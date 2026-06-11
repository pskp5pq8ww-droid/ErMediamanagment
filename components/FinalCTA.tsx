"use client";

import { EraLogo } from "@/components/EraLogo";
import { GlowBackground } from "@/components/GlowBackground";
import { Reveal } from "@/components/Reveal";

export function FinalCTA() {
  return (
    <section id="contact" className="relative overflow-hidden py-36 md:py-52">
      <GlowBackground className="opacity-70" />

      <div className="shell relative text-center">
        <Reveal>
          <h2 className="mx-auto max-w-4xl text-4xl font-semibold leading-[1.05] tracking-tightest text-ink-100 sm:text-5xl md:text-6xl lg:text-7xl">
            <span className="accent">Reclaim time.</span>
            <br />
            Reduce complexity.
            <br />
            Build a business that grows.
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="mx-auto mt-8 max-w-2xl text-lg text-ink-300 md:text-xl">
            ERA Digital Management builds Business Growth Systems for businesses
            ready to operate smarter.
          </p>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-12">
            <a
              href="mailto:hello@eradigital.com.au?subject=Discovery%20Call"
              className="inline-flex items-center gap-3 rounded-full bg-blue-gradient px-8 py-4 text-base font-semibold text-bg-950 shadow-glow transition-transform hover:scale-[1.03]"
            >
              Book a discovery call
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden
              >
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
          </div>
        </Reveal>
      </div>

      {/* Footer */}
      <footer className="shell relative mt-32 border-t border-line pt-10">
        <div className="flex flex-col items-center justify-between gap-6 text-sm text-ink-500 md:flex-row">
          <EraLogo className="h-6 w-auto text-ink-300" />
          <p>
            © {new Date().getFullYear()} ERA Digital Management — Business Growth
            Systems · Australia
          </p>
        </div>
      </footer>
    </section>
  );
}

export default FinalCTA;
