import { FadeUp } from "@/components/ui/FadeUp";

const integrations = [
  { name: "ChatGPT", role: "AI Assistant", mark: "GPT" },
  { name: "Claude", role: "Reasoning & Code", mark: "CL" },
  { name: "Gemini", role: "Multimodal AI", mark: "GM" },
  { name: "Hugging Face", role: "Open Models", mark: "HF" },
  { name: "Spotify", role: "Focus Audio", mark: "SP" },
  { name: "X", role: "Tech Feed", mark: "X" },
  { name: "LinkedIn", role: "Network", mark: "IN" },
  { name: "Peerlist", role: "Builder Profile", mark: "PL" },
];

export function UsesIntegrations() {
  return (
    <section className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-16 border-t border-border-subtle">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        <div className="lg:col-span-4">
          <FadeUp>
            <span className="block font-mono text-xs tracking-[0.04em] text-accent-primary mb-3">
              04 // Integrations
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl font-medium tracking-tight text-foreground mb-5">
              AI &amp; Platforms
            </h2>
            <p className="text-base text-text-secondary leading-relaxed">
              Frontier reasoning models, open-weight tooling, and developer networks integrated into my daily research and shipping cadence.
            </p>
          </FadeUp>
        </div>

        <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {integrations.map((item, index) => (
            <FadeUp key={item.name} delay={index * 0.03}>
              <div className="group p-6 rounded-2xl bg-surface border border-border-subtle hover:border-accent-primary/60 transition-colors flex flex-col items-center text-center h-full justify-center">
                <div className="w-12 h-12 rounded-xl bg-inset border border-border-subtle flex items-center justify-center font-mono text-xs font-medium text-accent-primary group-hover:bg-accent-primary group-hover:text-[#09090B] transition-colors mb-4">
                  {item.mark}
                </div>
                <h3 className="font-heading text-sm font-medium text-foreground mb-1">
                  {item.name}
                </h3>
                <p className="font-mono text-[11px] tracking-[0.04em] text-text-muted">
                  {item.role}
                </p>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
