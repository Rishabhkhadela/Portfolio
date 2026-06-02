import * as React from "react";
import { cn } from "@/lib/utils";

type SectionProps = React.HTMLAttributes<HTMLElement> & {
  id?: string;
  fullWidth?: boolean;
};

export function Section({
  id,
  className,
  children,
  fullWidth = false,
  ...props
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn("relative w-full py-20 md:py-28 lg:py-32", className)}
      {...props}
    >
      <div
        className={cn(
          "mx-auto w-full px-6 md:px-10 lg:px-16",
          fullWidth ? "max-w-7xl" : "max-w-5xl",
        )}
      >
        {children}
      </div>
    </section>
  );
}

export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("mb-4 flex items-center gap-3", className)}>
      <span className="h-px w-8 bg-primary/70" />
      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-primary">
        {children}
      </p>
    </div>
  );
}

export function SectionHeading({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={cn(
        "text-balance text-3xl font-semibold tracking-tight sm:text-4xl",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function SectionLede({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "mt-4 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg",
        className,
      )}
    >
      {children}
    </p>
  );
}
