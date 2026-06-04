import { Cpu } from "lucide-react";
import { assets } from "@/lib/assets";
import { getFeatured } from "@/lib/projects";
import { quests } from "@/lib/game";
import { ProjectImage } from "../media/ProjectImage";
import { SpeedupWidget } from "../elements/SpeedupWidget";
import { ProjectFooter } from "./ProjectFooter";

/** Benchmark lab — monospace, grid paper, technical readouts. */
export function FiltersPanel() {
  const p = getFeatured("filters");
  const q = quests.filters;

  return (
    <div
      className="space-y-4 rounded-xl p-3 font-mono"
      style={{
        background:
          "linear-gradient(#f8f8fc 1px, transparent 1px), linear-gradient(90deg, #f8f8fc 1px, transparent 1px), #fafafa",
        backgroundSize: "20px 20px",
      }}
    >
      <div className="rounded border border-[#7C5CFF]/30 bg-white/95 p-3 shadow-sm">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#7C5CFF]">
          <Cpu className="h-3.5 w-3.5" /> Legendary Quest · {q.title}
        </p>
        <p className="mt-2 text-[12px] leading-relaxed text-sao-ink">{p.blurb}</p>
        <p className="mt-2 text-[10px] text-sao-ink2">
          CS361L · OpenMP parallel image filters · Gaussian / Sharpen / Sobel
        </p>
      </div>

      <ProjectImage src={assets.filters.filtering} alt="Filter pipeline GUI" />
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <ProjectImage src={assets.filters.stats} alt="Performance stats" aspect="aspect-[4/3]" />
        <ProjectImage src={assets.filters.tester} alt="Automated tester" aspect="aspect-[4/3]" />
      </div>

      <SpeedupWidget />
      <ProjectFooter id="filters" />
    </div>
  );
}
