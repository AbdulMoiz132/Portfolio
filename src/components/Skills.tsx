"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FloatingTech } from "@/components/ui/FloatingTech";
import { stackGroups } from "@/lib/data";

export function Skills() {
  return (
    <section
      id="skills"
      data-snap
      className="relative flex min-h-screen snap-start snap-always items-center overflow-hidden bg-[linear-gradient(to_bottom,var(--background)_0%,var(--background)_58%,var(--background-alt)_100%)] py-24 sm:py-28"
    >
      {/* playful floating tech logos — click them for a surprise */}
      <FloatingTech />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-6">
        <SectionHeading title="Stack & tools" label="Skills" index="02" />

        {/* dark halo (inherited) keeps the text crisp over the colorful logos */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-14 [text-shadow:0_1px_14px_rgba(20,21,29,0.9)] md:grid-cols-4">
          {stackGroups.map((group, gi) => (
            <div key={group.title}>
              <motion.h3
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: gi * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="font-display text-[15px] font-semibold text-foreground"
              >
                {group.title}
              </motion.h3>
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: gi * 0.08, ease: [0.21, 0.47, 0.32, 0.98] }}
                className="mt-3 h-px origin-left bg-border"
              />
              <motion.ul
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, amount: 0.3 }}
                variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: gi * 0.08 } } }}
                className="mt-5 space-y-2.5"
              >
                {group.skills.map((skill) => (
                  <motion.li
                    key={skill}
                    variants={{
                      hidden: { opacity: 0, x: -8 },
                      show: { opacity: 1, x: 0, transition: { duration: 0.4 } },
                    }}
                    className="text-[14px] font-medium text-foreground/80 transition-colors duration-200 hover:text-accent"
                  >
                    {skill}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
