"use client";

import { useRef, useState, type CSSProperties } from "react";
import {
  motion,
  AnimatePresence,
  useAnimationControls,
  useInView,
  type TargetAndTransition,
} from "framer-motion";
import type { IconType } from "react-icons";
import { SnakeArena } from "@/components/ui/SnakeArena";
import {
  SiPython,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiTypescript,
  SiJavascript,
  SiDocker,
  SiKubernetes,
  SiMongodb,
  SiGit,
  SiSpringboot,
  SiSupabase,
  SiFirebase,
  SiTailwindcss,
  SiTensorflow,
} from "react-icons/si";

// Power BI isn't in Simple Icons (trademark), so use a small ascending-bars mark
const PowerBiIcon: IconType = ({ size = 24, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" {...props}>
    <rect x="3" y="13" width="4.5" height="8" rx="1.3" />
    <rect x="9.75" y="8" width="4.5" height="13" rx="1.3" />
    <rect x="16.5" y="3" width="4.5" height="18" rx="1.3" />
  </svg>
);

type Reaction = "snake" | "spin" | "flip" | "sail" | "pulse" | "branch" | "orbit" | "pop";

type Tech = {
  name: string;
  Icon: IconType;
  /** tile background (brand color) + icon color, for the boxy logo look */
  bg: string;
  fg: string;
  reaction: Reaction;
  size: number;
  floatY: number;
  floatDur: number;
  /** which side the piece flies in from */
  enter: "left" | "right";
  /** resting tilt in degrees (mix of + / - for a scattered look) */
  tilt: number;
  /** optional call-to-action bubble (used on Python to invite the game) */
  hint?: string;
  /** tile padding (tighter for the ones tucked between columns) */
  pad?: string;
  /** absolute placement */
  pos: CSSProperties;
};

// click reactions — each tech has its own little "signature move"
const REACTIONS: Record<Reaction, TargetAndTransition> = {
  spin: { rotate: [0, 360], scale: [1, 1.35, 1], transition: { duration: 0.8, ease: "easeInOut" } },
  flip: { rotateY: [0, 360], scale: [1, 1.2, 1], transition: { duration: 0.7 } },
  sail: { y: [0, -48, 0], x: [0, 26, 0], rotate: [0, -12, 6, 0], transition: { duration: 1.2, ease: "easeInOut" } },
  pulse: { scale: [1, 1.55, 0.9, 1], transition: { duration: 0.7 } },
  branch: { rotate: [0, -16, 14, -9, 6, 0], transition: { duration: 0.7 } },
  orbit: { rotate: [0, 360], scale: [1, 0.85, 1], transition: { duration: 1, ease: "linear" } },
  pop: { scale: [1, 1.7, 0.88, 1], transition: { duration: 0.6, ease: "easeOut" } },
  snake: { scale: [1, 2.1, 1], rotate: [0, 10, -10, 0], transition: { duration: 0.9, ease: "easeInOut" } },
};

// EDGE tiles: scattered around the section perimeter (relative to the whole
// section). These sit in the top/bottom bands and the right gutter — clear of
// the text. The right side is safe because those columns are left-aligned and
// leave whitespace on their right.
const EDGE_TECHS: Tech[] = [
  { name: "Python", Icon: SiPython, bg: "#306998", fg: "#FFD43B", reaction: "snake", size: 40, floatY: 14, floatDur: 7, enter: "left", tilt: -8, hint: "poke me!", pos: { top: "7%", left: "4%" } },
  { name: "React", Icon: SiReact, bg: "#20232A", fg: "#61DAFB", reaction: "spin", size: 42, floatY: 16, floatDur: 8, enter: "right", tilt: 7, pos: { top: "30%", right: "3%" } },
  { name: "Docker", Icon: SiDocker, bg: "#2496ED", fg: "#ffffff", reaction: "sail", size: 40, floatY: 12, floatDur: 9, enter: "left", tilt: 6, pos: { top: "82%", left: "5%" } },
  { name: "Node.js", Icon: SiNodedotjs, bg: "#5FA04E", fg: "#ffffff", reaction: "pulse", size: 36, floatY: 15, floatDur: 7.5, enter: "right", tilt: -6, pos: { top: "66%", right: "4%" } },
  { name: "Next.js", Icon: SiNextdotjs, bg: "#ffffff", fg: "#000000", reaction: "pop", size: 34, floatY: 13, floatDur: 8.5, enter: "right", tilt: 9, pos: { top: "12%", right: "13%" } },
  { name: "MongoDB", Icon: SiMongodb, bg: "#13AA52", fg: "#ffffff", reaction: "pulse", size: 36, floatY: 14, floatDur: 7, enter: "right", tilt: -7, pos: { top: "84%", right: "13%" } },
  { name: "Git", Icon: SiGit, bg: "#F05032", fg: "#ffffff", reaction: "branch", size: 30, floatY: 11, floatDur: 6, enter: "left", tilt: 8, pos: { top: "88%", left: "18%" } },
  // top band
  { name: "Spring Boot", Icon: SiSpringboot, bg: "#6DB33F", fg: "#ffffff", reaction: "pulse", size: 36, floatY: 13, floatDur: 8, enter: "left", tilt: 7, pos: { top: "9%", left: "27%" } },
  { name: "Tailwind CSS", Icon: SiTailwindcss, bg: "#0EA5E9", fg: "#ffffff", reaction: "spin", size: 36, floatY: 12, floatDur: 7.5, enter: "right", tilt: -6, pos: { top: "24%", left: "47%" } },
  { name: "Supabase", Icon: SiSupabase, bg: "#1C1C1C", fg: "#3ECF8E", reaction: "pop", size: 34, floatY: 14, floatDur: 8.5, enter: "right", tilt: 8, pos: { top: "11%", right: "30%" } },
  // bottom band
  { name: "Firebase", Icon: SiFirebase, bg: "#FFCA28", fg: "#5A3A00", reaction: "branch", size: 34, floatY: 12, floatDur: 7, enter: "left", tilt: -7, pos: { top: "87%", left: "40%" } },
  { name: "TensorFlow", Icon: SiTensorflow, bg: "#FF6F00", fg: "#ffffff", reaction: "flip", size: 36, floatY: 13, floatDur: 9, enter: "right", tilt: 6, pos: { top: "84%", right: "30%" } },
  { name: "Power BI", Icon: PowerBiIcon, bg: "#F2C811", fg: "#2B2B2B", reaction: "pulse", size: 34, floatY: 12, floatDur: 6.5, enter: "right", tilt: -9, pos: { top: "90%", right: "4%" } },
];

// GAP tiles: anchored to the content box (max-w-6xl) so left:25/50/75% always
// lands in the gutters BETWEEN the skill columns at any screen width — tucked
// between the table, never over the left-column text.
const GAP_TECHS: Tech[] = [
  { name: "JavaScript", Icon: SiJavascript, bg: "#F7DF1E", fg: "#111111", reaction: "pop", size: 34, floatY: 10, floatDur: 7, enter: "left", tilt: -9, pad: "p-2.5", pos: { top: "50%", left: "25%", marginLeft: -58 } },
  { name: "TypeScript", Icon: SiTypescript, bg: "#3178C6", fg: "#ffffff", reaction: "flip", size: 34, floatY: 10, floatDur: 6.5, enter: "right", tilt: 7, pad: "p-2.5", pos: { top: "62%", left: "50%", marginLeft: -58 } },
  { name: "Kubernetes", Icon: SiKubernetes, bg: "#326CE5", fg: "#ffffff", reaction: "orbit", size: 34, floatY: 12, floatDur: 9.5, enter: "right", tilt: -8, pad: "p-2.5", pos: { top: "54%", left: "75%", marginLeft: -58 } },
];

function Orb({
  tech,
  index,
  inView,
  hideHint,
  onPoke,
}: {
  tech: Tech;
  index: number;
  inView: boolean;
  hideHint: boolean;
  onPoke: (tech: Tech, e: { clientX: number; clientY: number }) => void;
}) {
  const controls = useAnimationControls();

  function react(e: { clientX: number; clientY: number }) {
    controls.start(REACTIONS[tech.reaction]);
    onPoke(tech, e);
  }

  return (
    <motion.button
      type="button"
      onClick={react}
      data-tech-tile={tech.name}
      aria-label={`${tech.name} — click me`}
      title={tech.name}
      initial="hidden"
      animate={inView ? "show" : "hidden"}
      variants={{
        hidden: {
          opacity: 0,
          scale: 0.4,
          x: tech.enter === "left" ? -220 : 220,
          rotate: tech.enter === "left" ? -60 : 60,
        },
        show: { opacity: 1, scale: 1, x: 0, rotate: tech.tilt },
      }}
      transition={{ type: "spring", stiffness: 110, damping: 16, mass: 1.1, delay: index * 0.11 }}
      whileHover={{ scale: 1.18 }}
      whileTap={{ scale: 0.9 }}
      style={{ position: "absolute", ...tech.pos }}
      className="pointer-events-auto isolate cursor-pointer rounded-2xl outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      {/* idle float (y) and click reaction (scale/rotate) live on separate
          wrappers so their transforms never fight */}
      {/* only the tile floats — the frame below stays put, so the logo drifts
          out of it and back in */}
      <motion.span
        animate={{ y: [-7, -(tech.floatY + 7), -7] }}
        transition={{ duration: tech.floatDur, repeat: Infinity, ease: "easeInOut" }}
        className="block"
      >
        <motion.span
          animate={controls}
          className={`flex items-center justify-center rounded-2xl ${tech.pad ?? "p-3"} shadow-[0_10px_30px_rgba(0,0,0,0.45)]`}
          style={{ backgroundColor: tech.bg, color: tech.fg, transformStyle: "preserve-3d" }}
        >
          <tech.Icon size={tech.size} />
        </motion.span>
      </motion.span>
      {/* fixed accent frame behind the logo, tilted the opposite way so it
          doesn't line up with the tile (net angle ≈ -tilt); reveals late */}
      <motion.span
        aria-hidden
        initial={{ opacity: 0, scale: 1.35, rotate: -2 * tech.tilt }}
        animate={
          inView
            ? { opacity: 1, scale: 1, rotate: -5 * tech.tilt }
            : { opacity: 0, scale: 1.35, rotate: -5 * tech.tilt }
        }
        transition={{ duration: 0.5, delay: index * 0.11 + 0.45, ease: "easeOut" }}
        className="pointer-events-none absolute inset-0 -z-10 rounded-2xl ring-2 ring-accent"
      />

      {/* "poke me!" call-to-action bubble (Python only) */}
      {tech.hint && !hideHint && (
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, x: [0, 4, 0] }}
          transition={{ x: { duration: 1.6, repeat: Infinity, ease: "easeInOut" }, opacity: { duration: 0.4 } }}
          className="pointer-events-none absolute left-full top-1/2 ml-2 -translate-y-1/2 whitespace-nowrap rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-accent-foreground shadow-[0_6px_20px_rgba(0,0,0,0.4)]"
        >
          {tech.hint}
        </motion.span>
      )}
    </motion.button>
  );
}

type Tag = { id: number; name: string; bg: string; fg: string; x: number; y: number };

export function FloatingTech() {
  const [playing, setPlaying] = useState(false);
  const [tags, setTags] = useState<Tag[]>([]);
  // observe a stable, non-transformed element so tiles that fly in from
  // off-screen still get triggered (their own bounds start out of view)
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.35 });

  function handlePoke(tech: Tech, e: { clientX: number; clientY: number }) {
    // poking Python releases the snake onto the page
    if (tech.name === "Python") {
      setPlaying(true);
      return;
    }
    // every other tile pops a floating name chip at the cursor
    const id = Date.now() + Math.random();
    setTags((t) => [...t, { id, name: tech.name, bg: tech.bg, fg: tech.fg, x: e.clientX, y: e.clientY }]);
  }

  return (
    <>
      {/* perimeter layer — spans the whole section (also the inView probe).
          z-20 (above the z-10 text) so tiles stay clickable; the layer itself
          is pointer-events-none, so only the tiles catch clicks and the text
          underneath stays hoverable. */}
      <div ref={ref} aria-hidden className="pointer-events-none absolute inset-0 z-20 hidden overflow-hidden md:block">
        {EDGE_TECHS.map((tech, i) => (
          <Orb key={tech.name} tech={tech} index={i} inView={inView} hideHint={playing} onPoke={handlePoke} />
        ))}
      </div>

      {/* gap layer — matches the content box so tiles land between the columns */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-full max-w-6xl -translate-x-1/2 px-6 md:block"
      >
        {GAP_TECHS.map((tech, i) => (
          <Orb key={tech.name} tech={tech} index={EDGE_TECHS.length + i} inView={inView} hideHint={playing} onPoke={handlePoke} />
        ))}
      </div>

      {/* floating name chips at the cursor (viewport-fixed) */}
      <div className="pointer-events-none fixed inset-0 z-[105] hidden md:block">
        <AnimatePresence>
          {tags.map((t) => (
            <span key={t.id} style={{ position: "fixed", left: t.x, top: t.y }} className="-translate-x-1/2 -translate-y-full">
              <motion.span
                initial={{ opacity: 0, y: 8, scale: 0.85 }}
                animate={{ opacity: [0, 1, 1, 0], y: -54, scale: 1 }}
                transition={{ duration: 1.1, ease: "easeOut", times: [0, 0.15, 0.7, 1] }}
                onAnimationComplete={() => setTags((x) => x.filter((i) => i.id !== t.id))}
                style={{ backgroundColor: t.bg, color: t.fg }}
                className="block whitespace-nowrap rounded-full px-2.5 py-1 text-[11px] font-semibold shadow-lg ring-1 ring-white/10"
              >
                {t.name}
              </motion.span>
            </span>
          ))}
        </AnimatePresence>
      </div>

      {/* poking Python turns loose a snake that roams the page */}
      <SnakeArena active={playing} onExit={() => setPlaying(false)} />
    </>
  );
}
