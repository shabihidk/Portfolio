"use client";

import { useState } from "react";
import {
  UserRound,
  Users,
  ScrollText,
  MapPin,
  Settings,
  Github,
  Linkedin,
  Mail,
  LogOut,
  ChevronRight,
  type LucideIcon,
} from "lucide-react";
import { site } from "@/lib/site";
import { featured, minorProjects, type FeatureId } from "@/lib/projects";
import { quests } from "@/lib/game";
import { projectIcons, type ArchiveId } from "./registry";
import { ProfileCard } from "./menu/ProfileCard";

type Section = "profile" | "projects" | "archive" | "contact" | "system";

const RAIL: { id: Section; icon: LucideIcon; label: string }[] = [
  { id: "profile", icon: UserRound, label: "Profile" },
  { id: "projects", icon: Users, label: "Projects" },
  { id: "archive", icon: ScrollText, label: "Archive" },
  { id: "contact", icon: MapPin, label: "Contact" },
  { id: "system", icon: Settings, label: "System" },
];

type Props = {
  open: boolean;
  openIds: FeatureId[];
  completedQuests: string[];
  onSelectProject: (id: FeatureId) => void;
  onSelectArchive: (id: ArchiveId) => void;
  onClose: () => void;
  onLogout: () => void;
};

export function SaoMenu({
  open,
  openIds,
  completedQuests,
  onSelectProject,
  onSelectArchive,
  onClose,
  onLogout,
}: Props) {
  const [section, setSection] = useState<Section>("profile");
  if (!open) return null;

  return (
    <div
      className="absolute inset-0 z-[90] flex items-center justify-center bg-black/30 backdrop-blur-[1px]"
      onMouseDown={onClose}
    >
      {/* far-left orange swipe rail (decorative) */}
      <div className="absolute left-0 top-0 hidden h-full w-[64px] bg-sao-orange md:block">
        <span className="absolute left-1/2 top-1/2 grid h-9 w-9 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/90 shadow">
          <ChevronRight className="h-5 w-5 text-sao-orange" />
        </span>
      </div>

      <div
        className="flex max-h-[92dvh] flex-col items-center gap-3 overflow-auto px-4 py-2 md:flex-row md:gap-3 md:overflow-visible"
        onMouseDown={(e) => e.stopPropagation()}
      >
        {/* LEFT: profile card */}
        {section === "profile" ? (
          <div className="hidden animate-menu-in md:block">
            <ProfileCard completedQuests={completedQuests} />
          </div>
        ) : null}
        {section === "profile" ? <Connector dir="left" className="hidden md:block" /> : null}

        {/* RAIL */}
        <div className="flex flex-row gap-3 md:flex-col">
          {RAIL.map((r) => {
            const Icon = r.icon;
            const activeRail = section === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => setSection(r.id)}
                aria-label={r.label}
                className={`rail-btn ${activeRail ? "rail-btn-active" : ""}`}
              >
                <Icon className="h-6 w-6" strokeWidth={2} />
              </button>
            );
          })}
        </div>

        {/* RIGHT: flyout per section */}
        {section !== "profile" ? <Connector dir="right" className="hidden md:block" /> : null}

        <div className="min-w-0">
          {section === "profile" ? (
            <div className="md:hidden">
              <ProfileCard completedQuests={completedQuests} />
            </div>
          ) : null}

          {section === "projects" ? (
            <Flyout title="Quest Log">
              {featured.map((p) => {
                const Icon = projectIcons[p.id];
                const q = quests[p.id];
                const isOpen = openIds.includes(p.id);
                const done = completedQuests.includes(p.id);
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => onSelectProject(p.id)}
                    className="menu-row group"
                  >
                    <RowIcon icon={Icon} color={p.accent} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{p.name}</span>
                      <span className="block truncate text-[11px] text-sao-ink2">
                        {q.title} · +{q.xp} XP
                      </span>
                    </span>
                    {done ? (
                      <span className="rounded-full bg-sao-orange px-1.5 py-0.5 text-[9px] font-bold uppercase text-white">
                        {q.tier}
                      </span>
                    ) : isOpen ? (
                      <span className="h-2 w-2 rounded-full bg-sao-orange" />
                    ) : (
                      <ChevronRight className="h-4 w-4 text-black/25" />
                    )}
                  </button>
                );
              })}
            </Flyout>
          ) : null}

          {section === "archive" ? (
            <Flyout title="Archive">
              {minorProjects.map((m) => {
                const row = (
                  <>
                    <RowIcon icon={ScrollText} color={m.placeholder ? "#bbbbc2" : "#f5a623"} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold">{m.name}</span>
                      <span className="block truncate text-[11px] text-sao-ink2">
                        {m.placeholder ? "TODO — not in workspace yet" : m.description}
                      </span>
                    </span>
                    <span className="shrink-0 text-[10px] font-mono text-sao-ink2">
                      {m.year}
                    </span>
                  </>
                );
                return m.github ? (
                  m.name === "Signature Cluster Tool" ? (
                    <button
                      key={m.name}
                      type="button"
                      onClick={() => onSelectArchive("signature")}
                      className="menu-row group w-full text-left"
                    >
                      {row}
                    </button>
                  ) : (
                    <a key={m.name} href={m.github} target="_blank" rel="noreferrer" className="menu-row group">
                      {row}
                    </a>
                  )
                ) : (
                  <div key={m.name} className="menu-row opacity-60">
                    {row}
                  </div>
                );
              })}
            </Flyout>
          ) : null}

          {section === "contact" ? (
            <Flyout title="Contact">
              <ContactRow icon={Github} label="GitHub" sub="github.com/shabihidk" href={site.github} />
              <ContactRow icon={Linkedin} label="LinkedIn" sub="shabih-ul-hassan" href={site.linkedin} />
              <ContactRow icon={Mail} label="Email" sub={site.email} href={`mailto:${site.email}`} />
            </Flyout>
          ) : null}

          {section === "system" ? (
            <Flyout title="System">
              <button type="button" onClick={onLogout} className="menu-row group">
                <RowIcon icon={LogOut} color="#ff5a7a" />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">Log Out</span>
                  <span className="block text-[11px] text-sao-ink2">Return to Link Start</span>
                </span>
              </button>
            </Flyout>
          ) : null}
        </div>
      </div>

      {/* close hint */}
      <button
        type="button"
        onClick={onClose}
        onMouseDown={(e) => e.stopPropagation()}
        className="hud absolute right-4 top-4 rounded-full border border-white/40 bg-black/30 px-3 py-1.5 text-[12px] uppercase tracking-wider text-white hover:bg-black/50"
      >
        Close
      </button>
    </div>
  );
}

function Flyout({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="sao-surface w-[300px] animate-menu-in overflow-hidden rounded-xl sm:w-[340px]">
      <div className="flex items-center gap-2 border-b border-black/10 bg-sao-orange px-3 py-2 text-white">
        <span className="hud text-[14px] font-bold uppercase tracking-wider">{title}</span>
      </div>
      <div className="max-h-[64dvh] overflow-auto">{children}</div>
    </div>
  );
}

function RowIcon({ icon: Icon, color }: { icon: LucideIcon; color: string }) {
  return (
    <span
      className="grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 bg-white"
      style={{ borderColor: color, color }}
    >
      <Icon className="h-4 w-4" />
    </span>
  );
}

function ContactRow({
  icon,
  label,
  sub,
  href,
}: {
  icon: LucideIcon;
  label: string;
  sub: string;
  href: string;
}) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="menu-row group">
      <RowIcon icon={icon} color="#f5a623" />
      <span className="min-w-0 flex-1">
        <span className="block font-semibold">{label}</span>
        <span className="block truncate text-[11px] text-sao-ink2">{sub}</span>
      </span>
      <ChevronRight className="h-4 w-4 text-black/25" />
    </a>
  );
}

function Connector({ dir, className = "" }: { dir: "left" | "right"; className?: string }) {
  return (
    <span
      className={`h-0 w-0 ${className}`}
      style={{
        borderTop: "9px solid transparent",
        borderBottom: "9px solid transparent",
        ...(dir === "right"
          ? { borderLeft: "10px solid rgba(247,247,249,0.95)" }
          : { borderRight: "10px solid #ffffff" }),
      }}
      aria-hidden
    />
  );
}
