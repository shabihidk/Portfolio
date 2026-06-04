"use client";

import { useCallback, useRef } from "react";
import { X } from "lucide-react";
import type { ArchiveWindowDef, WindowDef } from "./registry";

export type PanelDef = WindowDef | ArchiveWindowDef;

export interface WinState {
  x: number;
  y: number;
  z: number;
}

type Props = {
  def: PanelDef;
  state: WinState;
  active: boolean;
  mobile: boolean;
  onFocus: () => void;
  onClose: () => void;
  onDrag: (x: number, y: number) => void;
};

export function SaoPanel({
  def,
  state,
  active,
  mobile,
  onFocus,
  onClose,
  onDrag,
}: Props) {
  const drag = useRef<{ sx: number; sy: number; ox: number; oy: number } | null>(
    null
  );

  const onMove = useCallback(
    (e: PointerEvent) => {
      const d = drag.current;
      if (!d) return;
      const nx = d.ox + (e.clientX - d.sx);
      const ny = d.oy + (e.clientY - d.sy);
      onDrag(
        Math.min(Math.max(nx, -def.width + 140), window.innerWidth - 90),
        Math.min(Math.max(ny, 8), window.innerHeight - 90)
      );
    },
    [def.width, onDrag]
  );

  const onUp = useCallback(() => {
    drag.current = null;
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
  }, [onMove]);

  const onHeaderDown = (e: React.PointerEvent) => {
    onFocus();
    if (mobile) return;
    drag.current = { sx: e.clientX, sy: e.clientY, ox: state.x, oy: state.y };
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
  };

  const Icon = def.icon;

  return (
    <div
      onMouseDown={onFocus}
      role="dialog"
      aria-label={def.title}
      className={`sao-surface absolute flex animate-panel-in flex-col overflow-hidden rounded-xl ${
        mobile ? "inset-x-3 top-14 bottom-20" : ""
      } ${active ? "" : "opacity-95"}`}
      style={{
        zIndex: state.z,
        ...(mobile
          ? {}
          : { left: state.x, top: state.y, width: def.width, maxWidth: "94vw" }),
        maxHeight: mobile ? undefined : "min(80vh, 740px)",
      }}
    >
      {/* header (tinted with the project accent) */}
      <div
        onPointerDown={onHeaderDown}
        className="flex shrink-0 cursor-default items-center gap-2 px-3 py-2 text-white"
        style={{
          background: `linear-gradient(to right, ${def.accent}, ${def.accent}cc)`,
          touchAction: "none",
        }}
      >
        <span className="grid h-7 w-7 place-items-center rounded-full bg-white/25">
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="hud truncate text-[14px] font-bold leading-tight">
            {def.title}
          </p>
          <p className="hud truncate text-[10px] uppercase tracking-wider text-white/80">
            {def.subtitle}
          </p>
        </div>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="grid h-7 w-7 place-items-center rounded-full bg-white/20 text-white transition-colors hover:bg-white/40"
        >
          <X className="h-4 w-4" strokeWidth={2.5} />
        </button>
      </div>

      {/* body */}
      <div className="min-h-0 flex-1 overflow-auto bg-sao-card p-3">{def.body}</div>
    </div>
  );
}
