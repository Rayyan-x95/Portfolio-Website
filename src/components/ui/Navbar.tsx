"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useRef, useEffect } from "react";
import {
  ChevronDown,
  Command as CommandIcon,
  FlaskConical,
  Link2,
  Monitor,
  MessageCircle,
  Menu,
  X,
  ArrowUpRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const mainLinks = [
  { name: "Home", href: "/" },
  { name: "Work", href: "/work" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Blogs", href: "/blogs" },
];

const moreLinks = [
  { name: "Labs", href: "/labs", icon: FlaskConical, sub: "Prototypes & tools" },
  { name: "Uses", href: "/uses", icon: Monitor, sub: "Workstation & stack" },
  { name: "Links", href: "/links", icon: Link2, sub: "Verified profiles" },
  { name: "Guestbook", href: "/guestbook", icon: MessageCircle, sub: "Leave a note" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsMoreOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMoreOpen(false);
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMoreOpen(false);
      setIsMobileMenuOpen(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [pathname]);

  const isMoreActive = moreLinks.some((item) => pathname === item.href);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[100] transition-colors duration-200 ${
          isScrolled
            ? "bg-background/90 backdrop-blur-xl border-b border-border-subtle"
            : "bg-background/40 backdrop-blur-sm border-b border-transparent"
        }`}
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4">
          {/* LEFT: Brand Mark */}
          <div className="flex items-center gap-4 min-w-0">
            <Link
              href="/"
              className="inline-flex min-h-[44px] items-center gap-2.5 group focus-visible:rounded-md"
            >
              <span className="font-heading text-lg md:text-xl font-medium tracking-tight text-foreground">
                RAYYAN<span className="text-accent-primary">.</span>
              </span>
            </Link>

            <span
              aria-hidden="true"
              className="hidden xl:inline-block h-4 w-px bg-border-strong"
            />
            <span className="hidden xl:inline-block font-mono text-[11px] tracking-[0.04em] text-text-muted">
              Ninety5 // Chennai
            </span>
          </div>

          {/* CENTER: Primary Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 rounded-xl border border-border-subtle bg-surface/80 p-1"
          >
            {mainLinks.map((link) => {
              const isActive =
                link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  aria-current={isActive ? "page" : undefined}
                  className={`relative inline-flex min-h-[38px] items-center px-3.5 lg:px-4 rounded-lg text-xs font-mono tracking-[0.04em] transition-colors duration-150 ${
                    isActive
                      ? "text-[#09090B] font-semibold"
                      : "text-text-secondary hover:text-foreground"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                      className="absolute inset-0 rounded-lg bg-foreground -z-10"
                    />
                  )}
                  {link.name}
                </Link>
              );
            })}

            {/* Explore Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setIsMoreOpen((prev) => !prev)}
                aria-expanded={isMoreOpen}
                aria-haspopup="true"
                aria-controls="nav-more-menu"
                className={`relative inline-flex min-h-[38px] items-center gap-1.5 px-3.5 lg:px-4 rounded-lg text-xs font-mono tracking-[0.04em] transition-colors duration-150 ${
                  isMoreOpen || isMoreActive
                    ? "text-foreground bg-surface-hover"
                    : "text-text-secondary hover:text-foreground"
                }`}
              >
                Explore
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isMoreOpen ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {isMoreOpen && (
                  <motion.div
                    id="nav-more-menu"
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute top-[calc(100%+10px)] right-0 w-[340px] rounded-2xl bg-surface border border-border-strong p-2 shadow-[0_24px_48px_-12px_rgba(0,0,0,0.75)] z-[110]"
                  >
                    <div className="px-3 py-2 border-b border-border-subtle mb-1.5 flex items-center justify-between">
                      <span className="font-mono text-[11px] tracking-[0.04em] text-text-muted">
                        Workspace Index
                      </span>
                      <span className="font-mono text-[11px] text-accent-primary">04</span>
                    </div>
                    <div className="space-y-1">
                      {moreLinks.map((item) => {
                        const Icon = item.icon;
                        const active = pathname === item.href;
                        return (
                          <Link
                            key={item.name}
                            href={item.href}
                            onClick={() => setIsMoreOpen(false)}
                            className={`flex items-center justify-between gap-3 p-3 rounded-xl transition-colors duration-150 group ${
                              active
                                ? "bg-surface-hover border border-border-strong"
                                : "hover:bg-surface-hover border border-transparent"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-lg bg-inset border border-border-subtle flex items-center justify-center text-text-secondary group-hover:text-accent-primary group-hover:border-accent-primary/40 transition-colors">
                                <Icon className="w-4 h-4" aria-hidden="true" />
                              </div>
                              <div>
                                <span className="block text-sm font-heading font-semibold text-foreground">
                                  {item.name}
                                </span>
                                <span className="block text-xs text-text-muted">
                                  {item.sub}
                                </span>
                              </div>
                            </div>
                            <ArrowUpRight
                              className="w-4 h-4 text-text-muted group-hover:text-foreground transition-colors"
                              aria-hidden="true"
                            />
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          {/* RIGHT: Utility & Primary CTA */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent("open-command-palette"))
              }
              aria-label="Open command palette"
              className="inline-flex min-h-[44px] min-w-[44px] md:min-w-0 items-center justify-center gap-2 md:px-3.5 rounded-lg border border-border-subtle bg-surface hover:bg-surface-hover hover:border-border-strong text-text-secondary hover:text-foreground transition-colors duration-150"
            >
              <CommandIcon className="w-4 h-4" aria-hidden="true" />
              <span className="hidden lg:inline font-mono text-[11px] tracking-[0.04em]">
                K
              </span>
            </button>

            <Link
              href="/contact"
              className="hidden sm:inline-flex min-h-[44px] items-center gap-2 px-5 rounded-lg bg-accent-primary text-[#09090B] font-heading text-xs font-medium tracking-[0.04em] hover:bg-foreground transition-colors duration-150"
            >
              Book a Call
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="md:hidden inline-flex w-11 h-11 items-center justify-center rounded-lg border border-border-subtle bg-surface text-foreground hover:border-border-strong transition-colors"
            >
              {isMobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 top-16 bg-background/98 backdrop-blur-xl z-[95] md:hidden overflow-y-auto border-t border-border-subtle"
          >
            <div className="px-5 py-8 flex flex-col min-h-[calc(100svh-4rem)] justify-between gap-8">
              <div>
                <span className="block font-mono text-xs tracking-[0.04em] text-text-muted mb-4">
                  Directory
                </span>
                <nav aria-label="Mobile navigation" className="divide-y divide-border-subtle border-y border-border-subtle">
                  {[...mainLinks, ...moreLinks].map((link, index) => {
                    const active =
                      link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="flex items-center justify-between py-4 min-h-[52px] group"
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs text-text-muted">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`font-heading text-2xl font-medium tracking-tight ${
                              active ? "text-accent-primary" : "text-foreground"
                            }`}
                          >
                            {link.name}
                          </span>
                        </div>
                        <ArrowUpRight
                          className="w-5 h-5 text-text-muted group-hover:text-accent-primary transition-colors"
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-4 pb-4">
                <Link
                  href="/contact"
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full min-h-[52px] rounded-lg bg-accent-primary text-[#09090B] flex items-center justify-center gap-2 font-heading text-sm font-medium tracking-[0.04em]"
                >
                  Start a Project
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <p className="text-center font-mono text-xs text-text-muted">
                  rayyan@ninety5.in · Chennai, India
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
