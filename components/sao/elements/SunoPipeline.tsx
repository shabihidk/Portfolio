import { UploadCloud, Brain, Share2, BellRing } from "lucide-react";

const steps = [
  { icon: UploadCloud, step: "Submit", desc: "Complaint + images → Firebase Storage." },
  { icon: Brain, step: "AI Triage", desc: "OpenAI sets category, severity, urgency." },
  { icon: Share2, step: "Route", desc: "Load-balanced department assignment." },
  { icon: BellRing, step: "Notify", desc: "Live status via Firestore listeners." },
];

export function SunoPipeline() {
  return (
    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
      {steps.map((s, i) => (
        <div key={s.step} className="sao-card flex items-start gap-2">
          <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-suno/15 text-suno">
            <s.icon className="h-4 w-4" />
          </span>
          <div>
            <p className="text-[12px] font-bold text-sao-ink">
              {i + 1}. {s.step}
            </p>
            <p className="text-[11px] text-sao-ink2">{s.desc}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
