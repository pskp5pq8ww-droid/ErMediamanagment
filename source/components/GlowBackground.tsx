type GlowBackgroundProps = {
  className?: string;
  /** Stronger, hero-grade glow vs. a calmer ambient section glow. */
  intense?: boolean;
};

/**
 * Pure-CSS ambient glow: blurred radial-gradient blobs in blue + cyan that
 * drift slowly. Non-interactive and clipped to its container. Used behind the
 * logo and key sections. No canvas, cheap on the GPU.
 */
export function GlowBackground({
  className = "",
  intense = false,
}: GlowBackgroundProps) {
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      {/* primary electric-blue glow */}
      <div
        className="absolute left-1/2 top-1/2 h-[110vmin] w-[110vmin] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[80px] will-change-transform animate-gradient-drift"
        style={{
          background:
            "radial-gradient(circle, var(--glow-blue) 0%, transparent 62%)",
          opacity: intense ? 0.7 : 0.42,
        }}
      />
      {/* offset cyan accent */}
      <div
        className="absolute left-[62%] top-[34%] h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[90px] will-change-transform animate-gradient-drift [animation-direction:alternate-reverse]"
        style={{
          background:
            "radial-gradient(circle, var(--glow-cyan) 0%, transparent 60%)",
          opacity: intense ? 0.5 : 0.3,
        }}
      />
    </div>
  );
}

export default GlowBackground;
