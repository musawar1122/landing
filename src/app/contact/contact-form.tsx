"use client";

import Link from "next/link";
import { useState } from "react";
import { SiteFooter } from "@/components/site/site-footer";

type Status = "idle" | "submitting" | "success" | "error";

export default function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    // Basic validation
    const newErrors: Record<string, string> = {};
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const message = String(formData.get("message") || "").trim();

    if (!name || name.length < 2) {
      newErrors.name = "Please enter your name (at least 2 characters).";
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!message || message.length < 10) {
      newErrors.message = "Please enter a message (at least 10 characters).";
    }
    if (!formData.get("consent")) {
      newErrors.consent = "Please accept the privacy notice to continue.";
    }

    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    setStatus("submitting");
    // Simulate async submission (no backend endpoint in this scaffold).
    // In production this would POST to /api/contact.
    await new Promise((r) => setTimeout(r, 800));
    setStatus("success");
    form.reset();
  };

  return (
    <div className="flex min-h-screen flex-col bg-gradient-to-b from-slate-950 via-indigo-950 to-purple-950 text-white">
      {/* Subtle aurora background overlay */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 20% 20%, rgba(56,189,248,0.25), transparent 40%), radial-gradient(circle at 80% 80%, rgba(236,72,153,0.25), transparent 40%)",
        }}
      />

      <main
        id="main-content"
        className="relative z-10 mx-auto w-full max-w-5xl flex-1 px-6 py-16 sm:px-8 sm:py-20"
      >
        {/* Header */}
        <header className="mb-12 text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Contact Us
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-white/70 sm:text-lg">
            Questions, feedback, or partnership ideas? We&apos;d love to hear from you.
            Fill out the form below and we&apos;ll get back to you within 1–2 business days.
          </p>
          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-sky-400 to-transparent" />
        </header>

        <div className="grid gap-8 md:grid-cols-5">
          {/* Contact info column */}
          <aside className="md:col-span-2">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:p-8">
              <h2 className="mb-6 text-sm font-semibold uppercase tracking-[0.18em] text-white/80">
                Get in Touch
              </h2>

              <div className="space-y-6">
                <div>
                  <h3 className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                    Email
                  </h3>
                  <a
                    href="mailto:hello@hubvideo.online"
                    className="text-sm text-sky-300 transition-colors hover:text-sky-200 sm:text-base"
                  >
                    hello@hubvideo.online
                  </a>
                  <p className="mt-1 text-xs text-white/50">
                    For general inquiries and support.
                  </p>
                </div>

                <div>
                  <h3 className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                    Privacy
                  </h3>
                  <a
                    href="mailto:privacy@hubvideo.online"
                    className="text-sm text-sky-300 transition-colors hover:text-sky-200 sm:text-base"
                  >
                    privacy@hubvideo.online
                  </a>
                  <p className="mt-1 text-xs text-white/50">
                    For data and privacy requests.
                  </p>
                </div>

                <div>
                  <h3 className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                    Legal
                  </h3>
                  <a
                    href="mailto:legal@hubvideo.online"
                    className="text-sm text-sky-300 transition-colors hover:text-sky-200 sm:text-base"
                  >
                    legal@hubvideo.online
                  </a>
                  <p className="mt-1 text-xs text-white/50">
                    For legal notices and DMCA.
                  </p>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <h3 className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                    Response Time
                  </h3>
                  <p className="text-sm text-white/75">
                    We aim to respond to all inquiries within{" "}
                    <strong className="font-semibold text-white">1–2 business days</strong>.
                    For urgent matters, please mark your email subject with
                    &quot;URGENT&quot;.
                  </p>
                </div>

                <div className="border-t border-white/10 pt-6">
                  <h3 className="mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-white/50">
                    Business Hours
                  </h3>
                  <p className="text-sm text-white/75">
                    Monday – Friday, 9:00 AM – 6:00 PM (UTC).
                  </p>
                </div>
              </div>
            </div>
          </aside>

          {/* Form column */}
          <div className="md:col-span-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-md sm:p-8">
              <h2 className="mb-6 text-lg font-semibold">Send a Message</h2>

              {status === "success" && (
                <div
                  role="status"
                  className="mb-6 rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-4 text-sm text-emerald-200"
                >
                  Thank you! Your message has been received. We&apos;ll respond
                  within 1–2 business days.
                </div>
              )}

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-white/80"
                  >
                    Name <span className="text-red-400" aria-hidden>*</span>
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    aria-required="true"
                    aria-invalid={!!errors.name}
                    aria-describedby={errors.name ? "name-error" : undefined}
                    className="w-full rounded-lg border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder-white/40 transition-colors focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/40 sm:text-base"
                    placeholder="Your full name"
                  />
                  {errors.name && (
                    <p
                      id="name-error"
                      role="alert"
                      className="mt-2 text-xs text-red-300"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-white/80"
                  >
                    Email <span className="text-red-400" aria-hidden>*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    aria-required="true"
                    aria-invalid={!!errors.email}
                    aria-describedby={errors.email ? "email-error" : undefined}
                    className="w-full rounded-lg border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder-white/40 transition-colors focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/40 sm:text-base"
                    placeholder="you@example.com"
                  />
                  {errors.email && (
                    <p
                      id="email-error"
                      role="alert"
                      className="mt-2 text-xs text-red-300"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="mb-2 block text-sm font-medium text-white/80"
                  >
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    autoComplete="off"
                    className="w-full rounded-lg border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder-white/40 transition-colors focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/40 sm:text-base"
                    placeholder="What's this about?"
                  />
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-medium text-white/80"
                  >
                    Message <span className="text-red-400" aria-hidden>*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    aria-required="true"
                    aria-invalid={!!errors.message}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className="w-full resize-y rounded-lg border border-white/15 bg-black/40 px-4 py-3 text-sm text-white placeholder-white/40 transition-colors focus:border-sky-400 focus:outline-none focus:ring-2 focus:ring-sky-400/40 sm:text-base"
                    placeholder="Tell us more about your inquiry..."
                  />
                  {errors.message && (
                    <p
                      id="message-error"
                      role="alert"
                      className="mt-2 text-xs text-red-300"
                    >
                      {errors.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="flex items-start gap-3 text-sm text-white/70">
                    <input
                      type="checkbox"
                      name="consent"
                      required
                      aria-required="true"
                      aria-invalid={!!errors.consent}
                      className="mt-1 h-4 w-4 rounded border-white/30 bg-black/40 text-sky-500 focus:ring-2 focus:ring-sky-400/40"
                    />
                    <span>
                      I agree that my submitted information will be processed
                      in accordance with the{" "}
                      <Link
                        href="/privacy"
                        className="text-sky-300 underline hover:text-sky-200"
                      >
                        Privacy Policy
                      </Link>
                      . My data will be used solely to respond to this inquiry
                      and will not be shared with third parties.
                    </span>
                  </label>
                  {errors.consent && (
                    <p
                      role="alert"
                      className="mt-2 text-xs text-red-300"
                    >
                      {errors.consent}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full rounded-full border border-white/20 bg-white/10 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-md transition-all hover:border-white/40 hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "submitting" ? "Sending…" : "Send Message"}
                </button>

                <p className="text-center text-xs text-white/50">
                  By submitting this form, you consent to our processing of
                  your data as described in our Privacy Policy. We typically
                  respond within 1–2 business days.
                </p>
              </form>
            </div>
          </div>
        </div>

        {/* Back to home */}
        <div className="mt-16 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold uppercase tracking-[0.18em] backdrop-blur-md transition-all hover:border-white/40 hover:bg-white/10"
          >
            ← Back to Home
          </Link>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
