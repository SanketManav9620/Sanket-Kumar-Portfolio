"use client";

import React, { useRef, useState } from "react";
import { useIsTouch } from "@/hooks/useIsTouch";
import { cn } from "@/lib/utils";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  spotlightColor?: string;
  size?: number;
}

export function SpotlightCard({
  children,
  className,
  spotlightColor = "rgba(178, 58, 91, 0.2)",
  size = 350,
  ...props
}: SpotlightCardProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const isTouch = useIsTouch();
  const [opacity, setOpacity] = useState<number>(0);

  // Pointer position is written to CSS variables directly, so tracking the
  // mouse doesn't re-render the card (and all its children) on every move.
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (isTouch || !divRef.current) return;

    const rect = divRef.current.getBoundingClientRect();
    divRef.current.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
    divRef.current.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
  };

  const handleMouseEnter = () => {
    if (!isTouch) setOpacity(1);
  };

  const handleMouseLeave = () => {
    setOpacity(0);
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={cn(
        "relative overflow-hidden rounded-2xl border border-[#F5EBE0]/[0.16] bg-[#4E3F33] p-6 transition-all duration-300 hover:border-primary/40 card-hover-lift shadow-[0_12px_28px_-16px_rgba(58,40,26,0.55)]",
        className
      )}
      {...props}
    >
      {!isTouch && (
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            opacity,
            background: `radial-gradient(${size}px circle at var(--spot-x, 0px) var(--spot-y, 0px), ${spotlightColor}, transparent 80%)`,
          }}
          aria-hidden="true"
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
