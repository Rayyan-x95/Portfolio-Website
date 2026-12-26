import { FadeUp } from "@/components/ui/FadeUp";

const integrations = [
  { name: "ChatGPT", role: "AI Assistant", mark: "GPT", bg: "bg-sticker-mint" },
  { name: "Claude", role: "Reasoning & Code", mark: "CL", bg: "bg-sticker-yellow" },
  { name: "Gemini", role: "Multimodal AI", mark: "GM", bg: "bg-sticker-sky" },
  { name: "Hugging Face", role: "Open Models", mark: "HF", bg: "bg-sticker-blush" },
  { name: "Spotify", role: "Focus Audio", mark: "SP", bg: "bg-sticker-mint" },
  { name: "X", role: "Tech Feed", mark: "X", bg: "bg-sticker-cream" },
  { name: "LinkedIn", role: "Network", mark: "IN", bg: "bg-sticker-sky" },
  { name: "Peerlist", role: "Builder Profile", mark: "PL", bg: "bg-sticker-lavender" },
];

export function UsesIntegrations() {
  return (
    <section className="py-12 md:py-14">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <FadeUp>
              <span className="block font-hand text-2xl text-accent-primary mb-1">
                04 · integrations
              </span>
              <h2 className="font-pixel-display text-3xl sm:text-4xl font-bold uppercase tracking-tight text-foreground mb-4">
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
                <div className="group p-5 rounded-2xl bg-surface border-[1.5px] border-foreground hover:-translate-y-0.5 transition-transform flex flex-col items-center text-center h-full justify-center sticker-shadow">
                  <div
                    className={`w-12 h-12 rounded-xl ${item.bg} border-[1.5px] border-foreground flex items-center justify-center font-mono text-xs font-extrabold text-foreground group-hover:bg-foreground group-hover:text-surface transition-colors mb-3.5`}
                  >
                    {item.mark}
                  </div>
                  <h3 className="font-sans text-sm font-extrabold text-foreground mb-0.5">
                    {item.name}
                  </h3>
                  <p className="font-mono text-[11px] font-semibold text-text-muted">
                    {item.role}
                  </p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
