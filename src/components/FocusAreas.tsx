"use client";

import { motion } from "framer-motion";
import { Code2, BrainCircuit, BarChart3, ArrowUpRight } from "lucide-react";
import { staggerContainer, staggerItem } from "@/components/ui/Reveal";

const areas = [
  {
    title: "Full-Stack Development",
    description: "React, Next.js, Spring Boot, Node.js & REST APIs",
    count: "10+ Projects",
    icon: Code2,
    highlight: true,
    target: "#projects",
  },
  {
    title: "AI & Machine Learning",
    description: "CNNs, NLP, generative AI, agents & chatbots",
    count: "6+ Builds",
    icon: BrainCircuit,
    highlight: false,
    target: "#projects",
  },
  {
    title: "Data & Automation",
    description: "Dashboards, cloud fundamentals & CI/CD",
    count: "5+ Systems",
    icon: BarChart3,
    highlight: false,
    target: "#skills",
  },
];

export function FocusAreas() {
  return (
    <section id="focus" data-snap className="flex min-h-screen snap-start snap-always items-center bg-[linear-gradient(to_bottom,var(--background-alt)_0%,var(--background-alt)_58%,var(--background)_100%)] py-4">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        variants={staggerContainer}
        className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-5 px-6 py-12 sm:grid-cols-3"
      >
        {areas.map(({ title, description, count, icon: Icon, highlight, target }) => (
          <motion.a
            key={title}
            href={target}
            variants={staggerItem}
            whileHover={{ y: -6 }}
            transition={{ type: "spring", stiffness: 300, damping: 22 }}
            className={`group flex flex-col justify-between rounded-2xl border p-7 ${
              highlight
                ? "border-accent bg-accent text-accent-foreground"
                : "border-transparent bg-surface text-foreground transition-colors duration-300 hover:border-accent/40"
            }`}
            style={{ minHeight: "220px" }}
          >
            <div className="flex items-start justify-between">
              <motion.span
                whileHover={{ rotate: -8, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400, damping: 15 }}
                className="inline-block"
              >
                <Icon size={26} className={highlight ? "text-accent-foreground" : "text-accent"} />
              </motion.span>
              <ArrowUpRight
                size={18}
                className={`translate-y-1 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 ${
                  highlight ? "text-accent-foreground/80" : "text-accent"
                }`}
              />
            </div>
            <div className="mt-8">
              <h3 className="font-display text-lg font-semibold">{title}</h3>
              <p
                className={`mt-2 text-sm leading-relaxed ${
                  highlight ? "text-accent-foreground/80" : "text-muted"
                }`}
              >
                {description}
              </p>
            </div>
            <p
              className={`mt-6 text-[13px] font-medium uppercase tracking-wider ${
                highlight ? "text-accent-foreground/70" : "text-muted"
              }`}
            >
              {count}
            </p>
          </motion.a>
        ))}
      </motion.div>
    </section>
  );
}
