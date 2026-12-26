import { Cpu, Smartphone, Terminal } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";

const hardwareSpecs = [
  {
    icon: Cpu,
    label: "Primary Workstation",
    name: "ASUS TUF F15",
    detail: "Kernel compilation, Next.js dev builds & multi-container workloads",
    bg: "bg-sticker-yellow",
  },
  {
    icon: Smartphone,
    label: "Daily Driver & Test Target",
    name: "Nothing Phone 3a",
    detail: "AOSP telemetry benchmarking, Jetpack Compose & Material 3 verification",
    bg: "bg-sticker-mint",
  },
  {
    icon: Terminal,
    label: "Build Environment",
    name: "Linux + Clang/LLVM",
    detail: "Cross-compilation pipelines, ADB / Perfetto trace profiling",
    bg: "bg-sticker-sky",
  },
];

export function UsesHardware() {
  return (
    <section className="py-12 md:py-14 border-b-[1.5px] border-border-subtle">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <FadeUp>
              <span className="block font-hand text-2xl text-accent-primary mb-1">
                01 · hardware
              </span>
              <h2 className="font-pixel-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-foreground mb-4">
                Workstation &amp; Devices
              </h2>
              <p className="text-base text-text-secondary leading-relaxed max-w-[46ch]">
                A lean, reliable hardware setup anchored by the ASUS TUF F15 for sustained compilation workloads and the Nothing Phone 3a for daily driver and Android UI verification.
              </p>
            </FadeUp>
          </div>

          <div className="lg:col-span-7">
            <FadeUp delay={0.08}>
              <div className="rounded-2xl bg-surface border-[1.5px] border-foreground overflow-hidden divide-y-[1.5px] divide-border-subtle sticker-shadow">
                <div className="px-6 py-3.5 bg-mat-yellow flex items-center justify-between font-mono text-xs font-bold uppercase tracking-[0.04em] text-foreground border-b-[1.5px] border-foreground">
                  <span>Setup // Essential V1</span>
                  <span>Physical Bench</span>
                </div>

                {hardwareSpecs.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.name}
                      className="p-6 flex items-start gap-4 hover:bg-paper transition-colors"
                    >
                      <div
                        className={`w-11 h-11 rounded-xl ${item.bg} border-[1.5px] border-foreground flex items-center justify-center text-foreground shrink-0`}
                      >
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-text-muted mb-0.5">
                          {item.label}
                        </span>
                        <h3 className="font-sans text-xl font-extrabold text-foreground mb-1">
                          {item.name}
                        </h3>
                        <p className="text-sm text-text-secondary leading-relaxed">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
