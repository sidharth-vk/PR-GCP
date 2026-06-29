"use client";

import { useEffect, useRef, ReactNode } from "react";

interface StackedCardProps {
  children: ReactNode;
  zIndex?: number;
}

export default function StackedCard({ children, zIndex = 2 }: StackedCardProps) {
  const outerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    outer.style.paddingLeft  = "10%";
    outer.style.paddingRight = "10%";

    const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
    let rafId: number | null = null;

    const update = () => {
      const rect = outer.getBoundingClientRect();
      const vh   = window.innerHeight;
      const raw      = (vh - rect.top) / (vh * 0.25);
      const progress = easeOut(Math.max(0, Math.min(1, raw)));
      const pad = 10 * (1 - progress);
      outer.style.paddingLeft  = `${pad.toFixed(3)}%`;
      outer.style.paddingRight = `${pad.toFixed(3)}%`;
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(() => { update(); rafId = null; });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();

    return () => {
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div ref={outerRef} style={{ position: "relative", zIndex, width: "100%" }}>
      <div
        style={{
          background: "#f8f6ef",
          overflow: "hidden",
          boxShadow: "0 -12px 60px rgba(0,0,0,0.22)",
          minHeight: "100vh",
        }}
      >
        {children}
      </div>
    </div>
  );
}
