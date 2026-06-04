type Props = {
  src: string;
  className?: string;
  poster?: string;
};

export function ProjectVideo({ src, className = "", poster }: Props) {
  return (
    <div
      className={`overflow-hidden rounded-lg border border-black/10 bg-black ${className}`}
    >
      <video
        src={src}
        controls
        playsInline
        preload="metadata"
        poster={poster}
        className="h-full w-full object-contain"
      />
    </div>
  );
}
