// -----------------------------------------------------------------------------
// Featured + archive project data
// -----------------------------------------------------------------------------

export type FeatureId =
  | "suno"
  | "driver"
  | "gym"
  | "filters"
  | "asm"
  | "mazer";

export interface FeaturedProject {
  id: FeatureId;
  name: string;
  category: string;
  accent: string;
  blurb: string;
  tech: string[];
  links: { label: string; href: string }[];
  metrics?: { label: string; value: string }[];
}

const GH = "https://github.com/shabihidk";

export const featured: FeaturedProject[] = [
  {
    id: "suno",
    name: "SunoAid",
    category: "AI Reporting System",
    accent: "#4A90E2",
    blurb:
      "A friendly campus complaint platform — OpenAI triages every report, Firestore streams resolution live, and staff stay in the loop without the chaos.",
    tech: ["Next.js", "Firebase Functions", "Firestore", "OpenAI"],
    links: [
      { label: "Source", href: `${GH}/SunoAid-Reporting-System` },
    ],
    metrics: [
      { label: "Roles (RBAC)", value: "5" },
      { label: "Architecture", value: "Multi-tenant" },
      { label: "Sync", value: "Real-time" },
    ],
  },
  {
    id: "driver",
    name: "DriverAid",
    category: "AI Drowsiness Detection",
    accent: "#E85D04",
    blurb:
      "Your co-pilot on long drives — MediaPipe vision, a lightweight CNN, and an expert-rules engine watch the road so you don't have to fight sleep alone.",
    tech: ["Python", "TensorFlow", "MediaPipe", "Streamlit"],
    links: [{ label: "Source", href: `${GH}/DriverAid-AI` }],
    metrics: [
      { label: "Accuracy", value: "98.28%" },
      { label: "Inference", value: "<50ms" },
      { label: "Params", value: "~51K" },
      { label: "Dataset", value: "84.9K" },
    ],
  },
  {
    id: "gym",
    name: "GIKI Gym App",
    category: "Offline-First React Native",
    accent: "#2ECC71",
    blurb:
      "The campus gym in your pocket — log workouts, track nutrition, and check live occupancy even when the Wi-Fi dies.",
    tech: ["React Native", "Expo", "Firebase", "TypeScript"],
    links: [{ label: "Source", href: "https://github.com/saadbug/GymApp" }],
    metrics: [
      { label: "Tabs", value: "4" },
      { label: "Offline", value: "Full" },
    ],
  },
  {
    id: "filters",
    name: "Parallel Image Filters",
    category: "OpenMP / C++",
    accent: "#7C5CFF",
    blurb:
      "Gaussian blur, sharpen, and Sobel edge detection — parallelized with OpenMP. One thread is serial; scale up and watch the wall-clock collapse.",
    tech: ["C / C++", "OpenMP", "stb_image", "PyQt5"],
    links: [{ label: "Source", href: `${GH}/Gaussian-Blur-OMP` }],
    metrics: [
      { label: "Max speedup", value: "~9.4×" },
      { label: "Frame", value: "1080p" },
    ],
  },
  {
    id: "asm",
    name: "Object Avoidance Game",
    category: "8086 Assembly · DOS",
    accent: "#27E36B",
    blurb:
      "A retro arcade dodger in raw x86 assembly — direct VGA memory writes, BIOS keyboard interrupts, and hand-rolled collision detection.",
    tech: ["x86 ASM", "NASM", "DOSBox"],
    links: [
      {
        label: "Source",
        href: `${GH}/Object-Avoidance-Game-in-Assembly-8086`,
      },
    ],
  },
  {
    id: "mazer",
    name: "A*Mazer",
    category: "Raylib / C++",
    accent: "#FF6B9D",
    blurb:
      "Race through procedurally loaded mazes, beat the timer, and etch your name on the leaderboard. Pure C++ fun with Raylib.",
    tech: ["C++", "Raylib", "A* Pathfinding"],
    links: [
      { label: "Watch", href: "https://www.youtube.com/watch?v=PaAcVk5jUd8" },
      { label: "Source", href: `${GH}/AStar-Mazer` },
    ],
  },
];

export function getFeatured(id: FeatureId) {
  return featured.find((p) => p.id === id)!;
}

// ---------------------------- Archive ---------------------------------------

export type MinorProject = {
  year: string;
  name: string;
  description: string;
  tech: string[];
  github: string | null;
  placeholder?: boolean;
};

export const minorProjects: MinorProject[] = [
  {
    year: "2026",
    name: "FIM Algorithm Optimization",
    description:
      "Apriori vs APFIM (vertical TID-lists + OpenMP + Diffsets). ~1139× speedup over the classical baseline.",
    tech: ["C++17", "OpenMP", "Diffsets"],
    github: `${GH}/FIM_Algorithm_Optimization`,
  },
  {
    year: "2025",
    name: "Signature Cluster Tool",
    description:
      "Desktop tool that recovers hidden clusters from correlation matrices via a permutation + signature technique.",
    tech: ["C++", "FireMonkey", "OOP"],
    github: `${GH}/SignatureClusterTool`,
  },
  {
    year: "2024",
    name: "CS Sem-2 Mini Projects",
    description:
      "Snake-universe C++ sim + Python data analysis (IQR outliers, nutrition histograms, text complexity).",
    tech: ["C++", "Python", "pandas"],
    github: `${GH}/Snakes-Stats-Visuals_2ndSem`,
  },
  {
    year: "2023",
    name: "Hangman & SensorBot",
    description:
      "First-ever CS builds: a direction-sensing robot sim and a console Hangman game.",
    tech: ["C++", "Console I/O"],
    github: `${GH}/Hangman-and-SensorBot`,
  },
  {
    year: "TODO",
    name: "Music Recommendation System",
    description: "Coming soon — repo not published yet.",
    tech: ["TBD"],
    github: null,
    placeholder: true,
  },
  {
    year: "TODO",
    name: "Urdu–English Transcriptor",
    description: "Coming soon — repo not published yet.",
    tech: ["TBD"],
    github: null,
    placeholder: true,
  },
];
