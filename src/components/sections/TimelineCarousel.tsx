"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import SectionHeader from "./SectionHeader";

interface Milestone {
  year: string;
  text: string;
  title?: string;
}

interface TimelineCarouselProps {
  subtitle: string;
  title: string;
  description: string;
  milestones: Milestone[];
}

/* ── milestone brand images ──────────────────────────────────── */
const YEAR_IMAGE: Record<string, string> = {
  "1715": "/images/pernod-lifestyle/21-maison_martell_interior_2880x1234.jpg",
  "1780": "/images/pernod-lifestyle/27-jameson_distillery_bow_st_bar.jpg",
  "1824": "/images/pernod-lifestyle/33-the_glenlivet_distillery.jpg",
  "1827": "/images/pernod-lifestyle/34-mumm_moulin_verzenay.jpg",
  "1979": "/images/india/territory-gurugram.jpg",
  "1993": "/images/india/contact-building.jpg",
  "1995": "/images/india/story-heritage.jpg",
};

/* ── milestone brand logos ───────────────────────────────────── */
const YEAR_LOGO: Record<string, string> = {
  "1715": "/images/pernod/43-martell_logo_240.png",
  "1780": "/images/pernod/40-brand-jameson-logo-240px.png",
  "1824": "/images/pernod/48-the-glenlivet_logo_240.png",
  "1827": "/images/pernod/44-brand-mumm-logo-240px.png",
  "1909": "/images/pernod/38-chivas_logo_blue_240.png",
  "1934": "/images/pernod/39-havana_club_logo-resize_blue.png",
  "1975": "/images/pernod/46-brand-ricard-logo-240px.png",
  "1979": "/images/pernod/35-brand-absolut-logo-240px_1.png",
  "1995": "/images/pernod/96-royal-stag-logo-240.png",
  "2001": "/images/pernod/85-100-pipers_240.png",
};

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS  = "var(--font-inter), system-ui, sans-serif";
const INK   = "#1a1814";
const CREAM = "#f8f6ef";

export default function TimelineCarousel({ subtitle, title, description, milestones }: TimelineCarouselProps) {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const rows = listRef.current?.querySelectorAll(".tl-row");
      if (!rows?.length) return;
      rows.forEach((row) => {
        gsap.fromTo(
          row.querySelectorAll(".tl-reveal"),
          { opacity: 0, y: 28 },
          {
            opacity: 1, y: 0, stagger: 0.07, duration: 0.9, ease: "expo.out",
            scrollTrigger: { trigger: row, start: "top 85%", toggleActions: "play none none none" },
          }
        );
      });
    }, listRef);
    return () => ctx.revert();
  }, []);

  return (
    <section style={{ background: CREAM, paddingBottom: "clamp(5rem, 10vh, 9rem)" }}>
      <SectionHeader subtitle={subtitle} title={title} description={description} />

      <div ref={listRef} style={{ position: "relative", maxWidth: "1200px", margin: "0 auto", padding: "0 clamp(1.5rem, 4vw, 5rem)" }}>

        {/* vertical rule */}
        <div style={{
          position: "absolute",
          left: "clamp(1.5rem, 4vw, 5rem)",
          top: 0, bottom: 0,
          width: "1px",
          background: "rgba(26,24,20,0.1)",
          pointerEvents: "none",
        }} />

        {milestones.map((m, i) => {
          const img = YEAR_IMAGE[m.year] ?? null;
          const isLast = i === milestones.length - 1;

          /* split text: first sentence is title, rest is body */
          const sentences = m.text.split(/\.\s+/);
          const milestoneTitle = sentences[0];
          const milestoneBody  = sentences.slice(1).join(". ") + (sentences.length > 1 ? "." : "");

          return (
            <div
              key={i}
              className="tl-row"
              style={{
                display: "grid",
                gridTemplateColumns: "8rem 1fr",
                gap: "clamp(1.5rem, 3vw, 4rem)",
                paddingTop: i === 0 ? 0 : "clamp(2.5rem, 5vh, 4rem)",
                paddingBottom: isLast ? 0 : "clamp(2.5rem, 5vh, 4rem)",
                borderBottom: isLast ? "none" : "1px solid rgba(26,24,20,0.08)",
                alignItems: "start",
                position: "relative",
              }}
            >
              {/* ── Year column ── */}
              <div style={{ position: "relative", paddingLeft: "1.5rem" }}>
                {/* dot on line */}
                <span style={{
                  position: "absolute",
                  left: "-0.3rem",
                  top: "0.55rem",
                  width: "0.55rem",
                  height: "0.55rem",
                  borderRadius: "50%",
                  background: i === 0 || m.year === "Today" ? INK : CREAM,
                  border: `1px solid ${INK}`,
                  zIndex: 2,
                }} />
                <div
                  className="tl-reveal"
                  style={{
                    fontFamily: SERIF,
                    fontSize: "clamp(1.4rem, 2.5vw, 2rem)",
                    fontWeight: 300,
                    color: INK,
                    lineHeight: 1,
                    letterSpacing: "-0.01em",
                    opacity: 0,
                  }}
                >
                  {m.year}
                </div>
              </div>

              {/* ── Content column ── */}
              <div style={{ display: "grid", gridTemplateColumns: img ? "1fr auto" : "1fr", gap: "clamp(2rem, 4vw, 5rem)", alignItems: "start" }}>
                <div>
                  <h3
                    className="tl-reveal"
                    style={{
                      fontFamily: SERIF,
                      fontSize: "clamp(1.1rem, 2vw, 1.6rem)",
                      fontWeight: 400,
                      textTransform: "uppercase",
                      color: INK,
                      margin: "0 0 clamp(0.5rem, 1vh, 0.75rem)",
                      lineHeight: 1.1,
                      opacity: 0,
                    }}
                  >
                    {milestoneTitle}
                  </h3>
                  {milestoneBody && (
                    <p
                      className="tl-reveal"
                      style={{
                        fontFamily: SANS,
                        fontSize: "clamp(0.82rem, 1vw, 0.95rem)",
                        fontWeight: 400,
                        color: "rgba(26,24,20,0.58)",
                        lineHeight: 1.8,
                        margin: 0,
                        maxWidth: "52ch",
                        opacity: 0,
                      }}
                    >
                      {milestoneBody}
                    </p>
                  )}
                </div>

                {/* ── Brand image for key milestones ── */}
                {img && (
                  <div
                    className="tl-reveal"
                    style={{
                      width: "clamp(100px, 14vw, 180px)",
                      flexShrink: 0,
                      overflow: "hidden",
                      opacity: 0,
                    }}
                  >
                    <img
                      src={img}
                      alt={milestoneTitle}
                      style={{
                        width: "100%",
                        aspectRatio: "3/2",
                        objectFit: "cover",
                        display: "block",
                        filter: "grayscale(0.15)",
                      }}
                    />
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
