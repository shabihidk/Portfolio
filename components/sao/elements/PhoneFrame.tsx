import { WifiOff, RefreshCw, CloudOff, Database } from "lucide-react";
import { MediaPlaceholder } from "./MediaPlaceholder";

export function PhoneFrame() {
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
      <div className="relative w-[160px] shrink-0">
        <div className="rounded-[1.5rem] border border-black/20 bg-neutral-800 p-1.5 shadow-lg">
          <div className="relative overflow-hidden rounded-[1.1rem] bg-black">
            <div className="absolute left-1/2 top-1.5 z-10 h-3.5 w-14 -translate-x-1/2 rounded-full bg-black/80" />
            <MediaPlaceholder
              kind="mobile"
              label="App Recording"
              hint="9:19.5"
              aspect="aspect-[9/19.5]"
              className="rounded-[1.1rem] border-0"
            />
          </div>
        </div>
      </div>

      <div className="sao-card flex-1">
        <p className="flex items-center gap-1.5 text-[12px] font-bold text-sao-ink">
          <WifiOff className="h-4 w-4 text-gym" />
          Firebase ↔ AsyncStorage sync
        </p>
        <div className="mt-3 flex items-center justify-between gap-2">
          <div className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-black/10 bg-white p-2 text-center">
            <Database className="h-4 w-4 text-gym" />
            <span className="text-[11px] font-bold text-sao-ink">Firestore</span>
            <span className="text-[10px] text-sao-ink2">cloud</span>
          </div>
          <RefreshCw className="h-4 w-4 shrink-0 text-gym" />
          <div className="flex flex-1 flex-col items-center gap-1 rounded-lg border border-black/10 bg-white p-2 text-center">
            <CloudOff className="h-4 w-4 text-gym" />
            <span className="text-[11px] font-bold text-sao-ink">AsyncStorage</span>
            <span className="text-[10px] text-sao-ink2">offline</span>
          </div>
        </div>
        <p className="mt-2 text-[11px] text-sao-ink2">
          A cloud-or-device fan-out mirrors every collection locally, so every
          screen works offline and reconciles on reconnect.
        </p>
      </div>
    </div>
  );
}
