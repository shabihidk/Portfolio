import Image from "next/image";

type Props = {
  src: string;
  alt: string;
  aspect?: string;
  className?: string;
  priority?: boolean;
};

export function ProjectImage({
  src,
  alt,
  aspect = "aspect-video",
  className = "",
  priority = false,
}: Props) {
  return (
    <div
      className={`relative w-full overflow-hidden rounded-lg border border-black/10 bg-black/5 ${aspect} ${className}`}
    >
      <Image
        src={src}
        alt={alt}
        fill
        className="object-cover"
        sizes="(max-width: 768px) 100vw, 540px"
        priority={priority}
      />
    </div>
  );
}
