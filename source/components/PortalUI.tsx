"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { EraLogo } from "@/components/EraLogo";

/**
 * Shared building blocks for the /portal and /admin demo pages.
 * Presentation only — no data persistence or auth.
 */

type Tone = "blue" | "cyan" | "amber" | "emerald" | "rose" | "slate";

const TONES: Record<Tone, string> = {
  blue: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  cyan: "bg-cyan-400/10 text-cyan-400 border-cyan-400/20",
  amber: "bg-amber-400/10 text-amber-300 border-amber-400/20",
  emerald: "bg-emerald-400/10 text-emerald-300 border-emerald-400/20",
  rose: "bg-rose-500/10 text-rose-300 border-rose-500/20",
  slate: "bg-white/5 text-ink-500 border-white/10",
};

export function Badge({
  tone = "slate",
  children,
}: {
  tone?: Tone;
  children: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${TONES[tone]}`}
    >
      {children}
    </span>
  );
}

export const statusTone = (s: string): Tone =>
  s === "Completed" ? "emerald" : s === "In Progress" ? "amber" : "blue";

export const priorityTone = (p: string): Tone =>
  p === "High" || p === "Critical"
    ? "rose"
    : p === "Medium"
      ? "amber"
      : "slate";

/** Banner reminding everyone this is an unsecured demo. */
export function DemoBanner() {
  return (
    <div className="border-b border-amber-400/20 bg-amber-400/[0.06]">
      <div className="mx-auto flex max-w-6xl items-center gap-3 px-6 py-2.5 text-xs text-amber-200/90">
        <span className="grid h-4 w-4 place-items-center rounded-full bg-amber-400/20 text-[10px]">
          !
        </span>
        Demo structure only — no authentication, database or access control yet.
        Do not use with real data.
      </div>
    </div>
  );
}

/** Top bar shared by both demo pages. */
export function PortalHeader({
  eyebrow,
  title,
  intro,
  actions,
}: {
  eyebrow: string;
  title: string;
  intro?: string;
  actions?: ReactNode;
}) {
  return (
    <header className="border-b border-line">
      <div className="mx-auto max-w-6xl px-6 pb-10 pt-24">
        <div className="flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 text-ink-300 transition-colors hover:text-ink-100">
            <EraLogo className="h-6 w-auto text-blue-400" />
            <span className="text-sm text-ink-500">/ {eyebrow}</span>
          </Link>
          {actions}
        </div>
        <h1 className="mt-8 text-3xl font-semibold tracking-tight text-ink-100 md:text-4xl">
          {title}
        </h1>
        {intro ? (
          <p className="mt-3 max-w-2xl text-ink-300">{intro}</p>
        ) : null}
      </div>
    </header>
  );
}

/** A titled panel used throughout the dashboards. */
export function Panel({
  title,
  action,
  children,
  className = "",
}: {
  title: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section className={`glass rounded-2xl p-6 ${className}`}>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-[0.15em] text-ink-300">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

/** Minimal styled text input / textarea / select used by the demo forms. */
export const fieldClass =
  "w-full rounded-xl border border-line bg-white/[0.03] px-4 py-2.5 text-sm text-ink-100 placeholder:text-ink-500 outline-none transition-colors focus:border-blue-400/50";

export const labelClass =
  "mb-1.5 block text-xs font-medium uppercase tracking-wide text-ink-500";
