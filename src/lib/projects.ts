export type ProjectCategory = "Web & Apps" | "Systems & Mobile" | "Tools & 3D";

export type ProjectPreviewType =
  | "ujrat"
  | "titan"
  | "recruitment"
  | "juninzo"
  | "educard"
  | "ninety5"
  | "habitate"
  | "career"
  | "lut"
  | "f1"
  | "taskzen"
  | "resume"
  | "spatial";

export interface PortfolioProject {
  id: string;
  title: string;
  category: ProjectCategory;
  year: string;
  role: string;
  status: string;
  description: string;
  highlights: string[];
  tags: string[];
  metricLabel: string;
  metricValue: string;
  url: string | null;
  preview: ProjectPreviewType;
  featured?: boolean;
}

export const projects: PortfolioProject[] = [
  {
    id: "ujrat",
    title: "Ujrat",
    category: "Web & Apps",
    year: "2026",
    role: "Founder & Product Engineer",
    status: "Live Product",
    description:
      "Free workspace for Indian freelancers — digital contracts, GST invoices with automatic CGST/SGST/IGST splits, and direct zero-fee UPI collection with UTR tracking.",
    highlights: [
      "GST engine with SAC codes, tax slabs, TDS handling, and GSTR-1 CSV export",
      "Exact-amount UPI QR codes settling straight to the freelancer's bank account",
      "Private client portals that gate deliverable releases behind paid milestones",
    ],
    tags: ["GST Invoicing", "UPI Payments", "Client Portals", "SaaS"],
    metricLabel: "Gateway Fee",
    metricValue: "₹0 UPI",
    url: "https://ujrat.ninety5.in",
    preview: "ujrat",
    featured: true,
  },
  {
    id: "titan",
    title: "Titan",
    category: "Web & Apps",
    year: "2026",
    role: "Lead Architect",
    status: "Open Source",
    description:
      "Offline-resilient Progressive Web App engineered around atomic IndexedDB state synchronization, predictive service-worker caching, and sub-50ms interaction latency.",
    highlights: [
      "Deterministic offline queue with background conflict reconciliation",
      "Zero-layout-shift shell architecture scoring 99+ Lighthouse performance",
      "Strict TypeScript state machines for predictable sync states",
    ],
    tags: ["Next.js", "TypeScript", "PWA", "IndexedDB"],
    metricLabel: "Offline Sync",
    metricValue: "Atomic Queue",
    url: "https://github.com/rayyan-x95/Titan",
    preview: "titan",
    featured: true,
  },
  {
    id: "educard",
    title: "EduCard",
    category: "Web & Apps",
    year: "2025",
    role: "System Designer & Engineer",
    status: "Open Source",
    description:
      "Digital campus identity and encrypted smart-card credential system designed for educational institutions with instant QR verification and attendance pipelines.",
    highlights: [
      "Cryptographically signed digital passes with instant scanner validation",
      "Real-time attendance ledger & role-scoped administrative views",
      "High-contrast tactile card UI built for rapid mobile lookup",
    ],
    tags: ["UI/UX", "System Design", "Auth", "Smart Card"],
    metricLabel: "Verification",
    metricValue: "< 120ms Scan",
    url: "https://github.com/rayyan-x95/EduCard",
    preview: "educard",
    featured: true,
  },
  {
    id: "ai-career-navigator",
    title: "AI Career Navigator",
    category: "Web & Apps",
    year: "2026",
    role: "Full-Stack & AI Engineer",
    status: "Internal Build",
    description:
      "LLM-orchestrated roadmap and resume diagnostics platform generating structured learning graphs and skill-gap analyses with schema-validated outputs.",
    highlights: [
      "Structured JSON tool-calling pipeline with Zod schema enforcement",
      "Interactive dependency-graph career roadmaps per role target",
      "Automated resume ATS alignment scoring and concrete rewrite hints",
    ],
    tags: ["AI Agents", "Next.js", "Zod", "TypeScript"],
    metricLabel: "Pipeline",
    metricValue: "Schema-Validated",
    url: null,
    preview: "career",
  },
  {
    id: "lut-playground",
    title: "LUT Playground",
    category: "Tools & 3D",
    year: "2025",
    role: "Graphics & UI Engineer",
    status: "Interactive Tool",
    description:
      "Browser-native WebGL color-grading workbench applying 3D cinema Look-Up Tables (.cube) in real time with live RGB parade and luminance histograms.",
    highlights: [
      "Custom GLSL fragment shaders sampling 3D color LUT textures at 60 FPS",
      "Split-screen before/after wipe comparator with intensity slider",
      "Zero server upload — all frames processed locally on GPU",
    ],
    tags: ["WebGL", "GLSL", "Color Grading", "Canvas"],
    metricLabel: "Frame Rate",
    metricValue: "60 FPS GPU",
    url: null,
    preview: "lut",
  },
  {
    id: "f1-telemetry",
    title: "F1 Telemetry",
    category: "Tools & 3D",
    year: "2025",
    role: "Data Viz Engineer",
    status: "Interactive Tool",
    description:
      "High-frequency motorsport telemetry analyzer plotting throttle, brake pressure, gear shifts, and sector time deltas across lap comparisons.",
    highlights: [
      "Synchronized multi-channel D3/SVG telemetry traces across track distance",
      "Corner-by-corner delta breakdown highlighting braking zone gains",
      "Keyboard-scrubbable lap cursor for frame-accurate comparison",
    ],
    tags: ["D3.js", "Telemetry", "Data Viz", "TypeScript"],
    metricLabel: "Channels",
    metricValue: "5-Trace Sync",
    url: null,
    preview: "f1",
  },
  {
    id: "taskzen-android",
    title: "TaskZen Android",
    category: "Systems & Mobile",
    year: "2024",
    role: "Mobile Designer & Developer",
    status: "Prototype",
    description:
      "Minimalist native Android task manager engineered around gesture-first triage, dynamic Material You color extraction, and zero-jank 120Hz scrolling.",
    highlights: [
      "Strict 8.3ms frame budget compliance verified via Systrace & Perfetto",
      "Fluid swipe-to-defer and priority triage micro-interactions",
      "Clean MVVM architecture with Kotlin Coroutines & Flow",
    ],
    tags: ["Kotlin", "Android", "Material 3", "Perfetto"],
    metricLabel: "Frame Budget",
    metricValue: "120Hz Native",
    url: null,
    preview: "taskzen",
  },
  {
    id: "resume-generator",
    title: "Resume Generator",
    category: "Tools & 3D",
    year: "2024",
    role: "Tooling Architect",
    status: "Internal Tool",
    description:
      "Deterministic Markdown-to-PDF compiler outputting clean, single-column and split-column ATS-parseable resumes with live print-preview typography.",
    highlights: [
      "Single source of truth Markdown frontmatter driving clean print CSS",
      "Verified text-layer ordering for 100% ATS parser fidelity",
      "Instant live preview with customizable typographic density scales",
    ],
    tags: ["Markdown", "Print CSS", "TypeScript", "Utility"],
    metricLabel: "Output",
    metricValue: "ATS-Verified PDF",
    url: null,
    preview: "resume",
  },
  {
    id: "spatial-3d-portfolio",
    title: "3D Spatial Showcase",
    category: "Tools & 3D",
    year: "2024",
    role: "Creative Technologist",
    status: "Experiment",
    description:
      "Experimental WebGL spatial environment combining custom Blender low-poly geometry, baked lighting passes, and smooth camera-rail choreography.",
    highlights: [
      "Compressed Draco/GLTF scene assets for rapid web streaming",
      "Scroll-interpolated camera rig with fallback reduced-motion view",
      "Real-time procedural wireframe and rim-shader materials",
    ],
    tags: ["Three.js", "Blender", "WebGL", "Shaders"],
    metricLabel: "Renderer",
    metricValue: "WebGL2 / GLTF",
    url: null,
    preview: "spatial",
  },
  {
    id: "recruitment-tracker",
    title: "Recruitment Tracker",
    category: "Web & Apps",
    year: "2026",
    role: "Full-Stack Engineer",
    status: "Full-Stack Build",
    description:
      "Enterprise-grade recruitment and candidate pipeline platform — interview scheduling, evaluations, and offer workflows on a Java 21 / Spring Boot 3 REST backend with a React 19 interface.",
    highlights: [
      "Spring Boot 3 REST API with a Supabase-backed data layer",
      "React 19 + Vite candidate pipeline frontend",
      "Netlify and Vercel deployment configurations included",
    ],
    tags: ["Java", "Spring Boot", "React", "Supabase"],
    metricLabel: "Architecture",
    metricValue: "Spring Boot 3",
    url: "https://github.com/rayyan-x95/Recruitment-Tracker",
    preview: "recruitment",
  },
  {
    id: "juninzo",
    title: "Juninzo",
    category: "Systems & Mobile",
    year: "2026",
    role: "AI Engineer",
    status: "Cross-Platform AI",
    description:
      "Cross-platform personal AI assistant that hears, sees, and controls the computer in real time — voice-driven automation across Windows, macOS, and Linux with Gemini integration.",
    highlights: [
      "Real-time voice pipeline with sighted computer control on three OSes",
      "Modular memory, profiles, and dashboard architecture in Python",
      "Public setup walkthrough published on YouTube",
    ],
    tags: ["Python", "AI Agents", "Voice AI", "Gemini"],
    metricLabel: "Platforms",
    metricValue: "Win · macOS · Linux",
    url: "https://github.com/rayyan-x95/Juninzo",
    preview: "juninzo",
  },
];
