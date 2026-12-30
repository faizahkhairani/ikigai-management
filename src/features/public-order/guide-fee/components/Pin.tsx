import type { Ref } from 'react';

export default function Pin({ ref }: { ref: Ref<SVGSVGElement> }) {
  return (
    <svg ref={ref} className="pointer-events-none absolute -top-5 left-1/2 z-20 -ml-5 w-10 origin-bottom" viewBox="0 0 40 48" aria-hidden="true">
      <ellipse cx="23" cy="44" rx="8" ry="2.5" fill="#1e293b" opacity=".18" />
      <path d="M20 30v13" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="20" cy="17" r="14" fill="#EC4899" />
      <circle cx="15" cy="12" r="4" fill="#fbcfe8" />
    </svg>
  );
}
