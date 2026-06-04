"use client";

import { useState } from "react";
import { Cpu, Zap } from "lucide-react";

const SPEEDUP: Record<number, number> = { 1: 1, 2: 1.9, 4: 3.5, 8: 6.2, 16: 9.4 };
const OPTIONS = [1, 2, 4, 8, 16];

export function SpeedupWidget() {
  const [threads, setThreads] = useState(8);
  const speedup = SPEEDUP[threads];
  const efficiency = (speedup / threads) * 100;

  return (
    <div className="sao-card">
      <p className="flex items-center gap-1.5 text-[12px] font-bold text-sao-ink">
        <Cpu className="h-4 w-4 text-filter" /> OpenMP threads
      </p>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {OPTIONS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setThreads(t)}
            className={`min-w-[2.75rem] rounded-md border px-3 py-1 font-mono text-[12px] transition-all ${
              threads === t
                ? "border-transparent bg-filter text-white"
                : "border-black/15 bg-white text-sao-ink2 hover:border-filter"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="rounded-lg border border-black/10 bg-white p-2">
          <span className="flex items-center gap-1 text-[10px] uppercase text-sao-ink2">
            <Zap className="h-3 w-3 text-filter" /> Speedup
          </span>
          <p className="font-mono text-2xl font-bold text-sao-ink">
            {speedup.toFixed(1)}x
          </p>
        </div>
        <div className="rounded-lg border border-black/10 bg-white p-2">
          <span className="text-[10px] uppercase text-sao-ink2">Efficiency</span>
          <p className="font-mono text-2xl font-bold text-sao-ink">
            {efficiency.toFixed(0)}%
          </p>
        </div>
      </div>

      <div className="mt-3 h-3 w-full overflow-hidden rounded-full border border-black/10 bg-black/5">
        <div
          className="h-full rounded-full bg-filter transition-all duration-500"
          style={{ width: `${(speedup / SPEEDUP[16]) * 100}%` }}
        />
      </div>
      <p className="mt-1 text-[10px] text-sao-ink2">
        Illustrative curve on a 1080p frame. 1 thread = serial baseline.
      </p>
    </div>
  );
}
