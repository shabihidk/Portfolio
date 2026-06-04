"use client";

import { useEffect, useRef, useState } from "react";
import { Play, Gamepad2 } from "lucide-react";

export function WasmCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [launched, setLaunched] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const draw = (w: number, h: number) => {
      ctx.clearRect(0, 0, w, h);
      const cell = 28;
      ctx.strokeStyle = "rgba(54,224,212,0.28)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= w; x += cell) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y <= h; y += cell) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }
      ctx.fillStyle = "rgba(54,224,212,0.25)";
      [
        [2, 2],
        [3, 2],
        [3, 3],
        [5, 4],
        [6, 4],
        [4, 6],
      ].forEach(([cx, cy]) => ctx.fillRect(cx * cell, cy * cell, cell, cell));
      ctx.fillStyle = "rgba(255,90,122,0.85)";
      ctx.fillRect(w - cell * 2, h - cell * 2, cell, cell);
    };
    const resize = () => {
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(width, height);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  const handleLaunch = () => {
    setLaunched(true);
    // -------------------------------------------------------------------
    // TODO: Inject the Raylib WebAssembly build here.
    // 1. emcc ... -o amazer.js -s WASM=1
    // 2. drop amazer.js + amazer.wasm into /public/projects/amazer/
    // 3. (window as any).Module = { canvas: canvasRef.current };
    //    then append <script src="/projects/amazer/amazer.js"> to the body.
    // -------------------------------------------------------------------
  };

  return (
    <div className="overflow-hidden rounded-md border border-mazer/40 bg-black/60">
      <div className="flex items-center justify-between border-b border-mazer/25 px-2 py-1 font-mono text-[10px] text-cyan-100/45">
        <span className="inline-flex items-center gap-1.5">
          <Gamepad2 className="h-3 w-3 text-mazer" /> amazer.wasm
        </span>
        <span>arrow keys · reach the red goal</span>
      </div>
      <div className="relative aspect-video w-full">
        <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        {!launched ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-black/40">
            <button
              type="button"
              onClick={handleLaunch}
              className="inline-flex items-center gap-1.5 rounded-md border border-mazer bg-mazer/20 px-4 py-2 text-[12px] font-semibold text-white shadow-glow-sm"
            >
              <Play className="h-3.5 w-3.5 fill-white" /> Launch game
            </button>
            <p className="font-mono text-[10px] text-cyan-100/50">
              Canvas ready — drop the Emscripten build in /public/projects/amazer/
            </p>
          </div>
        ) : (
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-center gap-1.5 bg-black/50 py-1 font-mono text-[10px] text-mazer">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-mazer" />
            Awaiting WebAssembly module (wire up amazer.js)
          </div>
        )}
      </div>
    </div>
  );
}
