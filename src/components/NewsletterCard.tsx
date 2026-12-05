"use client";

import { useState } from "react";
import { Check, Loader2 } from "lucide-react";

export function NewsletterCard() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Subscription failed.");
        setLoading(false);
        return;
      }
      setSubscribed(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mt-20 rounded-[20px] bg-[var(--accent)] p-8 text-[var(--fg-inverted)] sm:p-12">
      <div className="grid items-center gap-8 lg:grid-cols-2">
        <div>
          <h2 className="type-h2">LIKE WHAT YOU SEE? THERE&apos;S MORE.</h2>
          <p className="type-body mt-3 opacity-85">
            Get fresh design insights, UI breakdowns, and print tips delivered
            straight to your inbox.
          </p>
        </div>

        <div>
          {subscribed ? (
            <div className="flex items-center gap-3 rounded-[99px] bg-[var(--fg-inverted)] px-6 py-4 text-sm font-medium text-[var(--accent)]">
              <Check className="h-5 w-5" />
              <span>Thanks for subscribing! Welcome aboard.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-2">
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="h-[52px] flex-1 rounded-[99px] bg-[#333333] px-6 text-[16px] font-light text-white placeholder:text-white/60 focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading}
                  className="font-antonio inline-flex h-[52px] shrink-0 items-center justify-center gap-2 rounded-[99px] bg-white px-8 text-[22px] uppercase text-[#303030] transition-opacity hover:opacity-90 disabled:opacity-60"
                >
                  {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                  <span>{loading ? "SENDING..." : "SUBSCRIBE"}</span>
                </button>
              </div>
              {error && <p className="text-xs font-medium text-[#ff2244]">{error}</p>}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
