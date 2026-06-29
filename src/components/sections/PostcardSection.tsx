"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

interface PostcardSectionProps {
  subtitle: string;
  titleLine1: string;
  titleLine2: string;
  image: string;
  description: string;
  reverse?: boolean;
}

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS  = "var(--font-inter), system-ui, sans-serif";
const INK   = "#1a1814";
const EASE  = "expo.out";

export default function PostcardSection({
  subtitle,
  titleLine1,
  titleLine2,
  image,
  description,
  reverse = false,
}: PostcardSectionProps) {
  const sectionRef  = useRef<HTMLElement>(null);
  const imageRef    = useRef<HTMLDivElement>(null);
  const contentRef  = useRef<HTMLDivElement>(null);

  // Extract number from e.g. "Pillar 01" → "01"
  const pillarNum = subtitle.split(" ").pop() ?? "";

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── content stagger ── */
      const reveals = contentRef.current?.querySelectorAll(".pc-reveal");
      if (reveals?.length) {
        gsap.fromTo(
          reveals,
          { opacity: 0, y: 28 },
          {
            opacity: 1, y: 0,
            stagger: 0.1, duration: 1, ease: EASE,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 70%",
              toggleActions: "play none none none",
            },
          }
        );
      }

      /* ── image parallax ── */
      if (imageRef.current) {
        gsap.fromTo(
          imageRef.current,
          { scale: 1.12, yPercent: -4 },
          {
            scale: 1, yPercent: 0,
            duration: 1.8, ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 90%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  /* ─── image column ─────────────────────────────────── */
  const imageCol = (
    <div style={{ position: "relative", overflow: "hidden" }}>
      <div
        ref={imageRef}
        style={{ position: "absolute", inset: 0, willChange: "transform" }}
      >
        <img
          src={image}
          alt={`${titleLine1} ${titleLine2}`}
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>

      {/* subtle gradient towards text side */}
      <div style={{
        position: "absolute", inset: 0, pointerEvents: "none",
        background: reverse
          ? "linear-gradient(to left, rgba(248,246,239,0.18) 0%, transparent 40%)"
          : "linear-gradient(to right, rgba(248,246,239,0.18) 0%, transparent 40%)",
      }} />
    </div>
  );

  /* ─── content column ────────────────────────────────── */
  const contentCol = (
    <div
      ref={contentRef}
      style={{
        position: "relative",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "clamp(5rem, 9vh, 9rem) clamp(3rem, 6vw, 8rem)",
        /* thin separator on the image-adjacent side */
        ...(reverse
          ? { borderRight: "1px solid rgba(26,24,20,0.10)" }
          : { borderLeft:  "1px solid rgba(26,24,20,0.10)" }),
      }}
    >
      {/* ── ghost pillar number ── */}
      <span
        aria-hidden
        style={{
          position: "absolute",
          bottom: "clamp(1.5rem, 4vh, 4rem)",
          right: reverse ? "auto" : "clamp(2rem, 4vw, 5rem)",
          left:  reverse ? "clamp(2rem, 4vw, 5rem)" : "auto",
          fontFamily: SERIF,
          fontSize: "clamp(9rem, 17vw, 20rem)",
          fontWeight: 400,
          color: "rgba(26,24,20,0.045)",
          lineHeight: 1,
          userSelect: "none",
          pointerEvents: "none",
          letterSpacing: "-0.04em",
        }}
      >
        {pillarNum}
      </span>

      {/* ── pillar tag ── */}
      <p
        className="pc-reveal"
        style={{
          fontFamily: SANS, fontSize: "0.65rem", fontWeight: 700,
          letterSpacing: "0.22em", textTransform: "uppercase",
          color: "rgba(26,24,20,0.36)",
          marginBottom: "1.8rem", opacity: 0,
          display: "inline-flex", alignItems: "center", gap: "0.6rem",
        }}
      >
        <span style={{
          display: "inline-block", width: "1.8rem", height: "1px",
          background: "rgba(26,24,20,0.3)",
        }} />
        {subtitle}
      </p>

      {/* ── title line 1 — serif uppercase ── */}
      <h3
        className="pc-reveal"
        style={{
          fontFamily: SERIF,
          fontSize: "clamp(2.4rem, 5vw, 4.5rem)",
          fontWeight: 400,
          textTransform: "uppercase",
          color: INK, lineHeight: 1,
          margin: 0, letterSpacing: "0.03em",
          opacity: 0,
        }}
      >
        {titleLine1}
      </h3>

      {/* ── title line 2 — serif italic ── */}
      <h3
        className="pc-reveal"
        style={{
          fontFamily: SERIF, fontStyle: "italic",
          fontSize: "clamp(3rem, 6vw, 5.5rem)",
          fontWeight: 400,
          color: INK, lineHeight: 0.88,
          margin: "-0.1em 0 0", letterSpacing: "-0.01em",
          opacity: 0,
        }}
      >
        {titleLine2}
      </h3>

      {/* ── thin rule ── */}
      <div
        className="pc-reveal"
        style={{
          width: "3.5rem", height: "1px",
          background: "rgba(26,24,20,0.22)",
          margin: "clamp(2.2rem, 4.5vh, 3.5rem) 0",
          opacity: 0,
        }}
      />

      {/* ── description ── */}
      <p
        className="pc-reveal"
        style={{
          fontFamily: SANS,
          fontSize: "clamp(0.95rem, 1.15vw, 1.1rem)",
          fontWeight: 400,
          color: "rgba(26,24,20,0.62)",
          lineHeight: 1.85,
          maxWidth: "34ch",
          opacity: 0,
        }}
      >
        {description}
      </p>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      style={{
        background: "#f8f6ef",
        minHeight: "100vh",
        display: "grid",
        gridTemplateColumns: reverse ? "40fr 60fr" : "60fr 40fr",
        gridTemplateRows: "1fr",
      }}
    >
      {reverse ? <>{contentCol}{imageCol}</> : <>{imageCol}{contentCol}</>}
    </section>
  );
}
