import { GraduationCap } from "lucide-react";
import { Section, SectionLabel, SectionHeading } from "@/components/section";
import { Reveal, StaggerItem, StaggerList } from "@/components/reveal";
import { education } from "@/content/education";

import { GlowCard } from "@/components/ui/glow-card";

export function Education() {
  return (
    <Section id="education">
      <Reveal>
        <SectionLabel>Academic Background</SectionLabel>
        <SectionHeading>Education.</SectionHeading>
      </Reveal>

      <StaggerList className="mt-10 grid gap-6">
        {education.map((edu) => (
          <StaggerItem key={`${edu.institution}-${edu.degree}`}>
            <GlowCard className="flex flex-col sm:flex-row items-start gap-4 rounded-2xl border border-border bg-card/40 p-6 backdrop-blur-sm transition-colors hover:border-primary/30">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-border bg-card text-primary transition-colors group-hover:border-primary/40">
                <GraduationCap className="h-6 w-6" />
              </span>
              <div className="flex-1 space-y-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                  <h3 className="text-lg font-semibold tracking-tight text-foreground">
                    {edu.degree} in {edu.field}
                  </h3>
                  <span className="font-mono text-xs uppercase tracking-[0.12em] text-muted-foreground sm:ml-auto">
                    {edu.period}
                  </span>
                </div>
                <p className="text-sm text-foreground/80">
                  {edu.institution}{edu.location ? `, ${edu.location}` : ""}
                </p>
                {edu.gpa && (
                  <div className="pt-2">
                    <span className="inline-flex items-center rounded-md bg-primary/10 px-2.5 py-0.5 text-xs font-mono font-medium text-primary ring-1 ring-inset ring-primary/20">
                      {edu.gpa}
                    </span>
                  </div>
                )}
              </div>
            </GlowCard>
          </StaggerItem>
        ))}
      </StaggerList>
    </Section>
  );
}
