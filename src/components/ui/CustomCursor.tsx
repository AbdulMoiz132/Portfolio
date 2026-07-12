"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const QUERIES = ["(pointer: fine)", "(prefers-reduced-motion: reduce)"];

function subscribe(callback: () => void) {
  const lists = QUERIES.map((q) => window.matchMedia(q));
  lists.forEach((l) => l.addEventListener("change", callback));
  return () => lists.forEach((l) => l.removeEventListener("change", callback));
}

function getSnapshot() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Trailing ring cursor. The native cursor stays visible; the ring lags behind
 * with a spring and grows/fills when hovering interactive elements.
 * Rendered only on devices with a fine pointer.
 */
export function CustomCursor() {
  const enabled = useSyncExternalStore(subscribe, getSnapshot, () => false);
  const [hovering, setHovering] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 350, damping: 30, mass: 0.6 });
  const springY = useSpring(y, { stiffness: 350, damping: 30, mass: 0.6 });

  useEffect(() => {
    if (!enabled) return;

    const move = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    const over = (e: MouseEvent) => {
      const target = e.target as Element | null;
      setHovering(!!target?.closest("a, button, [data-cursor-hover]"));
    };

    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("mouseover", over, { passive: true });
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mouseover", over);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 z-[95] hidden md:block"
    >
      <motion.div
        animate={{
          scale: hovering ? 2.2 : 1,
          opacity: hovering ? 0.9 : 0.6,
          backgroundColor: hovering ? "rgba(240, 169, 60, 0.12)" : "rgba(240, 169, 60, 0)",
        }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
        className="-ml-4 -mt-4 h-8 w-8 rounded-full border border-accent"
      />
    </motion.div>
  );
}
