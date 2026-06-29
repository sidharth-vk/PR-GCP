"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";
import PageHero from "@/components/sections/PageHero";
import StatsRow from "@/components/sections/StatsRow";
import BrandsInFocus from "@/components/sections/BrandsInFocus";
import FaqAccordion from "@/components/sections/FaqAccordion";
import ContactsCTA from "@/components/sections/ContactsCTA";
import PanelSection from "@/components/sections/PanelSection";
import { INDIA_STATS, OPERATIONS, OPERATIONS_FAQS } from "@/content/india";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS  = "var(--font-inter), system-ui, sans-serif";
const INK   = "#1a1814";
const CREAM = "#f8f6ef";

const HOW_WE_OPERATE = [
  { title: "Made close to demand", body: "Production and bottling located near the markets they serve, reducing logistics intensity and supporting regional economies." },
  { title: "Resilient supply chain", body: "A diversified network designed to keep quality consistent and supply dependable across the country." },
  { title: "Responsible sourcing", body: "Long-term relationships with farming communities, with programmes that support responsible water and soil practices." },
  { title: "Quality without compromise", body: "Distillation, blending and bottling held to the same standard across every site, Indian and international brands alike." },
];

const TICKER_ITEMS = [
  "Gurugram", "Nashik", "Behror", "30+ bottling plants", "Agri-sourcing", "Made in India",
  "Gurugram", "Nashik", "Behror", "30+ bottling plants", "Agri-sourcing", "Made in India",
];

export default function OperationsPage() {
  const tickerRef = useRef<HTMLDivElement>(null);
  const footprintRef = useRef<HTMLDivElement>(null);
  const principlesRef = useRef<HTMLDivElement>(null);

  /* Ticker */
  useEffect(() => {
    const el = tickerRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.to(el, { x: "-50%", duration: 28, ease: "none", repeat: -1 });
    });
    return () => ctx.revert();
  }, []);

  /* Footprint items stagger */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = footprintRef.current?.querySelectorAll(".footprint-item");
      if (items?.length) {
        gsap.fromTo(items, { opacity: 0, x: -20 }, {
          opacity: 1, x: 0, stagger: 0.1, duration: 0.8, ease: "expo.out",
          scrollTrigger: { trigger: footprintRef.current, start: "top 78%", toggleActions: "play none none none" },
        });
      }
    }, footprintRef);
    return () => ctx.revert();
  }, []);

  /* Principles stagger */
  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = principlesRef.current?.querySelectorAll(".principle-item");
      if (items?.length) {
        gsap.fromTo(items, { opacity: 0, y: 24 }, {
          opacity: 1, y: 0, stagger: 0.1, duration: 0.85, ease: "expo.out",
          scrollTrigger: { trigger: principlesRef.current, start: "top 80%", toggleActions: "play none none none" },
        });
      }
    }, principlesRef);
    return () => ctx.revert();
  }, []);

  return (
    <PageWrapper pageName="Operations">
      <InnerPageHeader />
      <main style={{ background: CREAM }}>

        {/* ── Hero ── */}
        <PanelSection>
          <PageHero
            title="Operations"
            subtitle="Manufacturing, supply chain & sourcing"
            description="From grain and grape to the finished glass. Our operations footprint turns provenance into product — a national network of manufacturing, bottling and sourcing built for quality, resilience and responsibility."
            backgroundImage="/images/pernod-lifestyle/31-midleton_distillery.jpg"
            backgroundVideo="/videos/operations.mp4"
          />
        </PanelSection>

        {/* ── Stats ── */}
        <PanelSection>
          <StatsRow stats={INDIA_STATS} />
        </PanelSection>

        {/* ── The footprint ── */}
        <PanelSection>
          <section style={{ background: "#fff", padding: "clamp(4rem, 8vh, 8rem) 3vw" }}>
            <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

              <div style={{ borderBottom: "1px solid rgba(26,24,20,0.08)", paddingBottom: "clamp(1.5rem, 3vh, 2.5rem)", marginBottom: "clamp(2.5rem, 5vh, 4rem)" }}>
                <p style={{ fontFamily: SANS, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(26,24,20,0.32)", marginBottom: "0.4rem" }}>
                  · The footprint
                </p>
                <h2 style={{ fontFamily: SERIF, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 400, color: INK, margin: 0 }}>
                  A national network, region by region.
                </h2>
              </div>

              <div ref={footprintRef}>
                {OPERATIONS.map((op, i) => (
                  <div
                    key={i}
                    className="footprint-item"
                    style={{
                      opacity: 0,
                      display: "grid",
                      gridTemplateColumns: "3rem 1fr",
                      gap: "clamp(1rem, 2vw, 2.5rem)",
                      padding: "clamp(1.5rem, 3vh, 2.2rem) 0",
                      borderBottom: i < OPERATIONS.length - 1 ? "1px solid rgba(26,24,20,0.07)" : "none",
                      alignItems: "start",
                    }}
                  >
                    <span style={{ fontFamily: SERIF, fontSize: "clamp(1.6rem, 2.5vw, 2rem)", fontWeight: 400, color: "rgba(26,24,20,0.15)", lineHeight: 1 }}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p style={{ fontFamily: SANS, fontSize: "clamp(0.8rem, 1vw, 0.95rem)", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: INK, marginBottom: "0.6rem" }}>
                        {op.region}
                      </p>
                      <p style={{ fontFamily: SANS, fontSize: "clamp(0.85rem, 1vw, 1rem)", fontWeight: 400, color: "rgba(26,24,20,0.55)", lineHeight: 1.8 }}>
                        {op.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </PanelSection>

        {/* ── Location ticker ── */}
        <PanelSection>
          <div style={{ background: INK, overflow: "hidden", padding: "clamp(1.2rem, 2.5vh, 1.8rem) 0", borderTop: "1px solid rgba(248,246,239,0.08)", borderBottom: "1px solid rgba(248,246,239,0.08)" }}>
            <div style={{ display: "flex", width: "max-content" }} ref={tickerRef}>
              {TICKER_ITEMS.map((item, i) => (
                <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: "clamp(1.5rem, 4vw, 4rem)", paddingRight: "clamp(1.5rem, 4vw, 4rem)", whiteSpace: "nowrap" }}>
                  <span style={{ fontFamily: SANS, fontSize: "clamp(0.75rem, 1vw, 0.9rem)", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(248,246,239,0.5)" }}>
                    {item}
                  </span>
                  <span style={{ width: "3px", height: "3px", borderRadius: "50%", background: "rgba(248,246,239,0.2)", flexShrink: 0 }} />
                </span>
              ))}
            </div>
          </div>
        </PanelSection>

        {/* ── How we operate ── */}
        <PanelSection>
          <section style={{ background: CREAM, padding: "clamp(4rem, 8vh, 8rem) 3vw" }}>
            <div style={{ maxWidth: "1100px", margin: "0 auto" }}>

              <div style={{ borderBottom: "1px solid rgba(26,24,20,0.08)", paddingBottom: "clamp(1.5rem, 3vh, 2.5rem)", marginBottom: "clamp(2.5rem, 5vh, 4rem)" }}>
                <p style={{ fontFamily: SANS, fontSize: "0.72rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "rgba(26,24,20,0.32)", marginBottom: "0.4rem" }}>
                  · How we operate
                </p>
                <h2 style={{ fontFamily: SERIF, fontSize: "clamp(1.8rem, 3.5vw, 2.8rem)", fontWeight: 400, color: INK, margin: 0 }}>
                  Four principles hold it together.
                </h2>
              </div>

              <div ref={principlesRef} style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: "1px", background: "rgba(26,24,20,0.08)" }}>
                {HOW_WE_OPERATE.map((p, i) => (
                  <div
                    key={i}
                    className="principle-item"
                    style={{ opacity: 0, background: CREAM, padding: "clamp(2rem, 4vw, 3.5rem)" }}
                  >
                    <h3 style={{ fontFamily: SERIF, fontSize: "clamp(1.3rem, 2.2vw, 1.8rem)", fontWeight: 400, color: INK, margin: "0 0 1rem", lineHeight: 1.15 }}>
                      {p.title}
                    </h3>
                    <p style={{ fontFamily: SANS, fontSize: "clamp(0.85rem, 1vw, 1rem)", fontWeight: 400, color: "rgba(26,24,20,0.58)", lineHeight: 1.85, margin: 0 }}>
                      {p.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Pull quote */}
              <div style={{ borderTop: "1px solid rgba(26,24,20,0.08)", marginTop: "clamp(2.5rem, 5vh, 4rem)", paddingTop: "clamp(1.5rem, 3vh, 2.5rem)", display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: "2rem" }}>
                <p style={{ fontFamily: SERIF, fontSize: "clamp(1rem, 1.6vw, 1.3rem)", fontWeight: 400, fontStyle: "italic", color: "rgba(26,24,20,0.55)", margin: 0, maxWidth: "600px", lineHeight: 1.5 }}>
                  The same care that shapes a single malt shapes the network that makes it.
                </p>
                <Link href="/impact" style={{ fontFamily: SANS, fontSize: "0.75rem", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", color: INK, textDecoration: "none", whiteSpace: "nowrap" }}>
                  Our sustainability roadmap →
                </Link>
              </div>

            </div>
          </section>
        </PanelSection>

        {/* ── Brands in focus ── */}
        <PanelSection>
          <BrandsInFocus subtitle="· Brands in focus" title="Made and bottled across India." />
        </PanelSection>

        {/* ── FAQ ── */}
        <PanelSection>
          <FaqAccordion subtitle="· Answers" title="Operations, answered." items={OPERATIONS_FAQS} />
        </PanelSection>

        <ContactsCTA />
      </main>
    </PageWrapper>
  );
}
