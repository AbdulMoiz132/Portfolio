"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Magnetic } from "@/components/ui/Magnetic";
import { profile } from "@/lib/data";

export function Footer() {
  return (
    <footer data-snap className="snap-end border-t border-border">
      {/* big, quiet CTA */}
      <a
        href={`mailto:${profile.email}`}
        aria-label={`Email ${profile.name}`}
        className="group block border-b border-border px-6 py-16 sm:py-20"
      >
        <div className="mx-auto flex max-w-6xl items-end justify-between gap-6">
          <div>
            <p className="mb-4 text-sm text-muted">
              Have an idea in mind?
            </p>
            <span className="relative inline-block font-display text-5xl font-bold tracking-tight text-foreground sm:text-7xl">
              Let&apos;s talk
              <span className="absolute -bottom-2 left-0 h-[3px] w-full origin-right scale-x-0 bg-accent transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
            </span>
          </div>
          <ArrowUpRight
            size={44}
            strokeWidth={1.5}
            className="mb-1 shrink-0 text-accent transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </div>
      </a>

      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row">
        <p className="text-sm text-muted">
          © {new Date().getFullYear()} {profile.name}. Built with Next.js &
          Tailwind CSS.
        </p>
        <Magnetic strength={0.5}>
          <a
            href="#home"
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-muted transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowUp size={16} />
          </a>
        </Magnetic>
      </div>
    </footer>
  );
}
