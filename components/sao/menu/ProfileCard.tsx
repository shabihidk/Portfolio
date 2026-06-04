"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Brain,
  Cpu,
  Server,
  Smartphone,
  Globe,
  Binary,
  Sigma,
  Database,
  Cloud,
  Code,
  GitBranch,
  Sunset,
  Github,
  Linkedin,
  Mail,
  type LucideIcon,
} from "lucide-react";
import { site } from "@/lib/site";
import { xpFromCompleted } from "@/lib/game";

type Stat = {
  label: string;
  desc: string;
  icon: LucideIcon;
};

const STATS: Stat[] = [
  { label: "AI / ML", desc: "CNNs, MediaPipe, OpenAI pipelines. DriverAid hit 98.28% accuracy.", icon: Brain },
  { label: "Parallel Computing", desc: "OpenMP + Diffsets. ~1139× speedup over a classical baseline.", icon: Cpu },
  { label: "Systems", desc: "Multi-tenant, event-driven backends on Firebase Cloud Functions.", icon: Server },
  { label: "Mobile", desc: "Offline-first React Native with Firebase↔AsyncStorage sync.", icon: Smartphone },
  { label: "Web / Frontend", desc: "Next.js + TypeScript. This Aincrad, for one.", icon: Globe },
  { label: "Bare-Metal ASM", desc: "x86 assembly: direct VGA writes, BIOS interrupts, no engine.", icon: Binary },
  { label: "Algorithms", desc: "Frequent-itemset mining, A* pathfinding, vertical TID-lists.", icon: Sigma },
  { label: "Databases", desc: "Firestore real-time data modeling, indexes, security rules.", icon: Database },
  { label: "Cloud", desc: "Serverless deploys, CI/CD, Firebase + Vercel.", icon: Cloud },
  { label: "C / C++", desc: "Raylib games, OpenMP filters, high-performance native code.", icon: Code },
  { label: "Git / Tooling", desc: "Disciplined version control and clean, reviewable history.", icon: GitBranch },
  { label: "Off @ 5PM", desc: "Signature passive: sustainable pace. Unplugs completely after 5:00 PM.", icon: Sunset },
];

type Props = {
  completedQuests: string[];
};

export function ProfileCard({ completedQuests }: Props) {
  const [sel, setSel] = useState(11);
  const active = STATS[sel];
  const Icon = active.icon;
  const xp = xpFromCompleted(completedQuests);

  return (
    <div className="w-[300px] rounded-xl bg-white p-4 shadow-2xl">
      <p className="hud text-center text-[18px] font-bold tracking-wide text-sao-ink">
        {site.name}
      </p>
      <div className="mx-auto mt-1 h-px w-5/6 bg-black/15" />
      <p className="mt-1 text-center text-[10px] uppercase tracking-[0.2em] text-sao-ink2">
        Lv. {site.level} · {site.tagline.split("|")[0].trim()}
      </p>

      <div className="relative mx-auto mt-3 h-[210px] w-[210px]">
        <div className="absolute left-1/2 top-1/2 h-[72px] w-[72px] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full border-2 border-sao-orange shadow-md">
          <Image
            src={site.profilePhoto}
            alt={site.fullName}
            fill
            className="object-cover"
            sizes="72px"
            priority
          />
        </div>

        {STATS.map((s, i) => {
          const angle = -90 + i * 30;
          const r = 44;
          const x = 50 + r * Math.cos((angle * Math.PI) / 180);
          const y = 50 + r * Math.sin((angle * Math.PI) / 180);
          const isSel = i === sel;
          return (
            <button
              key={s.label}
              type="button"
              onClick={() => setSel(i)}
              aria-label={s.label}
              title={s.label}
              className={`absolute grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full transition-all ${
                isSel ? "h-[26px] w-[26px]" : "h-[20px] w-[20px]"
              }`}
              style={{
                left: `${x}%`,
                top: `${y}%`,
                background: isSel ? "#f5a623" : "#c9b27a",
                boxShadow: isSel
                  ? "0 0 0 4px rgba(245,166,35,0.3)"
                  : "inset 0 0 0 2px rgba(255,255,255,0.7)",
              }}
            >
              <span
                className={`block rounded-full ${isSel ? "h-2 w-2 bg-white" : "h-1.5 w-1.5 bg-white/80"}`}
              />
            </button>
          );
        })}
      </div>

      <div className="mt-2 rounded-lg bg-black/[0.04] p-3">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-sao-orange text-white">
            <Icon className="h-4 w-4" />
          </span>
          <span className="text-[13px] font-bold text-sao-ink">{active.label}</span>
        </div>
        <p className="mt-1.5 text-[11px] leading-relaxed text-sao-ink2">{active.desc}</p>
      </div>

      <p className="mt-2 text-center font-mono text-[11px] text-sao-orange">
        {xp} XP earned · {completedQuests.length}/6 quests opened
      </p>

      <div className="mt-3 flex items-center justify-center gap-2">
        <a href={site.github} target="_blank" rel="noreferrer" className="sao-btn !px-2.5" title="GitHub">
          <Github className="h-4 w-4" />
        </a>
        <a href={site.linkedin} target="_blank" rel="noreferrer" className="sao-btn !px-2.5" title="LinkedIn">
          <Linkedin className="h-4 w-4" />
        </a>
        <a href={`mailto:${site.email}`} className="sao-btn !px-2.5" title="Email">
          <Mail className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
