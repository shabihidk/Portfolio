type Puff = { left: string; top: string; w: number; o: number; dur: number; rev?: boolean };

const PUFFS: Puff[] = [
  { left: "5%", top: "30%", w: 320, o: 0.7, dur: 90 },
  { left: "60%", top: "22%", w: 420, o: 0.55, dur: 120, rev: true },
  { left: "30%", top: "46%", w: 260, o: 0.45, dur: 70 },
  { left: "78%", top: "52%", w: 300, o: 0.4, dur: 100, rev: true },
  { left: "42%", top: "62%", w: 480, o: 0.5, dur: 140 },
  { left: "-5%", top: "58%", w: 360, o: 0.35, dur: 110, rev: true },
];

function Cloud({ w, o }: { w: number; o: number }) {
  return (
    <svg viewBox="0 0 200 80" width={w} height={w * 0.4} style={{ opacity: o }} aria-hidden>
      <g fill="#ffffff">
        <ellipse cx="60" cy="50" rx="55" ry="26" />
        <ellipse cx="110" cy="42" rx="48" ry="30" />
        <ellipse cx="150" cy="52" rx="42" ry="22" />
        <ellipse cx="95" cy="58" rx="70" ry="20" />
      </g>
    </svg>
  );
}

/** Soft drifting cloud bands. */
export function Clouds({
  className = "",
  reduced = false,
}: {
  className?: string;
  reduced?: boolean;
}) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {PUFFS.map((p, i) => (
        <div
          key={i}
          className={`absolute ${reduced ? "" : "scene-animated"}`}
          style={{
            left: p.left,
            top: p.top,
            animation: reduced ? undefined : `drift-x ${p.dur}s ease-in-out ${i * -7}s infinite alternate`,
            ...(p.rev && !reduced ? { animationDirection: "alternate-reverse" } : {}),
          }}
        >
          <Cloud w={p.w} o={p.o} />
        </div>
      ))}
    </div>
  );
}
