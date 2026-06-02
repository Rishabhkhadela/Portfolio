"use client";

import { Section, SectionLabel, SectionHeading, SectionLede } from "@/components/section";
import { Reveal, StaggerItem, StaggerList } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { skills } from "@/content/skills";

import { GlowCard } from "@/components/ui/glow-card";

export function Skills() {
  const handleSkillClick = (skill: string) => {
    const event = new CustomEvent("filter-projects-by-skill", { detail: { skill } });
    window.dispatchEvent(event);
  };

  return (
    <Section id="skills">
      <Reveal>
        <SectionLabel>Stack</SectionLabel>
        <SectionHeading>Tools I use, day to day.</SectionHeading>
        <SectionLede>
          Pragmatic choices over hype. These are the things I&apos;ve shipped to production —
          not aspirational additions.
        </SectionLede>
      </Reveal>

      <StaggerList className="mt-14 grid gap-4 sm:grid-cols-2">
        {skills.map((group) => (
          <StaggerItem key={group.label}>
            <GlowCard className="h-full rounded-2xl border border-border bg-card/40 p-6 backdrop-blur-sm transition-colors hover:border-primary/30">
              <div className="flex items-baseline justify-between">
                <h3 className="text-sm font-semibold tracking-tight">{group.label}</h3>
                <span className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  {String(group.items.length).padStart(2, "0")}
                </span>
              </div>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <button
                    key={item}
                    onClick={() => handleSkillClick(item)}
                    type="button"
                    className="inline-flex cursor-pointer transition hover:scale-105 active:scale-95"
                    title={`Click to find projects using ${item}`}
                  >
                    <Badge className="transition hover:bg-primary/20 hover:text-primary">{item}</Badge>
                  </button>
                ))}
              </div>
            </GlowCard>
          </StaggerItem>
        ))}
      </StaggerList>
    </Section>
  );
}
