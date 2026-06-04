"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AincradCastle } from "./AincradCastle";
import { FloatingIsland } from "./scenery/FloatingIsland";
import { Clouds } from "./scenery/Clouds";
import { Mountains } from "./scenery/Mountains";

export function AincradBackground() {
  const [off, setOff] = useState({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);
  const target = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      target.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    const tick = () => {
      setOff((cur) => ({
        x: cur.x + (target.current.x - cur.x) * 0.06,
        y: cur.y + (target.current.y - cur.y) * 0.06,
      }));
      raf.current = requestAnimationFrame(tick);
    };
    window.addEventListener("pointermove", onMove);
    raf.current = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, []);

  const layer = (depth: number) => ({
    transform: `translate3d(${off.x * depth}px, ${off.y * depth}px, 0)`,
  });

  const motes = useMemo(
    () =>
      Array.from({ length: 26 }).map(() => ({
        left: Math.random() * 100,
        size: 1 + Math.random() * 3,
        duration: 9 + Math.random() * 10,
        delay: Math.random() * 10,
        drift: `${(Math.random() - 0.5) * 120}px`,
      })),
    []
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* sky */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, #050b1e 0%, #0a1f44 22%, #16498a 44%, #2f7fb0 60%, #6fb6cf 72%, #2a587a 86%, #102338 100%)",
        }}
      />
      {/* sun / horizon glow */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(46% 32% at 50% 70%, rgba(255,214,140,0.45), transparent 62%), radial-gradient(80% 50% at 50% 82%, rgba(120,200,255,0.22), transparent 72%)",
        }}
      />
      {/* stars */}
      <div className="scene-stars absolute inset-0 opacity-50" style={layer(5)} />

      {/* distant mountains at horizon */}
      <div className="absolute inset-x-0 bottom-[34%] h-[26vh]" style={layer(7)}>
        <Mountains className="h-full w-full opacity-80" />
      </div>

      {/* far cloud band */}
      <div className="absolute inset-0" style={layer(9)}>
        <Clouds />
      </div>

      {/* Aincrad castle (mid) floating among clouds */}
      <div
        className="absolute inset-0 grid place-items-start justify-center"
        style={layer(15)}
      >
        <div className="mt-[5vh] h-[60vh] animate-float-y">
          <AincradCastle className="h-full w-auto drop-shadow-[0_0_34px_rgba(63,224,255,0.3)]" />
        </div>
      </div>

      {/* mid floating islands */}
      <div className="absolute inset-0" style={layer(20)}>
        <div className="absolute left-[10%] top-[24%] animate-float-y" style={{ animationDelay: "-2s" }}>
          <FloatingIsland width={150} variant="crystal" />
        </div>
        <div className="absolute right-[12%] top-[20%] animate-float-y" style={{ animationDelay: "-4s" }}>
          <FloatingIsland width={120} variant="ruin" />
        </div>
        <div className="absolute left-[34%] top-[12%] animate-float-y" style={{ animationDelay: "-1s" }}>
          <FloatingIsland width={84} variant="tree" />
        </div>
      </div>

      {/* near foreground islands (more parallax, more detail) */}
      <div className="absolute inset-0" style={layer(34)}>
        <div className="absolute left-[2%] top-[54%] animate-float-y" style={{ animationDelay: "-3s" }}>
          <FloatingIsland width={260} variant="tree" waterfall />
        </div>
        <div className="absolute right-[3%] top-[60%] animate-float-y" style={{ animationDelay: "-5s" }}>
          <FloatingIsland width={230} variant="crystal" />
        </div>
      </div>

      {/* floor grid plane */}
      <div
        className="absolute inset-x-0 bottom-0 h-[40vh]"
        style={{ perspective: "440px", ...layer(6) }}
      >
        <div
          className="absolute inset-x-[-50%] bottom-0 h-[120vh] origin-bottom"
          style={{
            transform: "rotateX(75deg)",
            backgroundImage:
              "linear-gradient(rgba(63,224,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(63,224,255,0.18) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "linear-gradient(to top, rgba(0,0,0,0.85), transparent 72%)",
            WebkitMaskImage: "linear-gradient(to top, rgba(0,0,0,0.85), transparent 72%)",
          }}
        />
      </div>

      {/* rising light motes */}
      <div className="absolute inset-0">
        {motes.map((m, i) => (
          <span
            key={i}
            className="absolute bottom-0 rounded-full bg-cyan-100"
            style={
              {
                left: `${m.left}%`,
                width: m.size,
                height: m.size,
                boxShadow: "0 0 6px rgba(63,224,255,0.8)",
                "--drift": m.drift,
                animation: `rise ${m.duration}s linear ${m.delay}s infinite`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>

      {/* vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 45%, transparent 52%, rgba(2,5,12,0.88) 100%)",
        }}
      />
    </div>
  );
}
