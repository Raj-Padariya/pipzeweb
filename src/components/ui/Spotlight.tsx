"use client";

import type { PointerEvent, ReactNode } from "react";

type SpotlightProps = {
  children: ReactNode;
  className?: string;
};

// Glass card whose purple glow follows the pointer (see .spotlight in globals.css).
export function Spotlight({ children, className = "" }: SpotlightProps) {
  function handleMove(event: PointerEvent<HTMLDivElement>) {
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--my", `${event.clientY - rect.top}px`);
  }

  return (
    <div onPointerMove={handleMove} className={`glass spotlight rounded-3xl ${className}`}>
      {children}
    </div>
  );
}
