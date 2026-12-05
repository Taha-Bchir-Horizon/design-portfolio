"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Hand } from "lucide-react";

export function HiBadge({ className = "" }: { className?: string }) {
  const [showHand, setShowHand] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setShowHand((prev) => !prev);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <div
      className={`flex h-20 w-20 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--fg-inverted)] ${className}`}
    >
      <AnimatePresence mode="wait" initial={false}>
        {showHand ? (
          <motion.div
            key="hand"
            initial={{ opacity: 0, rotate: -20, scale: 0.7 }}
            animate={{ opacity: 1, rotate: [0, 18, -12, 16, 0], scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.45 }}
          >
            <Hand className="h-8 w-8 stroke-[2.2]" />
          </motion.div>
        ) : (
          <motion.span
            key="hi"
            initial={{ opacity: 0, scale: 0.75 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.75 }}
            transition={{ duration: 0.3 }}
            className="font-antonio text-3xl font-bold tracking-tight"
          >
            Hi
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
