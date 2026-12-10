import { Cpu, Smartphone, Terminal } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";

const hardwareSpecs = [
  {
    icon: Cpu,
    label: "Primary Workstation",
    name: "ASUS TUF F15",
    detail: "Kernel compilation, Next.js dev builds & multi-container workloads",
  },
  {
    icon: Smartphone,
    label: "Daily Driver & Test Target",
    name: "Nothing Phone 3a",
    detail: "AOSP telemetry benchmarking, Jetpack Compose & Material 3 verification",
  },
  {
    icon: Terminal,
    label: "Build Environment",
    name: "Linux + Clang/LLVM",
    detail: "Cross-compilation pipelines, ADB / Perfetto trace profiling",
  },
];

export function UsesHardware() {
  return (
    <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 pt-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Narrative */}
        <div className="lg:col-span-5">
          <FadeUp>
            <span className="block font-mono text-xs tracking-[0.04em] text-accent-primary mb-3">
              01 // Hardware
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-medium tracking-tight text-foreground mb-5">
              Workstation &amp; Devices
            </h2>
            <p className="text-base text-text-secondary leading-relaxed max-w-[46ch]">
              A lean, reliable hardware setup anchored by the ASUS TUF F15 for sustained compilation workloads and the Nothing Phone 3a for daily driver and Android UI verification.
            </p>
          </FadeUp>
        </div>

        {/* Right Architectural Hardware Spec Sheet */}
        <div className="lg:col-span-7">
          <FadeUp delay={0.08}>
            <div className="rounded-2xl bg-surface border border-border-subtle overflow-hidden divide-y divide-border-subtle">
              <div className="px-6 py-4 bg-inset flex items-center justify-between font-mono text-xs tracking-[0.04em] text-text-muted">
                <span>Setup // Essential V1</span>
                <span className="text-accent-primary">Physical Bench</span>
              </div>

              {hardwareSpecs.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.name}
                    className="p-6 flex items-start gap-4 hover:bg-surface-hover/50 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-xl bg-inset border border-border-subtle flex items-center justify-center text-accent-primary shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <div>
                      <span className="block font-mono text-xs tracking-[0.04em] text-text-muted mb-1">
                        {item.label}
                      </span>
                      <h3 className="font-heading text-xl font-medium text-foreground mb-1">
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
    </section>
  );
}
