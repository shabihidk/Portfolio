type Props = {
  className?: string;
  width?: number;
  variant?: "tree" | "crystal" | "ruin";
  waterfall?: boolean;
};

/** A detailed floating Aincrad island: grassy cap, rock strata, jagged base,
 *  optional pine tree / crystal / ruin, hanging roots, waterfall + glow. */
export function FloatingIsland({
  className = "",
  width = 220,
  variant = "tree",
  waterfall = false,
}: Props) {
  return (
    <svg
      viewBox="0 0 220 200"
      width={width}
      height={width * (200 / 220)}
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id="grass" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#5fc46a" />
          <stop offset="0.5" stopColor="#3f9e4d" />
          <stop offset="1" stopColor="#2c7d3a" />
        </linearGradient>
        <linearGradient id="rock" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6b5a44" />
          <stop offset="0.45" stopColor="#4a3d2e" />
          <stop offset="1" stopColor="#241d16" />
        </linearGradient>
        <linearGradient id="islandRim" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#3fe0ff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#9af0ff" stopOpacity="0.8" />
          <stop offset="1" stopColor="#3fe0ff" stopOpacity="0" />
        </linearGradient>
        <radialGradient id="isleGlow" cx="0.5" cy="0.4" r="0.6">
          <stop offset="0" stopColor="#3fe0ff" stopOpacity="0.25" />
          <stop offset="1" stopColor="#3fe0ff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ambient glow */}
      <ellipse cx="110" cy="80" rx="120" ry="80" fill="url(#isleGlow)" />

      {/* rocky underside (jagged) */}
      <path
        d="M16 78 Q12 96 40 120 L60 150 L78 124 L96 168 L110 132
           L126 176 L142 126 L160 150 L180 116 Q208 96 204 78 Z"
        fill="url(#rock)"
        stroke="rgba(63,224,255,0.18)"
        strokeWidth="0.8"
      />
      {/* rock strata lines */}
      <path d="M30 92 Q110 104 190 92" stroke="rgba(0,0,0,0.25)" strokeWidth="2" fill="none" />
      <path d="M40 104 Q110 116 178 104" stroke="rgba(0,0,0,0.18)" strokeWidth="1.5" fill="none" />
      <path d="M55 118 Q110 128 165 118" stroke="rgba(0,0,0,0.14)" strokeWidth="1.2" fill="none" />

      {/* grass cap */}
      <ellipse cx="110" cy="74" rx="98" ry="30" fill="url(#grass)" />
      {/* darker grass patches */}
      <ellipse cx="78" cy="72" rx="22" ry="7" fill="#2f8a3d" opacity="0.6" />
      <ellipse cx="140" cy="78" rx="26" ry="8" fill="#2a7d37" opacity="0.5" />
      {/* grass highlight */}
      <ellipse cx="104" cy="66" rx="70" ry="12" fill="#7fd986" opacity="0.5" />
      {/* top rim light */}
      <ellipse
        cx="110"
        cy="58"
        rx="96"
        ry="18"
        fill="none"
        stroke="url(#islandRim)"
        strokeWidth="1.4"
      />

      {/* hanging roots */}
      <g stroke="#3a2f22" strokeWidth="2" fill="none" opacity="0.85">
        <path d="M70 116 q-4 18 2 30" />
        <path d="M120 130 q3 16 -2 26" />
        <path d="M150 120 q6 14 1 24" />
      </g>

      {variant === "tree" && (
        <g>
          {/* trunk */}
          <rect x="104" y="40" width="6" height="22" rx="2" fill="#5b3f24" />
          {/* pine layers */}
          <path d="M107 8 L92 40 L122 40 Z" fill="#2f7d3f" />
          <path d="M107 18 L88 50 L126 50 Z" fill="#357f45" />
          <path d="M107 28 L84 58 L130 58 Z" fill="#3c8a4d" />
        </g>
      )}
      {variant === "crystal" && (
        <g>
          <path d="M104 18 L98 56 L112 56 L116 22 Z" fill="#7fd7ff" opacity="0.9" />
          <path d="M116 22 L112 56 L122 50 L124 30 Z" fill="#4fb6e6" />
          <path d="M104 18 L98 56 L94 48 L100 26 Z" fill="#a7e8ff" />
        </g>
      )}
      {variant === "ruin" && (
        <g fill="#cfc6b4" opacity="0.95">
          <rect x="86" y="34" width="8" height="28" />
          <rect x="120" y="30" width="8" height="32" />
          <rect x="82" y="30" width="50" height="7" rx="1" />
        </g>
      )}

      {waterfall && (
        <g>
          <rect
            x="150"
            y="78"
            width="8"
            height="70"
            fill="#bfeeff"
            opacity="0.6"
            style={{
              backgroundImage: "linear-gradient(#fff, transparent)",
            }}
          />
          <ellipse cx="154" cy="150" rx="14" ry="5" fill="#dff6ff" opacity="0.5" />
        </g>
      )}
    </svg>
  );
}
