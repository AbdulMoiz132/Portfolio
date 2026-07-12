"use client";

import { useEffect } from "react";

/**
 * Arrow-key section paging. ArrowDown/ArrowUp jump between snap stops:
 * every [data-snap] section start, plus one stop per card inside a
 * [data-stack] container (whose items are each exactly one screen tall).
 */
export function KeyboardNav() {
  useEffect(() => {
    const getStops = () => {
      const stops: number[] = [];
      document.querySelectorAll<HTMLElement>("[data-snap]").forEach((el) => {
        stops.push(el.getBoundingClientRect().top + window.scrollY);
      });
      document.querySelectorAll<HTMLElement>("[data-stack]").forEach((stack) => {
        const top = stack.getBoundingClientRect().top + window.scrollY;
        const count = stack.querySelectorAll("[data-stack-item]").length;
        for (let i = 1; i < count; i++) {
          stops.push(top + i * window.innerHeight);
        }
      });
      return [...new Set(stops.map(Math.round))].sort((a, b) => a - b);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      const active = document.activeElement;
      if (
        active instanceof HTMLElement &&
        (active.tagName === "INPUT" ||
          active.tagName === "TEXTAREA" ||
          active.tagName === "SELECT" ||
          active.isContentEditable)
      ) {
        return;
      }

      const stops = getStops();
      if (stops.length === 0) return;

      e.preventDefault();
      const y = window.scrollY;
      const down = e.key === "ArrowDown";
      const target = down
        ? stops.find((s) => s > y + 10)
        : [...stops].reverse().find((s) => s < y - 10);

      if (target !== undefined) {
        window.scrollTo({ top: Math.max(0, target), behavior: "smooth" });
      }
    };

    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return null;
}
