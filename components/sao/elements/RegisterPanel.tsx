"use client";

import { useEffect, useState } from "react";
import { Terminal } from "lucide-react";

const REGISTERS = ["AX", "BX", "CX", "DX", "SI", "DI"] as const;

function toHex(n: number, pad = 4) {
  return n.toString(16).toUpperCase().padStart(pad, "0");
}

/** Animated mock of 8086 CPU registers + a slice of VGA memory (0xB800). */
export function RegisterPanel() {
  const [regs, setRegs] = useState<number[]>(
    REGISTERS.map((_, i) => (i + 1) * 0x1010)
  );
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setRegs((prev) =>
        prev.map((v) => (v + Math.floor(Math.random() * 0x40)) & 0xffff)
      );
      setTick((t) => (t + 1) & 0xffff);
    }, 900);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="rounded-md border border-terminal/30 bg-black/60 p-3 font-mono text-terminal">
      <div className="mb-2 flex items-center justify-between text-[10px] text-cyan-100/40">
        <span className="inline-flex items-center gap-1.5">
          <Terminal className="h-3 w-3 text-terminal" /> cpu/registers
        </span>
        <span>8086 · real mode</span>
      </div>

      <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
        {REGISTERS.map((name, i) => (
          <div
            key={name}
            className="flex items-center justify-between rounded-sm border border-terminal/15 bg-terminal/[0.04] px-2 py-1 text-[11px]"
          >
            <span className="text-cyan-100/50">{name}</span>
            <span className="tabular-nums">
              {toHex(regs[i])}
              <span className="text-cyan-100/30">h</span>
            </span>
          </div>
        ))}
      </div>

      <div className="mt-3 border-t border-terminal/15 pt-2">
        <p className="mb-1 text-[10px] text-cyan-100/40">mem 0xB800:0000 (VGA)</p>
        <div className="space-y-0.5 text-[10px] leading-relaxed">
          {[0xb800, 0xb810, 0xb820].map((addr, row) => (
            <div key={addr} className="flex gap-2">
              <span className="text-cyan-100/40">{toHex(addr)}:</span>
              <span className="text-terminal/80">
                {Array.from({ length: 8 })
                  .map((_, c) => toHex(((tick + row * 7 + c * 3) * 23) & 0xff, 2))
                  .join(" ")}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-2 flex items-center gap-1.5 border-t border-terminal/15 pt-2 text-[10px] text-cyan-100/40">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-terminal" />
        INT 16h polling keyboard
        <span className="ml-0.5 inline-block h-2.5 w-1 animate-blink bg-terminal" />
      </div>
    </div>
  );
}
