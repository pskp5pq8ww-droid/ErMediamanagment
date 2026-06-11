/**
 * Subtle film-grain texture rendered with an inline SVG noise filter (no image
 * asset, no canvas). Fixed and non-interactive; softened further on mobile.
 */
const NOISE =
  "data:image/svg+xml," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='200' height='200'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='2' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(#n)'/></svg>",
  );

export function GrainOverlay() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[40] opacity-[0.045] mix-blend-soft-light md:opacity-[0.06]"
      style={{
        backgroundImage: `url("${NOISE}")`,
        backgroundSize: "200px 200px",
      }}
    />
  );
}

export default GrainOverlay;
