"use client";

import { useState, useSyncExternalStore } from "react";
import { AlertCircle, Check, MessageSquareText } from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";
import { WashiTape } from "@/components/ui/PaperAccents";

interface GuestbookEntry {
  id: string;
  author: string;
  role?: string;
  message: string;
  date: string;
}

const initialEntries: GuestbookEntry[] = [
  {
    id: "seed-1",
    author: "Mohammed Rayyan M",
    role: "Host · Ninety5 Studio",
    message:
      "Welcome to the guestbook. Drop a note, share feedback on an article, or leave your mark from wherever you are visiting.",
    date: "Dec 04, 2026",
  },
];

const noteTints = ["bg-surface", "bg-sticker-yellow/45", "bg-sticker-mint/45", "bg-sticker-sky/45"];

const STORAGE_KEY = "rayyan_guestbook_entries_v1";
const GUESTBOOK_EVENT = "rayyan-guestbook-update";

let cachedRaw: string | null = null;
let cachedParsed: GuestbookEntry[] = [];

function getStoredSnapshot(): GuestbookEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedParsed;
    cachedRaw = raw;
    if (!raw) {
      cachedParsed = [];
      return cachedParsed;
    }
    const parsed = JSON.parse(raw);
    cachedParsed = Array.isArray(parsed) ? (parsed as GuestbookEntry[]) : [];
    return cachedParsed;
  } catch {
    return [];
  }
}

const emptyServerSnapshot: GuestbookEntry[] = [];

function subscribeGuestbook(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(GUESTBOOK_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(GUESTBOOK_EVENT, callback);
  };
}

export function GuestbookClient() {
  const savedEntries = useSyncExternalStore(
    subscribeGuestbook,
    getStoredSnapshot,
    () => emptyServerSnapshot
  );
  const entries = [...savedEntries, ...initialEntries];

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submittedNotice, setSubmittedNotice] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmittedNotice(false);

    if (!name.trim()) {
      setError("Enter your name before signing the wall.");
      document.getElementById("guestbook-name")?.focus();
      return;
    }
    if (!message.trim() || message.trim().length < 4) {
      setError("Write a short note (at least 4 characters).");
      document.getElementById("guestbook-message")?.focus();
      return;
    }

    const formattedDate = new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    }).format(new Date());

    const newEntry: GuestbookEntry = {
      id: `local-${Date.now()}`,
      author: name.trim(),
      role: role.trim() || undefined,
      message: message.trim(),
      date: formattedDate,
    };

    const nextUserEntries = [newEntry, ...savedEntries];
    try {
      const serialized = JSON.stringify(nextUserEntries);
      window.localStorage.setItem(STORAGE_KEY, serialized);
      cachedRaw = serialized;
      cachedParsed = nextUserEntries;
      window.dispatchEvent(new Event(GUESTBOOK_EVENT));
    } catch {
      // Ignore storage write errors
    }

    setName("");
    setRole("");
    setMessage("");
    setSubmittedNotice(true);
  };

  return (
    <section className="py-12 md:py-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Form Card */}
          <FadeUp className="lg:col-span-5">
            <div className="p-6 sm:p-7 rounded-2xl bg-surface border-[1.5px] border-foreground sticker-shadow">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-10 h-10 rounded-xl bg-mat-yellow border-[1.5px] border-foreground flex items-center justify-center text-foreground">
                  <MessageSquareText className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-sans text-xl font-extrabold text-foreground">
                    Sign the wall
                  </h2>
                  <p className="font-mono text-xs text-text-muted">
                    Stored only in this browser&apos;s local storage — nothing is sent to a server
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <div className="space-y-1.5">
                  <label
                    htmlFor="guestbook-name"
                    className="block font-mono text-xs font-bold uppercase tracking-[0.04em] text-foreground"
                  >
                    Your Name
                  </label>
                  <input
                    id="guestbook-name"
                    type="text"
                    required
                    maxLength={60}
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (error) setError(null);
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "guestbook-error" : undefined}
                    placeholder="Alex Rivera"
                    className="w-full min-h-[44px] px-4 rounded-xl bg-paper border-[1.5px] border-border-strong/50 focus:border-accent-primary focus:bg-surface text-sm text-foreground placeholder:text-text-muted/70 outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="guestbook-role"
                    className="block font-mono text-xs font-bold uppercase tracking-[0.04em] text-foreground"
                  >
                    Role / City (optional)
                  </label>
                  <input
                    id="guestbook-role"
                    type="text"
                    maxLength={60}
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="Product Engineer · London"
                    className="w-full min-h-[44px] px-4 rounded-xl bg-paper border-[1.5px] border-border-strong/50 focus:border-accent-primary focus:bg-surface text-sm text-foreground placeholder:text-text-muted/70 outline-none transition-colors"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="guestbook-message"
                    className="block font-mono text-xs font-bold uppercase tracking-[0.04em] text-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="guestbook-message"
                    rows={4}
                    required
                    maxLength={500}
                    value={message}
                    onChange={(e) => {
                      setMessage(e.target.value);
                      if (error) setError(null);
                    }}
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "guestbook-error" : undefined}
                    placeholder="Say hello or share a quick note..."
                    className="w-full p-4 rounded-xl bg-paper border-[1.5px] border-border-strong/50 focus:border-accent-primary focus:bg-surface text-sm text-foreground placeholder:text-text-muted/70 outline-none transition-colors resize-y"
                  />
                </div>

                {error && (
                  <p
                    id="guestbook-error"
                    role="alert"
                    className="flex items-center gap-2 text-xs font-semibold text-accent-secondary"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{error}</span>
                  </p>
                )}

                {submittedNotice && (
                  <p
                    role="status"
                    className="flex items-center gap-2 text-xs font-bold text-emerald-800"
                  >
                    <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>Your note has been pinned to the wall.</span>
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full min-h-[46px] rounded-full bg-foreground text-surface border-[1.5px] border-foreground font-mono text-xs font-bold uppercase tracking-[0.04em] hover:bg-accent-primary hover:border-accent-primary transition-colors active:scale-[0.99]"
                >
                  Post Signature
                </button>
              </form>
            </div>
          </FadeUp>

          {/* Sticky-Note Entries Feed */}
          <div className="lg:col-span-7 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b-[1.5px] border-border-subtle">
              <span className="font-hand text-2xl text-accent-primary">
                recent sticky notes
              </span>
              <span className="font-mono text-xs font-bold text-foreground">
                {entries.length} {entries.length === 1 ? "note" : "notes"}
              </span>
            </div>

            <div className="space-y-5">
              {entries.map((entry, idx) => (
                <article
                  key={entry.id}
                  className={`relative p-6 pt-8 rounded-2xl border-[1.5px] border-foreground sticker-shadow ${noteTints[idx % noteTints.length]}`}
                  style={{ transform: `rotate(${idx % 2 === 0 ? -0.6 : 0.6}deg)` }}
                >
                  <WashiTape
                    tone={idx % 2 === 0 ? "mint" : "blush"}
                    rotate={idx % 2 === 0 ? -4 : 4}
                    className="absolute -top-2.5 left-8"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                    <div>
                      <h3 className="font-sans text-base font-extrabold text-foreground">
                        {entry.author}
                      </h3>
                      {entry.role && (
                        <span className="block font-mono text-xs font-bold text-accent-primary">
                          {entry.role}
                        </span>
                      )}
                    </div>
                    <time className="font-mono text-xs font-semibold text-text-muted">
                      {entry.date}
                    </time>
                  </div>
                  <p className="font-hand text-2xl text-foreground leading-snug">
                    {entry.message}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
