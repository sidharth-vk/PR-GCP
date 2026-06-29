"use client";

import { useState } from "react";

interface FaqItem {
  q: string;
  a: string;
}

interface FaqAccordionProps {
  title?: string;
  subtitle?: string;
  items: FaqItem[];
}

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";
const INK = "#1a1814";

export default function FaqAccordion({ title = "Answers", subtitle, items }: FaqAccordionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section style={{ background: "#f8f6ef", padding: "clamp(4rem, 8vh, 8rem) 3vw" }}>
      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        <div style={{ marginBottom: "clamp(2.5rem, 5vh, 4rem)" }}>
          {subtitle && (
            <p style={{
              fontFamily: SANS, fontSize: "0.6rem", fontWeight: 700,
              letterSpacing: "0.2em", textTransform: "uppercase" as const,
              color: "rgba(26,24,20,0.4)", marginBottom: "0.6rem",
            }}>
              {subtitle}
            </p>
          )}
          <h2 style={{
            fontFamily: SERIF, fontSize: "clamp(2.5rem, 5vw, 4rem)",
            fontWeight: 300, textTransform: "uppercase" as const,
            color: INK, lineHeight: 1.05, margin: 0,
          }}>
            {title}
          </h2>
        </div>

        <div>
          {items.map((item, i) => {
            const isOpen = openIdx === i;
            return (
              <div
                key={i}
                style={{
                  borderTop: "1px solid rgba(26,24,20,0.12)",
                  ...(i === items.length - 1 ? { borderBottom: "1px solid rgba(26,24,20,0.12)" } : {}),
                }}
              >
                <button
                  onClick={() => setOpenIdx(isOpen ? null : i)}
                  style={{
                    width: "100%", background: "none", border: "none", cursor: "pointer",
                    padding: "clamp(1.2rem, 2.5vh, 1.8rem) 0",
                    display: "flex", justifyContent: "space-between", alignItems: "center", gap: "2rem",
                    textAlign: "left" as const,
                  }}
                >
                  <span style={{
                    fontFamily: SANS, fontSize: "clamp(0.65rem, 0.85vw, 0.8rem)",
                    fontWeight: 700, letterSpacing: "0.1em",
                    textTransform: "uppercase" as const, color: INK,
                  }}>
                    {item.q}
                  </span>
                  <span style={{
                    fontFamily: SERIF, fontSize: "1.6rem", color: "rgba(26,24,20,0.35)",
                    flexShrink: 0, lineHeight: 1, display: "inline-block",
                    transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                    transition: "transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)",
                  }}>
                    +
                  </span>
                </button>
                <div style={{
                  overflow: "hidden",
                  maxHeight: isOpen ? "400px" : "0px",
                  transition: "max-height 0.45s cubic-bezier(0.16, 1, 0.3, 1)",
                }}>
                  <p style={{
                    fontFamily: SANS, fontSize: "clamp(0.62rem, 0.78vw, 0.75rem)",
                    fontWeight: 500, letterSpacing: "0.04em",
                    textTransform: "uppercase" as const, color: "rgba(26,24,20,0.6)",
                    lineHeight: 1.8, paddingBottom: "clamp(1.2rem, 2.5vh, 1.8rem)",
                    maxWidth: "700px", margin: 0,
                  }}>
                    {item.a}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
