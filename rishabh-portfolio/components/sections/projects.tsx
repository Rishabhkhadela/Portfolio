"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { Section, SectionLabel, SectionHeading, SectionLede } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";
import { projects, type Project } from "@/content/projects";
import { cn } from "@/lib/utils";

import { GlowCard } from "@/components/ui/glow-card";

const accentRing: Record<NonNullable<Project["accent"]>, string> = {
  blue: "group-hover:border-blue-500/40",
  violet: "group-hover:border-violet-500/40",
  emerald: "group-hover:border-emerald-500/40",
  amber: "group-hover:border-amber-500/40",
};

const accentGlow: Record<NonNullable<Project["accent"]>, string> = {
  blue: "rgba(59, 130, 246, 0.15)",
  violet: "rgba(139, 92, 246, 0.15)",
  emerald: "rgba(16, 185, 129, 0.15)",
  amber: "rgba(245, 158, 11, 0.15)",
};

import * as React from "react";

export function Projects() {
  const featured = projects.filter((p) => p.featured);
  const [selectedSkill, setSelectedSkill] = React.useState<string | null>(null);

  React.useEffect(() => {
    const handleFilter = (e: Event) => {
      const customEvent = e as CustomEvent<{ skill: string }>;
      const skill = customEvent.detail.skill;
      setSelectedSkill(skill);

      // Smooth scroll to projects
      const section = document.getElementById("projects");
      if (section) {
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    };

    window.addEventListener("filter-projects-by-skill", handleFilter);
    return () => window.removeEventListener("filter-projects-by-skill", handleFilter);
  }, []);

  return (
    <Section id="projects" fullWidth>
      <div className="mx-auto max-w-3xl text-center">
        <Reveal>
          <SectionLabel className="justify-center">Selected work</SectionLabel>
          <SectionHeading>Featured projects.</SectionHeading>
          <SectionLede className="mx-auto">
            Production systems shipping real value — from real-time vision pipelines to
            document intelligence platforms and RAG assistants.
          </SectionLede>
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs text-primary"
            >
              <span>Showing projects using: <strong>{selectedSkill}</strong></span>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                className="ml-2 font-bold hover:text-white cursor-pointer"
              >
                ✕ Clear
              </button>
            </motion.div>
          )}
        </Reveal>
      </div>

      <div className="mt-16 space-y-10 md:space-y-14">
        {featured.map((project, i) => (
          <ProjectCard
            key={project.slug}
            project={project}
            index={i}
            selectedSkill={selectedSkill}
          />
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({
  project,
  index,
  selectedSkill,
}: {
  project: Project;
  index: number;
  selectedSkill: string | null;
}) {
  const reduce = useReducedMotion();
  const accent = project.accent ?? "blue";

  const isMatch = selectedSkill ? project.stack.includes(selectedSkill) : true;
  const isFilteredOut = selectedSkill && !isMatch;

  return (
    <motion.article
      initial={{ opacity: 0, y: reduce ? 0 : 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative transition-all duration-500",
        isFilteredOut && "opacity-20 scale-[0.98] filter blur-[0.5px] pointer-events-none"
      )}
    >
      <GlowCard
        glowColor={accentGlow[accent]}
        glowRadius={isMatch && selectedSkill ? 500 : 350}
        className={cn(
          "grid overflow-hidden rounded-2xl border transition-all duration-500 lg:grid-cols-2",
          selectedSkill && isMatch
            ? "border-primary shadow-[0_0_30px_rgba(59,130,246,0.25)] bg-card/60"
            : "border-border bg-card/40 backdrop-blur-sm",
          accentRing[accent]
        )}
      >
      <div
        className={cn(
          "relative aspect-[16/10] w-full overflow-hidden bg-black lg:aspect-auto lg:min-h-[420px]",
          index % 2 === 1 && "lg:order-2",
        )}
      >
        <Image
          src={project.image}
          alt={`${project.name} — ${project.tagline}`}
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 will-change-transform group-hover:scale-[1.02]"
          priority={index === 0}
        />
      </div>

      <div className="flex flex-col justify-between gap-8 p-6 sm:p-8 lg:p-10">
        <div>
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
              {String(index + 1).padStart(2, "0")} · Project
            </p>
            {(project.liveUrl || project.repoUrl) && (
              <Link
                href={project.liveUrl ?? project.repoUrl ?? "#"}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Open ${project.name}`}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-card/50 text-muted-foreground transition hover:border-primary/40 hover:text-primary"
              >
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          <h3 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
            {project.name}
          </h3>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            {project.tagline}
          </p>
          <p className="mt-5 text-pretty text-[15px] leading-relaxed text-foreground/80">
            {project.description}
          </p>

          <ul className="mt-6 space-y-2 text-sm text-muted-foreground">
            {project.achievements.map((a) => (
              <li key={a} className="flex gap-2.5">
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <Badge key={s}>{s}</Badge>
          ))}
        </div>
      </div>
      </GlowCard>
    </motion.article>
  );
}
