"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "@/lib/gsap";

interface SectionHeaderProps {
  subtitle: string;
  title: string;
  description: string;
  uppercase?: boolean;
}

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";
const EASE = "expo.out";

export default function SectionHeader({ subtitle, title, description, uppercase = true }: SectionHeaderProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: { ease: EASE },
        scrollTrigger: { trigger: wrapRef.current, start: "top 80%", toggleActions: "play none none none" },
      });

      tl.fromTo(subtitleRef.current, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.6 }, 0);

      const chars = titleRef.current?.querySelectorAll(".char");
      if (chars?.length) {
        tl.fromTo(chars, { yPercent: 110 }, { yPercent: 0, stagger: 0.03, duration: 0.9, ease: EASE }, 0.15);
      }

      tl.fromTo(descRef.current, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.7, ease: "power2.out" }, 0.5);
    }, wrapRef);

    return () => ctx.revert();
  }, []);

  const renderTitle = useCallback(() => {
    return title.split("").map((char, i) => (
      <span key={i} style={{ display: "inline-block", clipPath: "inset(-20% 0)", lineHeight: "inherit" }}>
        <span className="char" style={{ display: "inline-block", willChange: "transform" }}>
          {char === " " ? "\u00A0" : char}
        </span>
      </span>
    ));
  }, [title]);

  return (
    <div
      ref={wrapRef}
      style={{
        textAlign: "center",
        padding: "clamp(2rem, 4vh, 4rem) 3vw clamp(1.5rem, 3vh, 3rem)",
      }}
    >
      <p
        ref={subtitleRef}
        style={{
          fontFamily: SANS,
          fontSize: "clamp(0.6rem, 0.8vw, 0.75rem)",
          fontWeight: 700,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "#1a1814",
          marginBottom: "0.75rem",
          opacity: 0,
        }}
      >
        {subtitle}
      </p>

      <h3
        ref={titleRef}
        style={{
          fontFamily: SERIF,
          fontSize: "clamp(3rem, 7vw, 5.25rem)",
          fontWeight: 400,
          lineHeight: 0.95,
          letterSpacing: "normal",
          textTransform: uppercase ? "uppercase" : "none",
          color: "#1a1814",
          margin: 0,
        }}
      >
        {renderTitle()}
      </h3>

      <p
        ref={descRef}
        style={{
          fontFamily: SANS,
          fontSize: "clamp(0.6rem, 0.8vw, 0.75rem)",
          fontWeight: 700,
          letterSpacing: "0.04em",
          textTransform: uppercase ? "uppercase" : "none",
          color: "#1a1814",
          lineHeight: 1.7,
          maxWidth: "800px",
          margin: "1.5rem auto 0",
          opacity: 0,
        }}
      >
        {description}
      </p>
    </div>
  );
}
