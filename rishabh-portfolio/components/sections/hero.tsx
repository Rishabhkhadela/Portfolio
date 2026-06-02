"use client";

import Link from "next/link";
import { ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { profile } from "@/content/profile";

const ctas = [
  { href: profile.resumeUrl, label: "View Resume", icon: FileText, primary: true, external: false },
  { href: profile.github, label: "GitHub", icon: Github, primary: false, external: true },
  { href: profile.linkedin, label: "LinkedIn", icon: Linkedin, primary: false, external: true },
  { href: "#contact", label: "Contact Me", icon: Mail, primary: false, external: false },
];

export function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative isolate overflow-hidden pb-24 pt-32 sm:pb-32 sm:pt-40"
    >
      <div
        aria-hidden
        className="absolute inset-0 -z-10 mask-radial-faded bg-grid opacity-50"
      />
      <div
        aria-hidden
        className="absolute left-1/2 top-0 -z-10 h-[520px] w-[1000px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]"
      />

      <div className="mx-auto w-full max-w-5xl px-6 md:px-10 lg:px-16">
        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur"
        >
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
          </span>
          <span className="font-mono">{profile.availability}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: reduce ? 0 : 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 text-balance text-5xl font-semibold tracking-tight sm:text-7xl lg:text-[88px] lg:leading-[0.95]"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 text-2xl font-medium tracking-tight text-foreground/90 sm:text-3xl"
        >
          {profile.role}
          <span className="ml-3 inline-block h-1.5 w-1.5 translate-y-[-0.2em] rounded-full bg-primary align-middle shadow-[0_0_12px_hsl(var(--primary))]" />
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted-foreground sm:text-xl"
        >
          {profile.subtitle}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: reduce ? 0 : 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.26 }}
          className="mt-10 flex flex-wrap items-center gap-3"
        >
          {ctas.map((c) => {
            const Icon = c.icon;
            const base =
              "group inline-flex h-11 items-center gap-2 rounded-xl px-4 text-sm font-medium transition";
            const styled = c.primary
              ? "bg-primary text-primary-foreground shadow-[0_1px_0_0_rgba(255,255,255,0.15)_inset,0_10px_28px_-14px_hsl(var(--primary)/0.7)] hover:bg-primary/90 active:translate-y-px"
              : "border border-border bg-card/50 text-foreground hover:border-primary/40 hover:text-primary";
            return (
              <Link
                key={c.label}
                href={c.href}
                target={c.external ? "_blank" : undefined}
                rel={c.external ? "noopener noreferrer" : undefined}
                className={`${base} ${styled}`}
              >
                <Icon className="h-4 w-4" />
                {c.label}
                {c.external && (
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                )}
              </Link>
            );
          })}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-border/60 pt-6 font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground"
        >
          <span>Generative AI</span>
          <span className="text-border">/</span>
          <span>Computer Vision</span>
          <span className="text-border">/</span>
          <span>Intelligent Document Processing</span>
          <span className="text-border">/</span>
          <span>RAG · LLMs</span>
        </motion.div>
      </div>
    </section>
  );
}
