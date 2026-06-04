"use client";

import { useState } from "react";
import { Dumbbell, WifiOff } from "lucide-react";
import { assets } from "@/lib/assets";
import { getFeatured } from "@/lib/projects";
import { quests } from "@/lib/game";
import { ProjectImage } from "../media/ProjectImage";
import { ProjectVideo } from "../media/ProjectVideo";
import { ProjectFooter } from "./ProjectFooter";

const SCREENS = [
  { src: assets.gym.stats, label: "Stats" },
  { src: assets.gym.logWorkout, label: "Log" },
  { src: assets.gym.member, label: "Member" },
  { src: assets.gym.nutrition, label: "Nutrition" },
  { src: assets.gym.memberPay, label: "Payments" },
  { src: assets.gym.memberProfile, label: "Profile" },
];

/** Mobile fitness app — energetic green, phone-centric. */
export function GymAppPanel() {
  const p = getFeatured("gym");
  const q = quests.gym;
  const [screen, setScreen] = useState(0);

  return (
    <div className="space-y-4 rounded-xl bg-gradient-to-b from-[#e8f8ef] to-white p-3">
      <div className="rounded-lg border border-[#2ECC71]/30 bg-white p-3 shadow-sm">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#27ae60]">
          <Dumbbell className="h-3.5 w-3.5" /> Main Quest · {q.title}
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-sao-ink">{p.blurb}</p>
        <p className="mt-2 flex items-center gap-1.5 text-[11px] font-semibold text-[#27ae60]">
          <WifiOff className="h-3.5 w-3.5" /> Firebase ↔ AsyncStorage offline sync
        </p>
      </div>

      <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
        <div className="w-[170px] shrink-0 rounded-[1.5rem] border-4 border-neutral-800 bg-neutral-900 p-1.5 shadow-xl">
          <div className="relative overflow-hidden rounded-[1.1rem]">
            <ProjectImage
              src={SCREENS[screen].src}
              alt={SCREENS[screen].label}
              aspect="aspect-[9/19.5]"
            />
          </div>
        </div>
        <div className="flex flex-1 flex-wrap gap-1.5">
          {SCREENS.map((s, i) => (
            <button
              key={s.label}
              type="button"
              onClick={() => setScreen(i)}
              className={`rounded-full px-3 py-1 text-[11px] font-bold transition-all ${
                screen === i
                  ? "bg-[#2ECC71] text-white"
                  : "border border-[#2ECC71]/40 bg-white text-[#27ae60]"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      <ProjectVideo src={assets.gym.demo} className="aspect-video" />
      <ProjectImage src={assets.gym.wireframes} alt="App wireframes" aspect="aspect-video" />

      <ProjectFooter id="gym" />
    </div>
  );
}
