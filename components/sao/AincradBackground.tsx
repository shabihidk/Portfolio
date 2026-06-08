"use client";

import { useEffect, useMemo, useRef } from "react";
import { AincradCastle } from "./AincradCastle";
import { FloatingIsland } from "./scenery/FloatingIsland";
import { Clouds } from "./scenery/Clouds";
import { Mountains } from "./scenery/Mountains";

type Props = {
  /** Pause parallax + decorative motion while menus/panels need the GPU. */
  reduced?: boolean;
};

export function AincradBackground({ reduced = false }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const off = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || reduced) {
      if (raf.current) {
        cancelAnimationFrame(raf.current);
        raf.current = null;
      }
      root?.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        el.style.transform = "translate3d(0, 0, 0)";
      });
      return;
    }

    const layers = root.querySelectorAll<HTMLElement>("[data-parallax]");

    const onMove = (e: PointerEvent) => {
      target.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: (e.clientY / window.innerHeight - 0.5) * 2,
      };
    };

    const tick = () => {
      off.current = {
        x: off.current.x + (target.current.x - off.current.x) * 0.06,
        y: off.current.y + (target.current.y - off.current.y) * 0.06,
      };

      layers.forEach((el) => {
        const depth = Number(el.dataset.parallax) || 0;
        el.style.transform = `translate3d(${off.current.x * depth}px, ${off.current.y * depth}px, 0)`;
      });

      raf.current = requestAnimationFrame(tick);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf.current = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("pointermove", onMove);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [reduced]);

  const motes = useMemo(
    () =>
      Array.from({ length: 10 }).map(() => ({
        left: Math.random() * 100,
        size: 1 + Math.random() * 2.5,
        duration: 10 + Math.random() * 8,
        delay: Math.random() * 8,
        drift: `${(Math.random() - 0.5) * 80}px`,
      })),
    []
  );

  return (
    <div
      ref={rootRef}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${reduced ? "scene-reduced" : ""}`}
      aria-hidden
    >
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
      <div
        className="scene-stars absolute inset-0 opacity-50"
        data-parallax="5"
        style={{ willChange: "transform" }}
      />

      {/* distant mountains at horizon */}
      <div
        className="absolute inset-x-0 bottom-[34%] h-[26vh]"
        data-parallax="7"
        style={{ willChange: "transform" }}
      >
        <Mountains className="h-full w-full opacity-80" />
      </div>

      {/* far cloud band */}
      <div className="absolute inset-0 scene-animated" data-parallax="9" style={{ willChange: "transform" }}>
        <Clouds reduced={reduced} />
      </div>

      {/* Aincrad castle (mid) floating among clouds */}
      <div
        className="absolute inset-0 grid place-items-start justify-center scene-animated"
        data-parallax="15"
        style={{ willChange: "transform" }}
      >
        <div className="mt-[5vh] h-[60vh] animate-float-y">
          <AincradCastle className="h-full w-auto drop-shadow-[0_0_34px_rgba(63,224,255,0.3)]" />
        </div>
      </div>

      {/* mid floating islands */}
      <div className="absolute inset-0 scene-animated" data-parallax="20" style={{ willChange: "transform" }}>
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

      {/* near foreground islands */}
      <div className="absolute inset-0 scene-animated" data-parallax="34" style={{ willChange: "transform" }}>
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
        data-parallax="6"
        style={{ perspective: "440px", willChange: "transform" }}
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

      {/* rising light motes — hidden when UI is open */}
      {!reduced ? (
        <div className="absolute inset-0 scene-animated">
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
      ) : null}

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
