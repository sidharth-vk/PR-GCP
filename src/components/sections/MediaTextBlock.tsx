"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";

interface MediaTextItem {
  label: string;
  body: string;
  image: string;
}

interface MediaTextBlockProps {
  items: MediaTextItem[];
}

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";
const EASE = "expo.out";

export default function MediaTextBlock({ items }: MediaTextBlockProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate each pair
      const pairs = sectionRef.current?.querySelectorAll(".media-text-pair");
      pairs?.forEach((pair) => {
        const img = pair.querySelector(".mt-image-inner");
        const label = pair.querySelector(".mt-label");
        const body = pair.querySelector(".mt-body");

        if (img) {
          gsap.fromTo(img, { scale: 1.5 }, {
            scale: 1, duration: 1.4, ease: "power2.out",
            scrollTrigger: { trigger: pair, start: "top 85%", toggleActions: "play none none none" },
          });
        }

        if (label) {
          gsap.fromTo(label, { opacity: 0, y: 12 }, {
            opacity: 1, y: 0, duration: 0.6, ease: EASE,
            scrollTrigger: { trigger: pair, start: "top 75%", toggleActions: "play none none none" },
          });
        }

        if (body) {
          gsap.fromTo(body, { opacity: 0, y: 20 }, {
            opacity: 1, y: 0, duration: 0.8, ease: "power2.out",
            scrollTrigger: { trigger: pair, start: "top 75%", toggleActions: "play none none none" },
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={sectionRef} style={{ background: "#f8f6ef", padding: "0 3vw" }}>
      {items.map((item, i) => {
        const reversed = i % 2 !== 0;

        return (
          <div
            key={i}
            className="media-text-pair"
            style={{
              display: "flex",
              flexDirection: reversed ? "row-reverse" : "row",
              gap: "clamp(2rem, 5vw, 5rem)",
              alignItems: "flex-start",
              padding: "clamp(3rem, 6vh, 6rem) 0",
              maxWidth: "1200px",
              margin: "0 auto",
              flexWrap: "wrap",
            }}
          >
            {/* Image */}
            <div style={{
              flex: "0 0 clamp(200px, 35vw, 405px)",
              overflow: "hidden",
            }}>
              <div className="mt-image-inner" style={{ willChange: "transform" }}>
                <img
                  src={item.image}
                  alt={item.label}
                  style={{
                    width: "100%",
                    height: "auto",
                    display: "block",
                    aspectRatio: "4/5",
                    objectFit: "cover",
                  }}
                />
              </div>
            </div>

            {/* Text */}
            <div style={{
              flex: 1,
              minWidth: "280px",
              paddingTop: "clamp(1rem, 2vw, 2rem)",
            }}>
              <p
                className="mt-label"
                style={{
                  fontFamily: SANS,
                  fontSize: "clamp(0.6rem, 0.75vw, 0.72rem)",
                  fontWeight: 700,
                  letterSpacing: "0.2em",
                  textTransform: "uppercase",
                  color: "#1a1814",
                  marginBottom: "clamp(0.75rem, 1.5vw, 1.25rem)",
                  opacity: 0,
                }}
              >
                {item.label}
              </p>

              <p
                className="mt-body"
                style={{
                  fontFamily: SERIF,
                  fontStyle: "italic",
                  fontSize: "clamp(1rem, 2vw, 1.6rem)",
                  fontWeight: 400,
                  lineHeight: 1.45,
                  textTransform: "uppercase",
                  color: "#1a1814",
                  opacity: 0,
                }}
              >
                {item.body}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
