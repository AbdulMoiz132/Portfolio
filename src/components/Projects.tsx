"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects, type Project } from "@/lib/data";

/* per-project accent art — gradient + monogram, since no screenshots exist */
const cardArt = [
  { gradient: "linear-gradient(135deg, #f0a93c 0%, #b06a12 100%)", ink: "#1b1200" },
  { gradient: "linear-gradient(135deg, #2f3350 0%, #171a2e 100%)", ink: "#f0a93c" },
  { gradient: "linear-gradient(135deg, #1d4a44 0%, #0e2422 100%)", ink: "#7de0c3" },
  { gradient: "linear-gradient(135deg, #4a2340 0%, #241020 100%)", ink: "#e8a2cf" },
  { gradient: "linear-gradient(135deg, #24406b 0%, #101d33 100%)", ink: "#8fc1ff" },
  { gradient: "linear-gradient(135deg, #5a2e1d 0%, #2a140c 100%)", ink: "#ffb38a" },
];

type CardProps = {
  project: Project;
  i: number;
  total: number;
  progress: MotionValue<number>;
};

function ProjectCard({ project, i, total, progress }: CardProps) {
  // each card shrinks slightly as the next one scrolls over it; the deck
  // offset is a subtle 0.5rem per card and card height yields to the
  // viewport, so even the last card stays fully on short screens
  const targetScale = 1 - (total - 1 - i) * 0.04;
  const scale = useTransform(progress, [i / total, 1], [1, targetScale]);
  const art = cardArt[i % cardArt.length];

  const inner = (
    <motion.div
      style={{ scale, top: `calc(var(--card-top) + ${i * 0.5}rem)` }}
      className="group relative grid w-full max-w-4xl origin-top grid-cols-1 gap-8 overflow-hidden rounded-2xl border border-border bg-background-soft p-8 shadow-[0_-8px_40px_rgba(0,0,0,0.35)] [--card-top:10.5rem] sm:p-9 sm:[--card-top:11.5rem] md:min-h-[min(26rem,calc(100vh-16rem))] md:grid-cols-[1.2fr_0.8fr]"
    >
      <div className="flex flex-col">
        <div className="flex items-center gap-4">
          <span className="font-mono text-sm text-accent">
            {String(i + 1).padStart(2, "0")}
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <h3 className="mt-6 font-display text-2xl font-semibold text-foreground sm:text-3xl">
          {project.name}
        </h3>
        <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((t) => (
            <span
              key={t}
              className="rounded-full border border-border px-3 py-1 text-[12px] font-medium text-muted"
            >
              {t}
            </span>
          ))}
        </div>

        {project.github ? (
          <span className="mt-auto inline-flex items-center gap-1.5 pt-8 text-sm font-semibold text-foreground">
            <span className="relative">
              View project
              <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-accent transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
            </span>
            <ArrowUpRight
              size={16}
              className="text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        ) : (
          <span className="mt-auto inline-flex items-center pt-8 text-sm font-medium text-muted/70">
            Private repository
          </span>
        )}
      </div>

      {/* visual panel */}
      <div
        className="hidden min-h-[220px] items-center justify-center rounded-xl md:flex"
        style={{ background: art.gradient }}
      >
        <span
          className="font-display text-6xl font-bold tracking-tight"
          style={{ color: art.ink }}
        >
          {project.name.split("—")[0].trim().slice(0, 2)}
        </span>
      </div>
    </motion.div>
  );

  return (
    <div data-stack-item className="sticky top-0 flex h-screen items-start justify-center px-2 sm:px-0">
      {project.github ? (
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="contents"
        >
          {inner}
        </a>
      ) : (
        inner
      )}
    </div>
  );
}

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section id="projects" data-snap className="relative isolate snap-start snap-always bg-background-alt">
      <div ref={containerRef} data-stack className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* pinned heading; fixed height + equal negative margin keeps it out of
            the flow so each card wrapper starts exactly at a screen boundary */}
        <div className="sticky top-0 z-20 -mb-40 flex h-40 items-end bg-background-alt px-2 pb-3 sm:-mb-44 sm:h-44 sm:px-0">
          <SectionHeading title="Selected work" label="Projects" index="03" className="mb-0 w-full" />
        </div>

        {projects.map((project, i) => (
          <ProjectCard
            key={project.name}
            project={project}
            i={i}
            total={projects.length}
            progress={scrollYProgress}
          />
        ))}
      </div>
    </section>
  );
}
