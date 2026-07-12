"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Download, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Magnetic } from "@/components/ui/Magnetic";
import { profile } from "@/lib/data";
import portrait from "../../public/hero-portrait.png";

const socials = [
  { href: profile.github, icon: GithubIcon, label: "GitHub" },
  { href: profile.linkedin, icon: LinkedinIcon, label: "LinkedIn" },
  { href: `mailto:${profile.email}`, icon: Mail, label: "Email" },
];

const NAME = "Abdul Moiz.";
const INTRO_DELAY = 0.4;

const ease = [0.21, 0.47, 0.32, 0.98] as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const copyY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={sectionRef} id="home" data-snap className="relative snap-start snap-always overflow-hidden">
      {/* background layer: drifting glow orbs */}
      <motion.div
        aria-hidden
        animate={{ x: [0, 60, -20, 0], y: [0, -40, 30, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -left-32 top-1/4 h-96 w-96 rounded-full bg-accent/[0.06] blur-3xl"
      />
      <motion.div
        aria-hidden
        animate={{ x: [0, -50, 30, 0], y: [0, 50, -30, 0] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        className="pointer-events-none absolute -right-24 bottom-1/4 h-80 w-80 rounded-full bg-accent/[0.05] blur-3xl"
      />

      <div className="relative mx-auto grid min-h-screen max-w-6xl grid-cols-1 items-center gap-12 px-6 py-28 lg:grid-cols-[1.05fr_0.95fr] lg:gap-8">
        {/* left: copy */}
        <motion.div
          style={{ y: copyY, opacity: copyOpacity }}
          className="flex flex-col items-center text-center lg:items-start lg:text-left"
        >
          {/* name: letter-by-letter mask reveal */}
          <h1
            aria-label={NAME}
            className="font-display text-5xl font-bold leading-[1.05] tracking-tight text-foreground sm:text-7xl lg:text-[5rem]"
          >
            <span aria-hidden className="block overflow-hidden pb-2">
              {NAME.split("").map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "110%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: INTRO_DELAY + 0.1 + i * 0.035,
                    ease,
                  }}
                  className="inline-block whitespace-pre"
                >
                  {ch}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: INTRO_DELAY + 0.7, ease }}
            className="mt-6 h-1 w-16 bg-accent"
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: INTRO_DELAY + 0.8, ease }}
          >
            <p className="mt-7 text-lg font-medium text-foreground/90 sm:text-xl">
              Software Engineer &amp; AI/ML Developer,
              <br className="sm:hidden" />
              <span className="text-foreground/70"> based in Islamabad, Pakistan.</span>
            </p>

            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-muted lg:mx-0">
              CS undergrad at NUST. {profile.tagline}
            </p>

            <p className="mt-5 font-mono text-[13px] tracking-wide text-muted/60">
              React · Next.js · Spring Boot · Python · MongoDB · Docker
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: INTRO_DELAY + 1, ease }}
            className="mt-10 flex flex-wrap items-center justify-center gap-8 lg:justify-start"
          >
            <a
              href="#about"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-foreground"
            >
              <span className="relative">
                My story
                <span className="absolute -bottom-1 left-0 h-px w-full origin-right scale-x-0 bg-accent transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
              </span>
              <ArrowUpRight
                size={16}
                className="text-accent transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
            <Magnetic>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex items-center gap-2 rounded-md bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-shadow hover:shadow-[0_0_28px_rgba(240,169,60,0.35)]"
              >
                <Download size={15} />
                Resume
              </a>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: INTRO_DELAY + 1.2 }}
            className="mt-12 flex items-center gap-3"
          >
            {socials.map(({ href, icon: Icon, label }) => (
              <Magnetic key={label} strength={0.5}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon size={17} />
                </a>
              </Magnetic>
            ))}
          </motion.div>
        </motion.div>

        {/* right: static portrait. The cutout's margins are already
            transparent; a bottom fade to the page color melts the hard
            jeans cut-off into the background. */}
        <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
          <Image
            src={portrait}
            alt="Abdul Moiz"
            priority
            sizes="(max-width: 1024px) 80vw, 45vw"
            className="h-auto w-full select-none"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-background to-transparent"
          />
        </div>
      </div>

      {/* scroll indicator */}
      <motion.a
        href="#about"
        aria-label="Scroll down"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 md:flex"
      >
        <span className="text-[11px] font-medium uppercase tracking-[0.25em] text-muted">
          Scroll
        </span>
        <span className="relative h-12 w-px overflow-hidden bg-border">
          <motion.span
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute inset-x-0 h-1/2 bg-accent"
          />
        </span>
      </motion.a>
    </section>
  );
}
