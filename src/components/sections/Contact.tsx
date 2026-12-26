"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  Briefcase,
  Camera,
  Check,
  Copy,
  AlertCircle,
  Send,
  Terminal,
} from "lucide-react";
import { FadeUp } from "@/components/ui/FadeUp";
import { SmileyWiggle, StickerPop } from "@/components/ui/MotionPrimitives";
import { SmileyBadge } from "@/components/ui/PaperAccents";

const trustedBadges = [
  { name: "NINETY5", bg: "bg-sticker-cream" },
  { name: "VELOCE", bg: "bg-sticker-blush/80" },
  { name: "RYTECH", bg: "bg-sticker-sky/80" },
  { name: "COGNIFYZ", bg: "bg-sticker-mint/80" },
  { name: "AOSP", bg: "bg-mat-yellow/75" },
  { name: "OPEN SOURCE", bg: "bg-sticker-lavender/80" },
];

const scopeOptions = [
  "AOSP / Kernel",
  "Web & Next.js",
  "UI/UX Design",
  "Performance Audit",
];

const socials = [
  { name: "GitHub", handle: "@rayyan-x95", icon: Terminal, url: "https://github.com/rayyan-x95", bg: "bg-mat-yellow" },
  { name: "LinkedIn", handle: "in/mohrayyan", icon: Briefcase, url: "https://www.linkedin.com/in/mohrayyan/", bg: "bg-sticker-sky" },
  { name: "Instagram", handle: "@rayyan.x95", icon: Camera, url: "https://www.instagram.com/rayyan.x95", bg: "bg-sticker-blush" },
  { name: "Telegram", handle: "@rayyan_x95", icon: Send, url: "https://t.me/rayyan_x95", bg: "bg-sticker-mint" },
];

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [selectedScope, setSelectedScope] = useState<string>("Web & Next.js");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const successRef = useRef<HTMLDivElement>(null);

  // Move focus to the success panel so screen-reader and keyboard users hear it.
  useEffect(() => {
    if (isSuccess) successRef.current?.focus();
  }, [isSuccess]);

  const validateField = (name: string, value: string) => {
    let error = "";
    if (!value.trim()) {
      error =
        name === "name"
          ? "Add your name so I know who to reply to."
          : name === "email"
          ? "Enter your email address for the reply."
          : "Describe your project scope or question.";
    } else if (name === "email" && !/^\S+@\S+\.\S+$/.test(value)) {
      error = "Enter a valid email address (for example, you@company.com).";
    } else if (name === "message" && value.trim().length < 20) {
      error = "Add a little more detail (at least 20 characters) so the reply is useful.";
    }
    setErrors((prev) => ({ ...prev, [name]: error }));
    return error;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (submitError) setSubmitError(null);
    if (touched[name]) {
      validateField(name, value);
    }
  };

  const handleBlur = (
    e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    validateField(name, value);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("rayyan@ninety5.in");
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      window.location.href = "mailto:rayyan@ninety5.in";
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError(null);

    const newErrors: Record<string, string> = {};
    const nameErr = validateField("name", formState.name);
    const emailErr = validateField("email", formState.email);
    const msgErr = validateField("message", formState.message);
    if (nameErr) newErrors.name = nameErr;
    if (emailErr) newErrors.email = emailErr;
    if (msgErr) newErrors.message = msgErr;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setTouched({ name: true, email: true, message: true });
      const firstErrorField = Object.keys(newErrors)[0];
      document.getElementById(`contact-${firstErrorField}`)?.focus();
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("https://formspree.io/f/xeagddgo", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          ...formState,
          scope: selectedScope,
        }),
      });

      if (!response.ok) {
        setSubmitError(
          "Could not deliver your message right now. Email rayyan@ninety5.in directly or try again."
        );
        return;
      }

      setIsSuccess(true);
      setFormState({ name: "", email: "", message: "" });
      setErrors({});
      setTouched({});
    } catch {
      setSubmitError(
        "Network error while sending. Check your connection or email rayyan@ninety5.in directly."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-12 md:py-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {/* Compact Trusted By Strip */}
        <FadeUp>
          <div className="flex flex-wrap items-center justify-center gap-3 mb-10 pb-8 border-b-[1.5px] border-border-subtle">
            <span className="font-hand text-2xl text-text-secondary mr-2">
              trusted by
            </span>
            {trustedBadges.map((item, idx) => (
              <StickerPop
                key={item.name}
                delay={idx * 0.04}
                rotate={idx % 2 === 0 ? -1.5 : 1.5}
                hoverRotate={idx % 2 === 0 ? 1.5 : -1.5}
              >
                <span
                  className={`inline-block px-3.5 py-1.5 ${item.bg} border border-foreground/30 font-mono text-[11px] font-extrabold tracking-[0.06em] text-foreground`}
                >
                  {item.name}
                </span>
              </StickerPop>
            ))}
          </div>
        </FadeUp>

        {/* Compact Centered Smiley + Pixel LET'S TALK */}
        <FadeUp>
          <div className="flex flex-col items-center text-center mb-9">
            <div className="flex items-center gap-3.5 mb-1.5">
              <SmileyWiggle>
                <SmileyBadge className="w-12 h-12 sm:w-14 sm:h-14" />
              </SmileyWiggle>
              <h2 className="font-pixel-display text-fluid-title font-bold uppercase tracking-tight text-foreground leading-none">
                Let&apos;s Talk
              </h2>
            </div>
            <p className="font-hand text-xl sm:text-2xl text-text-secondary max-w-[46ch] leading-snug">
              Got a project, a hard problem, or just want to say hi? Send it over — I read every message.
            </p>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* LEFT: Project Inquiry Form */}
          <div className="lg:col-span-7 flex flex-col">
            <FadeUp delay={0.06} className="h-full">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleSubmit}
                    className="h-full flex flex-col justify-between space-y-4 bg-surface border-2 border-foreground p-5 sm:p-7 shadow-[5px_5px_0_rgba(23,25,30,0.16)]"
                    noValidate
                  >
                    <div>
                      <span className="block font-mono text-xs font-bold uppercase tracking-[0.04em] text-text-muted mb-3">
                        Focus Area
                      </span>
                      <div className="flex flex-wrap gap-2" role="group" aria-label="Select project focus area">
                        {scopeOptions.map((scope) => {
                          const active = selectedScope === scope;
                          return (
                            <button
                              key={scope}
                              type="button"
                              aria-pressed={active}
                              onClick={() => setSelectedScope(scope)}
                              className={`relative isolate min-h-[38px] px-4 font-mono text-xs font-bold border-[1.5px] transition-colors ${
                                active
                                  ? "text-foreground border-foreground"
                                  : "bg-paper text-text-secondary border-border-subtle hover:border-foreground hover:text-foreground"
                              }`}
                            >
                              {active && (
                                <motion.span
                                  layoutId="scope-active-chip"
                                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                                  className="absolute inset-0 bg-mat-yellow sticker-shadow -z-10"
                                />
                              )}
                              {scope}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-xs font-bold uppercase tracking-[0.04em] text-foreground"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          required
                          maxLength={80}
                          type="text"
                          name="name"
                          autoComplete="name"
                          placeholder="Your name"
                          value={formState.name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(errors.name && touched.name)}
                          aria-describedby={errors.name && touched.name ? "name-error" : undefined}
                          className="w-full min-h-[48px] px-4 bg-paper border-[1.5px] border-foreground/45 focus:border-folder-blue focus:bg-surface text-foreground placeholder:text-text-muted/70 text-sm md:text-base outline-none transition-colors"
                        />
                        {errors.name && touched.name && (
                          <p id="name-error" role="alert" className="flex items-center gap-1.5 text-xs font-semibold text-accent-secondary">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div className="space-y-1.5">
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-xs font-bold uppercase tracking-[0.04em] text-foreground"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          required
                          maxLength={140}
                          type="email"
                          name="email"
                          autoComplete="email"
                          placeholder="you@domain.com"
                          value={formState.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(errors.email && touched.email)}
                          aria-describedby={errors.email && touched.email ? "email-error" : undefined}
                          className="w-full min-h-[48px] px-4 bg-paper border-[1.5px] border-foreground/45 focus:border-folder-blue focus:bg-surface text-foreground placeholder:text-text-muted/70 text-sm md:text-base outline-none transition-colors"
                        />
                        {errors.email && touched.email && (
                          <p id="email-error" role="alert" className="flex items-center gap-1.5 text-xs font-semibold text-accent-secondary">
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-xs font-bold uppercase tracking-[0.04em] text-foreground"
                      >
                        Project Brief
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        maxLength={2000}
                        name="message"
                        rows={4}
                        placeholder="Outline what you're building, target timeline, and key requirements..."
                        value={formState.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.message && touched.message)}
                        aria-describedby={errors.message && touched.message ? "message-error" : undefined}
                        className="w-full p-4 bg-paper border-[1.5px] border-foreground/45 focus:border-folder-blue focus:bg-surface text-foreground placeholder:text-text-muted/70 text-sm md:text-base outline-none transition-colors resize-y"
                      />
                      {errors.message && touched.message && (
                        <p id="message-error" role="alert" className="flex items-center gap-1.5 text-xs font-semibold text-accent-secondary">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    {submitError && (
                      <div role="alert" className="p-4 bg-sticker-blush/50 border-[1.5px] border-accent-secondary text-sm text-foreground flex items-start gap-3">
                        <AlertCircle className="w-4 h-4 text-accent-secondary shrink-0 mt-0.5" aria-hidden="true" />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full min-h-[52px] bg-folder-ink hover:bg-folder-blue text-white border-2 border-foreground font-mono text-xs font-bold uppercase tracking-[0.06em] flex items-center justify-center gap-2 transition-colors duration-150 active:scale-[0.99] disabled:opacity-50"
                    >
                      <span>{isSubmitting ? "Sending Inquiry…" : "Send Message"}</span>
                      {!isSubmitting && <ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="contact-success"
                    ref={successRef}
                    tabIndex={-1}
                    role="status"
                    aria-live="polite"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 sm:p-12 bg-sticker-mint/45 border-2 border-foreground text-center space-y-5 shadow-[6px_6px_0_rgba(23,25,30,0.16)]"
                  >
                    <div className="w-14 h-14 rounded-full bg-sticker-mint border-2 border-foreground text-foreground flex items-center justify-center mx-auto">
                      <Check className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-sans text-2xl sm:text-3xl font-extrabold text-foreground">
                        Message received!
                      </h3>
                      <p className="text-sm sm:text-base text-text-secondary max-w-md mx-auto">
                        Thanks for reaching out. I&apos;ve got your note about{" "}
                        <span className="text-foreground font-bold">{selectedScope}</span> and will reply within 24 hours.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsSuccess(false)}
                      className="inline-flex min-h-[44px] items-center px-6 border-[1.5px] border-foreground bg-surface font-mono text-xs font-bold uppercase tracking-[0.04em] text-foreground hover:bg-mat-yellow transition-colors"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </FadeUp>
          </div>

          {/* RIGHT: Direct Info, Compact Social Stamps & Illustrated Chennai Map */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <FadeUp delay={0.1}>
              <div className="bg-surface border-[1.5px] border-foreground p-5 space-y-3 sticker-shadow">
                <div className="flex items-center justify-between pb-2.5 border-b border-border-subtle">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.04em] text-text-muted">
                    Direct Channels
                  </span>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-sticker-mint border border-foreground font-mono text-[10px] font-bold text-foreground">
                    IST (UTC +5:30)
                  </span>
                </div>

                <dl className="space-y-2.5">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="font-mono text-xs font-semibold text-text-muted">Email</dt>
                    <dd className="flex items-center gap-2">
                      <a href="mailto:rayyan@ninety5.in" className="font-mono text-sm font-bold text-foreground hover:text-folder-blue transition-colors">
                        rayyan@ninety5.in
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex w-8 h-8 items-center justify-center border-[1.5px] border-foreground bg-paper text-foreground hover:bg-mat-yellow transition-colors"
                      >
                        {copiedEmail ? <Check className="w-3.5 h-3.5 text-folder-blue" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                      </button>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <dt className="font-mono text-xs font-semibold text-text-muted">Phone</dt>
                    <dd>
                      <a href="tel:+916369612671" className="font-mono text-sm font-bold text-foreground hover:text-folder-blue transition-colors">
                        +91 63696 12671
                      </a>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <dt className="font-mono text-xs font-semibold text-text-muted">Location</dt>
                    <dd className="font-mono text-sm font-semibold text-text-secondary">
                      Chennai, Tamil Nadu, IN
                    </dd>
                  </div>
                </dl>
              </div>
            </FadeUp>

            <FadeUp delay={0.14}>
              <div className="grid grid-cols-2 gap-2.5">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="me noopener noreferrer"
                      aria-label={`Visit ${social.name} profile (${social.handle})`}
                      className="group px-3.5 py-3 bg-surface border-[1.5px] border-foreground hover:-translate-y-0.5 transition-transform flex items-center justify-between gap-2 sticker-shadow"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className={`w-8 h-8 ${social.bg} border-[1.5px] border-foreground flex items-center justify-center text-foreground shrink-0`}>
                          <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <span className="block font-sans text-sm font-extrabold text-foreground leading-tight truncate">
                            {social.name}
                          </span>
                          <span className="block font-mono text-[10px] text-text-muted truncate">
                            {social.handle}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-text-muted group-hover:text-foreground transition-colors shrink-0" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </FadeUp>

            <FadeUp delay={0.18} className="mt-auto">
              <a
                href="https://maps.google.com/?q=Chennai,+India"
                target="_blank"
                rel="noopener noreferrer"
                className="group block relative overflow-hidden border-[1.5px] border-foreground h-36 bg-paper sticker-shadow"
              >
                <Image
                  src="/chennai-map-light.jpg"
                  alt="Illustrated map of Chennai coastline, Bay of Bengal, India"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold text-foreground bg-surface/95 px-3 py-1 border-[1.5px] border-foreground">
                    Chennai, IN · 13.08°N
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-foreground bg-mat-yellow px-3 py-1 border-[1.5px] border-foreground">
                    Open Map <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </a>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
