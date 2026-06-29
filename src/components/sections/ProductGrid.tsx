"use client";

import { useEffect, useRef } from "react";
import { gsap } from "@/lib/gsap";
import SectionHeader from "./SectionHeader";

interface Product {
  name: string;
  note: string;
  image: string;
}

interface ProductGridProps {
  subtitle: string;
  title: string;
  description: string;
  products: Product[];
  logoMode?: boolean;
}

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";

export default function ProductGrid({ subtitle, title, description, products, logoMode = false }: ProductGridProps) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll(".product-card");
      if (cards?.length) {
        gsap.fromTo(cards, { opacity: 0, y: 50 }, {
          opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: "expo.out",
          scrollTrigger: { trigger: gridRef.current, start: "top 80%", toggleActions: "play none none none" },
        });
      }

      const images = gridRef.current?.querySelectorAll(".product-img");
      if (images?.length) {
        gsap.fromTo(images, { scale: 1.2 }, {
          scale: 1, stagger: 0.1, duration: 1.2, ease: "power2.out",
          scrollTrigger: { trigger: gridRef.current, start: "top 80%", toggleActions: "play none none none" },
        });
      }
    }, gridRef);
    return () => ctx.revert();
  }, []);

  return (
    <section style={{ background: "#f8f6ef" }}>
      <SectionHeader subtitle={subtitle} title={title} description={description} />

      <div
        ref={gridRef}
        style={{
          display: "grid",
          gridTemplateColumns: `repeat(${Math.min(products.length, 3)}, 1fr)`,
          gap: "clamp(1rem, 2vw, 2rem)",
          padding: "0 3vw clamp(4rem, 8vh, 8rem)",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        {products.map((product, i) => (
          <div key={i} className="product-card" style={{ opacity: 0 }}>
            {logoMode ? (
              /* Logo card — dark background, logo centered */
              <div style={{
                background: "#1a1814",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                aspectRatio: "4/3",
                padding: "clamp(1.5rem, 4vw, 3rem)",
                marginBottom: "clamp(1rem, 2vh, 1.5rem)",
                overflow: "hidden",
              }}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-img"
                  style={{
                    maxWidth: "80%",
                    maxHeight: "100%",
                    width: "auto",
                    height: "auto",
                    objectFit: "contain",
                    display: "block",
                    willChange: "transform",
                    filter: "brightness(0) invert(1)",
                  }}
                />
              </div>
            ) : (
              /* Bottle card — original behaviour */
              <div style={{ overflow: "hidden", marginBottom: "clamp(1rem, 2vh, 1.5rem)" }}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="product-img"
                  style={{
                    width: "100%",
                    aspectRatio: "3/4",
                    objectFit: "cover",
                    display: "block",
                    willChange: "transform",
                  }}
                />
              </div>
            )}

            {/* Name */}
            <h4 style={{
              fontFamily: SERIF,
              fontSize: "clamp(1.2rem, 2vw, 1.6rem)",
              fontWeight: 400,
              textTransform: "uppercase",
              color: "#1a1814",
              letterSpacing: "0.02em",
              margin: "0 0 0.5rem",
            }}>
              {product.name}
            </h4>

            {/* Note */}
            <p style={{
              fontFamily: SANS,
              fontSize: "clamp(0.6rem, 0.75vw, 0.72rem)",
              fontWeight: 600,
              letterSpacing: "0.04em",
              textTransform: "uppercase",
              color: "rgba(26,24,20,0.55)",
              lineHeight: 1.65,
            }}>
              {product.note}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
