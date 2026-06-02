import { Section, SectionLabel, SectionHeading } from "@/components/section";
import { Reveal, StaggerItem, StaggerList } from "@/components/reveal";
import { experience } from "@/content/experience";

export function Experience() {
  return (
    <Section id="experience">
      <Reveal>
        <SectionLabel>Experience</SectionLabel>
        <SectionHeading>Where I&apos;ve shipped.</SectionHeading>
      </Reveal>

      <StaggerList className="mt-14 space-y-10">
        {experience.map((role) => (
          <StaggerItem
            key={`${role.company}-${role.role}`}
            className="grid gap-4 border-t border-border/60 pt-8 md:grid-cols-[180px_1fr] md:gap-10"
          >
            <div className="flex items-start gap-3 md:flex-col md:gap-1.5">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {role.period}
              </p>
              {role.current && (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider text-primary">
                  <span className="h-1 w-1 rounded-full bg-primary" />
                  Current
                </span>
              )}
            </div>

            <div>
              <h3 className="text-xl font-semibold tracking-tight">
                {role.role}
                <span className="ml-2 text-muted-foreground">· {role.company}</span>
              </h3>
              <ul className="mt-4 space-y-2.5 text-pretty text-[15px] leading-relaxed text-muted-foreground">
                {role.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span aria-hidden className="mt-2.5 inline-block h-1 w-1 shrink-0 rounded-full bg-primary/70" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </StaggerItem>
        ))}
      </StaggerList>
    </Section>
  );
}
