import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/content/profile";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-6 py-10 md:flex-row md:items-center md:justify-between md:px-10 lg:px-16">
        <div>
          <p className="text-sm font-medium">{profile.name}</p>
          <p className="mt-1 font-mono text-xs text-muted-foreground">
            © {new Date().getFullYear()} · Built with Next.js · Deployed on Vercel
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card/50 text-muted-foreground transition hover:border-primary/40 hover:text-primary"
          >
            <Mail className="h-4 w-4" />
          </Link>
          <Link
            href={profile.github}
            aria-label="GitHub"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card/50 text-muted-foreground transition hover:border-primary/40 hover:text-primary"
          >
            <Github className="h-4 w-4" />
          </Link>
          <Link
            href={profile.linkedin}
            aria-label="LinkedIn"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border bg-card/50 text-muted-foreground transition hover:border-primary/40 hover:text-primary"
          >
            <Linkedin className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </footer>
  );
}
