"use client";

import { useState } from "react";
import { FadeUp } from "@/components/ui/FadeUp";

interface TerminalLine {
  type: "cmd" | "out";
  text: string;
}

const commandResponses: Record<string, string> = {
  whoami: "Mohammed Rayyan M — Founder of Ninety5 Studio (Chennai, IN)",
  skills:
    "AOSP Kernel Tuning · Clang/LLVM · Next.js 15 · React 19 · TypeScript · Kotlin & Jetpack Compose",
  stack:
    "Hardware: ASUS TUF F15 + Nothing Phone 3a | Software: VS Code, Linear, Figma, Perfetto",
  status: "Open for Q4 2026 engineering & design engagements · SLA < 24h",
  contact: "Email: rayyan@ninety5.in · Phone: +91 63696 12671",
  help: "Available commands: whoami, skills, stack, status, contact, clear",
};

const quickCommands = ["whoami", "skills", "stack", "status", "contact", "clear"];

export function TerminalSection() {
  const [history, setHistory] = useState<TerminalLine[]>([
    { type: "cmd", text: "whoami" },
    { type: "out", text: commandResponses.whoami },
    { type: "cmd", text: "status" },
    { type: "out", text: commandResponses.status },
  ]);
  const [input, setInput] = useState("");

  const runCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    const output =
      commandResponses[cmd] ??
      `Command not found: "${cmd}". Type "help" or select a command pill above.`;

    setHistory((prev) => [
      ...prev,
      { type: "cmd", text: cmd },
      { type: "out", text: output },
    ]);
    setInput("");
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    runCommand(input);
  };

  return (
    <section className="pt-12 pb-6">
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <FadeUp>
          <div className="max-w-3xl rounded-2xl border border-border-strong bg-surface overflow-hidden font-mono text-sm">
            {/* Terminal Titlebar */}
            <div className="bg-inset border-b border-border-subtle px-4 py-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-accent-secondary/70" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-text-muted/50" aria-hidden="true" />
                <span className="w-2.5 h-2.5 rounded-full bg-accent-primary/80" aria-hidden="true" />
                <span className="ml-2 text-text-secondary text-xs">
                  rayyan@ninety5:~
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5" role="group" aria-label="Quick terminal commands">
                {quickCommands.map((cmd) => (
                  <button
                    key={cmd}
                    type="button"
                    onClick={() => runCommand(cmd)}
                    className="px-2.5 py-1 rounded-md bg-surface border border-border-subtle hover:border-accent-primary text-[11px] text-text-secondary hover:text-accent-primary transition-colors"
                  >
                    {cmd}
                  </button>
                ))}
              </div>
            </div>

            {/* Output History */}
            <div className="p-5 sm:p-6 min-h-[220px] flex flex-col gap-3 bg-inset/60">
              {history.map((line, i) => (
                <div key={i} className="whitespace-pre-line leading-relaxed">
                  {line.type === "cmd" ? (
                    <div>
                      <span className="text-accent-primary mr-2">$</span>
                      <span className="text-foreground font-semibold">{line.text}</span>
                    </div>
                  ) : (
                    <div className="pl-4 text-text-secondary">{line.text}</div>
                  )}
                </div>
              ))}

              <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-2">
                <label htmlFor="interactive-terminal-input" className="sr-only">
                  Enter terminal command
                </label>
                <span className="text-accent-primary" aria-hidden="true">
                  $
                </span>
                <input
                  id="interactive-terminal-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type 'help' or click a command..."
                  className="flex-1 bg-transparent outline-none text-foreground placeholder:text-text-muted/60 text-sm"
                />
              </form>
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
