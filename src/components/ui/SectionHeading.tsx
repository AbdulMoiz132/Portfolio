"use client";

import { motion } from "framer-motion";

type SectionHeadingProps = {
  title: string;
  index: string;
  label: string;
  className?: string;
};

/** Section header with per-word mask reveal and an accent bar that draws in. */
export function SectionHeading({ title, index, label, className }: SectionHeadingProps) {
  const words = title.split(" ");

  return (
    <div className={className ?? "mb-14"}>
      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mb-4 flex items-center justify-between gap-6"
      >
        <span className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-wider text-muted">
          <motion.span
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="h-[2px] w-10 origin-left bg-accent"
          />
          {label}
        </span>
        <span className="font-mono text-[13px] text-muted/70">{index}</span>
      </motion.div>

      <h2 className="font-display text-3xl font-bold text-foreground sm:text-4xl lg:text-[2.75rem]">
        {words.map((word, i) => (
          <span key={i} className="inline-block overflow-hidden pb-1 align-bottom">
            <motion.span
              initial={{ y: "110%" }}
              whileInView={{ y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: 0.6,
                delay: i * 0.06,
                ease: [0.21, 0.47, 0.32, 0.98],
              }}
              className="inline-block whitespace-pre"
            >
              {word}
              {i < words.length - 1 ? " " : ""}
            </motion.span>
          </span>
        ))}
      </h2>
    </div>
  );
}
