"use client";

import { useEffect, useRef, useState } from "react";
import { Music, VolumeX } from "lucide-react";
import { site } from "@/lib/site";

const TARGET_VOLUME = 0.42;

export function WorldBgm() {
  const ref = useRef<HTMLAudioElement>(null);
  const needsUnlockRef = useRef(false);
  const [muted, setMuted] = useState(false);
  const [needsUnlock, setNeedsUnlock] = useState(false);

  useEffect(() => {
    const audio = ref.current;
    if (!audio) return;

    const tryPlay = () => {
      if (muted) return;
      audio.loop = true;
      audio.volume = TARGET_VOLUME;
      audio
        .play()
        .then(() => {
          needsUnlockRef.current = false;
          setNeedsUnlock(false);
        })
        .catch(() => {
          needsUnlockRef.current = true;
          setNeedsUnlock(true);
        });
    };

    tryPlay();

    const onInteract = () => {
      if (needsUnlockRef.current) tryPlay();
    };
    window.addEventListener("pointerdown", onInteract);

    return () => {
      window.removeEventListener("pointerdown", onInteract);
      audio.pause();
      audio.currentTime = 0;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- start once when world mounts
  }, []);

  useEffect(() => {
    const audio = ref.current;
    if (!audio) return;
    if (muted) {
      audio.pause();
      return;
    }
    audio.loop = true;
    audio.volume = TARGET_VOLUME;
    audio.play().catch(() => {
      needsUnlockRef.current = true;
      setNeedsUnlock(true);
    });
  }, [muted]);

  return (
    <>
      <audio ref={ref} src={site.worldBgm} preload="auto" loop />

      {needsUnlock && !muted ? (
        <button
          type="button"
          onClick={() => {
            const audio = ref.current;
            if (!audio) return;
            audio.loop = true;
            audio.volume = TARGET_VOLUME;
            audio.play().then(() => {
              needsUnlockRef.current = false;
              setNeedsUnlock(false);
            });
          }}
          className="hud absolute bottom-14 left-3 z-30 flex items-center gap-2 rounded-md border border-sao-cyan/50 bg-black/50 px-3 py-2 text-[11px] uppercase tracking-wider text-cyan-100 backdrop-blur-sm hover:bg-black/70 sm:left-5"
        >
          <Music className="h-3.5 w-3.5" />
          Enable music
        </button>
      ) : null}

      <button
        type="button"
        onClick={() => setMuted((m) => !m)}
        aria-label={muted ? "Unmute background music" : "Mute background music"}
        className="hud absolute bottom-3 left-14 z-30 grid h-9 w-9 place-items-center rounded-md border border-sao-cyan/40 bg-black/40 text-cyan-100 backdrop-blur-sm transition-colors hover:border-sao-cyan hover:text-white sm:left-[4.5rem]"
      >
        {muted ? <VolumeX className="h-4 w-4" /> : <Music className="h-4 w-4" />}
      </button>
    </>
  );
}
