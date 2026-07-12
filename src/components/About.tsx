"use client";

import { motion } from "framer-motion";
import { CountUp } from "@/components/ui/CountUp";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/ui/Reveal";
import { profile, stats } from "@/lib/data";

const statement =
  "Good software sits at the intersection of clean engineering and curiosity — that's the space I like to build in, from full-stack apps to AI-powered tools.";

export function About() {
  const words = statement.split(" ");

  return (
    <section
      id="about"
      data-snap
      className="relative flex min-h-screen snap-start snap-always items-center bg-[linear-gradient(to_bottom,var(--background)_0%,var(--background)_58%,var(--background-alt)_100%)] py-24 sm:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-6 md:grid-cols-2 md:gap-16">
        <Reveal>
          <p className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-wider text-muted">
            <motion.span
              initial={{ scaleX: 0 }}
              whileInView={{ scaleX: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="h-[2px] w-10 origin-left bg-accent"
            />
            About
          </p>
          <h3 className="mt-4 max-w-sm text-lg leading-relaxed text-muted">
            Any type of project, collaboration, or interesting problem —
            I&apos;d love to hear about it.
          </h3>
          <a
            href={`mailto:${profile.email}`}
            className="group mt-6 inline-block text-sm font-semibold text-foreground"
          >
            <span className="relative">
              {profile.email}
              <span className="absolute -bottom-1 left-0 h-px w-full bg-accent transition-transform duration-300 group-hover:scale-x-0" />
            </span>
          </a>
        </Reveal>

        <div>
          {/* word-by-word emphasis reveal on scroll */}
          <motion.p
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            variants={{ show: { transition: { staggerChildren: 0.02 } } }}
            className="font-display text-2xl font-semibold leading-snug text-foreground sm:text-[1.85rem]"
          >
            {words.map((word, i) => (
              <motion.span
                key={i}
                variants={{
                  hidden: { opacity: 0.12 },
                  show: { opacity: 1, transition: { duration: 0.3 } },
                }}
                className="inline-block whitespace-pre"
              >
                {word}{" "}
              </motion.span>
            ))}
          </motion.p>

          <StaggerGroup className="mt-10 grid grid-cols-2 gap-x-8 gap-y-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <StaggerItem key={stat.label} className="group border-t border-border pt-4 transition-colors hover:border-accent">
                <div className="font-display text-3xl font-bold text-foreground">
                  <CountUp value={stat.value} suffix={stat.suffix} />
                </div>
                <p className="mt-1 text-[13px] text-muted">{stat.label}</p>
              </StaggerItem>
            ))}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
