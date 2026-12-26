"use client";

import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Home,
  User,
  Briefcase,
  FileText,
  FlaskConical,
  Link2,
  Monitor,
  MessageCircle,
  Layers,
  Mail,
  Copy,
  Check,
  ArrowUpRight,
  Command as CommandIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";

interface PaletteAction {
  id: string;
  name: string;
  subtitle: string;
  shortcut?: string;
  href?: string;
  external?: boolean;
  type: "route" | "copy";
  icon: React.ComponentType<{ className?: string }>;
}

const paletteActions: PaletteAction[] = [
  { id: "home", name: "Home", subtitle: "Daylight hero & sketchbook overview", href: "/", shortcut: "H", type: "route", icon: Home },
  { id: "work", name: "Work", subtitle: "All 10 engineering & UI builds", href: "/work", shortcut: "W", type: "route", icon: Briefcase },
  { id: "about", name: "About", subtitle: "Background, philosophy & career path", href: "/about", shortcut: "A", type: "route", icon: User },
  { id: "services", name: "Services", subtitle: "AOSP engineering, UI/UX & audits", href: "/services", shortcut: "S", type: "route", icon: Layers },
  { id: "blogs", name: "Blogs", subtitle: "Kernel performance & AI essays", href: "/blogs", shortcut: "B", type: "route", icon: FileText },
  { id: "labs", name: "Playground / Labs", subtitle: "Experimental prototypes & shaders", href: "/labs", shortcut: "L", type: "route", icon: FlaskConical },
  { id: "uses", name: "Uses", subtitle: "Workstation, software & AI tools", href: "/uses", shortcut: "U", type: "route", icon: Monitor },
  { id: "links", name: "Links", subtitle: "Verified social profiles", href: "/links", shortcut: "Q", type: "route", icon: Link2 },
  { id: "guestbook", name: "Guestbook", subtitle: "Sign the sticky-note wall", href: "/guestbook", shortcut: "G", type: "route", icon: MessageCircle },
  { id: "contact", name: "Contact", subtitle: "Initiate a project inquiry", href: "/contact", shortcut: "C", type: "route", icon: Mail },
  { id: "copy-email", name: "Copy Email Address", subtitle: "rayyan@ninety5.in", type: "copy", icon: Copy },
  { id: "github", name: "GitHub (@rayyan-x95)", subtitle: "github.com/rayyan-x95", href: "https://github.com/rayyan-x95", external: true, type: "route", icon: ArrowUpRight },
  { id: "ninety5", name: "Ninety5 Studio", subtitle: "ninety5.in", href: "https://www.ninety5.in", external: true, type: "route", icon: ArrowUpRight },
];

export function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const filteredActions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return paletteActions;
    return paletteActions.filter(
      (action) =>
        action.name.toLowerCase().includes(q) ||
        action.subtitle.toLowerCase().includes(q)
    );
  }, [search]);

  const executeAction = useCallback(
    async (action: PaletteAction) => {
      if (action.type === "copy") {
        try {
          await navigator.clipboard.writeText("rayyan@ninety5.in");
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            setIsOpen(false);
          }, 900);
        } catch {
          setIsOpen(false);
        }
        return;
      }

      if (action.href) {
        if (action.external) {
          window.open(action.href, "_blank", "noopener,noreferrer");
        } else {
          router.push(action.href);
        }
        setIsOpen(false);
      }
    },
    [router]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsOpen((open) => !open);
        return;
      }

      if (!isOpen) return;

      if (e.key === "Escape") {
        e.preventDefault();
        setIsOpen(false);
      } else if (e.key === "ArrowDown" && filteredActions.length > 0) {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredActions.length);
      } else if (e.key === "ArrowUp" && filteredActions.length > 0) {
        e.preventDefault();
        setSelectedIndex(
          (prev) => (prev - 1 + filteredActions.length) % filteredActions.length
        );
      } else if (e.key === "Enter" && filteredActions.length > 0) {
        e.preventDefault();
        const target = filteredActions[selectedIndex] ?? filteredActions[0];
        if (target) executeAction(target);
      }
    };

    const openPalette = () => setIsOpen(true);
    window.addEventListener("open-command-palette", openPalette);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("open-command-palette", openPalette);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, selectedIndex, filteredActions, executeAction]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        setSearch("");
        setSelectedIndex(0);
        setCopied(false);
        inputRef.current?.focus();
      }, 40);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-[#17191E]/45 backdrop-blur-sm z-[200]"
          />

          <div className="fixed inset-0 z-[201] flex items-start justify-center pt-[12vh] px-4 pointer-events-none">
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Command palette"
              initial={{ opacity: 0, scale: 0.97, y: -8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: -8 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-xl bg-paper border-2 border-foreground rounded-2xl shadow-[8px_8px_0_rgba(23,25,30,0.22)] overflow-hidden pointer-events-auto"
            >
              {/* Search Bar */}
              <div className="flex items-center gap-3 px-5 py-4 bg-surface border-b-[1.5px] border-border-subtle">
                <Search className="w-4 h-4 text-text-muted shrink-0" aria-hidden="true" />
                <label htmlFor="command-palette-input" className="sr-only">
                  Search routes or actions
                </label>
                <input
                  id="command-palette-input"
                  ref={inputRef}
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setSelectedIndex(0);
                  }}
                  placeholder="Jump to a page or run an action..."
                  className="flex-1 bg-transparent border-none outline-none text-foreground placeholder:text-text-muted text-sm md:text-base"
                />
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-2 py-1 bg-inset rounded-md border-[1.5px] border-border-subtle font-mono text-[11px] font-semibold text-text-muted hover:text-foreground hover:border-foreground transition-colors"
                >
                  ESC
                </button>
              </div>

              {/* Action List */}
              <div className="p-2 max-h-[55vh] overflow-y-auto">
                {filteredActions.length > 0 ? (
                  <div className="space-y-0.5" role="listbox" aria-label="Available commands">
                    {filteredActions.map((action, index) => {
                      const isCopySuccess = action.type === "copy" && copied;
                      const Icon = isCopySuccess ? Check : action.icon;
                      const isSelected = index === selectedIndex;

                      return (
                        <button
                          key={action.id}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => executeAction(action)}
                          onMouseEnter={() => setSelectedIndex(index)}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-left border-[1.5px] transition-colors duration-100 ${
                            isSelected
                              ? "bg-mat-yellow/45 border-foreground"
                              : "border-transparent hover:bg-surface"
                          }`}
                        >
                          <div className="flex items-center gap-3.5 min-w-0">
                            <div
                              className={`w-9 h-9 rounded-lg flex items-center justify-center border-[1.5px] transition-colors shrink-0 ${
                                isSelected
                                  ? "bg-mat-yellow text-foreground border-foreground"
                                  : "bg-surface text-text-secondary border-border-subtle"
                              }`}
                            >
                              <Icon className="w-4 h-4" aria-hidden="true" />
                            </div>
                            <div className="min-w-0">
                              <span className="block text-sm font-bold text-foreground truncate">
                                {isCopySuccess ? "Copied to clipboard" : action.name}
                              </span>
                              <span className="block font-mono text-xs text-text-muted truncate">
                                {action.subtitle}
                              </span>
                            </div>
                          </div>

                          {action.shortcut && (
                            <span className="ml-3 px-2 py-0.5 rounded bg-surface border-[1.5px] border-border-subtle font-mono text-[11px] font-semibold text-foreground">
                              {action.shortcut}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="py-10 text-center">
                    <p className="font-mono text-xs text-text-muted tracking-[0.04em]">
                      No matching commands for &ldquo;{search}&rdquo;
                    </p>
                  </div>
                )}
              </div>

              {/* Footer Hint */}
              <div className="px-5 py-3 bg-inset border-t-[1.5px] border-border-subtle flex items-center justify-between text-[11px] font-mono text-text-muted">
                <div className="flex items-center gap-4">
                  <span>↑↓ Navigate</span>
                  <span>↵ Open</span>
                </div>
                <div className="flex items-center gap-1.5 font-semibold text-foreground">
                  <CommandIcon className="w-3 h-3" aria-hidden="true" />
                  <span>K</span>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
