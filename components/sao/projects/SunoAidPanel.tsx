import { Heart, MessageCircle, Users } from "lucide-react";
import { assets } from "@/lib/assets";
import { getFeatured } from "@/lib/projects";
import { quests } from "@/lib/game";
import { ProjectImage } from "../media/ProjectImage";
import { SunoPipeline } from "../elements/SunoPipeline";
import { ProjectFooter } from "./ProjectFooter";

/** Friendly, approachable campus-help aesthetic. */
export function SunoAidPanel() {
  const p = getFeatured("suno");
  const q = quests.suno;

  return (
    <div className="space-y-4 rounded-xl bg-gradient-to-b from-[#eef5ff] to-white p-1">
      <div className="rounded-lg bg-white/90 p-3 shadow-sm">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#4A90E2]">
          <Heart className="h-3.5 w-3.5" /> Main Quest · {q.title}
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-sao-ink">{p.blurb}</p>
      </div>

      <ProjectImage src={assets.suno.hero} alt="SunoAid dashboard" priority />

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <div className="overflow-hidden rounded-lg border border-[#4A90E2]/20 bg-white p-2">
          <ProjectImage src={assets.suno.complaints} alt="Complaints view" aspect="aspect-[4/3]" />
          <p className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-[#4A90E2]">
            <MessageCircle className="h-3 w-3" /> File a complaint
          </p>
        </div>
        <div className="overflow-hidden rounded-lg border border-[#4A90E2]/20 bg-white p-2">
          <ProjectImage src={assets.suno.processing} alt="AI processing" aspect="aspect-[4/3]" />
          <p className="mt-1.5 text-[11px] font-semibold text-[#4A90E2]">AI triage & routing</p>
        </div>
        <div className="overflow-hidden rounded-lg border border-[#4A90E2]/20 bg-white p-2">
          <ProjectImage src={assets.suno.users} alt="User management" aspect="aspect-[4/3]" />
          <p className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold text-[#4A90E2]">
            <Users className="h-3 w-3" /> Role-based access
          </p>
        </div>
      </div>

      <SunoPipeline />
      <ProjectFooter id="suno" />
    </div>
  );
}
