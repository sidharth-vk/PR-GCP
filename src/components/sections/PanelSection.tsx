"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface PanelSectionProps {
  children: React.ReactNode;
  background?: string;
  pin?: boolean;
}

/**
 * Simple panel entrance: each section fades/slides up slightly
 * as it enters the viewport, with a subtle shadow on top edge.
 * No complex pinning — just clean scroll-triggered reveals.
 */
export default function PanelSection({
  children,
  background = "#f8f6ef",
}: PanelSectionProps) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!panelRef.current) return;

    const ctx = gsap.context(() => {
      // Subtle clip-path reveal as section enters viewport
      gsap.fromTo(
        panelRef.current,
        { clipPath: "inset(3% 2% 0% 2%)" },
        {
          clipPath: "inset(0% 0% 0% 0%)",
          ease: "none",
          scrollTrigger: {
            trigger: panelRef.current,
            start: "top 95%",
            end: "top 30%",
            scrub: 0.8,
          },
        }
      );
    }, panelRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={panelRef}
      style={{
        position: "relative",
        background,
        width: "100%",
      }}
    >
      {children}
    </div>
  );
}
