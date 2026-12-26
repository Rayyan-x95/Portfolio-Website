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
  Star,
  User,
  LayoutGrid,
  Diamond,
  Layers,
  BookOpen,
  Heart,
  GitBranch,
  Globe,
  Send,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const mainLinks = [
  { name: "Home", href: "/", icon: Star },
  { name: "About", href: "/about", icon: User },
  { name: "Case Study", href: "/work", icon: LayoutGrid },
  { name: "Playground", href: "/labs", icon: Diamond },
  { name: "Services", href: "/services", icon: Layers },
  { name: "Blogs", href: "/blogs", icon: BookOpen },
];

const moreLinks = [
  { name: "Uses", href: "/uses", icon: Monitor, sub: "Workstation & stack" },
  { name: "Links", href: "/links", icon: Link2, sub: "Verified profiles" },
  { name: "Guestbook", href: "/guestbook", icon: MessageCircle, sub: "Leave a sticky note" },
];

const navSocials = [
  { name: "GitHub", href: "https://github.com/rayyan-x95", icon: GitBranch, bg: "bg-mat-yellow" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/mohrayyan/", icon: Globe, bg: "bg-sticker-pink" },
  { name: "Telegram", href: "https://t.me/rayyan_x95", icon: Send, bg: "bg-meadow" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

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
      <header className="fixed top-0 left-0 right-0 z-[100] bg-surface/96 backdrop-blur-md border-b-[1.5px] border-border-subtle">
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8 h-14 sm:h-[60px] flex items-center justify-between gap-3">
          {/* LEFT: Circular Monogram Badge + Sharp Icon Nav Tabs (Robin Reference) */}
          <div className="flex items-center gap-2 lg:gap-4 min-w-0">
            <Link
              href="/"
              aria-label="Mohammed Rayyan M — Home"
              className="inline-flex min-h-[40px] items-center gap-2 shrink-0 group"
            >
              <span className="w-7 h-7 rounded-full bg-sticker-blush border-[1.5px] border-foreground flex items-center justify-center font-pixel-display text-xs font-bold text-foreground group-hover:bg-mat-yellow transition-colors">
                R
              </span>
              <span className="font-pixel-display text-sm sm:text-base font-bold uppercase tracking-tight text-foreground md:hidden">
                RAYYAN.
              </span>
            </Link>

            <nav
              aria-label="Primary navigation"
              className="hidden md:flex items-center gap-0.5 lg:gap-1"
            >
              {mainLinks.map((link) => {
                const Icon = link.icon;
                const isActive =
                  link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.name}
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative isolate inline-flex min-h-[40px] items-center gap-1.5 px-3 lg:px-3.5 font-mono text-[11px] font-bold uppercase tracking-[0.04em] transition-colors duration-150 ${
                      isActive
                        ? "text-foreground"
                        : "text-text-secondary hover:text-foreground hover:bg-surface-hover/80"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-tab"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                        className="absolute inset-0 bg-mat-yellow -z-10"
                      />
                    )}
                    <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span className="whitespace-nowrap">{link.name}</span>
                  </Link>
                );
              })}

              {/* More Dropdown */}
              <div className="relative" ref={dropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsMoreOpen((prev) => !prev)}
                  aria-expanded={isMoreOpen}
                  aria-haspopup="true"
                  aria-controls="nav-more-menu"
                  className={`inline-flex min-h-[40px] items-center gap-1 px-3 font-mono text-[11px] font-bold uppercase tracking-[0.04em] transition-colors duration-150 ${
                    isMoreOpen || isMoreActive
                      ? "bg-mat-yellow/65 text-foreground"
                      : "text-text-secondary hover:text-foreground hover:bg-surface-hover/80"
                  }`}
                >
                  <span>More</span>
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
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 4 }}
                      transition={{ duration: 0.14 }}
                      className="absolute top-[calc(100%+10px)] left-0 w-[260px] bg-paper border-[1.5px] border-foreground p-2 shadow-[5px_5px_0_rgba(23,25,30,0.16)] z-[110]"
                    >
                      <div className="px-2.5 py-1.5 border-b border-border-subtle mb-1.5 flex items-center justify-between">
                        <span className="font-hand text-lg text-foreground leading-none">
                          more pages
                        </span>
                        <FlaskConical className="w-3.5 h-3.5 text-folder-blue" aria-hidden="true" />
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
                              className={`flex items-center justify-between gap-3 p-2.5 border-[1.5px] transition-colors group ${
                                active
                                  ? "bg-mat-yellow border-foreground"
                                  : "border-transparent hover:bg-surface hover:border-foreground/40"
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                <div className="w-8 h-8 bg-surface border-[1.5px] border-foreground flex items-center justify-center text-foreground">
                                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                                </div>
                                <div>
                                  <span className="block text-sm font-bold text-foreground leading-tight">
                                    {item.name}
                                  </span>
                                  <span className="block text-[11px] text-text-muted">
                                    {item.sub}
                                  </span>
                                </div>
                              </div>
                              <ArrowUpRight className="w-4 h-4 text-text-muted group-hover:text-foreground" aria-hidden="true" />
                            </Link>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </nav>
          </div>

          {/* RIGHT: Circular Color Social Dots, Cmd+K & Sharp CONTACT Button */}
          <div className="flex items-center gap-2">
            <div className="hidden lg:flex items-center gap-1.5 mr-1">
              {navSocials.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="me noopener noreferrer"
                    aria-label={social.name}
                    className={`w-7 h-7 rounded-full ${social.bg} border-[1.5px] border-foreground flex items-center justify-center text-foreground hover:-translate-y-0.5 transition-transform duration-150`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(new CustomEvent("open-command-palette"))
              }
              aria-label="Open command palette"
              className="inline-flex min-h-[36px] min-w-[36px] sm:px-2.5 items-center justify-center gap-1 border-[1.5px] border-border-subtle bg-paper hover:bg-surface-hover hover:border-foreground text-foreground transition-colors"
            >
              <CommandIcon className="w-3.5 h-3.5" aria-hidden="true" />
              <span className="hidden sm:inline font-mono text-[10px] font-bold">
                K
              </span>
            </button>

            <Link
              href="/contact"
              className="hidden sm:inline-flex min-h-[36px] items-center gap-1.5 px-4 bg-surface hover:bg-folder-ink hover:text-surface border-[1.5px] border-foreground font-mono text-[11px] font-bold uppercase tracking-[0.04em] text-foreground transition-colors duration-150"
            >
              <Heart className="w-3 h-3 fill-current" aria-hidden="true" />
              Contact
            </Link>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-nav-drawer"
              className="md:hidden inline-flex w-9 h-9 items-center justify-center border-[1.5px] border-foreground bg-mat-yellow text-foreground"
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

      {/* Mobile Ruled-Notebook Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 top-14 bg-notebook z-[95] md:hidden overflow-y-auto px-5 py-8 flex flex-col justify-between gap-8 border-t-[1.5px] border-foreground"
          >
            <div>
              <span className="block font-hand text-2xl text-folder-blue mb-3">
                jump to a page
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
                      className="flex items-center justify-between py-3.5 min-h-[50px] group"
                    >
                      <div className="flex items-center gap-3.5">
                        <span className="font-mono text-xs font-bold text-text-muted">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span
                          className={`font-pixel-display text-2xl font-bold uppercase tracking-tight ${
                            active
                              ? "bg-mat-yellow px-2 text-foreground"
                              : "text-foreground"
                          }`}
                        >
                          {link.name}
                        </span>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-text-muted" aria-hidden="true" />
                    </Link>
                  );
                })}
              </nav>
            </div>

            <div className="space-y-3">
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full min-h-[50px] bg-folder-ink text-surface border-[1.5px] border-foreground flex items-center justify-center gap-2 font-mono text-xs font-bold uppercase tracking-[0.04em]"
              >
                Contact Me
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <p className="text-center font-mono text-xs text-text-muted">
                rayyan@ninety5.in · Chennai, India
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
