import { Terminal } from "lucide-react";
import { getFeatured } from "@/lib/projects";
import { quests } from "@/lib/game";
import { RegisterPanel } from "../elements/RegisterPanel";
import { ProjectFooter } from "./ProjectFooter";

/** Retro DOS terminal — bare metal registers and assembly vibes. */
export function AsmPanel() {
  const p = getFeatured("asm");
  const q = quests.asm;

  return (
    <div className="space-y-4 rounded-xl border border-[#27E36B]/30 bg-[#0a0f0c] p-3 text-[#27E36B]">
      <div className="rounded border border-[#27E36B]/25 bg-black/60 p-3">
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
          <Terminal className="h-3.5 w-3.5" /> Legendary Quest · {q.title}
        </p>
        <p className="mt-2 text-[12px] leading-relaxed text-[#27E36B]/85">{p.blurb}</p>
      </div>

      <div
        className="flex aspect-[4/3] flex-col items-center justify-center rounded-lg border border-dashed border-[#27E36B]/40 bg-black/50 p-6 text-center"
      >
        <p className="font-mono text-[12px] text-[#27E36B]/70">
          C:\&gt; object_avoidance_game.com
        </p>
        <p className="mt-2 font-mono text-[11px] text-[#27E36B]/50">
          [ gameplay capture pending — run in DOSBox ]
        </p>
        <p className="mt-4 font-mono text-[10px] text-[#27E36B]/40">
          Shift ↑ · Space ↓ · NumLock quit
        </p>
      </div>

      <RegisterPanel />

      <div className="rounded border border-[#27E36B]/20 bg-black/40 p-2">
        <ProjectFooter id="asm" variant="dark" />
      </div>
    </div>
  );
}
