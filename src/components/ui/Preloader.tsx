"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAME = "Abdul Moiz";

export function Preloader() {
  const [show, setShow] = useState(true);
  const [exitDuration, setExitDuration] = useState(0.7);

  useEffect(() => {
    const seen = sessionStorage.getItem("intro-seen");
    if (!seen) document.body.style.overflow = "hidden";
    const t = setTimeout(
      () => {
        sessionStorage.setItem("intro-seen", "1");
        if (seen) setExitDuration(0);
        setShow(false);
        document.body.style.overflow = "";
      },
      seen ? 0 : 1900
    );
    return () => {
      clearTimeout(t);
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ y: "-100%" }}
          transition={{
            duration: exitDuration,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-background"
        >
          <div className="overflow-hidden">
            <div className="flex items-baseline gap-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
              <span aria-label={NAME}>
                {NAME.split("").map((ch, i) => (
                  <motion.span
                    key={i}
                    aria-hidden
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.15 + i * 0.045,
                      ease: [0.21, 0.47, 0.32, 0.98],
                    }}
                    className="inline-block whitespace-pre"
                  >
                    {ch}
                  </motion.span>
                ))}
              </span>
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.8, type: "spring", stiffness: 400, damping: 20 }}
                className="inline-block h-3 w-3 rounded-full bg-accent sm:h-4 sm:w-4"
              />
            </div>
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.5, duration: 1, ease: "easeInOut" }}
              className="mt-4 h-[2px] origin-left bg-accent"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
