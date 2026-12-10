import type { ProjectPreviewType } from "@/lib/projects";

export function ProjectPreview({ type }: { type: ProjectPreviewType }) {
  switch (type) {
    case "titan":
      return (
        <div className="w-full h-full bg-inset p-5 flex flex-col justify-between font-mono text-xs select-none">
          <div className="flex items-center justify-between border-b border-border-subtle pb-3">
            <span className="text-foreground font-semibold">TITAN // SYNC_ENGINE</span>
            <span className="inline-flex items-center gap-1.5 text-accent-primary">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-primary" />
              INDEXEDDB OK
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 my-auto py-3">
            {[
              { k: "CACHE HIT", v: "99.4%" },
              { k: "QUEUE", v: "0 PENDING" },
              { k: "LATENCY", v: "18ms" },
            ].map((m) => (
              <div key={m.k} className="p-2.5 rounded-lg bg-surface border border-border-subtle">
                <span className="block text-[10px] text-text-muted mb-1">{m.k}</span>
                <span className="text-foreground font-semibold">{m.v}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 text-[11px] text-text-muted">
            <span className="h-1.5 flex-1 rounded-full bg-surface overflow-hidden">
              <span className="block h-full w-4/5 bg-accent-primary" />
            </span>
            <span>SW_ACTIVE</span>
          </div>
        </div>
      );

    case "educard":
      return (
        <div className="w-full h-full bg-inset p-5 flex items-center justify-center select-none">
          <div className="w-full max-w-[300px] rounded-xl bg-surface border border-border-strong p-4 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <span className="font-heading text-sm font-medium tracking-tight text-foreground">
                EDUCARD<span className="text-accent-primary">.ID</span>
              </span>
              <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-accent-primary/15 text-accent-primary">
                VERIFIED
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-border-subtle pt-3">
              <div className="space-y-1 font-mono text-[11px]">
                <span className="block text-foreground font-semibold">UID: EC-2025-095</span>
                <span className="block text-text-muted">TOKEN: SHA-256 SIGNED</span>
              </div>
              <div
                aria-hidden="true"
                className="w-10 h-10 rounded-md border border-border-strong bg-inset grid grid-cols-3 gap-0.5 p-1"
              >
                {Array.from({ length: 9 }).map((_, i) => (
                  <span
                    key={i}
                    className={i % 2 === 0 ? "bg-foreground rounded-[1px]" : "bg-accent-primary/50 rounded-[1px]"}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case "ninety5":
      return (
        <div className="w-full h-full bg-inset p-5 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between font-mono text-[11px] text-text-muted">
            <span>NINETY5 // SPECIMEN</span>
            <span>CHENNAI, IN</span>
          </div>
          <div className="my-auto py-3">
            <div className="font-heading text-3xl sm:text-4xl font-medium tracking-tight text-foreground leading-none">
              NINETY5<span className="text-accent-primary">.</span>
            </div>
            <div className="mt-3 grid grid-cols-6 gap-1.5">
              <span className="col-span-3 h-2 rounded-sm bg-foreground/85" />
              <span className="col-span-2 h-2 rounded-sm bg-accent-primary" />
              <span className="col-span-1 h-2 rounded-sm bg-accent-secondary" />
            </div>
          </div>
          <div className="flex justify-between font-mono text-[11px] text-text-muted border-t border-border-subtle pt-2.5">
            <span>SYSTEMS + INTERFACE</span>
            <span className="text-foreground">V4.0</span>
          </div>
        </div>
      );

    case "habitate":
      return (
        <div className="w-full h-full bg-inset p-5 flex flex-col justify-between font-mono text-xs select-none">
          <div className="flex items-center justify-between">
            <span className="text-foreground font-semibold">HABITATE // COMPOSE</span>
            <span className="text-accent-secondary">21D STREAK</span>
          </div>
          <div className="grid grid-cols-7 gap-1.5 my-auto py-3">
            {["M", "T", "W", "T", "F", "S", "S"].map((day, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1.5">
                <span className="text-[10px] text-text-muted">{day}</span>
                <span
                  className={`w-full aspect-square rounded-md border ${
                    idx < 6
                      ? "bg-accent-primary/20 border-accent-primary/50"
                      : "bg-surface border-border-subtle"
                  }`}
                />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[11px] text-text-muted border-t border-border-subtle pt-2.5">
            <span>ROOM DB LOCAL</span>
            <span className="text-foreground">MATERIAL 3</span>
          </div>
        </div>
      );

    case "career":
      return (
        <div className="w-full h-full bg-inset p-5 flex flex-col justify-between font-mono text-xs select-none">
          <span className="text-text-muted">PIPELINE // SKILL_GRAPH</span>
          <div className="flex items-center justify-between gap-2 my-auto py-3">
            {["RESUME", "ZOD AST", "ROADMAP"].map((node, i) => (
              <div key={node} className="flex items-center gap-2 flex-1">
                <div className="w-full py-2.5 px-2 rounded-lg bg-surface border border-border-strong text-center text-[11px] text-foreground">
                  {node}
                </div>
                {i < 2 && <span className="text-accent-primary">→</span>}
              </div>
            ))}
          </div>
          <span className="text-[11px] text-accent-primary">STRUCTURED JSON OUTPUT</span>
        </div>
      );

    case "lut":
      return (
        <div className="w-full h-full bg-inset p-5 flex flex-col justify-between font-mono text-xs select-none">
          <div className="flex items-center justify-between">
            <span className="text-foreground font-semibold">3D LUT // SHADER</span>
            <span className="text-accent-primary">60 FPS GLSL</span>
          </div>
          <div className="my-auto py-2">
            <div className="h-14 rounded-lg border border-border-strong overflow-hidden grid grid-cols-2">
              <div className="bg-gradient-to-br from-zinc-700 to-zinc-900 flex items-end p-2 text-[10px] text-text-secondary">
                LOG-C
              </div>
              <div className="bg-gradient-to-br from-[#0d2838] via-[#133548] to-[#2c1f0e] border-l border-accent-primary flex items-end justify-end p-2 text-[10px] text-accent-primary">
                REC.709
              </div>
            </div>
          </div>
          <span className="text-[11px] text-text-muted">CUBE 33x33x33 INTERPOLATION</span>
        </div>
      );

    case "f1":
      return (
        <div className="w-full h-full bg-inset p-5 flex flex-col justify-between font-mono text-xs select-none">
          <div className="flex items-center justify-between">
            <span className="text-foreground font-semibold">TELEMETRY // S2</span>
            <span className="text-accent-secondary">-0.184s</span>
          </div>
          <svg viewBox="0 0 260 72" className="w-full h-16 my-auto" aria-hidden="true">
            <polyline
              fill="none"
              stroke="rgba(244,244,245,0.22)"
              strokeWidth="1.5"
              points="0,55 40,22 85,20 115,60 155,16 205,18 235,44 260,15"
            />
            <polyline
              fill="none"
              stroke="#3ABEF9"
              strokeWidth="2"
              points="0,52 40,18 85,17 115,54 155,12 205,14 235,38 260,10"
            />
          </svg>
          <div className="flex justify-between text-[11px] text-text-muted">
            <span>THROTTLE / BRAKE</span>
            <span className="text-foreground">321 KM/H</span>
          </div>
        </div>
      );

    case "taskzen":
      return (
        <div className="w-full h-full bg-inset p-5 flex flex-col justify-between font-mono text-xs select-none">
          <span className="text-text-muted">TASKZEN // 120HZ QUEUE</span>
          <div className="space-y-2 my-auto py-2">
            {[
              { label: "Profile EAS boost window", done: true },
              { label: "Ship adaptive list diffing", done: false },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between px-3 py-2 rounded-lg bg-surface border border-border-subtle"
              >
                <span className={row.done ? "line-through text-text-muted" : "text-foreground"}>
                  {row.label}
                </span>
                <span
                  className={`w-2 h-2 rounded-full ${
                    row.done ? "bg-accent-primary" : "bg-accent-secondary"
                  }`}
                />
              </div>
            ))}
          </div>
          <span className="text-[11px] text-text-muted">BUDGET: 8.3MS/FRAME</span>
        </div>
      );

    case "resume":
      return (
        <div className="w-full h-full bg-inset p-5 flex items-center justify-center select-none">
          <div className="w-full grid grid-cols-2 gap-3 font-mono text-[10px]">
            <div className="p-3 rounded-lg bg-surface border border-border-subtle space-y-1.5 text-text-muted">
              <span className="text-accent-primary block"># RAYYAN.MD</span>
              <span className="block">## EXPERIENCE</span>
              <span className="block">- Ninety5 Studio</span>
            </div>
            <div className="p-3 rounded-lg bg-foreground text-[#09090B] space-y-1.5">
              <span className="font-medium block">RAYYAN M</span>
              <span className="block opacity-75">AOSP / NEXT.JS</span>
              <span className="block opacity-75">ATS PARSE: 100%</span>
            </div>
          </div>
        </div>
      );

    case "spatial":
      return (
        <div className="w-full h-full bg-inset p-5 flex flex-col justify-between font-mono text-xs select-none">
          <span className="text-text-muted">SCENE // GLTF_WIREFRAME</span>
          <div className="my-auto flex items-center justify-center">
            <svg viewBox="0 0 120 72" className="w-32 h-16" aria-hidden="true">
              <polygon
                points="60,6 106,26 106,52 60,68 14,52 14,26"
                fill="none"
                stroke="#3ABEF9"
                strokeWidth="1.5"
              />
              <polyline
                points="14,26 60,44 106,26"
                fill="none"
                stroke="rgba(244,244,245,0.45)"
                strokeWidth="1.2"
              />
              <line
                x1="60"
                y1="44"
                x2="60"
                y2="68"
                stroke="rgba(244,244,245,0.45)"
                strokeWidth="1.2"
              />
            </svg>
          </div>
          <span className="text-[11px] text-text-muted">THREE.JS + DRACO MESH</span>
        </div>
      );
  }
}
