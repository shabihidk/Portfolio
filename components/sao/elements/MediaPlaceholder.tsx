import {
  Video,
  Image as ImageIcon,
  Smartphone,
  MonitorPlay,
  Camera,
  type LucideIcon,
} from "lucide-react";

type MediaKind = "video" | "image" | "mobile" | "embed" | "screenshot";

const ICONS: Record<MediaKind, LucideIcon> = {
  video: Video,
  image: ImageIcon,
  mobile: Smartphone,
  embed: MonitorPlay,
  screenshot: Camera,
};

type Props = {
  kind?: MediaKind;
  label: string;
  hint?: string;
  aspect?: string;
  className?: string;
};

/** Light "asset slot" placeholder for media not yet provided. */
export function MediaPlaceholder({
  kind = "image",
  label,
  hint,
  aspect = "aspect-video",
  className = "",
}: Props) {
  const Icon = ICONS[kind];
  return (
    <div
      className={`relative flex w-full flex-col items-center justify-center gap-2 overflow-hidden rounded-lg border border-dashed border-black/20 bg-black/[0.04] text-sao-ink2 ${aspect} ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(45deg, #000 0, #000 1px, transparent 0, transparent 11px)",
        }}
      />
      <span className="relative grid h-10 w-10 place-items-center rounded-full border border-black/15 bg-white text-sao-orange">
        <Icon className="h-5 w-5" strokeWidth={1.6} />
      </span>
      <p className="relative px-4 text-center text-[12px] font-semibold text-sao-ink">
        {label}
      </p>
      {hint ? (
        <p className="hud relative text-[10px] uppercase tracking-wider text-sao-ink2">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
