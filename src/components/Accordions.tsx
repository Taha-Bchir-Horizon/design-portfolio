"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import type { FaqItem, ServiceItem } from "@/data/portfolio";

export function ServicesAccordion({ items }: { items: ServiceItem[] }) {
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? "");

  return (
    <div className="w-full">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`border-b transition-colors duration-300 ${
              isOpen ? "border-[var(--accent)]" : "border-[var(--border)]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? "" : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between py-5 text-left"
            >
              <span
                className={`type-h3 transition-colors duration-300 ${
                  isOpen ? "text-[var(--accent)]" : "text-[var(--fg)]"
                }`}
              >
                {item.number} {item.title}
              </span>
              <ChevronDown
                className={`h-6 w-6 shrink-0 transition-all duration-300 ${
                  isOpen
                    ? "rotate-180 text-[var(--accent)]"
                    : "rotate-0 text-[var(--fg)]"
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <ul className="space-y-2 pb-6 pl-1">
                    {item.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="type-body flex items-start gap-2.5 text-[var(--muted)]"
                      >
                        <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openId, setOpenId] = useState<string>(items[0]?.id ?? "");

  return (
    <div className="w-full">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            className={`border-b transition-colors duration-300 ${
              isOpen ? "border-[var(--accent)]" : "border-[var(--border)]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenId(isOpen ? "" : item.id)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-4 py-5 text-left"
            >
              <span
                className={`type-h4 transition-colors duration-300 ${
                  isOpen ? "text-[var(--accent)]" : "text-[var(--fg)]"
                }`}
              >
                {item.number} {item.question}
              </span>
              <ChevronDown
                className={`h-5 w-5 shrink-0 transition-all duration-300 ${
                  isOpen
                    ? "rotate-180 text-[var(--accent)]"
                    : "rotate-0 text-[var(--fg)]"
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="type-body pb-6 text-[var(--muted)]">
                    {item.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
