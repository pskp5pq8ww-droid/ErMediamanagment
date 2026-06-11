import type { SVGProps } from "react";

/**
 * BGS™ mark — a simple, premium geometric symbol, intentionally distinct from
 * the ERA logo. It reads as three connected nodes (a system) rising toward an
 * arrow (growth): system · connection · growth. Flat single colour
 * (`currentColor`) and no gradients, so it scales and exports cleanly.
 */
export function BgsMark({
  title = "BGS — Business Growth Systems",
  ...props
}: SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={title}
      fill="none"
      stroke="currentColor"
      strokeWidth={6}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <title>{title}</title>
      {/* ascending spine + secondary branch = connected system */}
      <path d="M24 78 L50 50 L78 22" />
      <path d="M50 50 L80 62" />
      {/* growth arrow head pointing up-right */}
      <path d="M62 22 L78 22 L78 38" />
      {/* nodes */}
      <circle cx="24" cy="78" r="6.5" fill="currentColor" stroke="none" />
      <circle cx="50" cy="50" r="6.5" fill="currentColor" stroke="none" />
      <circle cx="80" cy="62" r="6.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default BgsMark;
