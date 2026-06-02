"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

interface GlowCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  glowColor?: string; // e.g. "rgba(59,130,246,0.15)"
  glowRadius?: number; // e.g. 400
}

export const GlowCard = React.forwardRef<HTMLDivElement, GlowCardProps>(
  (
    {
      children,
      className,
      glowColor = "rgba(59, 130, 246, 0.12)",
      glowRadius = 350,
      onMouseMove,
      ...props
    },
    ref
  ) => {
    const localRef = React.useRef<HTMLDivElement | null>(null);

    // Combine forwarded ref and local ref
    React.useImperativeHandle(ref, () => localRef.current!);

    const handleMouseMove = React.useCallback(
      (e: React.MouseEvent<HTMLDivElement>) => {
        if (!localRef.current) return;
        const rect = localRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        localRef.current.style.setProperty("--mouse-x", `${x}px`);
        localRef.current.style.setProperty("--mouse-y", `${y}px`);
        
        if (onMouseMove) {
          onMouseMove(e);
        }
      },
      [onMouseMove]
    );

    return (
      <div
        ref={localRef}
        onMouseMove={handleMouseMove}
        className={cn(
          "glow-card group relative overflow-hidden transition-colors duration-300",
          className
        )}
        style={
          {
            "--glow-color": glowColor,
            "--glow-radius": `${glowRadius}px`,
          } as React.CSSProperties
        }
        {...props}
      >
        {/* Glow overlay layer */}
        <div
          className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(var(--glow-radius) circle at var(--mouse-x, 0px) var(--mouse-y, 0px), var(--glow-color), transparent 60%)`,
          }}
        />
        {/* Glow border outline highlight */}
        <div
          className="pointer-events-none absolute -inset-[1px] -z-20 rounded-[inherit] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(var(--glow-radius) circle at var(--mouse-x, 0px) var(--mouse-y, 0px), var(--glow-color), transparent 50%)`,
            mask: "linear-gradient(#fff 0 0) content-box exclude, linear-gradient(#fff 0 0)",
            WebkitMask: "linear-gradient(#fff 0 0) content-box exclude, linear-gradient(#fff 0 0)",
          }}
        />
        {children}
      </div>
    );
  }
);

GlowCard.displayName = "GlowCard";
