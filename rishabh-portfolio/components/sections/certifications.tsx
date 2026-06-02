import { Award } from "lucide-react";
import { Section, SectionLabel, SectionHeading } from "@/components/section";
import { Reveal, StaggerItem, StaggerList } from "@/components/reveal";
import { certifications } from "@/content/certifications";

import { GlowCard } from "@/components/ui/glow-card";

export function Certifications() {
  return (
    <Section id="certifications">
      <Reveal>
        <SectionLabel>Credentials</SectionLabel>
        <SectionHeading>Certifications.</SectionHeading>
      </Reveal>

      <StaggerList className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {certifications.map((c) => (
          <StaggerItem key={c.name}>
            <GlowCard className="h-full flex items-start gap-3 rounded-2xl border border-border bg-card/40 p-5 backdrop-blur-sm transition-colors hover:border-primary/30">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border bg-card text-primary transition-colors group-hover:border-primary/40">
                <Award className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-medium leading-snug">{c.name}</p>
                {(c.issuer || c.year) && (
                  <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {[c.issuer, c.year].filter(Boolean).join(" · ")}
                  </p>
                )}
              </div>
            </GlowCard>
          </StaggerItem>
        ))}
      </StaggerList>
    </Section>
  );
}
