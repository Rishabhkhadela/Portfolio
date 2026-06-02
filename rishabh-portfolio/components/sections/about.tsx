import { Section, SectionLabel, SectionHeading } from "@/components/section";
import { Reveal } from "@/components/reveal";
import { Badge } from "@/components/ui/badge";

const aboutStack = [
  "Python",
  "PyTorch",
  "FastAPI",
  "LangChain",
  "LangGraph",
  "YOLO",
  "Stable Diffusion",
  "OpenAI API",
  "Neo4j",
  "Supabase",
];

export function About() {
  return (
    <Section id="about">
      <Reveal>
        <SectionLabel>About</SectionLabel>
        <SectionHeading>
          AI Engineer building production systems at the intersection of language and vision.
        </SectionHeading>
      </Reveal>

      <div className="mt-12 grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:gap-16">
        <Reveal delay={0.05} className="space-y-5 text-pretty text-lg leading-relaxed text-foreground/90">
          <p>
            AI Engineer with hands-on experience building production-grade{" "}
            <span className="text-foreground">Generative AI</span>,{" "}
            <span className="text-foreground">Computer Vision</span>,{" "}
            <span className="text-foreground">OCR</span> and{" "}
            <span className="text-foreground">Retrieval-Augmented Generation</span> systems.
          </p>
          <p className="text-muted-foreground">
            Currently at <span className="text-foreground">Wizcoder</span>, where I develop
            AI-powered document intelligence platforms, Vision-Language applications and
            scalable FastAPI services that ship to real users.
          </p>
          <p className="text-muted-foreground">
            I care about the boring parts — evaluation harnesses, latency budgets, deterministic
            output schemas — because that&apos;s the difference between a demo and a product.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-2xl border border-border bg-card/40 p-6 backdrop-blur-sm">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-primary">
              Working stack
            </p>
            <p className="mt-2 text-sm text-muted-foreground">
              The tools I reach for without thinking.
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {aboutStack.map((s) => (
                <Badge key={s}>{s}</Badge>
              ))}
            </div>

            <dl className="mt-8 grid grid-cols-2 gap-x-4 gap-y-5 border-t border-border/60 pt-6">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Focus
                </dt>
                <dd className="mt-1 text-sm">GenAI · CV · IDP</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Currently
                </dt>
                <dd className="mt-1 text-sm">@ Wizcoder</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Stack
                </dt>
                <dd className="mt-1 text-sm">Python · FastAPI</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                  Available
                </dt>
                <dd className="mt-1 text-sm text-emerald-400">Yes</dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
