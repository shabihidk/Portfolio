"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { LayoutGrid } from "lucide-react";
import { site } from "@/lib/site";
import { AincradBackground } from "./AincradBackground";
import { WorldBgm } from "./WorldBgm";
import { PlayerHud } from "./PlayerHud";
import { SaoMenu } from "./SaoMenu";
import { SaoPanel, type WinState } from "./SaoPanel";
import { QuestToast } from "./QuestToast";
import { getWindow, getArchiveWindow, windows, type WindowId, type ArchiveId } from "./registry";
import type { FeatureId } from "@/lib/projects";

const STORAGE_KEY = "shabih-aincrad-quests";

type OpenMap = Partial<Record<WindowId, WinState>>;
type ArchiveOpenMap = Partial<Record<ArchiveId, WinState>>;

function loadQuests(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function World({ onLogout }: { onLogout: () => void }) {
  const [open, setOpen] = useState<OpenMap>({});
  const [archiveOpen, setArchiveOpen] = useState<ArchiveOpenMap>({});
  const [order, setOrder] = useState<WindowId[]>([]);
  const [archiveOrder, setArchiveOrder] = useState<ArchiveId[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [completedQuests, setCompletedQuests] = useState<string[]>([]);
  const [toastQuest, setToastQuest] = useState<FeatureId | null>(null);
  const zc = useRef(10);

  useEffect(() => {
    setCompletedQuests(loadQuests());
  }, []);

  useEffect(() => {
    const check = () => setMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    const t = setTimeout(() => setMenuOpen(true), 700);
    return () => clearTimeout(t);
  }, []);

  const markQuest = useCallback((id: FeatureId) => {
    setCompletedQuests((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
    setToastQuest(id);
  }, []);

  const focus = useCallback((id: string) => {
    zc.current += 1;
    setActiveId(id);
    setOpen((prev) => {
      const w = prev[id as WindowId];
      if (!w) return prev;
      return { ...prev, [id as WindowId]: { ...w, z: zc.current } };
    });
    setArchiveOpen((prev) => {
      const w = prev[id as ArchiveId];
      if (!w) return prev;
      return { ...prev, [id as ArchiveId]: { ...w, z: zc.current } };
    });
  }, []);

  const openProject = useCallback(
    (id: FeatureId) => {
      markQuest(id);
      setOpen((prev) => {
        zc.current += 1;
        if (prev[id]) return { ...prev, [id]: { ...prev[id]!, z: zc.current } };
        const def = getWindow(id);
        const n = Object.keys(prev).length;
        const cx = Math.max(
          16,
          Math.round(window.innerWidth / 2 - def.width / 2 + n * 26)
        );
        const cy = Math.max(64, 80 + n * 24);
        return { ...prev, [id]: { x: cx, y: cy, z: zc.current } };
      });
      setOrder((prev) => (prev.includes(id) ? prev : [...prev, id]));
      setActiveId(id);
      setMenuOpen(false);
    },
    [markQuest]
  );

  const openArchivePanel = useCallback((id: ArchiveId) => {
    setArchiveOpen((prev) => {
      zc.current += 1;
      if (prev[id]) return { ...prev, [id]: { ...prev[id]!, z: zc.current } };
      const def = getArchiveWindow(id);
      const n = Object.keys(open).length + Object.keys(prev).length;
      const cx = Math.max(
        16,
        Math.round(window.innerWidth / 2 - def.width / 2 + n * 26)
      );
      const cy = Math.max(64, 80 + n * 24);
      return { ...prev, [id]: { x: cx, y: cy, z: zc.current } };
    });
    setArchiveOrder((prev) => (prev.includes(id) ? prev : [...prev, id]));
    setActiveId(id);
    setMenuOpen(false);
  }, [open]);

  const closeWindow = useCallback((id: WindowId) => {
    setOpen((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setOrder((prev) => prev.filter((x) => x !== id));
    setActiveId((prev) => (prev === id ? null : prev));
  }, []);

  const closeArchiveWindow = useCallback((id: ArchiveId) => {
    setArchiveOpen((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setArchiveOrder((prev) => prev.filter((x) => x !== id));
    setActiveId((prev) => (prev === id ? null : prev));
  }, []);

  const setPos = useCallback((id: WindowId, x: number, y: number) => {
    setOpen((prev) => {
      const w = prev[id];
      if (!w) return prev;
      return { ...prev, [id]: { ...w, x, y } };
    });
  }, []);

  const setArchivePos = useCallback((id: ArchiveId, x: number, y: number) => {
    setArchiveOpen((prev) => {
      const w = prev[id];
      if (!w) return prev;
      return { ...prev, [id]: { ...w, x, y } };
    });
  }, []);

  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEY);
    onLogout();
  };

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-sao-deep">
      <WorldBgm />
      <AincradBackground
        reduced={menuOpen || order.length > 0 || archiveOrder.length > 0}
      />

      <PlayerHud completedQuests={completedQuests} />

      <span className="pointer-events-none absolute left-3 bottom-3 h-7 w-7 border-b border-l border-sao-cyan/40" />
      <span className="pointer-events-none absolute right-3 bottom-3 h-7 w-7 border-b border-r border-sao-cyan/40" />

      {!menuOpen ? (
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="hud absolute right-3 top-3 z-30 flex items-center gap-2 rounded-md border border-sao-cyan/50 bg-black/40 px-3 py-2 text-[13px] font-semibold uppercase tracking-wider text-cyan-100 backdrop-blur-sm transition-all hover:border-sao-cyan hover:text-white sm:right-5 sm:top-5"
        >
          <LayoutGrid className="h-4 w-4" />
          Menu
        </button>
      ) : null}

      {!menuOpen && order.length === 0 && archiveOrder.length === 0 ? (
        <p className="hud pointer-events-none absolute right-3 top-16 z-20 animate-pulse-glow text-[11px] uppercase tracking-widest text-cyan-200/70 sm:right-5 sm:top-[4.5rem]">
          ◤ open menu · pick a quest
        </p>
      ) : null}

      {order.length === 0 && archiveOrder.length === 0 ? (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <div className="text-center">
            <p className="hud text-[12px] uppercase tracking-[0.4em] text-cyan-200/60">
              Welcome to
            </p>
            <p className="hud mt-1 text-3xl font-bold uppercase tracking-[0.15em] text-white/90 glow-text sm:text-5xl">
              {site.aincradTitle}
            </p>
            <p className="hud mt-3 text-[11px] uppercase tracking-[0.3em] text-cyan-200/50">
              Floor {site.floor}
            </p>
          </div>
        </div>
      ) : null}

      {windows.map((def) => {
        const st = open[def.id];
        if (!st) return null;
        return (
          <SaoPanel
            key={def.id}
            def={def}
            state={st}
            active={activeId === def.id}
            mobile={mobile}
            onFocus={() => focus(def.id)}
            onClose={() => closeWindow(def.id)}
            onDrag={(x, y) => setPos(def.id, x, y)}
          />
        );
      })}

      {archiveOrder.map((id) => {
        const def = getArchiveWindow(id);
        const st = archiveOpen[id];
        if (!st) return null;
        return (
          <SaoPanel
            key={id}
            def={def}
            state={st}
            active={activeId === id}
            mobile={mobile}
            onFocus={() => focus(id)}
            onClose={() => closeArchiveWindow(id)}
            onDrag={(x, y) => setArchivePos(id, x, y)}
          />
        );
      })}

      <SaoMenu
        open={menuOpen}
        openIds={order as FeatureId[]}
        completedQuests={completedQuests}
        onSelectProject={openProject}
        onSelectArchive={openArchivePanel}
        onClose={() => setMenuOpen(false)}
        onLogout={handleLogout}
      />

      {toastQuest ? (
        <QuestToast id={toastQuest} onDone={() => setToastQuest(null)} />
      ) : null}
    </div>
  );
}
