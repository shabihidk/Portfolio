/** Distant snow-capped mountain range silhouette for the horizon. */
export function Mountains({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 300"
      preserveAspectRatio="none"
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="mtn" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#3a5b86" />
          <stop offset="1" stopColor="#1a2c46" />
        </linearGradient>
      </defs>
      {/* back range */}
      <path
        d="M0 220 L150 150 L300 200 L460 120 L620 195 L780 130 L960 205 L1120 140 L1300 200 L1440 160 L1440 300 L0 300 Z"
        fill="#33507a"
        opacity="0.6"
      />
      {/* front range */}
      <path
        d="M0 270 L120 190 L240 250 L380 150 L520 245 L680 170 L820 255 L1000 175 L1180 250 L1340 190 L1440 240 L1440 300 L0 300 Z"
        fill="url(#mtn)"
      />
      {/* snow caps on front peaks */}
      <g fill="#dfeaf6" opacity="0.92">
        <path d="M380 150 L360 178 L400 178 Z" />
        <path d="M680 170 L662 196 L698 196 Z" />
        <path d="M1000 175 L982 200 L1018 200 Z" />
      </g>
    </svg>
  );
}
