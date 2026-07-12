"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CELL = 26;
const SPEED_MS = 95;

type P = { x: number; y: number };

function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex h-[18px] min-w-[18px] items-center justify-center rounded border border-border bg-surface px-1 font-sans text-[10px] font-medium text-foreground/80 shadow-[0_1px_0_rgba(0,0,0,0.5)]">
      {children}
    </kbd>
  );
}

/**
 * A snake that roams the real page. Arrow keys / WASD steer it; eating the
 * green dots grows it; touching any tech logo (except Python, where it hatched),
 * a wall, or itself ends the run.
 */
export function SnakeArena({ active, onExit }: { active: boolean; onExit: () => void }) {
  const [, force] = useState(0);
  const rerender = useCallback(() => force((n) => (n + 1) % 1000000), []);

  const grid = useRef({ cols: 0, rows: 0 });
  const snake = useRef<P[]>([]);
  const dir = useRef<P>({ x: 1, y: 0 });
  const queue = useRef<P[]>([]);
  const food = useRef<P>({ x: 0, y: 0 });
  const timer = useRef<number | null>(null);
  const [status, setStatus] = useState<"playing" | "over">("playing");
  const statusRef = useRef(status);
  statusRef.current = status;
  const [score, setScore] = useState(0);

  const stop = useCallback(() => {
    if (timer.current) {
      window.clearInterval(timer.current);
      timer.current = null;
    }
  }, []);

  const placeFood = useCallback(() => {
    const { cols, rows } = grid.current;
    let p: P;
    do {
      p = { x: Math.floor(Math.random() * cols), y: Math.floor(Math.random() * rows) };
    } while (snake.current.some((s) => s.x === p.x && s.y === p.y));
    food.current = p;
  }, []);

  // does the head cell overlap any live logo tile (Python excluded)?
  const hitsLogo = useCallback((cx: number, cy: number) => {
    const bx = cx * CELL;
    const by = cy * CELL;
    const pad = 5;
    const tiles = document.querySelectorAll<HTMLElement>("[data-tech-tile]");
    for (const el of tiles) {
      if (el.dataset.techTile === "Python") continue;
      const r = el.getBoundingClientRect();
      if (bx < r.right - pad && bx + CELL > r.left + pad && by < r.bottom - pad && by + CELL > r.top + pad) {
        return true;
      }
    }
    return false;
  }, []);

  const tick = useCallback(() => {
    if (queue.current.length) {
      const nd = queue.current.shift()!;
      if (nd.x !== -dir.current.x || nd.y !== -dir.current.y) dir.current = nd;
    }
    const { cols, rows } = grid.current;
    const head = snake.current[0];
    const nx = head.x + dir.current.x;
    const ny = head.y + dir.current.y;
    if (
      nx < 0 ||
      ny < 0 ||
      nx >= cols ||
      ny >= rows ||
      snake.current.some((s) => s.x === nx && s.y === ny) ||
      hitsLogo(nx, ny)
    ) {
      stop();
      setStatus("over");
      return;
    }
    snake.current.unshift({ x: nx, y: ny });
    if (nx === food.current.x && ny === food.current.y) {
      setScore((s) => s + 1);
      placeFood();
    } else {
      snake.current.pop();
    }
    rerender();
  }, [hitsLogo, placeFood, stop, rerender]);

  const start = useCallback(() => {
    const cols = Math.floor(window.innerWidth / CELL);
    const rows = Math.floor(window.innerHeight / CELL);
    grid.current = { cols, rows };
    const cx = Math.floor(cols / 2);
    const cy = Math.floor(rows / 2);
    snake.current = [
      { x: cx, y: cy },
      { x: cx - 1, y: cy },
      { x: cx - 2, y: cy },
    ];
    dir.current = { x: 1, y: 0 };
    queue.current = [];
    placeFood();
    setScore(0);
    setStatus("playing");
    stop();
    timer.current = window.setInterval(tick, SPEED_MS);
    rerender();
  }, [placeFood, stop, tick, rerender]);

  // launch / teardown when activated
  useEffect(() => {
    if (!active) return;
    start();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      stop();
      document.body.style.overflow = prev;
    };
  }, [active, start, stop]);

  // controls
  useEffect(() => {
    if (!active) return;
    const DIRS: Record<string, P> = {
      arrowup: { x: 0, y: -1 },
      w: { x: 0, y: -1 },
      arrowdown: { x: 0, y: 1 },
      s: { x: 0, y: 1 },
      arrowleft: { x: -1, y: 0 },
      a: { x: -1, y: 0 },
      arrowright: { x: 1, y: 0 },
      d: { x: 1, y: 0 },
    };
    function onKey(e: KeyboardEvent) {
      const k = e.key.toLowerCase();
      if (k in DIRS) {
        // capture-phase + stopImmediatePropagation so the page's arrow-key
        // section paging (KeyboardNav) never fires while we're playing
        e.preventDefault();
        e.stopImmediatePropagation();
        if (statusRef.current === "playing" && queue.current.length < 2) queue.current.push(DIRS[k]);
      } else if (k === "escape") {
        e.stopImmediatePropagation();
        onExit();
      } else if (k === " " || k === "enter") {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (statusRef.current === "over") start();
      }
    }
    // capture phase runs before KeyboardNav's bubble-phase window listener
    window.addEventListener("keydown", onKey, { capture: true });
    return () => window.removeEventListener("keydown", onKey, { capture: true });
  }, [active, onExit, start]);

  if (!active) return null;

  const body = snake.current;
  const f = food.current;

  return (
    <div className="fixed inset-0 z-[100]">
      <div className="absolute inset-0 bg-background/45" />

      {/* food */}
      <div
        style={{ position: "absolute", left: f.x * CELL, top: f.y * CELL, width: CELL, height: CELL }}
        className="flex items-center justify-center"
      >
        <span className="block h-3 w-3 rounded-full bg-[#3ECF8E] shadow-[0_0_12px_#3ECF8E]" />
      </div>

      {/* snake */}
      {body.map((s, i) => (
        <div
          key={i}
          style={{ position: "absolute", left: s.x * CELL, top: s.y * CELL, width: CELL, height: CELL, padding: 2 }}
        >
          <div
            className="h-full w-full rounded-[7px]"
            style={{ background: i === 0 ? "#f0a93c" : "#c8862f", boxShadow: i === 0 ? "0 0 14px rgba(240,169,60,0.6)" : "none" }}
          />
        </div>
      ))}

      {/* HUD */}
      <div className="pointer-events-none absolute left-1/2 top-5 flex -translate-x-1/2 items-center gap-3 rounded-xl border border-border bg-background-soft/85 px-4 py-2 backdrop-blur">
        <span className="font-mono text-xs tracking-wide">
          <span className="text-muted">SCORE</span> <span className="font-semibold text-accent">{score}</span>
        </span>
        <span className="h-4 w-px bg-border" />
        <span className="flex items-center gap-1.5 text-[11px] text-muted">
          <Kbd>↑</Kbd>
          <Kbd>↓</Kbd>
          <Kbd>←</Kbd>
          <Kbd>→</Kbd>
          <span className="ml-0.5">Move</span>
          <span className="mx-1 opacity-40">/</span>
          <Kbd>Esc</Kbd>
          <span>Quit</span>
        </span>
      </div>

      {/* game over */}
      <AnimatePresence>
        {status === "over" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-background/65 backdrop-blur-sm"
          >
            <p className="font-display text-2xl font-bold text-foreground">
              Game over · <span className="text-accent">{score}</span>
            </p>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={start}
                className="rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-foreground transition-shadow hover:shadow-[0_0_28px_rgba(240,169,60,0.35)]"
              >
                Play again
              </button>
              <button
                type="button"
                onClick={onExit}
                className="rounded-md border border-border px-4 py-2 text-sm font-semibold text-foreground transition-colors hover:border-accent"
              >
                Exit
              </button>
            </div>
            <p className="flex items-center gap-1.5 text-[11px] text-muted/80">
              <Kbd>Space</Kbd>
              <span>Replay</span>
              <span className="mx-1 opacity-40">/</span>
              <Kbd>Esc</Kbd>
              <span>Exit</span>
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
