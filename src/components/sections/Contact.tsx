"use client";

import { useState } from "react";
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

const scopeOptions = [
  "AOSP / Kernel",
  "Web & Next.js",
  "UI/UX Design",
  "Performance Audit",
];

const socials = [
  { name: "GitHub", handle: "@rayyan-x95", icon: Terminal, url: "https://github.com/rayyan-x95" },
  { name: "LinkedIn", handle: "in/mohrayyan", icon: Briefcase, url: "https://www.linkedin.com/in/mohrayyan/" },
  { name: "Instagram", handle: "@rayyan.x95", icon: Camera, url: "https://www.instagram.com/rayyan.x95" },
  { name: "Telegram", handle: "@rayyan_x95", icon: Send, url: "https://t.me/rayyan_x95" },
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
    <section
      id="contact"
      className="py-20 md:py-28 border-t border-border-subtle bg-grid-architectural"
    >
      <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT: Project Inquiry Form */}
          <div className="lg:col-span-7">
            <FadeUp>
              <div className="mb-10">
                <span className="block font-mono text-xs tracking-[0.04em] text-accent-primary mb-3">
                  06 // Initiate Contact
                </span>
                <h2 className="font-heading text-fluid-title font-medium tracking-tight text-foreground mb-4">
                  Ready to build
                </h2>
                <p className="text-base md:text-lg text-text-secondary leading-relaxed max-w-[50ch]">
                  Share your project goals, timeline, and engineering constraints. I respond personally within 24 hours.
                </p>
              </div>

              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.form
                    key="contact-form"
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.2 }}
                    onSubmit={handleSubmit}
                    className="space-y-6 rounded-2xl bg-surface border border-border-subtle p-6 sm:p-8"
                    noValidate
                  >
                    {/* Scope Chips */}
                    <div>
                      <span className="block font-mono text-xs tracking-[0.04em] text-text-muted mb-3">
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
                              className={`min-h-[40px] px-4 rounded-lg font-mono text-xs tracking-[0.04em] border transition-colors ${
                                active
                                  ? "bg-accent-primary text-[#09090B] border-accent-primary font-semibold"
                                  : "bg-inset text-text-secondary border-border-subtle hover:border-border-strong hover:text-foreground"
                              }`}
                            >
                              {scope}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div className="space-y-2">
                        <label
                          htmlFor="contact-name"
                          className="block font-mono text-xs tracking-[0.04em] text-text-secondary"
                        >
                          Full Name
                        </label>
                        <input
                          id="contact-name"
                          required
                          type="text"
                          name="name"
                          autoComplete="name"
                          placeholder="Your name"
                          value={formState.name}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(errors.name && touched.name)}
                          aria-describedby={errors.name && touched.name ? "name-error" : undefined}
                          className="w-full min-h-[48px] px-4 rounded-xl bg-inset border border-border-subtle focus:border-accent-primary text-foreground placeholder:text-text-muted/60 text-sm md:text-base outline-none transition-colors"
                        />
                        {errors.name && touched.name && (
                          <p
                            id="name-error"
                            role="alert"
                            className="flex items-center gap-1.5 text-xs text-accent-secondary"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.name}</span>
                          </p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <label
                          htmlFor="contact-email"
                          className="block font-mono text-xs tracking-[0.04em] text-text-secondary"
                        >
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          required
                          type="email"
                          name="email"
                          autoComplete="email"
                          placeholder="you@domain.com"
                          value={formState.email}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          aria-invalid={Boolean(errors.email && touched.email)}
                          aria-describedby={errors.email && touched.email ? "email-error" : undefined}
                          className="w-full min-h-[48px] px-4 rounded-xl bg-inset border border-border-subtle focus:border-accent-primary text-foreground placeholder:text-text-muted/60 text-sm md:text-base outline-none transition-colors"
                        />
                        {errors.email && touched.email && (
                          <p
                            id="email-error"
                            role="alert"
                            className="flex items-center gap-1.5 text-xs text-accent-secondary"
                          >
                            <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                            <span>{errors.email}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label
                        htmlFor="contact-message"
                        className="block font-mono text-xs tracking-[0.04em] text-text-secondary"
                      >
                        Project Brief
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        name="message"
                        rows={4}
                        placeholder="Outline what you're building, target timeline, and key requirements..."
                        value={formState.message}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        aria-invalid={Boolean(errors.message && touched.message)}
                        aria-describedby={errors.message && touched.message ? "message-error" : undefined}
                        className="w-full p-4 rounded-xl bg-inset border border-border-subtle focus:border-accent-primary text-foreground placeholder:text-text-muted/60 text-sm md:text-base outline-none transition-colors resize-y"
                      />
                      {errors.message && touched.message && (
                        <p
                          id="message-error"
                          role="alert"
                          className="flex items-center gap-1.5 text-xs text-accent-secondary"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.message}</span>
                        </p>
                      )}
                    </div>

                    {submitError && (
                      <div
                        role="alert"
                        className="p-4 rounded-xl bg-accent-secondary/10 border border-accent-secondary/40 text-sm text-foreground flex items-start gap-3"
                      >
                        <AlertCircle
                          className="w-4 h-4 text-accent-secondary shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{submitError}</span>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full min-h-[54px] rounded-lg bg-accent-primary text-[#09090B] font-heading text-sm font-medium tracking-[0.04em] flex items-center justify-center gap-2.5 hover:bg-foreground transition-colors duration-150 active:scale-[0.99] disabled:opacity-50"
                    >
                      <span>{isSubmitting ? "Sending Inquiry…" : "Send Message"}</span>
                      {!isSubmitting && <ArrowUpRight className="w-4 h-4" aria-hidden="true" />}
                    </button>
                  </motion.form>
                ) : (
                  <motion.div
                    key="contact-success"
                    initial={{ opacity: 0, scale: 0.98 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="p-8 sm:p-12 rounded-2xl bg-surface border border-accent-primary/40 text-center space-y-6"
                  >
                    <div className="w-14 h-14 rounded-full bg-accent-primary text-[#09090B] flex items-center justify-center mx-auto">
                      <Check className="w-7 h-7" aria-hidden="true" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="font-heading text-2xl sm:text-3xl font-medium text-foreground">
                        Message received
                      </h3>
                      <p className="text-sm sm:text-base text-text-secondary max-w-md mx-auto">
                        Thanks for reaching out. I&apos;ve received your inquiry regarding{" "}
                        <span className="text-foreground font-medium">{selectedScope}</span> and will reply shortly.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setIsSuccess(false)}
                      className="inline-flex min-h-[44px] items-center px-6 rounded-lg border border-border-strong bg-inset font-mono text-xs tracking-[0.04em] text-foreground hover:border-accent-primary transition-colors"
                    >
                      Send another message
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </FadeUp>
          </div>

          {/* RIGHT: Telemetry, Verified Channels & Map */}
          <div className="lg:col-span-5 space-y-6">
            <FadeUp delay={0.1}>
              {/* Availability & Direct Info */}
              <div className="rounded-2xl bg-surface border border-border-subtle p-6 sm:p-7 space-y-5">
                <div className="flex items-center justify-between pb-4 border-b border-border-subtle">
                  <span className="font-mono text-xs tracking-[0.04em] text-text-muted">
                    Direct Channels
                  </span>
                  <span className="inline-flex items-center gap-2 font-mono text-xs text-accent-primary">
                    <span className="w-2 h-2 rounded-full bg-accent-secondary" aria-hidden="true" />
                    IST (UTC +5:30)
                  </span>
                </div>

                <dl className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <dt className="font-mono text-xs tracking-[0.04em] text-text-muted">
                      Email
                    </dt>
                    <dd className="flex items-center gap-2">
                      <a
                        href="mailto:rayyan@ninety5.in"
                        className="font-mono text-sm text-foreground hover:text-accent-primary transition-colors"
                      >
                        rayyan@ninety5.in
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        aria-label="Copy email address"
                        className="inline-flex w-8 h-8 items-center justify-center rounded-lg border border-border-subtle bg-inset text-text-muted hover:text-accent-primary hover:border-accent-primary transition-colors"
                      >
                        {copiedEmail ? (
                          <Check className="w-3.5 h-3.5 text-accent-primary" aria-hidden="true" />
                        ) : (
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                        )}
                      </button>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <dt className="font-mono text-xs tracking-[0.04em] text-text-muted">
                      Phone
                    </dt>
                    <dd>
                      <a
                        href="tel:+916369612671"
                        className="font-mono text-sm text-foreground hover:text-accent-primary transition-colors"
                      >
                        +91 63696 12671
                      </a>
                    </dd>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <dt className="font-mono text-xs tracking-[0.04em] text-text-muted">
                      Location
                    </dt>
                    <dd className="font-mono text-sm text-text-secondary">
                      Chennai, Tamil Nadu, IN
                    </dd>
                  </div>
                </dl>
              </div>
            </FadeUp>

            {/* Social Directory Grid */}
            <FadeUp delay={0.14}>
              <div className="grid grid-cols-2 gap-3">
                {socials.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="me noopener noreferrer"
                      aria-label={`Visit ${social.name} profile (${social.handle})`}
                      className="group p-5 rounded-2xl bg-surface border border-border-subtle hover:border-accent-primary/60 transition-colors flex flex-col justify-between gap-5"
                    >
                      <div className="flex items-center justify-between">
                        <div className="w-9 h-9 rounded-lg bg-inset border border-border-subtle flex items-center justify-center text-text-secondary group-hover:text-accent-primary group-hover:border-accent-primary/40 transition-colors">
                          <Icon className="w-4 h-4" aria-hidden="true" />
                        </div>
                        <ArrowUpRight
                          className="w-4 h-4 text-text-muted group-hover:text-foreground transition-colors"
                          aria-hidden="true"
                        />
                      </div>
                      <div>
                        <span className="block font-heading text-base font-medium text-foreground">
                          {social.name}
                        </span>
                        <span className="block font-mono text-xs text-text-muted mt-0.5">
                          {social.handle}
                        </span>
                      </div>
                    </a>
                  );
                })}
              </div>
            </FadeUp>

            {/* Location Map Card */}
            <FadeUp delay={0.18}>
              <a
                href="https://maps.google.com/?q=Chennai,+India"
                target="_blank"
                rel="noopener noreferrer"
                className="group block relative rounded-2xl overflow-hidden border border-border-subtle hover:border-accent-primary transition-colors h-40 bg-surface"
              >
                <Image
                  src="/map-placeholder.webp"
                  alt="Map showing Mohammed Rayyan M's location in Chennai, India"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover opacity-55 group-hover:opacity-75 transition-opacity duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <span className="font-mono text-xs text-foreground bg-surface/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border-strong">
                    Chennai, IN · 13.08°N
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-accent-primary bg-surface/90 backdrop-blur-sm px-3 py-1.5 rounded-lg border border-border-subtle">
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
