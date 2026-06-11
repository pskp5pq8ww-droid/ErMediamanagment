"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useLayoutEffect } from "react";

// Register the ScrollTrigger plugin a single time, only in the browser.
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/** True when the visitor has asked the OS to minimise motion. */
export const prefersReducedMotion = (): boolean =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** True on narrow viewports — used to soften / disable heavy effects on mobile. */
export const isMobile = (): boolean =>
  typeof window !== "undefined" && window.matchMedia("(max-width: 767px)").matches;

/** useLayoutEffect on the client, useEffect during SSR (avoids the warning). */
export const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

export { gsap, ScrollTrigger };
