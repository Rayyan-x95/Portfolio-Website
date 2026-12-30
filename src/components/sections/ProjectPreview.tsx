import type { ProjectPreviewType } from "@/lib/projects";

export function ProjectPreview({ type }: { type: ProjectPreviewType }) {
  switch (type) {
    case "ujrat":
      return (
        <div className="w-full h-full bg-[#FBF9F4] p-5 flex flex-col justify-between font-mono text-xs select-none">
          <div className="flex items-center justify-between">
            <span className="text-[#17191E] font-bold">UJRAT // GST_INVOICE</span>
            <span className="px-2 py-0.5 rounded-full bg-[#A8E5BE] border border-[#17191E] text-[10px] font-bold text-[#17191E]">
              ₹0 GATEWAY FEE
            </span>
          </div>
          <div className="my-auto py-2 grid grid-cols-[1fr_auto] gap-3 items-center">
            <div className="p-3 rounded-xl bg-white border-[1.5px] border-[#17191E] shadow-[3px_3px_0_rgba(23,25,30,0.14)] space-y-1">
              <div className="flex justify-between gap-2 text-[10px] text-[#565C69]">
                <span>UJ-0268 · KAYA STUDIO</span>
                <span>SAC 998314</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-[#565C69]">Subtotal</span>
                <span className="text-[#17191E] font-semibold">₹35,000</span>
              </div>
              <div className="flex justify-between text-[11px]">
                <span className="text-[#565C69]">CGST + SGST</span>
                <span className="text-[#17191E] font-semibold">₹6,300</span>
              </div>
              <div className="flex justify-between text-[12px] border-t border-[#17191E]/15 pt-1">
                <span className="font-bold text-[#17191E]">Total</span>
                <span className="font-bold text-[#2F5BE7]">₹41,300</span>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="w-12 h-12 rounded-lg border-[1.5px] border-[#17191E] bg-white grid grid-cols-3 gap-0.5 p-1"
            >
              {Array.from({ length: 9 }).map((_, i) => (
                <span
                  key={i}
                  className={
                    i % 2 === 0
                      ? "bg-[#17191E] rounded-[1px]"
                      : "bg-[#2F5BE7] rounded-[1px]"
                  }
                />
              ))}
            </div>
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#565C69] font-semibold border-t border-[#17191E]/15 pt-2.5">
            <span>DIRECT UPI · UTR TRACKED</span>
            <span className="text-[#17191E] font-bold">GSTR-1 CSV ✓</span>
          </div>
        </div>
      );

    case "recruitment":
      return (
        <div className="w-full h-full bg-[#FBF9F4] p-5 flex flex-col justify-between font-mono text-xs select-none">
          <div className="flex items-center justify-between">
            <span className="text-[#17191E] font-bold">RECRUITMENT // PIPELINE</span>
            <span className="px-2 py-0.5 rounded-full bg-[#C8E2FF] border border-[#17191E] text-[10px] font-bold text-[#17191E]">
              SPRING BOOT 3
            </span>
          </div>
          <div className="my-auto py-2 grid grid-cols-3 gap-2">
            {[
              { stage: "APPLIED", n: 3 },
              { stage: "INTERVIEW", n: 2 },
              { stage: "OFFER", n: 1 },
            ].map((col) => (
              <div
                key={col.stage}
                className="p-2 rounded-xl bg-white border-[1.5px] border-[#17191E] space-y-1.5"
              >
                <span className="block text-[9px] font-bold text-[#565C69] tracking-wide">
                  {col.stage}
                </span>
                {Array.from({ length: col.n }).map((_, i) => (
                  <span
                    key={i}
                    className="block h-2 rounded-full bg-[#F5CE55] border border-[#17191E]/40"
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[11px] text-[#565C69] font-semibold border-t border-[#17191E]/15 pt-2.5">
            <span>JAVA 21 · REACT 19</span>
            <span className="text-[#17191E] font-bold">SUPABASE</span>
          </div>
        </div>
      );

    case "juninzo":
      return (
        <div className="w-full h-full bg-[#13161C] p-5 flex flex-col justify-between font-mono text-xs select-none text-white">
          <div className="flex items-center justify-between">
            <span className="font-bold">JUNINZO // VOICE_CORE</span>
            <span className="inline-flex items-center gap-1.5 text-[#A8E5BE]">
              <span className="w-2 h-2 rounded-full bg-[#A8E5BE]" />
              LISTENING
            </span>
          </div>
          <div className="my-auto py-3 flex items-end justify-center gap-1 h-16" aria-hidden="true">
            {[3, 6, 10, 5, 8, 14, 9, 6, 11, 4, 7, 3].map((h, i) => (
              <span
                key={i}
                className="w-1.5 rounded-full bg-[#F5CE55]"
                style={{ height: `${h * 4}px` }}
              />
            ))}
          </div>
          <div className="flex items-center justify-between text-[11px] text-white/65 border-t border-white/15 pt-2.5">
            <span>WIN · macOS · LINUX</span>
            <span className="text-white font-semibold">GEMINI AI</span>
          </div>
        </div>
      );

    case "titan":
      return (
        <div className="w-full h-full bg-[#13161C] p-5 flex flex-col justify-between font-mono text-xs select-none text-white">
          <div className="flex items-center justify-between border-b border-white/15 pb-3">
            <span className="font-bold tracking-tight">TITAN // SYNC_ENGINE</span>
            <span className="inline-flex items-center gap-1.5 text-[#A8E5BE]">
              <span className="w-2 h-2 rounded-full bg-[#A8E5BE]" />
              INDEXEDDB OK
            </span>
          </div>
          <div className="grid grid-cols-3 gap-2.5 my-auto py-3">
            {[
              { k: "CACHE HIT", v: "99.4%" },
              { k: "QUEUE", v: "0 PENDING" },
              { k: "LATENCY", v: "18ms" },
            ].map((m) => (
              <div
                key={m.k}
                className="p-2.5 rounded-xl bg-white/8 border border-white/15"
              >
                <span className="block text-[10px] text-white/60 mb-1">{m.k}</span>
                <span className="text-white font-bold">{m.v}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 text-[11px] text-white/70">
            <span className="h-2 flex-1 rounded-full bg-white/15 overflow-hidden">
              <span className="block h-full w-4/5 bg-[#F5CE55] rounded-full" />
            </span>
            <span>SW_ACTIVE</span>
          </div>
        </div>
      );

    case "educard":
      return (
        <div className="w-full h-full bg-[#FBF9F4] p-5 flex items-center justify-center select-none">
          <div className="w-full max-w-[300px] rounded-2xl bg-white border-[1.5px] border-[#17191E] p-4 shadow-[4px_4px_0_rgba(23,25,30,0.14)]">
            <div className="flex items-center justify-between mb-4">
              <span className="font-pixel-display text-base font-bold tracking-tight text-[#17191E]">
                EDUCARD<span className="text-[#2F5BE7]">.ID</span>
              </span>
              <span className="font-mono text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#A8E5BE] border border-[#17191E] text-[#17191E]">
                VERIFIED
              </span>
            </div>
            <div className="flex items-center justify-between gap-4 border-t border-[#17191E]/15 pt-3">
              <div className="space-y-1 font-mono text-[11px]">
                <span className="block text-[#17191E] font-bold">UID: EC-2025-095</span>
                <span className="block text-[#565C69]">SHA-256 SIGNED</span>
              </div>
              <div
                aria-hidden="true"
                className="w-10 h-10 rounded-lg border-[1.5px] border-[#17191E] bg-[#FBF9F4] grid grid-cols-3 gap-0.5 p-1"
              >
                {Array.from({ length: 9 }).map((_, i) => (
                  <span
                    key={i}
                    className={
                      i % 2 === 0
                        ? "bg-[#17191E] rounded-[1px]"
                        : "bg-[#2F5BE7] rounded-[1px]"
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case "ninety5":
      return (
        <div className="w-full h-full bg-[#FBF9F4] p-5 flex flex-col justify-between select-none">
          <div className="flex items-center justify-between font-mono text-[11px] font-semibold text-[#565C69]">
            <span>NINETY5 // SPECIMEN</span>
            <span>CHENNAI, IN</span>
          </div>
          <div className="my-auto py-3">
            <div className="font-pixel-display text-4xl sm:text-5xl font-bold tracking-tight text-[#17191E] leading-none">
              NINETY5<span className="text-[#2F5BE7]">.</span>
            </div>
            <div className="mt-3 grid grid-cols-6 gap-1.5">
              <span className="col-span-3 h-3 rounded-full bg-[#17191E]" />
              <span className="col-span-2 h-3 rounded-full bg-[#2F5BE7]" />
              <span className="col-span-1 h-3 rounded-full bg-[#F5CE55] border border-[#17191E]" />
            </div>
          </div>
          <div className="flex justify-between font-mono text-[11px] font-semibold text-[#565C69] border-t border-[#17191E]/15 pt-2.5">
            <span>SYSTEMS + INTERFACE</span>
            <span className="text-[#17191E] font-bold">V4.0</span>
          </div>
        </div>
      );

    case "habitate":
      return (
        <div className="w-full h-full bg-[#13161C] p-5 flex flex-col justify-between font-mono text-xs select-none text-white">
          <div className="flex items-center justify-between">
            <span className="font-bold">HABITATE // COMPOSE</span>
            <span className="px-2 py-0.5 rounded-full bg-[#F5CE55] text-[#17191E] text-[10px] font-bold">
              21D STREAK
            </span>
          </div>
          <div className="grid grid-cols-7 gap-1.5 my-auto py-3">
            {["M", "T", "W", "T", "F", "S", "S"].map((day, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1.5">
                <span className="text-[10px] text-white/60">{day}</span>
                <span
                  className={`w-full aspect-square rounded-lg border ${
                    idx < 6
                      ? "bg-[#A8E5BE] border-[#A8E5BE]"
                      : "bg-white/10 border-white/25"
                  }`}
                />
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[11px] text-white/65 border-t border-white/15 pt-2.5">
            <span>ROOM DB LOCAL</span>
            <span className="text-white font-semibold">MATERIAL 3</span>
          </div>
        </div>
      );

    case "career":
      return (
        <div className="w-full h-full bg-[#F4EFE2] p-5 flex flex-col justify-between font-mono text-xs select-none">
          <span className="text-[#565C69] font-semibold">PIPELINE // SKILL_GRAPH</span>
          <div className="flex items-center justify-between gap-2 my-auto py-3">
            {[
              { label: "RESUME", bg: "bg-[#FFFFFF]" },
              { label: "ZOD AST", bg: "bg-[#F5CE55]" },
              { label: "ROADMAP", bg: "bg-[#A8E5BE]" },
            ].map((node, i) => (
              <div key={node.label} className="flex items-center gap-2 flex-1">
                <div
                  className={`w-full py-2.5 px-2 rounded-xl ${node.bg} border-[1.5px] border-[#17191E] text-center text-[11px] font-bold text-[#17191E]`}
                >
                  {node.label}
                </div>
                {i < 2 && <span className="text-[#17191E] font-bold">→</span>}
              </div>
            ))}
          </div>
          <span className="text-[11px] font-bold text-[#2F5BE7]">
            STRUCTURED JSON OUTPUT
          </span>
        </div>
      );

    case "lut":
      return (
        <div className="w-full h-full bg-[#1C1F26] p-5 flex flex-col justify-between font-mono text-xs select-none text-white">
          <div className="flex items-center justify-between">
            <span className="font-bold">3D LUT // SHADER</span>
            <span className="text-[#A8E5BE] font-semibold">60 FPS GLSL</span>
          </div>
          <div className="my-auto py-2">
            <div className="h-16 rounded-xl border-[1.5px] border-white/30 overflow-hidden grid grid-cols-2">
              <div className="bg-gradient-to-br from-stone-400 to-stone-600 flex items-end p-2 text-[10px] font-bold text-white">
                LOG-C
              </div>
              <div className="bg-gradient-to-br from-[#3C7AE8] via-[#6CA66C] to-[#F5CE55] border-l-2 border-white flex items-end justify-end p-2 text-[10px] font-bold text-[#17191E]">
                REC.709
              </div>
            </div>
          </div>
          <span className="text-[11px] text-white/65">CUBE 33×33×33 INTERPOLATION</span>
        </div>
      );

    case "f1":
      return (
        <div className="w-full h-full bg-[#13161C] p-5 flex flex-col justify-between font-mono text-xs select-none text-white">
          <div className="flex items-center justify-between">
            <span className="font-bold">TELEMETRY // S2</span>
            <span className="text-[#F5CE55] font-bold">-0.184s</span>
          </div>
          <svg viewBox="0 0 260 72" className="w-full h-16 my-auto" aria-hidden="true">
            <polyline
              fill="none"
              stroke="rgba(255,255,255,0.28)"
              strokeWidth="2"
              points="0,55 40,22 85,20 115,60 155,16 205,18 235,44 260,15"
            />
            <polyline
              fill="none"
              stroke="#F5CE55"
              strokeWidth="2.5"
              points="0,52 40,18 85,17 115,54 155,12 205,14 235,38 260,10"
            />
          </svg>
          <div className="flex justify-between text-[11px] text-white/65">
            <span>THROTTLE / BRAKE</span>
            <span className="text-white font-bold">321 KM/H</span>
          </div>
        </div>
      );

    case "taskzen":
      return (
        <div className="w-full h-full bg-[#FBF9F4] p-5 flex flex-col justify-between font-mono text-xs select-none">
          <span className="text-[#565C69] font-semibold">TASKZEN // 120HZ QUEUE</span>
          <div className="space-y-2 my-auto py-2">
            {[
              { label: "Profile EAS boost window", done: true },
              { label: "Ship adaptive list diffing", done: false },
            ].map((row) => (
              <div
                key={row.label}
                className="flex items-center justify-between px-3 py-2 rounded-xl bg-white border-[1.5px] border-[#17191E]"
              >
                <span className={row.done ? "line-through text-[#565C69]" : "text-[#17191E] font-semibold"}>
                  {row.label}
                </span>
                <span
                  className={`w-2.5 h-2.5 rounded-full border border-[#17191E] ${
                    row.done ? "bg-[#A8E5BE]" : "bg-[#F5CE55]"
                  }`}
                />
              </div>
            ))}
          </div>
          <span className="text-[11px] text-[#565C69] font-semibold">BUDGET: 8.3MS/FRAME</span>
        </div>
      );

    case "resume":
      return (
        <div className="w-full h-full bg-[#D9CCFF]/45 p-5 flex items-center justify-center select-none">
          <div className="w-full grid grid-cols-2 gap-3 font-mono text-[10px]">
            <div className="p-3 rounded-xl bg-[#1C1F26] text-white border-[1.5px] border-[#17191E] space-y-1.5">
              <span className="text-[#F5CE55] font-bold block"># RAYYAN.MD</span>
              <span className="block text-white/75">## EXPERIENCE</span>
              <span className="block text-white/75">- Ninety5 Studio</span>
            </div>
            <div className="p-3 rounded-xl bg-white text-[#17191E] border-[1.5px] border-[#17191E] space-y-1.5 shadow-[3px_3px_0_rgba(23,25,30,0.14)]">
              <span className="font-bold block">RAYYAN M</span>
              <span className="block text-[#565C69]">AOSP / NEXT.JS</span>
              <span className="block text-[#2F5BE7] font-bold">ATS: 100%</span>
            </div>
          </div>
        </div>
      );

    case "spatial":
      return (
        <div className="w-full h-full bg-[#C8E2FF]/65 p-5 flex flex-col justify-between font-mono text-xs select-none">
          <span className="text-[#17191E] font-bold">SCENE // GLTF_WIREFRAME</span>
          <div className="my-auto flex items-center justify-center">
            <svg viewBox="0 0 120 72" className="w-32 h-16" aria-hidden="true">
              <polygon
                points="60,6 106,26 106,52 60,68 14,52 14,26"
                fill="#FFFFFF"
                fillOpacity="0.65"
                stroke="#17191E"
                strokeWidth="2"
              />
              <polyline
                points="14,26 60,44 106,26"
                fill="none"
                stroke="#2F5BE7"
                strokeWidth="1.8"
              />
              <line
                x1="60"
                y1="44"
                x2="60"
                y2="68"
                stroke="#2F5BE7"
                strokeWidth="1.8"
              />
            </svg>
          </div>
          <span className="text-[11px] font-semibold text-[#17191E]">
            THREE.JS + DRACO MESH
          </span>
        </div>
      );
  }
}
