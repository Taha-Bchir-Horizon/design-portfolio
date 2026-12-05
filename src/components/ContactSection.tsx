"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Check, ExternalLink, Loader2 } from "lucide-react";
import { siteConfig } from "@/data/portfolio";
import { HiBadge } from "./HiBadge";

export function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mailtoFallback, setMailtoFallback] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    service: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMailtoFallback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data?.error || "Something went wrong. Please try again.");
        setLoading(false);
        return;
      }

      if (data?.mailto) {
        setMailtoFallback(data.mailto);
      }
      setSubmitted(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      id="contact"
      className="mx-auto max-w-[1200px] px-6 py-24 md:px-10 lg:py-32"
    >
      <div className="grid items-center gap-12 lg:grid-cols-[440px_1fr] lg:gap-16">
        {/* Left Portrait + Hi Badge */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="relative mx-auto w-full max-w-[380px] lg:max-w-none"
        >
          <div className="aspect-[340/440] overflow-hidden rounded-[20px] bg-[var(--surface)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={siteConfig.portraitImage}
              alt={siteConfig.fullName}
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className="absolute -bottom-5 -left-5">
            <HiBadge />
          </div>
        </motion.div>

        {/* Right Form */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.08 }}
          className="w-full max-w-[560px]"
        >
          <h2 className="type-h2 text-[var(--fg)]">LET&apos;S WORK TOGETHER</h2>
          <p className="type-body mt-3 text-[var(--muted)]">
            Have a print, branding, or digital design project in mind? Send a
            message or reach out directly at{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="text-[var(--accent)] underline underline-offset-4"
            >
              {siteConfig.email}
            </a>
            .
          </p>

          {submitted ? (
            <div className="mt-8 rounded-[20px] border border-[var(--accent)] bg-[var(--surface)] p-8 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--fg-inverted)]">
                <Check className="h-6 w-6" />
              </div>
              <h3 className="type-h3 mt-4 text-[var(--fg)]">
                THANK YOU, {form.name || "FRIEND"}!
              </h3>
              <p className="type-body mt-2 text-[var(--muted)]">
                Your inquiry has been recorded.
                {mailtoFallback
                  ? " You can also send it directly from your email client below:"
                  : " I'll reach out shortly."}
              </p>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {mailtoFallback && (
                  <a
                    href={mailtoFallback}
                    className="font-antonio inline-flex items-center gap-2 rounded-[99px] bg-[var(--accent)] px-7 py-2.5 text-lg uppercase text-[var(--fg-inverted)] transition-opacity hover:opacity-90"
                  >
                    <span>OPEN EMAIL APP</span>
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setMailtoFallback("");
                    setForm({ name: "", email: "", service: "", message: "" });
                  }}
                  className="font-antonio rounded-[99px] border border-[var(--accent)] px-7 py-2.5 text-lg uppercase text-[var(--accent)] transition-colors hover:bg-[var(--accent)] hover:text-[var(--fg-inverted)]"
                >
                  SEND ANOTHER
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-normal text-[var(--accent)]">
                    Name
                  </label>
                  <input
                    required
                    type="text"
                    placeholder="John Smith"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="h-[50px] w-full rounded-[99px] border border-transparent bg-[var(--surface)] px-5 text-[16px] font-light text-[var(--fg)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-normal text-[var(--accent)]">
                    Email
                  </label>
                  <input
                    required
                    type="email"
                    placeholder="johnsmith@gmail.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="h-[50px] w-full rounded-[99px] border border-transparent bg-[var(--surface)] px-5 text-[16px] font-light text-[var(--fg)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-normal text-[var(--accent)]">
                  Service Needed ?
                </label>
                <select
                  required
                  value={form.service}
                  onChange={(e) => setForm({ ...form, service: e.target.value })}
                  className="h-[50px] w-full rounded-[99px] border border-transparent bg-[var(--surface)] px-5 text-[16px] font-light text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none"
                >
                  <option value="" disabled>
                    Select...
                  </option>
                  <option value="Print & Prépresse">Print &amp; Prépresse</option>
                  <option value="Identité Visuelle & Branding">
                    Identité Visuelle &amp; Branding
                  </option>
                  <option value="Événementiel & Associatif">
                    Événementiel &amp; Associatif
                  </option>
                  <option value="Mise en page & Édition">
                    Mise en page &amp; Édition
                  </option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-normal text-[var(--accent)]">
                  What Can I Help You...
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell me about your project, goals, and timeline..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full rounded-[20px] border border-transparent bg-[var(--surface)] p-5 text-[16px] font-light text-[var(--fg)] placeholder:text-[var(--muted)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              {error && (
                <p className="text-sm text-[var(--error)]">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading}
                className="font-antonio inline-flex h-[54px] w-full items-center justify-center gap-2 rounded-[99px] border border-[var(--accent)] bg-transparent px-10 text-[24px] font-normal uppercase text-[var(--accent)] transition-colors duration-250 hover:bg-[var(--accent)] hover:text-[var(--fg-inverted)] disabled:opacity-60 sm:w-auto"
              >
                {loading && <Loader2 className="h-5 w-5 animate-spin" />}
                <span>{loading ? "SENDING..." : "SUBMIT"}</span>
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
