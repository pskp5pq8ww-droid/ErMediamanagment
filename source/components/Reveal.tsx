"use client";

import { useRef, type ElementType, type ReactNode } from "react";
import {
  gsap,
  prefersReducedMotion,
  useIsomorphicLayoutEffect,
} from "@/lib/gsap";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Vertical offset (px) the element rises from. */
  y?: number;
  delay?: number;
  /** Render as a different element (e.g. "li", "span"). */
  as?: ElementType;
  /** Stagger direct children instead of animating the wrapper as one block. */
  stagger?: number;
};

/**
 * Lightweight scroll-reveal wrapper built on ScrollTrigger. Honours
 * prefers-reduced-motion by snapping straight to the final state.
 */
export function Reveal({
  children,
  className,
  y = 24,
  delay = 0,
  as,
  stagger,
}: RevealProps) {
  // `any` keeps the ref assignable to whatever element `as` resolves to.
  const ref = useRef<any>(null);
  const Tag = (as ?? "div") as ElementType;

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (prefersReducedMotion()) {
      gsap.set(stagger ? el.children : el, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      const targets = stagger ? el.children : el;
      gsap.from(targets, {
        opacity: 0,
        y,
        duration: 0.9,
        delay,
        ease: "power3.out",
        stagger: stagger ?? 0,
        scrollTrigger: { trigger: el, start: "top 85%", once: true },
      });
    }, el);

    return () => ctx.revert();
  }, [delay, stagger, y]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}

export default Reveal;
