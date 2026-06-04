import type { ReactNode } from "react";
import {
  MessageSquareWarning,
  Eye,
  Dumbbell,
  Image as ImageIcon,
  TerminalSquare,
  Gamepad2,
  ScrollText,
  type LucideIcon,
} from "lucide-react";
import { featured, type FeatureId } from "@/lib/projects";
import { SunoAidPanel } from "./projects/SunoAidPanel";
import { DriverAidPanel } from "./projects/DriverAidPanel";
import { GymAppPanel } from "./projects/GymAppPanel";
import { FiltersPanel } from "./projects/FiltersPanel";
import { AsmPanel } from "./projects/AsmPanel";
import { MazerPanel } from "./projects/MazerPanel";
import { SignatureClusterPanel } from "./projects/SignatureClusterPanel";

export type WindowId = FeatureId;
export type ArchiveId = "signature";

export interface WindowDef {
  id: WindowId;
  title: string;
  subtitle: string;
  accent: string;
  icon: LucideIcon;
  body: ReactNode;
  width: number;
}

export interface ArchiveWindowDef {
  id: ArchiveId;
  title: string;
  subtitle: string;
  accent: string;
  icon: LucideIcon;
  body: ReactNode;
  width: number;
}

export const projectIcons: Record<FeatureId, LucideIcon> = {
  suno: MessageSquareWarning,
  driver: Eye,
  gym: Dumbbell,
  filters: ImageIcon,
  asm: TerminalSquare,
  mazer: Gamepad2,
};

const panels: Record<FeatureId, { body: ReactNode; width: number }> = {
  suno: { body: <SunoAidPanel />, width: 600 },
  driver: { body: <DriverAidPanel />, width: 640 },
  gym: { body: <GymAppPanel />, width: 580 },
  filters: { body: <FiltersPanel />, width: 620 },
  asm: { body: <AsmPanel />, width: 540 },
  mazer: { body: <MazerPanel />, width: 560 },
};

export const windows: WindowDef[] = featured.map<WindowDef>((p) => ({
  id: p.id,
  title: p.name,
  subtitle: p.category,
  accent: p.accent,
  icon: projectIcons[p.id],
  body: panels[p.id].body,
  width: panels[p.id].width,
}));

export function getWindow(id: WindowId) {
  return windows.find((w) => w.id === id)!;
}

export const archiveWindows: Record<ArchiveId, ArchiveWindowDef> = {
  signature: {
    id: "signature",
    title: "Signature Cluster Tool",
    subtitle: "Archive · 2025",
    accent: "#f5a623",
    icon: ScrollText,
    body: <SignatureClusterPanel />,
    width: 600,
  },
};

export function getArchiveWindow(id: ArchiveId) {
  return archiveWindows[id];
}
