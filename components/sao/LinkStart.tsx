"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

export function LinkStart({ onDive }: { onDive: () => void }) {
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setArmed(true), 600);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") onDive();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [onDive]);

  return (
    <button
      type="button"
      onClick={() => armed && onDive()}
      className="fixed inset-0 z-50 flex h-[100dvh] w-full cursor-pointer flex-col items-center justify-center overflow-hidden bg-sao-deep"
      aria-label={`${site.aincradTitle} — Link Start`}
    >
      <div className="scene-stars pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 60%, rgba(20,120,210,0.25), transparent 70%)",
        }}
      />

      <div className="pointer-events-none absolute grid place-items-center">
        <div className="h-[420px] w-[420px] animate-spin-slow rounded-full border border-sao-cyan/15" />
        <div className="absolute h-[300px] w-[300px] rounded-full border border-sao-cyan/10" />
      </div>

      <div className="relative z-10 flex flex-col items-center">
        <h1
          className={`hud text-4xl font-bold uppercase tracking-[0.12em] text-white transition-all duration-700 sm:text-6xl ${
            armed ? "glow-text opacity-100" : "opacity-40"
          }`}
        >
          {site.aincradTitle}
        </h1>
        <p
          className={`hud mt-6 text-2xl font-semibold uppercase tracking-[0.22em] text-cyan-200 sm:text-3xl ${
            armed ? "opacity-100" : "opacity-30"
          }`}
        >
          Link Start
        </p>
        <div className="mt-8 h-px w-48 bg-gradient-to-r from-transparent via-sao-cyan to-transparent" />
        <p
          className={`hud mt-6 text-[13px] uppercase tracking-[0.3em] text-cyan-200/80 ${
            armed ? "animate-pulse-glow" : "opacity-0"
          }`}
        >
          Tap anywhere · or press Enter
        </p>
      </div>

      <Corner className="left-4 top-4 border-l border-t" />
      <Corner className="right-4 top-4 border-r border-t" />
      <Corner className="left-4 bottom-4 border-l border-b" />
      <Corner className="right-4 bottom-4 border-r border-b" />
    </button>
  );
}

function Corner({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={`pointer-events-none absolute h-8 w-8 border-sao-cyan/50 ${className}`}
    />
  );
}
