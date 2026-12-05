"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<"default" | "arrow">("default");

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const springX = useSpring(mouseX, { stiffness: 420, damping: 34, mass: 0.4 });
  const springY = useSpring(mouseY, { stiffness: 420, damping: 34, mass: 0.4 });

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    if (isTouch) return;

    const handleMove = (e: MouseEvent) => {
      if (!visible) setVisible(true);
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);

      const target = e.target as HTMLElement | null;
      const cursorTarget = target?.closest("[data-cursor]");
      if (cursorTarget?.getAttribute("data-cursor") === "arrow") {
        setMode("arrow");
      } else {
        setMode("default");
      }
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener("mousemove", handleMove);
    document.addEventListener("mouseleave", handleLeave);
    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, [mouseX, mouseY, visible]);

  if (!visible) return null;

  const isArrow = mode === "arrow";

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
        translateX: "-50%",
        translateY: "-50%",
      }}
      animate={{
        width: isArrow ? 64 : 12,
        height: isArrow ? 64 : 12,
      }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none fixed left-0 top-0 z-[100] hidden items-center justify-center rounded-full bg-[var(--accent)] text-[var(--fg-inverted)] md:flex"
    >
      {isArrow && <ArrowUpRight className="h-6 w-6 stroke-[2]" />}
    </motion.div>
  );
}
