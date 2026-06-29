"use client";

import { useEffect, useRef } from "react";
import { gsap, ScrollTrigger } from "@/lib/gsap";

interface IntroSectionProps {
  image: string;
  body: string;
  wide?: boolean;
}

const SERIF = "var(--font-playfair), Georgia, serif";
const EASE = "expo.out";

export default function IntroSection({ image, body, wide = false }: IntroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image scale reveal
      if (imageRef.current) {
        gsap.fromTo(imageRef.current,
          { scale: 1.5 },
          { scale: 1, duration: 1.4, ease: "power2.out",
            scrollTrigger: { trigger: imageRef.current, start: "top 85%", toggleActions: "play none none none" }
          }
        );
      }

      // Text word-by-word reveal
      if (textRef.current) {
        const words = textRef.current.querySelectorAll(".word-inner");
        if (words.length) {
          gsap.fromTo(words,
            { yPercent: 100 },
            { yPercent: 0, stagger: 0.03, duration: 0.8, ease: EASE,
              scrollTrigger: { trigger: textRef.current, start: "top 80%", toggleActions: "play none none none" }
            }
          );
        }
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Split body into words for animation
  const renderWords = () => {
    return body.split(" ").map((word, i) => (
      <span key={i} style={{ display: "inline-block", overflow: "hidden", verticalAlign: "top" }}>
        <span className="word-inner" style={{ display: "inline-block", willChange: "transform" }}>
          {word}
        </span>
        {i < body.split(" ").length - 1 && "\u00A0"}
      </span>
    ));
  };

  return (
    <section
      ref={sectionRef}
      style={{
        background: "#f8f6ef",
        padding: "clamp(4rem, 8vh, 8rem) 3vw",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Image with scale reveal */}
      <div style={{ overflow: "hidden", width: wide ? "100%" : "clamp(280px, 35vw, 450px)", maxWidth: wide ? "900px" : undefined }}>
        <div ref={imageRef} style={{ willChange: "transform" }}>
          <img
            src={image}
            alt=""
            style={{ width: "100%", height: "auto", display: "block", aspectRatio: wide ? "16/9" : "4/5", objectFit: "cover" }}
          />
        </div>
      </div>

      {/* Large body text */}
      <p
        ref={textRef}
        style={{
          fontFamily: SERIF,
          fontStyle: "italic",
          fontSize: "clamp(1.1rem, 2.2vw, 1.75rem)",
          fontWeight: 400,
          lineHeight: 1.5,
          textTransform: "uppercase",
          color: "#1a1814",
          textAlign: "center",
          maxWidth: "900px",
          marginTop: "clamp(3rem, 6vh, 6rem)",
        }}
      >
        {renderWords()}
      </p>
    </section>
  );
}
