"use client";

import { useState } from "react";
import { LinkStart } from "./sao/LinkStart";
import { VideoIntro } from "./sao/VideoIntro";
import { World } from "./sao/World";

type Phase = "linkstart" | "diving" | "world";

export function SaoApp() {
  const [phase, setPhase] = useState<Phase>("linkstart");

  return (
    <>
      {phase === "linkstart" ? (
        <LinkStart onDive={() => setPhase("diving")} />
      ) : null}
      {phase === "diving" ? (
        <VideoIntro onComplete={() => setPhase("world")} />
      ) : null}
      {phase === "world" ? (
        <World onLogout={() => setPhase("linkstart")} />
      ) : null}
    </>
  );
}
