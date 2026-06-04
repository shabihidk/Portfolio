import { GitBranch, Layers } from "lucide-react";
import { assets } from "@/lib/assets";
import { minorProjects } from "@/lib/projects";
import { ProjectImage } from "../media/ProjectImage";
import { ProjectVideo } from "../media/ProjectVideo";

/** Research-lab archive dossier — matrix permutations and clustering. */
export function SignatureClusterPanel() {
  const p = minorProjects.find((m) => m.name === "Signature Cluster Tool")!;

  return (
    <div className="space-y-4 rounded-xl bg-gradient-to-b from-[#fff8ef] to-white p-3">
      <div className="rounded-lg border border-sao-orange/30 bg-white p-3 shadow-sm">
        <p className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-sao-orange">
          <Layers className="h-3.5 w-3.5" /> Archive · {p.year}
        </p>
        <p className="mt-2 text-[13px] leading-relaxed text-sao-ink">{p.description}</p>
      </div>

      <ProjectVideo src={assets.archive.signature.demo} className="aspect-video" />

      <p className="text-[10px] font-bold uppercase tracking-wider text-sao-ink2">
        Correlation recovery pipeline
      </p>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
        <ProjectImage
          src={assets.archive.signature.original}
          alt="Original correlation matrix"
          aspect="aspect-square"
        />
        <ProjectImage
          src={assets.archive.signature.permuted}
          alt="Permutated matrix"
          aspect="aspect-square"
        />
        <ProjectImage
          src={assets.archive.signature.clustered}
          alt="Clustered result"
          aspect="aspect-square"
        />
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {p.tech.map((t) => (
          <span key={t} className="sao-chip font-mono">
            {t}
          </span>
        ))}
        {p.github ? (
          <a
            href={p.github}
            target="_blank"
            rel="noreferrer"
            className="sao-btn ml-auto"
          >
            <GitBranch className="h-3.5 w-3.5" />
            Source
          </a>
        ) : null}
      </div>
    </div>
  );
}
