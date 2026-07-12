import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { certifications, education, leadership } from "@/lib/data";

export function Education() {
  return (
    <section
      id="education"
      data-snap
      className="relative z-10 flex min-h-screen snap-start snap-always items-center bg-[linear-gradient(to_bottom,var(--background-alt)_0%,var(--background-alt)_58%,var(--background)_100%)] py-14 sm:py-16"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <SectionHeading title="Education & growth" label="Education" index="04" className="mb-8" />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <Reveal>
              <div className="rounded-2xl border border-border bg-surface/40 p-5 transition-colors duration-300 hover:border-accent/40">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  {education.school}
                </h3>
                <p className="mt-1 text-sm text-muted">{education.location}</p>
                <p className="mt-2 text-sm font-medium text-accent">{education.degree}</p>
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm text-muted">{education.period}</p>
                  <p className="text-sm font-semibold text-foreground">{education.cgpa}</p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <h3 className="mb-1 mt-7 font-display text-sm font-semibold uppercase tracking-wider text-muted">
                Leadership
              </h3>
            </Reveal>
            {leadership.map((role, i) => (
              <Reveal key={role.role} delay={0.1 + i * 0.04}>
                <div className="border-t border-border py-2.5 transition-all duration-300 hover:border-l-2 hover:border-l-accent hover:pl-3">
                  <p className="text-sm font-medium text-foreground">
                    {role.role} <span className="text-accent">— {role.org}</span>
                  </p>
                  <p className="mt-0.5 text-[13px] text-muted">{role.description}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div>
            <Reveal>
              <h3 className="mb-1 font-display text-sm font-semibold uppercase tracking-wider text-muted">
                Certifications
              </h3>
            </Reveal>
            {certifications.map((cert, i) => (
              <Reveal key={cert.name} delay={i * 0.03}>
                <div className="flex items-baseline justify-between gap-4 border-t border-border py-2.5 transition-all duration-300 hover:border-l-2 hover:border-l-accent hover:pl-3">
                  <p className="truncate text-sm font-medium text-foreground">
                    {cert.name}
                    <span className="font-normal text-muted"> · {cert.org}</span>
                  </p>
                  {cert.year && <span className="shrink-0 text-sm text-muted">{cert.year}</span>}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
