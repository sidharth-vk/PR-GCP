"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import InnerPageHeader from "@/components/sections/InnerPageHeader";
import PageWrapper from "@/components/sections/PageWrapper";
import PageHero from "@/components/sections/PageHero";
import IntroSection from "@/components/sections/IntroSection";
import StatsRow from "@/components/sections/StatsRow";
import SectionHeader from "@/components/sections/SectionHeader";
import BigMediaSection from "@/components/sections/BigMediaSection";
import BrandsInFocus from "@/components/sections/BrandsInFocus";
import FaqAccordion from "@/components/sections/FaqAccordion";
import ContactsCTA from "@/components/sections/ContactsCTA";
import PanelSection from "@/components/sections/PanelSection";

import {
  INVESTOR_HIGHLIGHTS,
  INVESTOR_FAQS,
  INVESTOR_ESSENTIALS,
  INVESTOR_STATS,
} from "@/content/india";
import { DOCUMENTS } from "@/content/documents";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const SERIF = "var(--font-playfair), Georgia, serif";
const SANS = "var(--font-inter), system-ui, sans-serif";
const INK = "#1a1814";

const formatSize = (kb: number) =>
  kb < 1024 ? `${kb} KB` : `${(kb / 1024).toFixed(1)} MB`;

const INVESTOR_DOCS = DOCUMENTS.slice(0, 8);

export default function InvestorsPage() {
  return (
    <PageWrapper pageName="Reports & Disclosures">
      <InnerPageHeader />
      <main style={{ background: "#f8f6ef" }}>

        {/* Hero */}
        <PanelSection>
          <PageHero
            title="Reports & Disclosures"
            subtitle="Value, created with patience"
            description="How we create value for the long term: a premium-led strategy, the scale of local manufacturing, and the transparency to be read with confidence."
            backgroundImage="/images/india/contact-building.jpg"
            backgroundVideo="/videos/investors.mp4"
          />
        </PanelSection>

        {/* Intro */}
        <PanelSection>
          <IntroSection
            image="/images/pages/investors/04-ag2024-pernodricard_0509_c_stephane_sby_.jpg"
            body="The second-largest spirits company in India by revenue, with one of the most comprehensive portfolios in the industry — over ten premium brands distributed across the country."
            wide
          />
        </PanelSection>

        {/* Equity story */}
        <PanelSection>
          <SectionHeader
            subtitle="The equity story"
            title="Built for long-term value"
            description="Premiumisation, local scale and transparent governance — three pillars that compound over time."
          />
          <div style={{ padding: "0 3vw clamp(4rem, 8vh, 6rem)", maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
              gap: "clamp(2rem, 4vw, 4rem)",
            }}>
              {INVESTOR_HIGHLIGHTS.map((h, i) => (
                <div key={i} style={{ borderTop: "1px solid rgba(26,24,20,0.1)", paddingTop: "clamp(1.2rem, 2vh, 2rem)" }}>
                  <h4 style={{
                    fontFamily: SERIF, fontSize: "clamp(1.1rem, 1.8vw, 1.4rem)",
                    fontWeight: 400, textTransform: "uppercase", color: INK, marginBottom: "0.75rem",
                  }}>
                    {h.title}
                  </h4>
                  <p style={{
                    fontFamily: SANS, fontSize: "clamp(0.6rem, 0.75vw, 0.72rem)",
                    fontWeight: 600, letterSpacing: "0.04em", textTransform: "uppercase",
                    color: "rgba(26,24,20,0.55)", lineHeight: 1.75,
                  }}>
                    {h.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </PanelSection>

        {/* Stats */}
        <PanelSection>
          <StatsRow stats={INVESTOR_STATS} />
        </PanelSection>

        {/* Big media */}
        <PanelSection>
          <BigMediaSection
            subtitle="Long-term value"
            title="Premiumisation"
            description="Built for the decades ahead."
            image="/images/pages/investors/00-pernod-20ricard-20hq.jpg"
            body="We invest behind premium brands and a mix that trades up over time, creating value patiently, and disclosing it transparently."
          />
        </PanelSection>

        {/* Reports & results */}
        <PanelSection>
          <SectionHeader
            subtitle="Reports & results"
            title="On the record"
            description="Financial performance, sustainability commitments and governance, gathered in one place."
          />
          <div style={{ padding: "0 3vw clamp(4rem, 8vh, 6rem)", maxWidth: "1100px", margin: "0 auto" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              {INVESTOR_DOCS.map((doc, i) => (
                <a
                  key={i}
                  href={doc.file}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    textDecoration: "none",
                    borderTop: i === 0 ? "1px solid rgba(26,24,20,0.1)" : "none",
                    borderBottom: "1px solid rgba(26,24,20,0.1)",
                    padding: "clamp(1.2rem, 2.5vh, 2rem) 0",
                    display: "flex", justifyContent: "space-between",
                    alignItems: "center", gap: "2rem",
                    transition: "background 0.25s ease, padding-left 0.25s ease",
                  }}
                  onMouseEnter={e => {
                    (e.currentTarget as HTMLElement).style.paddingLeft = "0.75rem";
                    (e.currentTarget as HTMLElement).style.background = "rgba(26,24,20,0.02)";
                  }}
                  onMouseLeave={e => {
                    (e.currentTarget as HTMLElement).style.paddingLeft = "0";
                    (e.currentTarget as HTMLElement).style.background = "transparent";
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <p style={{
                      fontFamily: SERIF, fontSize: "clamp(1rem, 1.6vw, 1.25rem)",
                      fontWeight: 400, textTransform: "uppercase", color: INK,
                      margin: "0 0 0.35rem",
                    }}>
                      {doc.title}
                    </p>
                    <p style={{
                      fontFamily: SANS, fontSize: "0.58rem", fontWeight: 600,
                      letterSpacing: "0.1em", textTransform: "uppercase",
                      color: "rgba(26,24,20,0.4)", margin: 0,
                    }}>
                      PDF · {formatSize(doc.kb)}
                    </p>
                  </div>
                  <span style={{
                    fontFamily: SANS, fontSize: "0.58rem", fontWeight: 700,
                    letterSpacing: "0.14em", textTransform: "uppercase", color: INK, flexShrink: 0,
                  }}>
                    Download →
                  </span>
                </a>
              ))}
            </div>
            <div style={{ marginTop: "clamp(1.5rem, 3vh, 2.5rem)" }}>
              <Link href="/documents" style={{
                fontFamily: SANS, fontSize: "0.6rem", fontWeight: 700,
                letterSpacing: "0.16em", textTransform: "uppercase", color: INK,
                textDecoration: "none", borderBottom: "1px solid rgba(26,24,20,0.3)", paddingBottom: "2px",
              }}>
                All documents →
              </Link>
            </div>
          </div>
        </PanelSection>

        {/* Investor essentials */}
        <PanelSection>
          <SectionHeader
            subtitle="Investor essentials"
            title="Quick access"
            description="The information investors need, organised for efficiency."
          />
          <div style={{ padding: "0 3vw clamp(4rem, 8vh, 6rem)", maxWidth: "900px", margin: "0 auto" }}>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            }}>
              {INVESTOR_ESSENTIALS.map((item, i) => (
                <Link
                  key={i}
                  href={item.href}
                  style={{
                    textDecoration: "none",
                    borderTop: "1px solid rgba(26,24,20,0.1)",
                    padding: "clamp(1.2rem, 2vh, 1.8rem) 0 clamp(1.2rem, 2vh, 1.8rem) 0",
                    display: "flex", alignItems: "baseline", gap: "1rem",
                  }}
                >
                  <span style={{
                    fontFamily: SERIF, fontSize: "clamp(1.4rem, 2.2vw, 1.8rem)",
                    fontWeight: 300, color: "rgba(26,24,20,0.25)", lineHeight: 1, flexShrink: 0,
                  }}>
                    {item.no}
                  </span>
                  <span style={{
                    fontFamily: SANS, fontSize: "clamp(0.62rem, 0.82vw, 0.78rem)",
                    fontWeight: 700, letterSpacing: "0.1em", textTransform: "uppercase", color: INK,
                  }}>
                    {item.title} →
                  </span>
                </Link>
              ))}
            </div>
            <div style={{
              marginTop: "clamp(2rem, 4vh, 3rem)",
              borderTop: "1px solid rgba(26,24,20,0.1)",
              paddingTop: "clamp(1.2rem, 2vh, 1.8rem)",
            }}>
              <p style={{
                fontFamily: SANS, fontSize: "0.6rem", fontWeight: 700,
                letterSpacing: "0.14em", textTransform: "uppercase",
                color: "rgba(26,24,20,0.45)", marginBottom: "0.4rem",
              }}>
                Investor relations
              </p>
              <a
                href="mailto:investors@pernod-ricard.com"
                style={{
                  fontFamily: SERIF, fontSize: "clamp(1rem, 1.6vw, 1.35rem)",
                  fontWeight: 400, textTransform: "uppercase", color: INK, textDecoration: "none",
                }}
              >
                investors@pernod-ricard.com ↗
              </a>
            </div>
          </div>
        </PanelSection>

        <BrandsInFocus
          subtitle="Brands in focus"
          title="The brands behind the equity story"
        />

        <FaqAccordion
          subtitle="Answers"
          title="For investors, answered."
          items={INVESTOR_FAQS}
        />

        <ContactsCTA />
      </main>
    </PageWrapper>
  );
}
