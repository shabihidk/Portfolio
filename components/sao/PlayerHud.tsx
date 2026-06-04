import Image from "next/image";
import { site } from "@/lib/site";
import { MAX_XP, xpFromCompleted } from "@/lib/game";

type Props = {
  completedQuests: string[];
};

export function PlayerHud({ completedQuests }: Props) {
  const xp = xpFromCompleted(completedQuests);
  const pct = Math.round((xp / MAX_XP) * 100);

  return (
    <div className="pointer-events-none absolute left-3 top-3 z-30 select-none sm:left-5 sm:top-5">
      <div
        className="relative bg-black/35 px-3 py-2 backdrop-blur-sm"
        style={{
          clipPath: "polygon(0 0, 100% 0, calc(100% - 14px) 100%, 0 100%)",
          border: "1px solid rgba(63,224,255,0.4)",
        }}
      >
        <div className="flex items-center gap-2">
          <span className="relative h-8 w-8 shrink-0 overflow-hidden rounded-sm border border-sao-cyan/50">
            <Image
              src={site.profilePhoto}
              alt={site.name}
              fill
              className="object-cover"
              sizes="32px"
              priority
            />
          </span>
          <span className="hud text-[14px] font-semibold tracking-wider text-white">
            {site.name}
          </span>
          <span className="hud rounded-sm border border-sao-cyan/40 px-1.5 text-[10px] text-cyan-200">
            Lv. {site.level}
          </span>
        </div>

        <div className="mt-1.5 flex items-center gap-2">
          <span className="hud text-[10px] tracking-widest text-sao-orange">XP</span>
          <div className="h-2.5 w-44 overflow-hidden rounded-sm border border-black/50 bg-black/60 sm:w-56">
            <div
              className="h-full transition-all duration-700"
              style={{
                width: `${Math.max(pct, 4)}%`,
                background: "linear-gradient(to bottom, #ffc96b, #f5a623)",
                boxShadow: "0 0 10px rgba(245,166,35,0.6)",
              }}
            />
          </div>
          <span className="hud text-[10px] text-cyan-100/80">
            {xp}/{MAX_XP}
          </span>
        </div>
      </div>

      <p className="hud mt-1.5 pl-1 text-[10px] uppercase tracking-[0.25em] text-cyan-200/70">
        {site.aincradTitle} · Floor {site.floor}
      </p>
    </div>
  );
}
