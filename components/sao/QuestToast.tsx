"use client";

import { useEffect } from "react";
import { quests } from "@/lib/game";
import type { FeatureId } from "@/lib/projects";

type Props = {
  id: FeatureId;
  onDone: () => void;
};

export function QuestToast({ id, onDone }: Props) {
  const q = quests[id];

  useEffect(() => {
    const t = window.setTimeout(onDone, 2600);
    return () => window.clearTimeout(t);
  }, [onDone]);

  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-[200] -translate-x-1/2 animate-panel-in">
      <div className="sao-surface flex items-center gap-3 rounded-xl px-4 py-3 shadow-2xl">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-sao-orange text-sm font-bold text-white">
          +{q.xp}
        </span>
        <div>
          <p className="hud text-[11px] uppercase tracking-wider text-sao-orange">
            Quest engaged · +{q.xp} XP
          </p>
          <p className="text-[14px] font-bold text-sao-ink">{q.title}</p>
        </div>
      </div>
    </div>
  );
}
