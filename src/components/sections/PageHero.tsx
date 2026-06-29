"use client";

import { useEffect, useRef, useCallback } from "react";
import { gsap } from "@/lib/gsap";

interface PageHeroProps {
  title: string;
  subtitle: string;
  description: string;
  backgroundImage: string;
  backgroundVideo?: string;
}

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";
const EASE = "expo.out";

export default function PageHero({ title, subtitle, description, backgroundImage, backgroundVideo }: PageHeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const descRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: EASE } });

      // Overlay fade
      tl.to(overlayRef.current, { opacity: 0.45, duration: 1.6, ease: "power2.out" }, 0);

      // Subtitle
      if (subtitleRef.current) {
        tl.fromTo(subtitleRef.current, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.8 }, 0.3);
      }

      // Title chars
      const chars = titleRef.current?.querySelectorAll(".char");
      if (chars?.length) {
        tl.fromTo(chars, { yPercent: 120 }, { yPercent: 0, stagger: 0.035, duration: 1, ease: EASE }, 0.4);
      }

      // Description
      if (descRef.current) {
        tl.fromTo(descRef.current, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.8, ease: "power2.out" }, 1);
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Split title into chars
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
    <section
      ref={sectionRef}
      style={{
        position: "relative",
        height: "100vh",
        minHeight: "600px",
        overflow: "hidden",
        background: "#0a0a0a",
      }}
    >
      {/* Background — video if provided, otherwise image */}
      {backgroundVideo ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center",
          }}
        >
          <source src={backgroundVideo} type="video/mp4" />
        </video>
      ) : (
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url('${backgroundImage}')`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            willChange: "transform",
          }}
        />
      )}

      {/* Overlay */}
      <div
        ref={overlayRef}
        style={{
          position: "absolute",
          inset: 0,
          background: "rgba(0,0,0,0.75)",
          willChange: "opacity",
        }}
      />

      {/* Content */}
      <div style={{
        position: "relative",
        zIndex: 10,
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingTop: "10vh",
        paddingInline: "3vw",
      }}>
        {/* Subtitle */}
        <p
          ref={subtitleRef}
          style={{
            fontFamily: SANS,
            fontSize: "14px",
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "rgba(252,247,232,0.6)",
            marginBottom: "0.5rem",
            opacity: 0,
          }}
        >
          {subtitle}
        </p>

        {/* Title */}
        <h1
          ref={titleRef}
          style={{
            fontFamily: SERIF,
            fontSize: "clamp(3.5rem, 15vw, 11.25rem)",
            fontWeight: 400,
            lineHeight: 0.85,
            letterSpacing: "normal",
            textTransform: "uppercase",
            color: "#fcf7e8",
            textAlign: "center",
            margin: 0,
          }}
        >
          {renderTitle()}
        </h1>

        {/* Description */}
        <p
          ref={descRef}
          style={{
            fontFamily: SANS,
            fontSize: "clamp(0.65rem, 0.9vw, 0.8rem)",
            fontWeight: 700,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            color: "rgba(252,247,232,0.55)",
            textAlign: "center",
            maxWidth: "680px",
            lineHeight: 1.7,
            marginTop: "clamp(1.5rem, 3vh, 3rem)",
            opacity: 0,
          }}
        >
          {description}
        </p>
      </div>
    </section>
  );
}
