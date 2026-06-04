// Stylized silhouette of Aincrad — a floating steel cone of stacked tiers,
// tapering toward the top, with a cyan rim-light. Purely decorative SVG.

export function AincradCastle({ className = "" }: { className?: string }) {
  const tiers = 16;
  const baseW = 360;
  const topW = 70;
  const tierH = 16;
  const gap = 2;
  const cx = 200;

  const rows = Array.from({ length: tiers }).map((_, i) => {
    const t = i / (tiers - 1);
    const wTop = baseW - (baseW - topW) * t;
    const wBot = baseW - (baseW - topW) * Math.min(t + 1 / (tiers - 1), 1);
    const y = 40 + i * (tierH + gap);
    return { wTop, wBot, y };
  });

  return (
    <svg
      viewBox="0 0 400 360"
      className={className}
      aria-hidden
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <linearGradient id="steel" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#16314f" />
          <stop offset="0.5" stopColor="#0c2138" />
          <stop offset="1" stopColor="#081627" />
        </linearGradient>
        <linearGradient id="rim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3fe0ff" stopOpacity="0.1" />
          <stop offset="0.5" stopColor="#3fe0ff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#3fe0ff" stopOpacity="0.1" />
        </linearGradient>
      </defs>

      {/* hanging support spike under the base */}
      <path
        d={`M ${cx - 60} 330 L ${cx} 360 L ${cx + 60} 330 Z`}
        fill="url(#steel)"
        opacity="0.85"
      />

      {tiers > 0 &&
        rows.map((r, i) => (
          <g key={i}>
            <path
              d={`M ${cx - r.wTop / 2} ${r.y}
                  L ${cx + r.wTop / 2} ${r.y}
                  L ${cx + r.wBot / 2} ${r.y + tierH}
                  L ${cx - r.wBot / 2} ${r.y + tierH} Z`}
              fill="url(#steel)"
              stroke="rgba(63,224,255,0.25)"
              strokeWidth="0.6"
            />
            {/* rim light line on top edge */}
            <rect
              x={cx - r.wTop / 2}
              y={r.y - 0.5}
              width={r.wTop}
              height="1.2"
              fill="url(#rim)"
            />
          </g>
        ))}

      {/* crown light at the apex */}
      <circle cx={cx} cy="34" r="6" fill="#bff4ff" opacity="0.9" />
      <circle cx={cx} cy="34" r="14" fill="#3fe0ff" opacity="0.25" />
    </svg>
  );
}
