import type { FeatureId } from "./projects";

export type QuestTier = "main" | "side" | "legendary";

export interface QuestMeta {
  id: FeatureId;
  title: string;
  tier: QuestTier;
  xp: number;
  tagline: string;
}

export const quests: Record<FeatureId, QuestMeta> = {
  suno: {
    id: "suno",
    title: "Voice of the Campus",
    tier: "main",
    xp: 420,
    tagline: "Help everyone be heard.",
  },
  driver: {
    id: "driver",
    title: "Night Highway Sentinel",
    tier: "main",
    xp: 380,
    tagline: "Eyes on the road. Always.",
  },
  gym: {
    id: "gym",
    title: "Iron Temple Offline",
    tier: "main",
    xp: 340,
    tagline: "Train anywhere. Sync later.",
  },
  filters: {
    id: "filters",
    title: "Thread Forge Benchmark",
    tier: "legendary",
    xp: 460,
    tagline: "Parallelize or perish.",
  },
  asm: {
    id: "asm",
    title: "Bare-Metal Dodger",
    tier: "legendary",
    xp: 500,
    tagline: "No engine. Just registers.",
  },
  mazer: {
    id: "mazer",
    title: "Floor Clear: Maze Rush",
    tier: "side",
    xp: 280,
    tagline: "Beat the clock. Claim the board.",
  },
};

export const MAX_XP = Object.values(quests).reduce((s, q) => s + q.xp, 0);

export function xpFromCompleted(ids: string[]): number {
  return ids.reduce((s, id) => s + (quests[id as FeatureId]?.xp ?? 0), 0);
}
