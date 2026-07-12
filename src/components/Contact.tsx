"use client";

import { FormEvent, useState } from "react";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Magnetic } from "@/components/ui/Magnetic";
import { profile } from "@/lib/data";

const contactLinks = [
  { label: profile.email, href: `mailto:${profile.email}`, icon: Mail },
  { label: profile.phone, href: `tel:${profile.phone.replace(/\s+/g, "")}`, icon: Phone },
  { label: "GitHub", href: profile.github, icon: GithubIcon },
  { label: "LinkedIn", href: profile.linkedin, icon: LinkedinIcon },
];

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${name || "a visitor"}`);
    const body = encodeURIComponent(`${message}\n\n— ${name}${email ? ` (${email})` : ""}`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      data-snap
      className="relative flex min-h-dvh snap-start snap-always items-center border-t border-border py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-6">
        <SectionHeading title="Let's build something" label="Contact" index="05" />

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-5">
          <Reveal delay={0.1} className="lg:col-span-2">
            <p className="max-w-xs text-[15px] leading-relaxed text-muted">
              Have an opportunity, a project idea, or just want to
              say hi? My inbox is open.
            </p>
            <div className="mt-8 space-y-5">
              {contactLinks.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  className="group flex items-center gap-3 text-[15px] font-medium text-foreground"
                >
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-border transition-colors duration-300 group-hover:border-accent group-hover:bg-accent/10">
                    <Icon size={14} className="text-accent" />
                  </span>
                  <span className="relative">
                    {label}
                    <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-accent transition-transform duration-300 group-hover:origin-left group-hover:scale-x-100" />
                  </span>
                </a>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="space-y-7">
              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                <input
                  required
                  type="text"
                  placeholder="Your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="underline-input w-full py-2.5 text-sm text-foreground placeholder:text-muted"
                />
                <input
                  required
                  type="email"
                  placeholder="Your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="underline-input w-full py-2.5 text-sm text-foreground placeholder:text-muted"
                />
              </div>
              <textarea
                required
                rows={4}
                placeholder="Tell me about the opportunity or idea..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="underline-input w-full resize-none py-2.5 text-sm text-foreground placeholder:text-muted"
              />
              <Magnetic>
                <button
                  type="submit"
                  className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3 text-sm font-semibold text-accent-foreground transition-shadow hover:shadow-[0_0_28px_rgba(240,169,60,0.35)]"
                >
                  Send message
                  <ArrowUpRight
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </button>
              </Magnetic>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
