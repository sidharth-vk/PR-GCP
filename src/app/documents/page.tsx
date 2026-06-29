"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";
import PageHero from "@/components/sections/PageHero";
import ContactsCTA from "@/components/sections/ContactsCTA";
import { DOCUMENTS } from "@/content/documents";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";

const sections = [...new Set(DOCUMENTS.map(d => d.section))];

export default function DocumentsPage() {
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = listRef.current?.querySelectorAll(".doc-item");
      if (items?.length) gsap.fromTo(items, { opacity: 0, y: 25 }, { opacity: 1, y: 0, stagger: 0.06, duration: 0.7, ease: "expo.out", scrollTrigger: { trigger: listRef.current, start: "top 80%", toggleActions: "play none none none" } });
    }, listRef);
    return () => { ctx.revert(); };
  }, []);

  return (
    <PageWrapper pageName="Documents">
      <InnerPageHeader />
      <main style={{ background: "#f8f6ef" }}>
        <PageHero
          title="Documents"
          subtitle="Reports & Publications"
          description="Annual reports, financial results, sustainability disclosures, and corporate publications."
          backgroundImage="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1920&q=80"
        />

        <section ref={listRef} style={{ padding: "clamp(4rem, 8vh, 8rem) 3vw", maxWidth: "1000px", margin: "0 auto" }}>
          {sections.map(section => (
            <div key={section} style={{ marginBottom: "clamp(3rem, 6vh, 6rem)" }}>
              <h2 style={{ fontFamily: SERIF, fontSize: "clamp(1.5rem, 3vw, 2.5rem)", fontWeight: 400, textTransform: "uppercase", color: "#1a1814", marginBottom: "clamp(1.5rem, 3vh, 3rem)", letterSpacing: "0.02em" }}>
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </h2>

              {DOCUMENTS.filter(d => d.section === section).map((doc, i) => (
                <a
                  key={i}
                  href={doc.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="doc-item"
                  style={{
                    display: "flex", justifyContent: "space-between", alignItems: "center",
                    borderBottom: "1px solid rgba(26,24,20,0.1)", padding: "clamp(1rem, 2vh, 1.5rem) 0",
                    textDecoration: "none", opacity: 0,
                    transition: "padding-left 0.3s cubic-bezier(0.16,1,0.3,1)",
                  }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.paddingLeft = "1rem"; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.paddingLeft = "0"; }}
                >
                  <div>
                    <h3 style={{ fontFamily: SERIF, fontSize: "clamp(1rem, 1.5vw, 1.3rem)", fontWeight: 400, textTransform: "uppercase", color: "#1a1814", margin: "0 0 0.3rem" }}>
                      {doc.title}
                    </h3>
                    <p style={{ fontFamily: SANS, fontSize: "0.6rem", fontWeight: 700, letterSpacing: "0.12em", textTransform: "uppercase", color: "rgba(26,24,20,0.4)" }}>
                      PDF · {Math.round(doc.kb / 1024)}MB
                    </p>
                  </div>
                  <span style={{ fontFamily: SANS, fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: "rgba(26,24,20,0.3)", flexShrink: 0 }}>
                    Download ↓
                  </span>
                </a>
              ))}
            </div>
          ))}
        </section>

        <ContactsCTA />
      </main>
    </PageWrapper>
  );
}
