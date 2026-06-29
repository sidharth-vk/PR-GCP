"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

interface Stat {
  value: string;
  label: string;
}

interface StatsRowProps {
  stats: Stat[];
}

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";

export default function StatsRow({ stats }: StatsRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = rowRef.current?.querySelectorAll(".stat-item");
      if (items?.length) {
        gsap.fromTo(items, { opacity: 0, y: 30 }, {
          opacity: 1, y: 0, stagger: 0.12, duration: 0.8, ease: "expo.out",
          scrollTrigger: { trigger: rowRef.current, start: "top 80%", toggleActions: "play none none none" },
        });
      }
    }, rowRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rowRef}
      style={{
        background: "#f8f6ef",
        padding: "clamp(3.5rem, 7vh, 6rem) clamp(2rem, 4vw, 5rem)",
        display: "grid",
        gridTemplateColumns: `repeat(${stats.length}, 1fr)`,
        width: "100%",
        boxSizing: "border-box",
      }}
    >
      {stats.map((stat, i) => (
        <div
          key={i}
          className="stat-item"
          style={{
            opacity: 0,
            padding: "0 clamp(1rem, 2vw, 2.5rem)",
            borderLeft: i > 0 ? "1px solid rgba(26,24,20,0.1)" : "none",
          }}
        >
          <span style={{
            fontFamily: SERIF, fontSize: "clamp(2rem, 3.8vw, 4rem)", fontWeight: 300,
            color: "#1a1814", lineHeight: 1, display: "block", letterSpacing: "-0.01em",
            whiteSpace: "nowrap",
          }}>
            {stat.value}
          </span>
          <span style={{
            fontFamily: SANS, fontSize: "clamp(0.78rem, 0.95vw, 0.88rem)", fontWeight: 600,
            letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(26,24,20,0.5)",
            display: "block", marginTop: "0.6rem", whiteSpace: "nowrap",
          }}>
            {stat.label}
          </span>
        </div>
      ))}
    </div>
  );
}
