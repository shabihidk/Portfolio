import { ExternalLink } from "lucide-react";
import { getFeatured, type FeatureId } from "@/lib/projects";
import { quests } from "@/lib/game";

type Props = {
  id: FeatureId;
  variant?: "light" | "dark" | "cockpit";
};

export function ProjectFooter({ id, variant = "light" }: Props) {
  const p = getFeatured(id);
  const q = quests[id];
  const dark = variant === "dark";
  const cockpit = variant === "cockpit";

  return (
    <div
      className={`space-y-3 ${
        cockpit
          ? "text-amber-100/90"
          : dark
          ? "text-[#27E36B]/90"
          : "text-sao-ink"
      }`}
    >
      {p.metrics ? (
        <div className="flex flex-wrap gap-2">
          {p.metrics.map((m) => (
            <div
              key={m.label}
              className={`rounded-lg border px-2.5 py-1.5 ${
                cockpit
                  ? "border-amber-600/40 bg-black/50"
                  : dark
                  ? "border-[#27E36B]/25 bg-black/40"
                  : "border-black/10 bg-white/80"
              }`}
            >
              <p
                className="font-mono text-[15px] font-bold leading-none"
                style={{
                  color: cockpit ? "#fbbf24" : dark ? "#27E36B" : p.accent,
                }}
              >
                {m.value}
              </p>
              <p
                className={`mt-1 text-[10px] uppercase tracking-wide ${
                  cockpit || dark ? "opacity-60" : "opacity-70"
                }`}
              >
                {m.label}
              </p>
            </div>
          ))}
        </div>
      ) : null}

      <div className="flex flex-wrap items-center gap-1.5">
        {p.tech.map((t) => (
          <span
            key={t}
            className={`rounded-full px-2 py-0.5 text-[11px] font-medium ${
              cockpit
                ? "border border-amber-600/40 bg-black/40 text-amber-200/80"
                : dark
                ? "border border-[#27E36B]/30 bg-black/30"
                : "sao-chip font-mono"
            }`}
          >
            {t}
          </span>
        ))}
        <span
          className={`ml-auto rounded-full px-2 py-0.5 text-[11px] font-bold ${
            cockpit
              ? "text-amber-400"
              : dark
              ? "text-[#f5a623]"
              : "sao-chip text-sao-orange"
          }`}
        >
          +{q.xp} XP
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        {p.links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noreferrer"
            className={
              cockpit
                ? "inline-flex items-center gap-1.5 rounded border border-amber-500/50 bg-black/50 px-3 py-1.5 text-[12px] font-semibold text-amber-200 hover:bg-amber-500/10"
                : dark
                ? "inline-flex items-center gap-1.5 rounded border border-[#27E36B]/40 bg-black/50 px-3 py-1.5 text-[12px] font-semibold text-[#27E36B] hover:bg-[#27E36B]/10"
                : "sao-btn"
            }
          >
            <ExternalLink className="h-3.5 w-3.5" />
            {l.label}
          </a>
        ))}
      </div>
    </div>
  );
}
