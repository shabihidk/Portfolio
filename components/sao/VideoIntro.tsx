"use client";

import { useEffect, useRef, useState } from "react";
import { SkipForward, Volume2, Play } from "lucide-react";

import { site } from "@/lib/site";

const VIDEO_SRC = site.linkStartVideo;

export function VideoIntro({ onComplete }: { onComplete: () => void }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [fading, setFading] = useState(false);
  const [needTap, setNeedTap] = useState(false);
  const [muted, setMuted] = useState(false);
  const finished = useRef(false);

  // Attempt to play with sound (we arrive here from a user click on Link Start).
  // If the browser still blocks it, retry muted, then fall back to a tap prompt.
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.play().catch(() => {
      v.muted = true;
      setMuted(true);
      v.play().catch(() => setNeedTap(true));
    });
  }, []);

  const finish = () => {
    if (finished.current) return;
    finished.current = true;
    const v = ref.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
    setFading(true);
    // fade to the world's colour, then mount BGM + world — seamless hand-off
    window.setTimeout(onComplete, 650);
  };

  const manualPlay = () => {
    const v = ref.current;
    if (!v) return;
    v.play()
      .then(() => setNeedTap(false))
      .catch(() => setNeedTap(true));
  };

  const unmute = () => {
    const v = ref.current;
    if (!v) return;
    v.muted = false;
    v.volume = 1;
    setMuted(false);
  };

  return (
    <div className="fixed inset-0 z-50 h-[100dvh] w-full bg-black">
      <video
        ref={ref}
        src={VIDEO_SRC}
        autoPlay
        playsInline
        preload="auto"
        onEnded={finish}
        onError={() => finish()}
        className="h-full w-full object-cover"
      />

      {/* tap-to-play fallback if autoplay is blocked */}
      {needTap ? (
        <button
          type="button"
          onClick={manualPlay}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-black/70 text-white"
        >
          <span className="grid h-16 w-16 place-items-center rounded-full border border-white/50">
            <Play className="h-7 w-7 fill-white" />
          </span>
          <span className="hud text-[13px] uppercase tracking-[0.3em]">
            Tap to play
          </span>
        </button>
      ) : null}

      {/* unmute (in case it fell back to muted autoplay) */}
      {muted && !needTap ? (
        <button
          type="button"
          onClick={unmute}
          className="hud absolute bottom-4 left-4 flex items-center gap-2 rounded-full border border-white/40 bg-black/40 px-3 py-1.5 text-[12px] uppercase tracking-wider text-white hover:bg-black/60"
        >
          <Volume2 className="h-4 w-4" /> Unmute
        </button>
      ) : null}

      {/* skip */}
      <button
        type="button"
        onClick={finish}
        className="hud absolute bottom-4 right-4 flex items-center gap-2 rounded-full border border-white/40 bg-black/40 px-3 py-1.5 text-[12px] uppercase tracking-wider text-white hover:bg-black/60"
      >
        Skip <SkipForward className="h-4 w-4" />
      </button>

      {/* seamless fade into the world */}
      <div
        className={`pointer-events-none absolute inset-0 bg-sao-deep transition-opacity duration-700 ${
          fading ? "opacity-100" : "opacity-0"
        }`}
      />
    </div>
  );
}
