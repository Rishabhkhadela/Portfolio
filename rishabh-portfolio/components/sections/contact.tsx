import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Section, SectionLabel, SectionHeading, SectionLede } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { profile } from "@/content/profile";

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: profile.email,
    href: `mailto:${profile.email}`,
    external: false,
  },
  {
    icon: Linkedin,
    label: "LinkedIn",
    value: profile.linkedin.replace(/^https?:\/\//, ""),
    href: profile.linkedin,
    external: true,
  },
  {
    icon: Github,
    label: "GitHub",
    value: profile.github.replace(/^https?:\/\//, ""),
    href: profile.github,
    external: true,
  },
];

export function Contact() {
  return (
    <Section id="contact">
      <div className="relative overflow-hidden rounded-3xl border border-border bg-card/40 p-8 backdrop-blur-sm sm:p-12 lg:p-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-[120px]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-primary/10 blur-[120px]"
        />

        <Reveal>
          <SectionLabel>Contact</SectionLabel>
          <SectionHeading>Let&apos;s build something useful.</SectionHeading>
          <SectionLede>
            I&apos;m open to AI Engineer roles and interesting collaborations on Generative AI,
            Computer Vision and document intelligence. The fastest path is email.
          </SectionLede>
        </Reveal>

        <Reveal delay={0.08}>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <Link
              href={`mailto:${profile.email}`}
              className="group inline-flex h-11 items-center gap-2 rounded-xl bg-primary px-5 text-sm font-medium text-primary-foreground shadow-[0_10px_28px_-14px_hsl(var(--primary)/0.7)] transition hover:bg-primary/90 active:translate-y-px"
            >
              <Mail className="h-4 w-4" />
              Email me
            </Link>
            <Link
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-11 items-center gap-2 rounded-xl border border-border bg-card/60 px-5 text-sm font-medium transition hover:border-primary/40 hover:text-primary"
            >
              Connect on LinkedIn
              <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.14}>
          <ul className="mt-12 grid gap-3 border-t border-border/60 pt-8 sm:grid-cols-3">
            {channels.map((c) => {
              const Icon = c.icon;
              return (
                <li key={c.label}>
                  <Link
                    href={c.href}
                    target={c.external ? "_blank" : undefined}
                    rel={c.external ? "noopener noreferrer" : undefined}
                    className="group flex items-start gap-3 rounded-xl p-3 transition hover:bg-accent/50"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-primary">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                        {c.label}
                      </p>
                      <p className="mt-1 truncate text-sm font-medium transition group-hover:text-primary">
                        {c.value}
                      </p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
