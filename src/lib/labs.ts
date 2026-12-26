import type { ProjectPreviewType } from "@/lib/projects";

export interface LabItem {
  title: string;
  description: string;
  icon: "database" | "box" | "smartphone" | "activity" | "terminal" | "layout";
  tags: string[];
  url: string | null;
  status: string;
  preview: ProjectPreviewType;
  notes: string[];
  tape: "mint" | "yellow" | "sky" | "blush" | "lavender" | "cream";
  rot: string;
}

export const labsProjects: LabItem[] = [
  {
    title: "Titan",
    description:
      "High-performance Progressive Web App optimized for offline resilience and deterministic IndexedDB state synchronization.",
    icon: "database",
    tags: ["Next.js", "PWA", "IndexedDB"],
    url: "https://github.com/rayyan-x95/Titan",
    status: "Open Source",
    preview: "titan",
    tape: "sky",
    rot: "-1deg",
    notes: [
      "Deterministic write-ahead queue surviving offline transitions",
      "Cache-first app shell with instant background revalidation",
    ],
  },
  {
    title: "EduCard",
    description:
      "Digital campus identity and encrypted credential verification system built for high-speed mobile attendance checks.",
    icon: "box",
    tags: ["React", "Auth", "Smart Card"],
    url: "https://github.com/rayyan-x95/EduCard",
    status: "Open Source",
    preview: "educard",
    tape: "yellow",
    rot: "1deg",
    notes: [
      "SHA-256 signed QR payload validation in under 120ms",
      "Role-scoped administrative roster and check-in ledger",
    ],
  },
  {
    title: "Habitate",
    description:
      "Native Android habit tracker crafted with Jetpack Compose, Room persistence, and low-wakeup alarm scheduling.",
    icon: "smartphone",
    tags: ["Kotlin", "Compose", "Room"],
    url: "https://github.com/rayyan-x95/Habitate",
    status: "Open Source",
    preview: "habitate",
    tape: "mint",
    rot: "0.8deg",
    notes: [
      "100% local Room SQLite storage with Material 3 adaptive color",
      "Zero background telemetry drain",
    ],
  },
  {
    title: "AI Career Navigator",
    description:
      "LLM-orchestrated career roadmap and resume diagnostic tool producing schema-validated skill graphs.",
    icon: "activity",
    tags: ["AI Agents", "Zod", "Next.js"],
    url: null,
    status: "Internal Prototype",
    preview: "career",
    tape: "blush",
    rot: "-1.2deg",
    notes: [
      "Typed Zod output contracts enforcing reliable structured trees",
      "Role-specific gap scoring against real engineering competencies",
    ],
  },
  {
    title: "F1 Telemetry",
    description:
      "Multi-channel Formula 1 telemetry visualizer aligning speed, brake, throttle, and sector delta traces.",
    icon: "terminal",
    tags: ["D3.js", "Telemetry", "TypeScript"],
    url: null,
    status: "Interactive Lab",
    preview: "f1",
    tape: "cream",
    rot: "-0.7deg",
    notes: [
      "Synchronized 5-channel SVG cursor scrubbing across lap distance",
      "Braking-zone efficiency comparison between qualifying laps",
    ],
  },
  {
    title: "LUT Playground",
    description:
      "Browser-native WebGL color-grading workbench applying 3D .cube LUTs to footage in real time on GPU.",
    icon: "layout",
    tags: ["WebGL", "GLSL", "Color Grading"],
    url: null,
    status: "WebGL Experiment",
    preview: "lut",
    tape: "lavender",
    rot: "1.1deg",
    notes: [
      "33x33x33 3D LUT sampling inside custom GLSL fragment shaders",
      "Real-time split wipe comparator running at 60 FPS locally",
    ],
  },
];
