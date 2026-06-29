"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";
import PageHero from "@/components/sections/PageHero";
import BrandsInFocus from "@/components/sections/BrandsInFocus";
import ContactsCTA from "@/components/sections/ContactsCTA";
import PanelSection from "@/components/sections/PanelSection";
import { LEADERSHIP, LEADERSHIP_AS_OF } from "@/content/india";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";

export default function LeadershipPage() {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gridRef.current?.querySelectorAll(".leader-card");
      if (cards?.length) {
        gsap.fromTo(cards, { opacity: 0, y: 40 }, {
          opacity: 1, y: 0, stagger: 0.1, duration: 0.8, ease: "expo.out",
          scrollTrigger: { trigger: gridRef.current, start: "top 80%", toggleActions: "play none none none" },
        });
      }
    }, gridRef);

    return () => { ctx.revert(); };
  }, []);

  return (
    <PageWrapper pageName="Leadership">
      <InnerPageHeader />
      <main style={{ background: "#f8f6ef" }}>
        {/* Hero — pinned, leadership grid slides over it */}
        <PanelSection>
          <PageHero
            title="Leadership"
            subtitle="Our Team"
            description={`The leadership team driving Pernod Ricard India's strategy, operations, and culture. As of ${LEADERSHIP_AS_OF}.`}
            backgroundImage="https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1920&q=80"
          />
        </PanelSection>

        {/* Leadership grid — last content section, no pin */}
        <PanelSection>
        <section style={{ padding: "clamp(4rem, 8vh, 8rem) 3vw", maxWidth: "1200px", margin: "0 auto" }}>
          <div
            ref={gridRef}
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "clamp(2rem, 4vw, 4rem)",
            }}
          >
            {LEADERSHIP.map((leader, i) => (
              <div key={i} className="leader-card" style={{ opacity: 0 }}>
                {/* Portrait placeholder */}
                <div style={{
                  width: "100%", aspectRatio: "3/4", background: "#e3e0d5",
                  marginBottom: "clamp(1rem, 2vh, 1.5rem)",
                  display: "flex", alignItems: "center", justifyContent: "center",
                }}>
                  <span style={{ fontFamily: SERIF, fontSize: "clamp(3rem, 6vw, 5rem)", color: "rgba(26,24,20,0.08)", textTransform: "uppercase" }}>
                    {leader.name.charAt(0)}
                  </span>
                </div>

                <h3 style={{
                  fontFamily: SERIF, fontSize: "clamp(1.3rem, 2vw, 1.8rem)", fontWeight: 400,
                  textTransform: "uppercase", color: "#1a1814", letterSpacing: "0.02em", margin: "0 0 0.4rem",
                }}>
                  {leader.name}
                </h3>

                <p style={{
                  fontFamily: SANS, fontSize: "clamp(0.6rem, 0.75vw, 0.72rem)", fontWeight: 600,
                  letterSpacing: "0.04em", textTransform: "uppercase", color: "rgba(26,24,20,0.5)", lineHeight: 1.5,
                }}>
                  {leader.role}
                </p>
              </div>
            ))}
          </div>
        </section>
        </PanelSection>

        <BrandsInFocus subtitle="Our portfolio" title="The brands they lead" />

        <ContactsCTA />
      </main>
    </PageWrapper>
  );
}
