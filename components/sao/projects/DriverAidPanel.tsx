import { Gauge, AlertTriangle, Activity } from "lucide-react";
import { assets } from "@/lib/assets";
import { getFeatured } from "@/lib/projects";
import { quests } from "@/lib/game";
import { ProjectImage } from "../media/ProjectImage";
import { ProjectVideo } from "../media/ProjectVideo";
import { ProjectFooter } from "./ProjectFooter";

/** Cockpit / telemetry dashboard — drivery and alert-focused. */
export function DriverAidPanel() {
  const p = getFeatured("driver");
  const q = quests.driver;

  return (
    <div className="space-y-4 rounded-xl bg-gradient-to-b from-[#1a1208] to-[#2a1a0a] p-3 text-amber-50">
      <div className="rounded-lg border border-amber-500/30 bg-black/40 p-3">
        <p className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-amber-400">
          <Gauge className="h-3.5 w-3.5" /> Main Quest · {q.title}
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-amber-100/90">{p.blurb}</p>
      </div>

      {/* telemetry strip */}
      <div className="grid grid-cols-3 gap-2 font-mono text-[10px]">
        {[
          { label: "ALERT", val: "NONE", icon: Activity },
          { label: "EYES", val: "OPEN", icon: Gauge },
          { label: "FPS", val: "12.4", icon: AlertTriangle },
        ].map((t) => (
          <div
            key={t.label}
            className="rounded border border-amber-600/40 bg-black/50 px-2 py-2 text-center"
          >
            <t.icon className="mx-auto h-3.5 w-3.5 text-amber-500" />
            <p className="mt-1 text-amber-500/70">{t.label}</p>
            <p className="font-bold text-amber-200">{t.val}</p>
          </div>
        ))}
      </div>

      <ProjectVideo
        src={assets.driver.video}
        className="aspect-video"
        poster={assets.driver.metricsSummary}
      />

      <p className="font-mono text-[10px] uppercase tracking-wider text-amber-500/80">
        ▌ ML telemetry readouts
      </p>
      <div className="grid grid-cols-2 gap-2">
        <ProjectImage src={assets.driver.confusionMatrix} alt="Confusion matrix" aspect="aspect-square" />
        <ProjectImage src={assets.driver.trainingCurves} alt="Training curves" aspect="aspect-square" />
        <ProjectImage src={assets.driver.efficiency} alt="Efficiency" aspect="aspect-square" />
        <ProjectImage src={assets.driver.generalization} alt="Generalization" aspect="aspect-square" />
        <ProjectImage src={assets.driver.datasetBalance} alt="Dataset balance" aspect="aspect-square" />
        <ProjectImage src={assets.driver.datasetSplits} alt="Dataset splits" aspect="aspect-square" />
      </div>

      <div className="rounded-lg border border-amber-600/30 bg-black/40 p-3">
        <ProjectFooter id="driver" variant="cockpit" />
      </div>
    </div>
  );
}
