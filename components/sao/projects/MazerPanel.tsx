"use client";

import { useState } from "react";
import { Gamepad2, Trophy, Timer } from "lucide-react";
import { assets } from "@/lib/assets";
import { getFeatured } from "@/lib/projects";
import { quests } from "@/lib/game";
import { ProjectImage } from "../media/ProjectImage";
import { ProjectFooter } from "./ProjectFooter";

const SHOTS = [
  { src: assets.mazer.start, label: "Start", icon: Gamepad2 },
  { src: assets.mazer.gameplay, label: "Gameplay", icon: Timer },
  { src: assets.mazer.win, label: "Victory", icon: Trophy },
  { src: assets.mazer.leaderboard, label: "Leaderboard", icon: Trophy },
];

/** Playful arcade maze game — colorful and fun. */
export function MazerPanel() {
  const p = getFeatured("mazer");
  const q = quests.mazer;
  const [shot, setShot] = useState(0);

  return (
    <div className="space-y-4 rounded-xl bg-gradient-to-br from-[#fff0f6] via-[#f0f4ff] to-[#e8fff9] p-3">
      <div className="rounded-xl border-2 border-dashed border-[#FF6B9D] bg-white/80 p-3">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#FF6B9D]">
          <Gamepad2 className="h-3.5 w-3.5" /> Side Quest · {q.title}
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-sao-ink">{p.blurb}</p>
      </div>

      <div className="overflow-hidden rounded-xl border-4 border-[#FF6B9D]/50 shadow-lg">
        <ProjectImage src={SHOTS[shot].src} alt={SHOTS[shot].label} aspect="aspect-video" />
      </div>

      <div className="flex flex-wrap justify-center gap-2">
        {SHOTS.map((s, i) => {
          const Icon = s.icon;
          return (
            <button
              key={s.label}
              type="button"
              onClick={() => setShot(i)}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-bold transition-all ${
                shot === i
                  ? "bg-[#FF6B9D] text-white shadow-md"
                  : "border-2 border-[#FF6B9D]/40 bg-white text-[#FF6B9D]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {s.label}
            </button>
          );
        })}
      </div>

      <ProjectFooter id="mazer" />
    </div>
  );
}
