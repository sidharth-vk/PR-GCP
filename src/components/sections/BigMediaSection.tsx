"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import SectionHeader from "./SectionHeader";

interface BigMediaSectionProps {
  subtitle: string;
  title: string;
  description: string;
  image: string;
  body?: string;
}

const SANS = "var(--font-inter), system-ui, sans-serif";

export default function BigMediaSection({ subtitle, title, description, image, body }: BigMediaSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (imageRef.current) {
        gsap.fromTo(imageRef.current,
          { scale: 1.3 },
          {
            scale: 1, ease: "none",
            scrollTrigger: {
              trigger: imageRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.5,
            },
          }
        );
      }

      if (bodyRef.current) {
        gsap.fromTo(bodyRef.current,
          { opacity: 0, y: 20 },
          {
            opacity: 1, y: 0, duration: 0.8, ease: "power2.out",
            scrollTrigger: { trigger: bodyRef.current, start: "top 85%", toggleActions: "play none none none" },
          }
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} style={{ background: "#f8f6ef" }}>
      <SectionHeader subtitle={subtitle} title={title} description={description} />

      {/* Full-width image with parallax scale */}
      <div style={{ overflow: "hidden", margin: "0 3vw" }}>
        <div ref={imageRef} style={{ willChange: "transform" }}>
          <img
            src={image}
            alt={title}
            style={{
              width: "100%",
              height: "auto",
              display: "block",
              aspectRatio: "16/9",
              objectFit: "cover",
            }}
          />
        </div>
      </div>

      {/* Optional body text below image */}
      {body && (
        <p
          ref={bodyRef}
          style={{
            fontFamily: SANS,
            fontSize: "clamp(0.65rem, 0.85vw, 0.8rem)",
            fontWeight: 700,
            letterSpacing: "0.04em",
            textTransform: "uppercase",
            color: "#1a1814",
            textAlign: "center",
            maxWidth: "800px",
            margin: "clamp(2rem, 4vh, 4rem) auto 0",
            padding: "0 3vw",
            lineHeight: 1.7,
            opacity: 0,
          }}
        >
          {body}
        </p>
      )}

      <div style={{ height: "clamp(3rem, 6vh, 6rem)" }} />
    </section>
  );
}
